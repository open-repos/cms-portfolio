import axios, { AxiosError } from 'axios';

export const triggerAstroRebuild = async (strapi): Promise<void> => {
  const token = process.env.GITHUB_DISPATCH_TOKEN;
  const repo = strapi.config.get('github.repo');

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

  strapi.log.debug(`🔍 GitHub Dispatch URL : ${url}`);
  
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
