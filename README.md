# 🚀 Getting started with Strapi

Strapi comes with a full featured [Command Line Interface](https://docs.strapi.io/dev-docs/cli) (CLI) which lets you scaffold and manage your project in seconds.

### `develop`

Start your Strapi application with autoReload enabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-develop)

```
npm run develop
# or
yarn develop
```

### `start`

Start your Strapi application with autoReload disabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-start)

```
npm run start
# or
yarn start
```

### `build`

Build your admin panel. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-build)

```
npm run build
# or
yarn build
```

## ⚙️ Deployment

Strapi gives you many possible deployment options for your project including [Strapi Cloud](https://cloud.strapi.io). Browse the [deployment section of the documentation](https://docs.strapi.io/dev-docs/deployment) to find the best solution for your use case.

```
yarn strapi deploy
```

## 📚 Learn more

- [Resource center](https://strapi.io/resource-center) - Strapi resource center.
- [Strapi documentation](https://docs.strapi.io) - Official Strapi documentation.
- [Strapi tutorials](https://strapi.io/tutorials) - List of tutorials made by the core team and the community.
- [Strapi blog](https://strapi.io/blog) - Official Strapi blog containing articles made by the Strapi team and the community.
- [Changelog](https://strapi.io/changelog) - Find out about the Strapi product updates, new features and general improvements.

Feel free to check out the [Strapi GitHub repository](https://github.com/strapi/strapi). Your feedback and contributions are welcome!

## ✨ Community

- [Discord](https://discord.strapi.io) - Come chat with the Strapi community including the core team.
- [Forum](https://forum.strapi.io/) - Place to discuss, ask questions and find answers, show your Strapi project and get feedback or just talk with other Community members.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - A curated list of awesome things related to Strapi.

---

<sub>🤫 Psst! [Strapi is hiring](https://strapi.io/careers).</sub>

---

## 🚀 Deployment (Railway + Neon PostgreSQL)

Local-ah SQLite use pannalaam; production-ku Neon PostgreSQL + Railway use pannalaam. Same codebase, `DATABASE_CLIENT` env var mattum maathina podhum.

### 1. Neon database
1. https://neon.tech → New Project create pannunga.
2. Dashboard-la **Connection string** copy pannunga (`postgresql://USER:PASSWORD@ep-xxxx.region.aws.neon.tech/neondb?sslmode=require`).

### 2. Railway backend
1. Code-a GitHub-ku push pannunga (**`.env` commit pannadheenga** – already `.gitignore`-la irukku).
2. https://railway.app → New Project → Deploy from GitHub repo.
3. **Variables** tab-la idhu ellam add pannunga:

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_CLIENT` | `postgres` |
| `DATABASE_URL` | Neon connection string |
| `DATABASE_SSL` | `true` |
| `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY`, `JWT_SECRET` | Pudhu random secrets (`openssl rand -base64 32`; `APP_KEYS` = 4 values comma-separated) |
| `PUBLIC_URL` | `https://<your-app>.up.railway.app` |
| `FRONTEND_URL` | `https://<your-frontend>.vercel.app` |

4. Settings → Networking → **Generate Domain**. Build/start `railway.json`-la already set.
5. `https://<your-app>.up.railway.app/admin` open panni admin user create pannunga.

### 3. Frontend (Vercel)
Frontend project-la API URL env var (e.g. `VITE_API_URL` / `REACT_APP_API_URL`) = Railway URL set pannitu redeploy pannunga. Strapi-la Settings → Users & Permissions → Roles → Public-la required `find`/`findOne` permissions enable pannunga.

### 4. MySQL-la irundhu data move panna
Existing data venum na Strapi-oda `strapi export` / `strapi import` use pannunga (local SQLite/MySQL → production).

### Security
- Admin password-a share pannadheenga; deploy aana udane maathidunga.
- `.env`-la irukkura secrets production-la reuse pannadheenga.
