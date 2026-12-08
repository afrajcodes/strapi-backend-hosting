// CORS: allows localhost + all mercy-frontend-react Vercel URLs (main + previews)
export default ({ env }: { env: any }) => [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      origin: (ctx: any) => {
        const o: string = ctx.request.header.origin || '';
        const extra: string[] = env.array('CORS_ORIGINS', []);
        const allowed =
          o === 'http://localhost:3000' ||
          o === 'http://localhost:5173' ||
          extra.includes(o) ||
          /^https:\/\/mercy-frontend-react[a-z0-9-]*\.vercel\.app$/.test(o);
        return allowed ? o : '';
      },
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
      headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
      keepHeaderOnError: true,
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];