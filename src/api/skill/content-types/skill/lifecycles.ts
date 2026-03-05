import { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';
import { triggerAstroRebuild } from '../../../../utils/trigger-astro-rebuild';

declare const strapi: Core.Strapi;
const { ValidationError } = errors;

strapi?.log?.info?.('SKILL.lifecycle loaded'); // appelé au chargement du module

const VERBOSE = process.env.LOG_VERBOSE === 'true' && process.env.NODE_ENV !== 'production';
const DREYFUS_COMPONENT_TABLE = 'components_notation_dreyfus_notations';

const safe = (o: unknown) => {
  try { return JSON.stringify(o); } catch { return '[unstringifiable]'; }
};


export default {
  /* ------------- Hooks “post” : rebuild si publié ------------- */
  async afterCreate(event) {
    strapi.log.info(`SKILL.afterCreate id=${event.result?.id} locale=${event.result?.locale} published=${!!event.result?.publishedAt}`);
    // const saved = await strapi.entityService.findOne('api::skill.skill', event.result.id, {
    //   populate: ['dreyfus_notation'],
    // }) as any;
    // strapi.log.info(`DB stored proficiency = ${saved?.dreyfus_notation?.proficiency}`);
    // await ensureProficiencyPersisted(event, saved);
    if (event.result?.publishedAt) {
      await triggerAstroRebuild(strapi);
    }
  },
  async afterUpdate(event) {
    strapi.log.info(`SKILL.afterUpdate id=${event.result?.id} published=${!!event.result?.publishedAt}`);
    // const saved = await strapi.entityService.findOne('api::skill.skill', event.result.id, {
    //   populate: ['dreyfus_notation'],
    // }) as any;
    // strapi.log.info(`DB stored proficiency = ${saved?.dreyfus_notation?.proficiency}`);
    // await ensureProficiencyPersisted(event, saved);

    if (event.result?.publishedAt) {
      await triggerAstroRebuild(strapi);
    }
  },

  async beforeUpdate(event) {
    strapi.log.info('>> SKILL.beforeUpdate fired');
    if (VERBOSE) {
      strapi.log.debug(`payload IN (beforeUpdate) = ${safe(event.params?.data)}`);
    }
    // await prepareAndApply(event);
    // rememberNormalizedProficiency(event);
    if (VERBOSE) {
      strapi.log.debug(`payload OUT (beforeUpdate) = ${safe(event.params?.data)}`);
      strapi.log.info(`proficiency OUT = ${event.params?.data?.dreyfus_notation?.proficiency}`);
    }
  },

  /* ------------- Hook “pre” : hydrater relations & champs non i18n ------------- */
  async beforeCreate(event) {
    const { data } = event.params;
    const locale = data?.locale;

    strapi.log.info(`>> SKILL.beforeCreate fired id=${event.params?.where?.id ?? 'n/a'}`);
    if (VERBOSE) {
      strapi.log.debug(`payload IN (beforeCreate) = ${safe(event.params?.data)}`);
    }
    // await prepareAndApply(event);
    // rememberNormalizedProficiency(event);
    if (VERBOSE) {
      strapi.log.debug(`payload OUT (beforeCreate) = ${safe(event.params?.data)}`);
      strapi.log.info(`proficiency OUT = ${event.params?.data?.dreyfus_notation?.proficiency}`);
    }

    if (!locale) return;

    // const VERBOSE = process.env.LOG_VERBOSE === 'true' && process.env.NODE_ENV !== 'production';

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
      const rows = await strapi.entityService.findMany('api::skill.skill', {
        filters: { documentId: data.documentId, locale: { $ne: locale } },
        populate: [ 'icon', 'skill_category', 'others_technologies' ],
        limit: 1,
      });
      original = rows?.[0] ?? null;
    } else if (data?.localizations?.connect?.length) {
      const source = data.localizations.connect[0]?.id ?? data.localizations.connect[0];
      if (source) {
        original = await strapi.entityService.findOne('api::skill.skill', source, {
          populate: [ 'icon', 'skill_category', 'others_technologies' ],
        });
      }
    }

    if (!original) {
      if (VERBOSE) strapi.log.info('SKILL.beforeCreate original not found → nothing to copy');
      return;
    }

    if (VERBOSE) {
      try {
        const otherTechIds = Array.isArray(original.others_technologies)
          ? original.others_technologies.map((t: any) => t?.id).filter((v: any) => typeof v === 'number')
          : [];
        const catId = original?.skill_category?.id ?? null;
        strapi.log.info(`SKILL.beforeCreate original id=${original.id} loc=${original.locale ?? 'n/a'} cat=${catId} others=${JSON.stringify(otherTechIds)}`);
      } catch (e) {
        strapi.log.warn(`SKILL.beforeCreate log original failed: ${(e as Error).message}`);
      }
    }

    // 2) Relations : copier en respectant l’intention de la requête
    // 2.1 Skill Category (manyToOne) : si absent dans la requête, copier l’original
    if (!data.skill_category && original.skill_category?.id) {
      data.skill_category = original.skill_category.id;
      if (VERBOSE) strapi.log.info(`SKILL.beforeCreate -> set skill_category=${original.skill_category.id}`);
    }

    // 2.2 Other Technologies (manyToMany) : fusionner ce qui est demandé + l’original
    const srcOtherTechIds = Array.isArray(original.others_technologies)
      ? original.others_technologies.map((t: any) => t?.id).filter((v: any) => typeof v === 'number')
      : [];
    const reqOtherTechIds = relInputToIds((data as any).others_technologies);
    const mergedOtherTechIds = Array.from(new Set<number>([...srcOtherTechIds, ...reqOtherTechIds]));
    if (mergedOtherTechIds.length) {
      (data as any).others_technologies = { set: mergedOtherTechIds };
      if (VERBOSE) strapi.log.info(`SKILL.beforeCreate -> others_technologies set=${JSON.stringify(mergedOtherTechIds)}`);
    }

    // 3) Copier toutes les propriétés **non localisées** si elles ne sont pas fournies
    //    (détecte dynamiquement via le schéma du type `skill`)
    const ct = strapi.contentType('api::skill.skill');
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
          if (VERBOSE) strapi.log.info(`SKILL.beforeCreate -> copied non-i18n field "${key}"`);
        }
      }
    }

    // 4) (Optionnel) Validations spécifiques
    // Ex: si dreyfus_notation est localisé, on **ne** le recopie pas ici.
    // Si tu souhaites *forcer* des bornes de proficiency côté back, mets-le dans un autre lifecycle dédié.

    // 5) Sécurité minime : si le payload fournit une locale = ref et qu’il y a déjà un original dans cette locale
    //    (cas rares d’erreurs d’UI), on peut lever une erreur
    if (original.locale === locale) {
      // ça ne devrait pas arriver dans un flux "créer traduction"
      throw new ValidationError('La locale de création est identique à la locale source.');
    }
  },
};
