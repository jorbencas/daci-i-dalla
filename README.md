# D'ACÍ I D'ALLÀ — La veu dels nostres pobles

Plataforma digital de **refranys, dites, frases fetes i expressions populars** de la Comunitat Valenciana, organitzades geogràficament amb un mapa interactiu.

> Cada poble té paraules que contem la seua història.

## Funcionalitats (Fase 1)

- Mapa interactiu de les tres províncies (Leaflet + OpenStreetMap + GeoJSON)
- Cerca de refranes per text, municipi, comarca i categoria (CA/ES)
- 12 categories temàtiques
- Fiches de municipi i de comarca
- Ficha individual de cada refran (significat, traducció, exemple, procedència, font)
- Refran del dia
- Formulari de participació ciutadana (aportacions pendents de revisió)
- Bilingüisme valencià / castellà amb commutador
- SEO: URLs úniques, sitemap, hreflang, metadades Open Graph
- Accessibilitat: navegació per teclado, contrast, `prefers-reduced-motion`, skip links
- Panell d'administració estàtic (`/admin/`) preparat per Decap CMS

## Tecnologia

| Component | Tecnologia |
|---|---|
| Framework | Astro 5 (estàtic / SSG) |
| Estils | Tailwind CSS 4 |
| Mapes | Leaflet + OpenStreetMap |
| Llenguatge | TypeScript |
| Desplegament | GitHub Pages (Actions) + Docker/nginx |
| Contenidors | Docker multi-stage (node:22-alpine → nginx:1.27-alpine) |

## Desenvolupament local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # previsualitza el build
```

## Docker

Build i execució amb Compose (recomanat):

```bash
docker compose up -d --build
# Web: http://localhost:8080
```

Variables (`.env` o entorn):

| Variable | Per defecte | Descripció |
|---|---|---|
| `PORT` | `8080` | Port del host |
| `SITE_URL` | `http://localhost:8080` | URL pública (sitemap/canonical) |

Sense Compose:

```bash
docker build -t daci-i-dalla:latest .
docker run -d --name daci-i-dalla -p 8080:80 daci-i-dalla:latest
```

Build args del Dockerfile:

- `BASE_PATH=/` → el sitio se sirve en la raíz (Docker). En GitHub Pages se usa `/daci-i-dalla` (valor por defecto de `astro.config.ts`).
- `SITE_URL` → origen para metadatos.

El contenedor incluye healthcheck, gzip, caché de assets `/_astro/` y 404 real.

## Estructura

```
src/
  data/          # municipis, comarques, categories, refranes (font de dades tipada)
  i18n/          # diccionari CA/ES
  components/    # Header, Footer, MapaCV, ProverbCard, HeroIllustration…
  layouts/       # BaseLayout (SEO, fonts, meta)
  pages/
    index.astro  # redirecció a l'idioma preferit
    [lang]/      # ca i es: /, mapa, refranes, categorias, comarcas, municipios, participa, sobre
public/admin/    # Decap CMS (config.yml)
```

## Continguts

Les dades viuen a `src/data/*.ts` amb tipats. Per afegir un refran:

1. Afegeix l'entrada a `src/data/refranes.ts`
2. Assegura't que el municipi existeix a `municipios.ts`
3. Tria una categoria de `categories.ts`

## Desplegament

### GitHub Pages (automàtic)

El workflow `.github/workflows/deploy.yml` publica a **GitHub Pages**:

1. Repo: `jorbencas/daci-i-dalla`
2. Settings → Pages → Source: **GitHub Actions**
3. Cada push a `master` builda i desplega

URL: `https://jorbencas.github.io/daci-i-dalla/`

### Docker (manual / servidor propi)

```bash
docker compose up -d --build
# o publicar la imatge:
docker tag daci-i-dalla:latest ghcr.io/jorbencas/daci-i-dalla:latest
docker push ghcr.io/jorbencas/daci-i-dalla:latest
```

## Fases previstes

- **Fase 2:** audios, fotos, favorits, variants territorials, revisió d'aportacions al CMS
- **Fase 3:** memòria oral, rutes culturals, recursos educatius

## Llicença i dades

Continguts de lliure ús cultural. Cartografia © [OpenStreetMap](https://www.openstreetmap.org/copyright).
