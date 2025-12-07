import { triggerAstroRebuild } from '../../../../utils/trigger-astro-rebuild';
import { Core } from '@strapi/strapi';

declare const strapi: Core.Strapi;
export default {
  async afterCreate(event) {
    if (event.result.publishedAt) {
      await triggerAstroRebuild(strapi);
    }
  },
  async afterUpdate(event) {
    if (event.result.publishedAt) {
      await triggerAstroRebuild(strapi);
    }
  },
 async beforeCreate(event) {
    const { data } = event.params;

    // Si on crée une traduction d’un projet existant
    if (data.locale && data.documentId) {
      const original = await strapi.db.query('api::project.project').findOne({
        where: {
          documentId: data.documentId,
          locale: { $ne: data.locale },
        },
        populate: ['technologies', 'image'],
      });

      if (original) {
        // ✅ Copier les technologies
        if (original.technologies?.length) {
          data.technologies = {
            connect: original.technologies.map((tech) => ({ id: tech.id })),
          };
        }

        // ✅ Copier l'image
        if (original.image?.id) {
          data.image = original.image.id;
        }

        // ✅ Copier le slug
        if (original.slug) {
          data.slug = original.slug;
        }

        // ✅ Copier la date de publication
        if (original.pubDate) {
          data.pubDate = original.pubDate;
        }
      }
    }
  },
};
