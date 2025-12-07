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
  }
};
