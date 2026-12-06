// Prépare www/ pour fonctionner hors ligne : bibliothèques, police et pont natif.
import { build } from 'esbuild';
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';

const V = 'www/vendor';
rmSync(V, { recursive: true, force: true });
mkdirSync(V + '/plex/files', { recursive: true });
cpSync('node_modules/xlsx/dist/xlsx.full.min.js', V + '/xlsx.full.min.js');
cpSync('node_modules/jszip/dist/jszip.min.js', V + '/jszip.min.js');

const F = 'node_modules/@fontsource/ibm-plex-sans-arabic/';
for (const w of [400, 500, 700]) cpSync(`${F}${w}.css`, `${V}/plex/${w}.css`);
for (const f of readdirSync(F + 'files'))
  if (/-(400|500|700)-normal\.woff2?$/.test(f)) cpSync(F + 'files/' + f, `${V}/plex/files/${f}`);

await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', minify: true, target: 'es2020', outfile: 'www/native.js' });
console.log('www/ prêt');
