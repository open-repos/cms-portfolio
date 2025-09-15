export default ({ env }) => {
  const inProd = env('NODE_ENV') === 'production';
  const pretty = env.bool('LOG_PRETTY', inProd);

  return {
    level: env('STRAPI_LOG_LEVEL', 'info'),
    // Force human‑readable logs (no JSON) when pretty is enabled
    transport: pretty
      ? {
          target: 'pino-pretty',
          options: {
            colorize: env.bool('LOG_COLORIZE', !inProd),
            singleLine: true,
            translateTime: 'SYS:standard',
            ignore: 'pid,hostname',
          },
        }
      : undefined,
  };
};

