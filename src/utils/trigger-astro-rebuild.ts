import axios, { AxiosError } from 'axios';

function isTruthy(value: string | undefined): boolean {
  if (!value) return false;
  return ['1', 'true', 'yes', 'on'].includes(value.trim().toLowerCase());
}

export const triggerAstroRebuild = async (strapi): Promise<void> => {
  if (process.env.SEED_IN_PROGRESS === 'true') {
    strapi.log.info('⏭️ Astro rebuild ignore pendant le seed');
    return;
  }

  const explicitFlag = process.env.ASTRO_REBUILD_ENABLED;
  const enabled =
    explicitFlag !== undefined
      ? isTruthy(explicitFlag)
      : process.env.NODE_ENV === 'production';

  if (!enabled) {
    strapi.log.info('⏭️ Astro rebuild desactive (ASTRO_REBUILD_ENABLED=false)');
    return;
  }

  const token = process.env.GITHUB_DISPATCH_TOKEN;
  const repo = process.env.GITHUB_REPO;

  if (!token) {
    strapi.log.warn('⚠️ GITHUB_DISPATCH_TOKEN non défini dans le .env');
    return;
  }

  const url = `https://api.github.com/repos/${repo}/dispatches`;
  const payload = { event_type: 'strapi-content-update' };
  const headers = {
    Authorization: `token ${token}`,
    // Pour les repository dispatch, GitHub recommande :
    // Accept: 'application/vnd.github.everest-preview+json'
    Accept: 'application/vnd.github+json',
  };
  try {
    await axios.post(url, payload, { headers });

    strapi.log.info('✅ Astro rebuild déclenché avec succès');
  } catch (err: unknown) {
    const error = err as AxiosError;
    strapi.log.error(
      `❌ Erreur déclenchement rebuild Astro : ${error.message} - ${error.response?.status} ${error.response?.statusText}`
    );
  }
};
