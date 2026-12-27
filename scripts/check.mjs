// Wypisuje, ktore dzwieki i orbity graja w kolejnych taktach utworu.
// Uzycie: node scripts/check.mjs <plik.js> <liczba taktow> [scena]
// Przy pierwszym uruchomieniu instaluje pakiety Strudela w ~/.cache/strudel-check,
// zeby repo zostalo bez zaleznosci.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const [file, barsArg, scene] = process.argv.slice(2);
const bars = Number(barsArg);
if (!file || !Number.isInteger(bars) || bars < 1) {
  console.error('Uzycie: node scripts/check.mjs <plik.js> <liczba taktow> [scena]');
  process.exit(1);
}

let code = readFileSync(file, 'utf8');
if (scene) {
  const SCENA = /const SCENA = '.*'/;
  if (!SCENA.test(code)) {
    console.error(`${file}: brak przelacznika SCENA`);
    process.exit(1);
  }
  code = code.replace(SCENA, () => `const SCENA = '${scene}'`);
}

const cache = join(homedir(), '.cache', 'strudel-check');
const loader = join(cache, 'strudel.mjs');
if (!existsSync(loader)) {
  console.error(`Instaluje pakiety Strudela w ${cache}`);
  mkdirSync(cache, { recursive: true });
  writeFileSync(join(cache, 'package.json'), '{ "private": true }\n');
  execFileSync('npm', ['install', '--silent', '@strudel/core', '@strudel/mini', '@strudel/transpiler'],
    { cwd: cache, stdio: 'inherit' });
  // zapisany na koncu, wiec przerwana instalacja zostanie powtorzona
  writeFileSync(loader, `export * as core from '@strudel/core';
export * as mini from '@strudel/mini';
export { transpiler } from '@strudel/transpiler';
`);
}
const { core, mini, transpiler } = await import(pathToFileURL(loader).href);

await core.evalScope(core, mini);
mini.miniAllStrings();
globalThis.setcpm = () => {};
let pat;
core.Pattern.prototype.p = function () { pat = this; return this; }; // lapie `$:`
// wywolywane tuz przed `$: sceny[SCENA]`
let unknown;
globalThis.checkScena = (name, sceny) => {
  if (Object.hasOwn(sceny, name)) return;
  unknown = `${file}: nieznana scena '${name}', dostepne: ${Object.keys(sceny).join(', ')}`;
  throw new Error(unknown);
};
code = code.replace(/^\$: sceny\[SCENA\]/m, (line) => `checkScena(SCENA, sceny)\n${line}`);
try {
  await core.evaluate(code, transpiler);
} catch (err) {
  if (!unknown) throw err;
  console.error(unknown);
  process.exit(1);
}
if (!pat) {
  console.error(`${file}: nic nie gra (brak $:)`);
  process.exit(1);
}

for (let c = 0; c < bars; c += 4) {
  const end = Math.min(c + 4, bars);
  const names = pat.queryArc(c, end).filter((h) => h.hasOnset())
    .map((h) => `${h.value.s}@${h.value.orbit ?? 1}`);
  console.log(`${c + 1}-${end}:`, [...new Set(names)].join(' ') || '(cisza)');
}
