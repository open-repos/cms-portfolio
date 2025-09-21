// src/utils/i18n-sync.ts
import type { Core, UID, Modules } from '@strapi/strapi';
declare const strapi: Core.Strapi;

type CTUID = UID.ContentType;
type PopulateOption<T extends CTUID = CTUID> = Modules.Documents.Params.Populate.Any<T>;
const LOCALIZATION_LOCALES_ONLY = {
  localizations: { fields: ['locale'] as const },
} satisfies Modules.Documents.Params.Populate.Any<CTUID>;

type I18nSyncConfig<T extends CTUID = CTUID> = {
  uid: T;
  populate?: PopulateOption<T> | string[];
  fields: {
    copyIfMissing?: string[];
    uidCopyIfMissing?: string[];
    mergeRelationsById?: string[];
    mediaOneCopyIfMissing?: string[];
    relationOneCopyIfMissing?: string[];
  };
  rebuildOnPublish?: boolean;
  verboseEnvVar?: string;
};

function normalizePopulate<T extends CTUID>(
  uid: T,
  p?: PopulateOption<T> | string[]
): PopulateOption<T> | undefined {
  if (!p) return undefined;
  if (Array.isArray(p)) {
    return Object.fromEntries(p.map((k) => [k, true])) as PopulateOption<T>;
  }
  return p;
}

/** Get default locale (v5 keeps the i18n service) */
async function getDefaultLocale(): Promise<string> {
  return await strapi.plugin('i18n').service('locales').getDefaultLocale();
}

/** Choose a source locale ≠ target, else fallback to default */
async function pickSourceLocale(target: string | undefined): Promise<string | undefined> {
  const def = await getDefaultLocale();
  // Prefer default if it differs; otherwise, stay undefined for a 2-step approach below
  return def !== target ? def : undefined;
}

/** Find an original document in another locale, given a documentId */
async function findOriginal<T extends CTUID>(
  uid: T,
  documentId: string,
  targetLocale: string | undefined,
  populate: PopulateOption<T> | undefined
) {
  // 1) Prefer a non-target locale (default if different)
  const candidateLocale = await pickSourceLocale(targetLocale);

  if (candidateLocale) {
    const src = await strapi.documents(uid).findOne({
      documentId,
      locale: candidateLocale,
      populate,
    });
    if (src) return src;
  }

  // 2) Otherwise, fetch the doc with localizations to pick any != target
  const probe = await strapi.documents(uid).findOne({
    documentId,
    // we only need locales list; ask for localizations relation
    populate: LOCALIZATION_LOCALES_ONLY as unknown as PopulateOption<T>,
  });

  const localizations = Array.isArray((probe as any)?.localizations)
    ? ((probe as any).localizations as Array<{ locale?: unknown }> )
    : undefined;

  const otherLocale = localizations?.find((l) => typeof l?.locale === 'string' && l.locale !== targetLocale)
    ?.locale as string | undefined;

  if (otherLocale) {
    return await strapi.documents(uid).findOne({
      documentId,
      locale: otherLocale,
      populate,
    });
  }

  // 3) Fallback: use *any* available (the one we just fetched)
  if (probe) {
    // If probe matches the target locale, it’s still fine: you’ll just copy from the same version.
    // Your field strategies already avoid overwriting explicit inputs.
    const fallbackLocale = typeof (probe as any)?.locale === 'string' ? (probe as any).locale : undefined;
    return await strapi.documents(uid).findOne({
      documentId,
      ...(fallbackLocale ? { locale: fallbackLocale } : {}),
      populate,
    });
  }

  return null;
}

const relInputToIds = (rel: unknown): number[] => {
  try {
    if (!rel) return [];
    const obj = rel as any;
    const arr = Array.isArray(rel)
      ? rel
      : Array.isArray(obj?.connect)
      ? obj.connect
      : Array.isArray(obj?.set)
      ? obj.set
      : [];
    return Array.from(
      new Set<number>(
        arr
          .map((x: any) => (typeof x === 'object' && x ? x.id : x))
          .filter((v: any): v is number => typeof v === 'number')
      )
    );
  } catch {
    return [];
  }
};

export const createI18nLifecycleHandlers = <T extends CTUID>(
  config: I18nSyncConfig<T>,
  opts?: { rebuild?: (s: Core.Strapi) => Promise<void> }
) => {
  const { uid, populate, fields, rebuildOnPublish = true, verboseEnvVar = 'LOG_VERBOSE' } = config;
  const VERBOSE =
    (process.env[verboseEnvVar] === 'true' || process.env[verboseEnvVar] === '1') &&
    process.env.NODE_ENV !== 'production';

  return {
    async beforeCreate(event: any) {
      const { data } = event.params;
      const targetLocale: string | undefined = data?.locale;
      if (!targetLocale) return;

      const pop = normalizePopulate(uid, populate);

      let original: any = null;

      // → v5: DO NOT put documentId in filters. Use top-level documentId on findOne().
      if (data?.documentId) {
        original = await findOriginal(uid, data.documentId, targetLocale, pop);
      } else if (Array.isArray(data?.localizations?.connect) && data.localizations.connect.length) {
        const first = data.localizations.connect[0];
        const sourceDocumentId = first?.documentId ?? first?.id ?? first;
        if (typeof sourceDocumentId === 'string') {
          original = await findOriginal(uid, sourceDocumentId, targetLocale, pop);
        }
      }

      if (!original) {
        if (VERBOSE) strapi.log.info('[i18n-sync] beforeCreate original not found');
        return;
      }

      // ─ apply strategies (unchanged) ─
      for (const f of fields.copyIfMissing ?? []) {
        if (data[f] === undefined && original?.[f] !== undefined) data[f] = original[f];
      }
      for (const f of fields.uidCopyIfMissing ?? []) {
        if (!data[f] && original?.[f]) data[f] = original[f];
      }
      for (const f of fields.mediaOneCopyIfMissing ?? []) {
        const srcId = original?.[f]?.id ?? original?.[f];
        if (srcId && !data[f]) data[f] = srcId;
      }
      for (const f of fields.relationOneCopyIfMissing ?? []) {
        const srcId = original?.[f]?.id ?? original?.[f];
        if (srcId && !data[f]) data[f] = srcId;
      }
      for (const f of fields.mergeRelationsById ?? []) {
        const srcIds = Array.isArray(original?.[f])
          ? original[f]
              .map((t: any) => (typeof t === 'object' ? t?.id : t))
              .filter((v: any) => typeof v === 'number')
          : [];
        const reqIds = relInputToIds(data?.[f]);
        const merged = Array.from(new Set<number>([...srcIds, ...reqIds]));
        if (merged.length) {
          data[f] = { set: merged };
          if (VERBOSE) strapi.log.info(`[i18n-sync] merge ${f} set=${JSON.stringify(merged)}`);
        }
      }
    },

    async afterCreate(event: any) {
      const published = !!event.result?.publishedAt;
      strapi.log.info(`[i18n-sync] afterCreate (${uid}) id=${event.result?.id} published=${published}`);
      if (rebuildOnPublish && published && opts?.rebuild) await opts.rebuild(strapi);
    },

    async afterUpdate(event: any) {
      const published = !!event.result?.publishedAt;
      strapi.log.info(`[i18n-sync] afterUpdate (${uid}) id=${event.result?.id} published=${published}`);
      if (rebuildOnPublish && published && opts?.rebuild) await opts.rebuild(strapi);
    },
  };
};
