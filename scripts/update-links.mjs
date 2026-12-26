// Odswieza linki do strudel.cc w README na podstawie aktualnego kodu utworow.
// Uzycie: node scripts/update-links.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const LINK = /https:\/\/strudel\.cc\/#[^\s)]*/g;
const mainPath = join(root, 'README.md');
let lines = readFileSync(mainPath, 'utf8').split('\n');

for (const dir of readdirSync(join(root, 'songs')).sort()) {
  if (!/^\d+-/.test(dir)) continue;
  const code = readFileSync(join(root, 'songs', dir, `${dir.replace(/^\d+-/, '')}.js`), 'utf8');
  // ten sam zapis co "share" w Strudelu: base64 z UTF-8 po znaku #
  const url = `https://strudel.cc/#${encodeURIComponent(Buffer.from(code, 'utf8').toString('base64'))}`;

  let found = false;
  lines = lines.map((line) => {
    if (!line.includes(`(songs/${dir}/)`) || line.search(LINK) < 0) return line;
    found = true;
    return line.replace(LINK, () => url);
  });
  const songPath = join(root, 'songs', dir, 'README.md');
  const text = readFileSync(songPath, 'utf8');
  if (!found || text.search(LINK) < 0) {
    console.error(`${dir}: brak linku https://strudel.cc/# w README`);
    process.exitCode = 1;
  }
  writeFileSync(songPath, text.replace(LINK, () => url));
  console.log(`${dir}: ${url.length} znakow`);
}
writeFileSync(mainPath, lines.join('\n'));
