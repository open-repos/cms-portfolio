import { mergeConfig, type UserConfig } from 'vite';

const DEFAULT_HMR_PORT = 5174;

export default (config: UserConfig) => {
  const hmrPort = Number(process.env.STRAPI_ADMIN_VITE_HMR_PORT || DEFAULT_HMR_PORT);

  return mergeConfig(config, {
    server: {
      host: '0.0.0.0',
      port: hmrPort,
      strictPort: true,
      hmr: {
        protocol: 'ws',
        host: 'localhost',
        port: hmrPort,
        clientPort: hmrPort,
        path: '/admin/',
      },
    },
  });
};
