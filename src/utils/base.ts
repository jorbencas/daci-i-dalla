/**
 * Base path normalizado:
 * - GitHub Pages: '/daci-i-dalla'
 * - Docker / raíz: ''
 * Uso: `${BASE}/ca/` → '/ca/' o '/daci-i-dalla/ca/'
 */
export const BASE: string = (() => {
  const b = import.meta.env.BASE_URL || '/';
  return b === '/' ? '' : b.replace(/\/+$/, '');
})();

/** Construye una URL interna respetando el base path. */
export function url(path: string = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${p}` || '/';
}
