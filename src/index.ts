import { Core } from '@strapi/strapi';
import { runSeed } from './seed/run-seed';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }: { strapi: Core.Strapi }) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    if (process.env.SEED_ON_BOOT !== 'true') return;

    process.env.SEED_IN_PROGRESS = 'true';
    try {
      strapi.log.info('[seed] start');
      await runSeed(strapi);
      strapi.log.info('[seed] done');
    } finally {
      delete process.env.SEED_IN_PROGRESS;
    }
  },
};
