import { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';
import { triggerAstroRebuild } from '../../../../utils/trigger-astro-rebuild';

declare const strapi: Core.Strapi;
const { ValidationError } = errors;

strapi?.log?.info?.('HOBBY.lifecycle loaded'); // appelé au chargement du module

const VERBOSE = process.env.LOG_VERBOSE === 'true' && process.env.NODE_ENV !== 'production';

const safe = (o: unknown) => {
  try { return JSON.stringify(o); } catch { return '[unstringifiable]'; }
};


export default {
  /* ------------- Hooks “post” : rebuild si publié ------------- */
  async afterCreate(event) {
    strapi.log.info(`HOBBY.afterCreate id=${event.result?.id} locale=${event.result?.locale} published=${!!event.result?.publishedAt}`);

    if (event.result?.publishedAt) {
      await triggerAstroRebuild(strapi);
    }
  },
  async afterUpdate(event) {
    strapi.log.info(`HOBBY.afterUpdate id=${event.result?.id} published=${!!event.result?.publishedAt}`);

    if (event.result?.publishedAt) {
      await triggerAstroRebuild(strapi);
    }
  },

  async beforeUpdate(event) {
    strapi.log.info('>> HOBBY.beforeUpdate fired');
  },

  /* ------------- Hook “pre” : hydrater relations & champs non i18n ------------- */
  async beforeCreate(event) {
    const { data } = event.params;
    const locale = data?.locale;

    strapi.log.info(`>> HOBBY.beforeCreate fired id=${event.params?.where?.id ?? 'n/a'}`);
    if (VERBOSE) {
      strapi.log.debug(`payload IN (beforeCreate) = ${safe(event.params?.data)}`);
    }

    if (!locale) return;
    // util: extraire des ids à partir d’un payload relation (connect/set/[ids])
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

    // 1) Retrouver l’original (langue source)
    let original: any = null;

    if (data?.documentId) {
      const rows = await strapi.entityService.findMany('api::hobby.hobby', {
        filters: { documentId: data.documentId, locale: { $ne: locale } },
        populate: [ 'hobby_category' ],
        limit: 1,
      });
      original = rows?.[0] ?? null;
    } else if (data?.localizations?.connect?.length) {
      const source = data.localizations.connect[0]?.id ?? data.localizations.connect[0];
      if (source) {
        original = await strapi.entityService.findOne('api::hobby.hobby', source, {
          populate: [ 'hobby_category' ],
        });
      }
    }

    if (!original) {
      if (VERBOSE) strapi.log.info('HOBBY.beforeCreate original not found → nothing to copy');
      return;
    }

    if (VERBOSE) {
      try {
        const catId = original?.hobby_category?.id ?? null;
        strapi.log.info(`HOBBY.beforeCreate original id=${original.id} loc=${original.locale ?? 'n/a'} cat=${catId}`);
      } catch (e) {
        strapi.log.warn(`HOBBY.beforeCreate log original failed: ${(e as Error).message}`);
      }
    }

    // 2) Relations : copier en respectant l’intention de la requête
    // 2.1 HOBBY Category (manyToOne) : si absent dans la requête, copier l’original
    if (!data.hobby_category && original.hobby_category?.id) {
      data.hobby_category = original.hobby_category.id;
      if (VERBOSE) strapi.log.info(`HOBBY.beforeCreate -> set hobby_category=${original.hobby_category.id}`);
    }

 
    // 3) Copier toutes les propriétés **non localisées** si elles ne sont pas fournies
    //    (détecte dynamiquement via le schéma du type `HOBBY`)
    const ct = strapi.contentType('api::hobby.hobby');
    const attrs = ct?.attributes ?? {};

    for (const [key, attr] of Object.entries<any>(attrs)) {
      // on ignore relations (déjà traitées) et uid (slug), et les champs explicitement fournis
      if (['relation'].includes(attr.type)) continue;
      if (key === 'slug' || key === 'documentId' || key === 'locale') continue;
      if (Object.prototype.hasOwnProperty.call(data, key)) continue;

      // est-ce un attribut localisé ?
      const isLocalized = attr?.pluginOptions?.i18n?.localized === true;

      // composants/medias non localisés → copie intégrale depuis l’original si dispo
      if (!isLocalized) {
        const srcVal = original?.[key];
        if (typeof srcVal !== 'undefined') {
          // pour éviter les effets de référence, on clone “simple”
          (data as any)[key] = JSON.parse(JSON.stringify(srcVal));
          if (VERBOSE) strapi.log.info(`HOBBY.beforeCreate -> copied non-i18n field "${key}"`);
        }
      }
    }

    // 5) Sécurité minime : si le payload fournit une locale = ref et qu’il y a déjà un original dans cette locale
    //    (cas rares d’erreurs d’UI), on peut lever une erreur
    if (original.locale === locale) {
      // ça ne devrait pas arriver dans un flux "créer traduction"
      throw new ValidationError('La locale de création est identique à la locale source.');
    }
  },
};
