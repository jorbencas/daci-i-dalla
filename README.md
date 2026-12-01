<div align="center">

# 🗣️ D'ACÍ I D'ALLÀ

**La veu dels nostres pobles**

Atlas digital interactivo de refranes, dichos, frases hechas y expresiones populares de la Comunidad Valenciana.

[![Astro](https://img.shields.io/badge/Astro-5-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Leaflet](https://img.shields.io/badge/Leaflet-Mapa-199900?style=for-the-badge&logo=leaflet&logoColor=white)](https://leafletjs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com)
[![License](https://img.shields.io/badge/Licencia-Uso%20cultural-5c6b3c?style=for-the-badge)](#licencia)

**🌐 Web en producción:** [jorbencas.github.io/daci-i-dalla](https://jorbencas.github.io/daci-i-dalla/)  
**📦 Repositorio:** [github.com/jorbencas/daci-i-dalla](https://github.com/jorbencas/daci-i-dalla)

</div>

---

## 📖 ¿Qué es?

**D'ACÍ I D'ALLÀ** es una plataforma web cultural, geográfica y participativa que conserva y difunde el patrimonio lingüístico oral de los municipios valencianos. Cada expresión se documenta con su significado, traducción, contexto, procedencia geográfica y fuente, y se explora mediante un **mapa interactivo** de las tres provincias.

> *Cada pueblo tiene palabras que cuentan su historia.*

### Tres dimensiones

| Dimisión | Objetivo |
|---|---|
| **Cultural** | Conservación y difusión del patrimonio lingüístico valenciano |
| **Geográfica** | Localización de expresiones por municipio, comarca y provincia |
| **Social** | Participación ciudadana y recuperación de la memoria oral |

---

## ✨ Funcionalidades (Fase 1)

### Mapa y geografía
- Mapa interactivo de **Castelló · València · Alacant** (Leaflet + OpenStreetMap + GeoJSON)
- Marcadores con nº de expresiones por localidad, popups y enlace a la ficha del pueblo
- Filtro por categoría temática sobre el mapa
- Exploración por provincias, comarcas y municipios

### Contenidos
- **56 refranes** de ejemplo con ficha completa: texto original (valencià), traducción, significado, ejemplo de uso, explicación cultural, procedencia, fuente y fecha
- **52 municipios**, **31 comarcas**, **12 categorías** temáticas
- **Refrán del día** (rotación diaria determinista)
- Expresiones destacadas y últimas aportaciones en la home
- Fichas individuales de municipio y comarca

### Búsqueda y clasificación
- Buscador por texto (valencià y castellano), fragmento, municipio, comarca y provincia
- Filtros por categoría y provincia con recuento de resultados en vivo

### Participación
- Formulario de aportación ciudadana (refrán, traducción, significado, municipio, comarca, categoría, fuente, colaborador)
- Aportaciones marcadas como **pendientes de revisión**

### Idiomas, SEO y accesibilidad
- Bilingüe **valencià / castellano** con conmutador (`/ca/…`, `/es/…`) y `hreflang`
- URLs únicas por refrán, municipio y comarca · sitemap XML · metadatos Open Graph
- Navegación por teclado, skip links, contraste AA, `prefers-reduced-motion`
- Diseño responsive (móvil, tablet, escritorio)

### Administración
- Panel estático en `/admin/` preparado para [Decap CMS](https://decapcms.org) (backend GitHub)
- Contenidos en TypeScript tipado: exportables e independientes de la tecnología de presentación

---

## 🛠️ Stack tecnológico

| Componente | Tecnología |
|---|---|
| Framework | **Astro 5** (SSG / sitio estático) |
| Estilos | **Tailwind CSS 4** |
| Mapas | **Leaflet** + OpenStreetMap + GeoJSON |
| Lenguaje | **TypeScript** (estricto) |
| Tipografías | Lora (display) + Manrope (texto) |
| CI/CD | **GitHub Actions** → GitHub Pages |
| Contenedores | **Docker** multi-stage → nginx |
| Análisis | Sitemap `@astrojs/sitemap` |

---

## 🚀 Inicio rápido

### Opción A — Node local

```bash
git clone https://github.com/jorbencas/daci-i-dalla.git
cd daci-i-dalla
npm install
npm run dev          # http://localhost:4321
```

```bash
npm run build        # genera dist/
npm run preview      # sirve el build
```

### Opción B — Docker (recomendado en servidores)

```bash
docker compose up -d --build
# → http://localhost:8080
```

Sin Compose:

```bash
docker build -t daci-i-dalla:latest .
docker run -d --name daci-i-dalla -p 8080:80 daci-i-dalla:latest
```

| Variable | Por defecto | Descripción |
|---|---|---|
| `PORT` | `8080` | Puerto del host (compose) |
| `SITE_URL` | `http://localhost:8080` | URL pública (canonical/sitemap) |
| `BASE_PATH` | `/` en Docker · `/daci-i-dalla` en Pages | Ruta base del sitio |

El contenedor incluye **healthcheck**, gzip, caché inmutable de `/_astro/` y **404 real**.

---

## 📁 Estructura del proyecto

```
daci-i-dalla/
├── Dockerfile                 # multi-stage: node:22-alpine → nginx:1.27-alpine
├── docker-compose.yml
├── nginx.conf
├── astro.config.ts            # site/base configurables por env
├── .github/workflows/
│   └── deploy.yml             # build + deploy a GitHub Pages
├── public/
│   └── admin/                 # Decap CMS (config.yml + landing)
└── src/
    ├── data/                  # fuente de verdad tipada
    │   ├── refranes.ts        # 56 expresiones
    │   ├── municipios.ts      # 52 municipios (lat/lng, comarca…)
    │   ├── comarcas.ts        # 31 comarcas
    │   ├── categories.ts      # 12 categorías
    │   └── cv-provinces.geojson
    ├── i18n/ui.ts             # diccionario CA/ES de la UI
    ├── utils/base.ts          # normalización del base path
    ├── components/            # Header, Footer, MapaCV, ProverbCard…
    ├── layouts/BaseLayout.astro
    └── pages/
        ├── index.astro        # redirige al idioma preferido
        └── [lang]/            # ca y es
            ├── index.astro    # home
            ├── mapa.astro
            ├── refranes/      # índice + búsqueda + [slug]
            ├── categorias/    # índice + [slug]
            ├── comarcas/      # índice + [slug]
            ├── municipios/[slug]
            ├── participa.astro
            └── sobre.astro
```

---

## ✍️ Cómo añadir un refrán

1. Abre `src/data/refranes.ts` y añade una entrada:

```ts
{
  slug: 'el-meu-refran',
  text: 'Text original en valencià.',
  translation: 'Traducción al castellano.',
  meaning: { ca: 'Significat…', es: 'Significado…' },
  example: { ca: '…', es: '…' },          // opcional
  cultural: { ca: '…', es: '…' },         // opcional
  category: 'sabiduria',                   // slug de categories.ts
  municipis: ['xativa', 'ontinyent'],      // slugs de municipios.ts
  source: 'Tradició oral',
  collected: '2024',
  featured: true,                          // opcional
}
```

2. Verifica que el municipio exista en `municipios.ts` (si no, créalo con `lat`/`lng` y `comarca`).
3. Elige la categoría en `categories.ts`.
4. `npm run build` → genera las páginas `/refranes/{slug}` en ambos idiomas.

---

## 🌍 Despliegue

### GitHub Pages (automático)

Cada push a `master` ejecuta `.github/workflows/deploy.yml`:

1. `npm ci` + `npm run build` (base `/daci-i-dalla`)
2. Publica el artefacto en **GitHub Pages**

🔗 **https://jorbencas.github.io/daci-i-dalla/**

### Docker / servidor propio

```bash
docker compose up -d --build
# publicar imagen (opcional):
docker tag daci-i-dalla:latest ghcr.io/jorbencas/daci-i-dalla:latest
docker push ghcr.io/jorbencas/daci-i-dalla:latest
```

---

## 🗺️ Ruta del proyecto

| Fase | Estado | Contenido |
|---|---|---|
| **1 — Versión funcional** | ✅ | Identidad, home, mapa, fichas, buscador, categorías, responsive, datos, Docker, CI |
| **2 — Cultural y participativa** | 🔜 | Audios, fotos, favoritos, compartir, variantes territoriales, revisión de aportaciones en CMS |
| **3 — Evolución** | 📋 | Memoria oral, rutas culturales, recursos educativos, alianzas con ayuntamientos y colegios, app móvil |

---

## ♿ Accesibilidad y calidad

- Contraste suficiente en textos y controles (fondo crema + tinta)
- Targets táctiles amplios y tipografía legible para personas mayores
- Navegación completa por teclado y foco visible
- Textos alternativos en ilustraciones SVG
- `prefers-reduced-motion` respetado
- Contenidos exportables (JSON/TS): la información sobrevive al cambio de tecnología

---

## 📄 Licencia y datos

- **Contenidos:** libre uso cultural (recuperación del patrimonio oral).
- **Código:** reutilizable con atribución al proyecto.
- **Cartografía:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) contribuidores.
- Sin dependencias de plataformas propietarias; formatos abiertos (GeoJSON, Markdown, XML).

---

<div align="center">

**D'ACÍ I D'ALLÀ — La veu dels nostres pobles.**

*Un atlas digital de la sabiduría popular valenciana.*

[Web](https://jorbencas.github.io/daci-i-dalla/) · [Repositorio](https://github.com/jorbencas/daci-i-dalla) · [Issues](https://github.com/jorbencas/daci-i-dalla/issues)

</div>
