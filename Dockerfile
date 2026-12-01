# syntax=docker/dockerfile:1

# ---- Stage 1: build Astro static site ----
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# BASE_PATH=/ → sitio en la raíz del contenedor (Docker)
# SITE_URL → URL pública para sitemap/canonical (sobreescribir en compose)
ARG BASE_PATH=/
ARG SITE_URL=http://localhost:8080
ENV BASE_PATH=$BASE_PATH \
    SITE_URL=$SITE_URL \
    NODE_ENV=production

RUN npm run build

# ---- Stage 2: serve with nginx ----
FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

# healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
