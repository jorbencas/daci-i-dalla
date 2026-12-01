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
| Desplegament | GitHub Pages (Actions) |

## Desenvolupament local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # previsualitza el build
```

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

El workflow `.github/workflows/deploy.yml` publica a **GitHub Pages**:

1. Crea el repo a GitHub (ja fet: `jorbencas/daci-i-dalla`)
2. Settings → Pages → Source: **GitHub Actions**
3. Cada push a `master` builda i desplega

URL: `https://jorbencas.github.io/daci-i-dalla/`

## Fases previstes

- **Fase 2:** audios, fotos, favorits, variants territorials, revisió d'aportacions al CMS
- **Fase 3:** memòria oral, rutes culturals, recursos educatius

## Llicença i dades

Continguts de lliure ús cultural. Cartografia © [OpenStreetMap](https://www.openstreetmap.org/copyright).
