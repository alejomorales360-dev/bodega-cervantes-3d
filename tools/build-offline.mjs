// Arma una versión de un solo archivo, sin conexión a internet:
//   cd tools && npm install && npm run build
// Resultado: ../offline/bodega-cervantes-3d-offline.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { build } from 'esbuild';

const root = new URL('../', import.meta.url);
let html = readFileSync(new URL('index.html', root), 'utf8');
const lib = p => readFileSync(new URL('node_modules/' + p, import.meta.url), 'utf8');
const inline = js => js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');

// 1. fuentes de Google: se usan las del sistema
html = html.replace(/<link rel="preconnect"[^>]*>\n?/g, '').replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/g, '');

// 2. sin nube
html = html.replace('<script src="config.js"></script>', '<script>window.BODEGA_CLOUD = null; window.BODEGA_OFFLINE = true;</script>');

// 3. three.js + código del modelo en un solo bloque
const m = html.match(/<script type="importmap">[\s\S]*?<\/script>\n<script type="module">([\s\S]*?)\n<\/script>/);
if (!m) throw new Error('No encontré el bloque del modelo en index.html');
// las librerías ya van dentro del archivo: se quitan las direcciones de respaldo
const code = m[1].replace(/'https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)\/[^']+'/g, "''");
const out = await build({
  stdin: { contents: code, resolveDir: new URL('.', import.meta.url).pathname, loader: 'js' },
  bundle: true, format: 'iife', minify: true, write: false, target: 'es2020', legalComments: 'none',
  alias: { 'three/addons': 'three/examples/jsm' },
});
const libs = [
  lib('xlsx/dist/xlsx.full.min.js'),
  lib('jspdf/dist/jspdf.umd.min.js'),
].map(js => `<script>${inline(js.replace(/https:\/\/cdnjs\.cloudflare\.com\/[^"'\s]*/g, ''))}</script>`).join('\n');
html = html.replace(m[0], () => `${libs}\n<script type="module">${inline(out.outputFiles[0].text)}</script>\n` +
  // copia del archivo tal cual, para "Guardar copia con este stock" (corre antes que el módulo)
  `<script>window.__BODEGA_SRC = '<!doctype html>\\n' + document.documentElement.outerHTML;</script>`);

// 4. no debe quedar ninguna dirección externa que el navegador intente cargar
const ext = [...html.matchAll(/(?:src|href)\s*=\s*["']https?:\/\/(?!alejomorales360-dev)[^"']+|(?:cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|supabase\.co)\/[^"'\s]*/g)].map(x => x[0]);
if (ext.length) throw new Error('Quedaron recursos externos: ' + ext.join(', '));

mkdirSync(new URL('offline/', root), { recursive: true });
const dest = new URL('offline/bodega-cervantes-3d-offline.html', root);
writeFileSync(dest, html);
console.log('Listo:', dest.pathname, (html.length / 1e6).toFixed(1), 'MB');
