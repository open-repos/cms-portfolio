FROM node:18-alpine

# 🛠️ Dépendances système utiles pour Strapi + plugins natifs
RUN apk update && apk add --no-cache \
  build-base gcc autoconf automake zlib-dev libpng-dev nasm bash vips-dev git

# 📦 Active Yarn 4 avec Corepack
RUN corepack enable && corepack prepare yarn@4.9.1 --activate

# ⛩️ Définir l’environnement
ARG NODE_ENV=development
ENV NODE_ENV=${NODE_ENV}

WORKDIR /opt/app

# Rendre le dossier de travail inscriptible par l'utilisateur "node" (non récursif = rapide)
RUN chown node:node /opt/app

# 📄 Copie des fichiers essentiels (avec propriété directe pour éviter un chown -R coûteux)
COPY --chown=node:node .yarnrc.yml ./
COPY --chown=node:node package.json yarn.lock ./

# 📦 Yarn node-modules mode (le plus compatible)
RUN yarn config set nodeLinker node-modules

# 📂 Copie du projet Strapi complet (en conservant la propriété)
COPY --chown=node:node . .

# Passer sur l'utilisateur non-root avant l'installation pour que node_modules appartienne à "node"
USER node

# 📥 Installer toutes les dépendances
RUN yarn install

# 🏗️ Build du front admin
RUN yarn build

# 🚪 Expose Strapi port
EXPOSE 1337

# 🚀 Lancer en mode dev (modifiable selon NODE_ENV)
CMD ["yarn", "develop"]
