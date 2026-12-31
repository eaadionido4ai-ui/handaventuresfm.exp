/* Builds the two files that players download, index.html and sw.js, from src/.
     npm run build   writes them
     npm run check   only checks that they match src/, and fails when they do not */
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = fileURLToPath(new URL('..', import.meta.url));

// Everything the service worker keeps for offline play. './' is index.html.
const OFFLINE_FILES = [
  './',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
];

const FONTS = [
  ['Bowlby One', 400, 'src/fonts/BowlbyOne-400.woff2'],
  ['Playpen Sans', 500, 'src/fonts/PlaypenSans-500.woff2'],
  ['Playpen Sans', 700, 'src/fonts/PlaypenSans-700.woff2'],
];

const read = (path) => readFile(root + path, 'utf8');

async function fontFaces() {
  const faces = FONTS.map(async ([name, weight, file]) => {
    const data = await readFile(root + file, 'base64');
    return `@font-face{font-family:"${name}";font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data}) format("woff2")}`;
  });
  return (await Promise.all(faces)).join('');
}

async function gameCode() {
  const result = await esbuild.build({
    absWorkingDir: root,
    entryPoints: ['src/js/main.js'],
    bundle: true,
    write: false,
    format: 'iife',
    target: 'es2020',
    minify: true,
    // DEV turns on the hooks that automatic tests use. SCHOOL turns on the newer stories and the languages.
    define: { DEV: 'false', SCHOOL: 'true' },
    charset: 'utf8',
    legalComments: 'none', // the licenses are in the comment at the end of index.template.html
    logLevel: 'warning',
  });
  return result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
}

// The replacement is a function so that "$&" and the like in the code are kept as they are.
const fill = (template, values) =>
  Object.entries(values).reduce((text, [slot, value]) => {
    if (!text.includes(slot)) throw new Error(`The template has no ${slot}`);
    return text.replaceAll(slot, () => value);
  }, template);

async function buildPage() {
  const [template, fonts, game] = await Promise.all([read('src/index.template.html'), fontFaces(), gameCode()]);
  return fill(template, { '/* {{fonts}} */': fonts, '/* {{game}} */': game });
}

/* The version is a fingerprint of the offline files. When any of them changes, so does sw.js,
   and that is what tells an installed copy of the game to download the update. */
async function buildServiceWorker(page) {
  const hash = createHash('sha256');
  const template = await read('src/sw.template.js');
  hash.update(template);
  for (const file of OFFLINE_FILES) hash.update(file).update(file === './' ? page : await readFile(root + file));
  return fill(template, { '{{version}}': hash.digest('hex').slice(0, 12), '{{files}}': JSON.stringify(OFFLINE_FILES) });
}

const page = await buildPage();
const outputs = { 'index.html': page, 'sw.js': await buildServiceWorker(page) };

if (process.argv.includes('--check')) {
  const stale = [];
  for (const [file, text] of Object.entries(outputs)) if ((await read(file)) !== text) stale.push(file);
  if (stale.length) {
    console.error(`${stale.join(' and ')} not up to date with src/. Run: npm run build`);
    process.exit(1);
  }
  console.log('index.html and sw.js match src/.');
} else {
  for (const [file, text] of Object.entries(outputs)) await writeFile(root + file, text);
  console.log(`Built index.html (${Math.round(page.length / 1024)} KB) and sw.js.`);
}
