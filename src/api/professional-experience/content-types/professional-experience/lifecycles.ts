import { triggerAstroRebuild } from '../../../../utils/trigger-astro-rebuild';
import { Core } from '@strapi/strapi';

declare const strapi: Core.Strapi;

export default {
  async afterCreate(event) {
    // Rebuild si l’entrée est déjà publiée juste après création
    strapi.log.info(`PE.afterCreate id=${event.result?.id} locale=${event.result?.locale} published=${!!event.result?.publishedAt}`);
    if (event.result?.publishedAt) {
      await triggerAstroRebuild(strapi);
    }
  },

  async afterUpdate(event) {
    strapi.log.info(`PE.afterUpdate id=${event.result?.id} published=${!!event.result?.publishedAt}`);
    // Rebuild pour toute mise à jour d’un contenu publié (y compris Publish)
    if (event.result?.publishedAt) {
      strapi.log.info('PE.afterUpdate published → trigger Astro rebuild');
      await triggerAstroRebuild(strapi);
    }
  },

  async beforeCreate(event) {
    const { data } = event.params;
    const locale = data?.locale;
    if (!locale) return;
    const VERBOSE = process.env.LOG_VERBOSE === 'true' && process.env.NODE_ENV !== 'production';

    // Debug: log incoming payload (never in production; only when LOG_VERBOSE=true)
    if (VERBOSE) {
      try {
        strapi.log.info(
          `PE.beforeCreate incoming locale=${locale} documentId=${(data as any)?.documentId} payload=` +
            JSON.stringify(data)
        );
      } catch (e) {
        strapi.log.warn(`PE.beforeCreate unable to stringify data: ${(e as Error).message}`);
      }
    }

    // 1) Retrouver l’original à copier (docId OU fallback via localizations)
    let original = null;

    if (data?.documentId) {
      const rows = await strapi.entityService.findMany(
        'api::professional-experience.professional-experience',
        {
          filters: { documentId: data.documentId, locale: { $ne: locale } },
          populate: ['technologies', 'company_logo'],
          limit: 1,
        }
      );
      original = rows?.[0] ?? null;
    } else if (data?.localizations?.connect?.length) {
      const source =
        data.localizations.connect[0]?.id ?? data.localizations.connect[0];
      if (source) {
        original = await strapi.entityService.findOne(
          'api::professional-experience.professional-experience',
          source,
          { populate: ['technologies', 'company_logo'] }
        );
      }
    }

    if (!original) {
      if (VERBOSE) strapi.log.info('PE.beforeCreate original not found');
      return;
    }

    // Debug: log original summary (never in production)
    if (VERBOSE) {
      try {
        const techIds = Array.isArray((original as any).technologies)
          ? (original as any).technologies.map((t: any) => t?.id).filter((v: any) => typeof v === 'number')
          : [];
        const logoId = (original as any)?.company_logo?.id ?? null;
        strapi.log.info(
          `PE.beforeCreate original id=${(original as any).id} locale=${(original as any).locale ?? 'n/a'} techs=${JSON.stringify(techIds)} company_logo=${logoId}`
        );
      } catch (e) {
        strapi.log.warn(`PE.beforeCreate unable to log original: ${(e as Error).message}`);
      }
    }

    // 2) Dédupliquer et fixer les technologies de manière idempotente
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

    const srcTechIds = Array.isArray((original as any).technologies)
      ? (original as any).technologies.map((t: any) => t?.id).filter((v: any) => typeof v === 'number')
      : [];
    const reqTechIds = relInputToIds((data as any).technologies);
    const mergedIds = Array.from(new Set<number>([...srcTechIds, ...reqTechIds]));

    if (mergedIds.length) {
      (data as any).technologies = { set: mergedIds };
      strapi.log.info(`PE.beforeCreate technologies set=${JSON.stringify(mergedIds)}`);
    }

    if (original.company_logo?.id && !data.company_logo) {
      // media 1-1 : initialiser si absent
      data.company_logo = original.company_logo.id;
    }

    // UID : ne pas écraser si déjà présent (évite "déjà pris")
    if (!data.global_slug && original.global_slug) {
      data.global_slug = original.global_slug;
    }

    // Champs simples : ne pas écraser si déjà saisis
    data.start_date ??= original.start_date;
    data.end_date ??= original.end_date;
    data.company_name ??= original.company_name;
    data.location ??= original.location;
  },
};
