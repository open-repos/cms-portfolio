import { triggerAstroRebuild } from '../../../../utils/trigger-astro-rebuild';
import { Core } from '@strapi/strapi';

declare const strapi: Core.Strapi;
export default {
  async afterCreate(event) {
    // Si l’item est déjà publié juste après la création (cas API), rebuild.
    strapi.log.info(`[PE.afterCreate] id=${event.result?.id} locale=${event.result?.locale} published=${!!event.result?.publishedAt}`);
    if (event.result?.publishedAt) {
      await triggerAstroRebuild(strapi);
    }
  },

  async afterUpdate(event) {
     strapi.log.info(`[PE.afterUpdate] id=${event.result?.id} published=${!!event.result?.publishedAt}`);
    // Rebuild pour toute mise à jour d’un contenu publié, y compris la bascule "Publish".
    if (event.result?.publishedAt) {
      strapi.log.info('[PE.afterCreate] published → trigger Astro rebuild');
      await triggerAstroRebuild(strapi);
    }
  },

  async beforeCreate(event) {
    const { data } = event.params;
    const locale = data?.locale;
    if (!locale) return;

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

    if (!original) return;

    // 2) Copier les relations/valeurs (formats sûrs)
    if (original.technologies?.length) {
      // ⚠️ envoyer des IDs dans connect
      data.technologies = { connect: original.technologies.map(t => t.id) };
    }

    if (original.company_logo?.id) {
      // media 1-1 : envoyer l’ID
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