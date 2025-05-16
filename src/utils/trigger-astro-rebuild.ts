import axios, { AxiosError } from 'axios';

// Type de base Strapi injecté automatiquement par le runtime
type StrapiInstance = {
  log: {
    info: (msg: string) => void;
    error: (msg: string) => void;
    warn: (msg: string) => void;
  };
};

export const triggerAstroRebuild = async (strapi: StrapiInstance): Promise<void> => {
  const token = process.env.GITHUB_DISPATCH_TOKEN;

  if (!token) {
    strapi.log.warn('⚠️ GITHUB_DISPATCH_TOKEN non défini dans le .env');
    return;
  }

  try {
    await axios.post(
      'https://api.github.com/repos/acapai/portfolio-website-astro/dispatches',
      {
        event_type: 'strapi-content-update',
      },
      {
        headers: {
          Authorization: `token ${token}`,
          Accept: 'application/vnd.github+json',
        },
      }
    );

    strapi.log.info('✅ Astro rebuild déclenché avec succès');
  } catch (err: unknown) {
    const error = err as AxiosError;
    strapi.log.error(
      `❌ Erreur déclenchement rebuild Astro : ${error.message} - ${error.response?.status} ${error.response?.statusText}`
    );
  }
};
