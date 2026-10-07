FROM node:18-bookworm

RUN apt-get update \
  && apt-get install -y --no-install-recommends git python3 make g++ ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

ENV NODE_OPTIONS=--openssl-legacy-provider \
    CHOKIDAR_USEPOLLING=true \
    npm_config_legacy_peer_deps=true

COPY package.json ./
COPY scripts ./scripts

RUN npm install --legacy-peer-deps \
  && mkdir -p /opt/node_modules \
  && cp -a node_modules/. /opt/node_modules/

COPY . .

RUN printf '%s\n' \
  '#!/bin/sh' \
  'set -e' \
  'if [ ! -x node_modules/.bin/ng ]; then' \
  '  echo "Copiando dependencias para o volume..."' \
  '  mkdir -p node_modules' \
  '  cp -a /opt/node_modules/. node_modules/' \
  'fi' \
  'node scripts/patch-ionic-storage.js' \
  'exec npm run start:docker' \
  > /usr/local/bin/docker-entrypoint.sh \
  && chmod +x /usr/local/bin/docker-entrypoint.sh

EXPOSE 4200

ENTRYPOINT ["docker-entrypoint.sh"]
