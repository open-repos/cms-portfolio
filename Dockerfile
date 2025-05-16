FROM node:18-alpine

RUN apk update && apk add --no-cache \
  build-base gcc autoconf automake zlib-dev libpng-dev nasm bash vips-dev git

ARG NODE_ENV=development
ENV NODE_ENV=${NODE_ENV}

RUN corepack enable && corepack prepare yarn@4.9.1 --activate

WORKDIR /opt/app

COPY .yarnrc.yml ./
COPY package.json yarn.lock ./
COPY . .

RUN yarn config set nodeLinker node-modules
RUN yarn install

RUN chown -R node:node /opt/app
USER node

RUN yarn build

EXPOSE 1337
CMD ["yarn", "develop"]
