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

## 🧪 Lancer En Mode Developpement

### Option A: local (sans Docker)

1. Creer le fichier d'env:
```bash
cp -n .env.example .env
```
2. Installer les dependances:
```bash
yarn install
```
3. Lancer Strapi en hot-reload:
```bash
yarn develop
```
4. Ouvrir:
- Admin: `http://localhost:1337/admin`
- API: `http://localhost:1337/api`

### Option B: Docker (compose dev)

1. Creer le fichier d'env:
```bash
cp -n .env.example .env
```
2. En local Docker, mettre `DATABASE_SSL=false` dans `.env`.
3. Le compose dev utilise un reseau externe `strapi`:
```bash
docker network create strapi || true
```
4. Lancer:
```bash
docker compose -f docker-compose.dev.yml up --build
```
Note: en dev, le port `5174` (configurable via `STRAPI_ADMIN_VITE_HMR_PORT`) est expose pour le WebSocket HMR de l'admin Strapi (Vite).
5. Verification:
- Ouvrir `http://localhost:1337/admin`
- Lire les logs du service:
```bash
docker compose -f docker-compose.dev.yml logs -f strapi
```

### Lancer le seed au demarrage

1. Mettre `SEED_ON_BOOT=true` dans `.env`.
2. Optionnel: mettre `SEED_UPSERT=true` pour mettre a jour les entrees deja presentes (match sur `slug` + `locale`).
3. Redemarrer Strapi.
4. Verifier les logs: `[seed] start` puis `[seed] done`.
5. Repasser `SEED_ON_BOOT=false` apres execution.
6. Repasser `SEED_UPSERT=false` si active ponctuellement.

### Rebuild Astro (dev/prod)

- Variable: `ASTRO_REBUILD_ENABLED`
- Priorite:
  - si definie (`true/false`), c'est cette valeur qui est appliquee
  - si non definie, fallback automatique: `true` en `production`, `false` sinon
- Recommande:
  - dev: `ASTRO_REBUILD_ENABLED=false`
  - prod: `ASTRO_REBUILD_ENABLED=true`

Le rebuild est ignore pendant le seed (`SEED_IN_PROGRESS=true`).

### Depannage admin: refresh/reload en boucle

Symptome:
- la page admin recharge toutes les X secondes
- logs avec sequence repetee `/admin/auth/login`, `/admin/project-type`, `/admin/init`

Cause frequente en Docker dev:
- le HMR Vite de l'admin utilise un WebSocket sur `STRAPI_ADMIN_VITE_HMR_PORT` (par defaut `5174`)
- si ce port n'est pas expose, ou deja pris, le client entre en retry avec reload

Correctif:
1. Verifier que `docker-compose.dev.yml` expose `${STRAPI_ADMIN_VITE_HMR_PORT}:${STRAPI_ADMIN_VITE_HMR_PORT}`.
2. Choisir un port libre dans `.env` (ex: `STRAPI_ADMIN_VITE_HMR_PORT=5174`).
3. Redemarrer le service:
```bash
docker compose -f docker-compose.dev.yml up -d --build strapi
```
4. Ouvrir `http://localhost:1337/admin` dans une fenetre privee (sans extensions), puis hard refresh.

### Depannage seed (erreur draft documentId/locale)

Si tu vois une erreur du type:
`ApplicationError: A draft entry with documentId "..."`

Cause frequente:
- un draft existe deja pour la meme combinaison `documentId + locale`
- le seed relance une creation au lieu de reutiliser l'entree existante

Ce repo a maintenant une protection:
- recherche d'existant en `draft` puis `published`
- garde anti-doublon avant `create` pour `documentId + locale`
- rebuild Astro ignore pendant le seed (`SEED_IN_PROGRESS`)

Procedure de recovery en Docker (si boucle de restart):
1. Mettre `SEED_ON_BOOT=false` dans `.env`.
2. Redemarrer le service Strapi:
```bash
docker compose -f docker-compose.dev.yml up -d --build strapi
```
3. Si besoin en dev, repartir propre:
```bash
docker compose -f docker-compose.dev.yml down -v
docker compose -f docker-compose.dev.yml up -d --build
```
4. Relancer un seed unique:
- remettre `SEED_ON_BOOT=true`
- redemarrer Strapi
- verifier `[seed] start` puis `[seed] done`
- remettre `SEED_ON_BOOT=false`

## 🚀 Lancer En Mode Production

### Option A: local (sans Docker)

1. Creer le fichier d'env:
```bash
cp -n .env.example .env
```
2. Mettre `NODE_ENV=production` dans `.env`.
3. Installer + build:
```bash
yarn install --immutable
yarn build
```
4. Demarrer:
```bash
yarn start
```

### Option B: Docker (compose prod)

1. Creer le fichier d'env:
```bash
cp -n .env.example .env
```
2. Mettre `NODE_ENV=production` dans `.env`.
3. En local Docker, mettre `DATABASE_SSL=false` dans `.env`.
4. Lancer en arriere-plan:
```bash
docker compose -f docker-compose.prod.yml up --build -d
```
5. Suivre les logs:
```bash
docker compose -f docker-compose.prod.yml logs -f strapi
```
6. Arreter:
```bash
docker compose -f docker-compose.prod.yml down
```

## 🔄 Fusion De Donnees Sur Une App Strapi Deployee (Sans Ecrasement)

Si ton objectif est de **fusionner** (ajouter/mettre a jour) sans supprimer l'existant, n'utilise pas `strapi import` ou `strapi transfer` comme methode principale.

Dans ce repo, la strategie recommandee est:
- utiliser le seed applicatif (`src/seed/seed-data.ts` + `src/seed/run-seed.ts`)
- l'executer une seule fois via `SEED_ON_BOOT=true`
- remettre `SEED_ON_BOOT=false` apres execution

### Procedure conseillee (merge)

1. Prepare les donnees a fusionner dans `src/seed/seed-data.ts`.
2. Assure-toi que les cles (`key`) et slugs sont coherents pour eviter les doublons.
3. Deploy le code sur l'instance cible.
4. Positionne `SEED_ON_BOOT=true` dans les variables d'environnement de l'app deployee.
5. Redemarre l'application Strapi.
6. Verifie les logs: tu dois voir `[seed] start` puis `[seed] done`.
7. Repasse `SEED_ON_BOOT=false`.
8. Redemarre une derniere fois pour eviter toute reexecution du seed.

### Comportement actuel du seed de ce projet

- Idempotent sur la creation: si un enregistrement existe deja (slug/locale), il n'est pas recree.
- Mode upsert optionnel: si `SEED_UPSERT=true`, les enregistrements existants sont mis a jour.
- Relations gerees via les `key` (ex: technologies rattachees aux skills, projets, experiences).
- `notation-theme` est mis a jour s'il existe deja (single type).
- Les sections `hobbies`, `hobby-categories`, `educations`, `notationThemes` restent vides tant qu'elles ne sont pas renseignees dans `src/seed/seed-data.ts`.
- Limite: la detection d'existant se fait sur `slug` + `locale` (ou `slug` seul pour non localise).

### Pourquoi `import`/`transfer` ne conviennent pas pour un merge

- `strapi import` supprime d'abord les fichiers locaux et le contenu de base avant d'importer.
- `strapi transfer` supprime le contenu existant sur la destination avant transfert.
- `transfer` ne fait pas remote -> remote directement (seulement local <-> remote).
- Avec un provider tiers (Cloudinary), les assets ne sont pas exportes dans l'archive Strapi.

### Documentation source (officielle Strapi)

- Data management overview: https://docs.strapi.io/cms/data-management
- Export: https://docs.strapi.io/cms/data-management/export
- Import: https://docs.strapi.io/cms/data-management/import
- Transfer: https://docs.strapi.io/cms/data-management/transfer
- REST API (si tu veux aussi faire du merge via script HTTP): https://docs.strapi.io/cms/api/rest
- API tokens: https://docs.strapi.io/cms/features/api-tokens
- Authentification API: https://docs.strapi.io/cms/features/authentication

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
