import path from 'path';

export default ({ env }: { env: any }) => {

  const connections = {
    // Cloud - Neon PostgreSQL
    postgres: {
      connection: {
        connectionString: env('DATABASE_URL'),
        host: env('DATABASE_HOST', 'localhost'),
        port: env.int('DATABASE_PORT', 5432),
        database: env('DATABASE_NAME', 'strapi'),
        user: env('DATABASE_USERNAME', 'strapi'),
        password: env('DATABASE_PASSWORD', 'strapi'),

        ssl: env.bool('DATABASE_SSL', true) && {
          rejectUnauthorized: env.bool(
            'DATABASE_SSL_REJECT_UNAUTHORIZED',
            false
          ),
        },

        schema: env('DATABASE_SCHEMA', 'public'),
      },

      pool: {
        min: env.int('DATABASE_POOL_MIN', 0),
        max: env.int('DATABASE_POOL_MAX', 10),
      },
    },

    // Local Development - SQLite
    sqlite: {
      connection: {
        filename: path.join(
          __dirname,
          '..',
          '..',
          env('DATABASE_FILENAME', '.tmp/data.db')
        ),
      },

      useNullAsDefault: true,
    },
  };

  const client = env(
    'DATABASE_CLIENT',
    'sqlite'
  ) as keyof typeof connections;

  return {
    connection: {
      client,
      ...connections[client],

      acquireConnectionTimeout: env.int(
        'DATABASE_CONNECTION_TIMEOUT',
        60000
      ),
    },
  };
};