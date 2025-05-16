import { triggerAstroRebuild } from '../../../../utils/trigger-astro-rebuild';
declare const strapi: any;

export default {
  async afterUpdate(event) {
    if (event.result.publishedAt) {
    await triggerAstroRebuild(strapi);
    }
  },
};
