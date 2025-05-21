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

# 📄 Copie des fichiers essentiels
COPY .yarnrc.yml ./
COPY package.json yarn.lock ./

# 📦 Yarn node-modules mode (le plus compatible)
RUN yarn config set nodeLinker node-modules

# 📂 Copie du projet Strapi complet
COPY . .

# 📥 Installer toutes les dépendances
RUN yarn install

# 🧼 Droits corrects pour le user node
RUN chown -R node:node /opt/app
USER node

# 🏗️ Build du front admin
RUN yarn build

# 🚪 Expose Strapi port
EXPOSE 1337

# 🚀 Lancer en mode dev (modifiable selon NODE_ENV)
CMD ["yarn", "develop"]
