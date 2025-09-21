import { Core } from '@strapi/strapi';
import { createI18nLifecycleHandlers } from '../../../../utils/i18n-sync';
import { triggerAstroRebuild } from '../../../../utils/trigger-astro-rebuild';

declare const strapi: Core.Strapi;

const handlers = createI18nLifecycleHandlers(
  {
    uid: 'api::education.education',
    populate: [], //['technologies', 'company_logo'] pour exemple
    rebuildOnPublish: true,
    fields: {
      // champs scalaires à recopier si absents
      copyIfMissing: ['start_date', 'end_date', 'location'],

      // UID/uniques à ne pas écraser s’ils sont fournis
      uidCopyIfMissing: ['global_slug'],

    //   // relations many: fusionner les IDs demande + source
    //   mergeRelationsById: ['technologies'],

    //   // média 1-1 à copier si non fourni
    //   mediaOneCopyIfMissing: ['company_logo'],
    },
  },
  { rebuild: triggerAstroRebuild }
);

// On exporte directement les handlers générés
export default handlers;
