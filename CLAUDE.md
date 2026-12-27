# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Repo z oryginalnymi utworami pisanymi w [Strudelu](https://strudel.cc).
Każdy plik `.js` ma działać po wklejeniu w całości na strudel.cc: bez importów,
bez build stepu, bez zależności.

## Zasady

- Odpowiedzi, README i komentarze po polsku. Komentarze w `.js` bez polskich znaków.
- Tylko oryginalne kompozycje. Inspiracja gatunkiem lub klimatem jest w porządku,
  przepisywanie melodii i aranżacji cudzych utworów nie.
- W nowych utworach nie używaj pianina (`piano`, `gm_piano`, `gm_epiano*`).
- Nie opisuj partii jako „prawa ręka” / „lewa ręka”. Używaj ról: melodia, akordy, bas.

## Struktura i nazwy

```
songs/NN-tytul-utworu/
├── tytul-utworu.js
└── README.md
```

- `NN` to kolejny numer: 01, 02, 03...
- Tytuł to dwa słowa: klimat + obraz (np. Neon Hanami).
- Foldery i pliki: małe litery, myślniki, bez polskich znaków.

Nowy utwór:
1. folder z plikiem `.js` i `README.md` (wzór: `songs/01-neon-hanami/`)
2. wiersz w tabeli w głównym `README.md`
3. w obu README link `https://strudel.cc/#` jako miejsce na kod
4. `node scripts/update-links.mjs`

Linki zawierają cały kod utworu, więc uruchom ten skrypt **po każdej zmianie
pliku `.js`**. Nie edytuj ich ręcznie. Skrypt wymaga, żeby plik `.js` nazywał się
jak folder bez numeru, a wiersz w głównym README zawierał `(songs/NN-tytul-utworu/)`.

Po zmianie aranżacji popraw tabelę sekcji w README utworu, a po zmianie
tempa, tonacji lub długości także tabelę w głównym README.

## Budowa pliku utworu

Kolejność: nagłówek (`// NN - Tytul | gatunek | BPM | tonacja`, a pod nim `@title`,
`@by procrastinating-pro` i `@license CC BY 4.0`), `setcpm(BPM/4)`,
nuty, perkusja, brzmienia, build-up (jeśli jest), aranżacja albo sceny.

- Jeden cykl = jeden takt 4/4. Melodie zapisuj na siatce 16 kroków na takt;
  suma kroków z `@` musi dawać 16.
- Nuty trzymaj w osobnych `const`, oddzielnie od brzmień, żeby dało się je
  użyć w kilku instrumentach.
- Całość gra jedno `$: arrange([takty, stack(...)], ...)`. Sekcje po 8 taktów,
  bo automatyka build-upu (`.slow(8)`, maska `gap`) zakłada tę długość.
  Krótsze (np. 4-taktowe wejście i fanfara w 02) tylko bez tej automatyki.
- Utwór pod sesje RPG może mieć przełącznik scen (`SCENA`, wzór: 02). Wtedy na końcu
  jest `$: sceny[SCENA]`, a każda scena to osobne `arrange(...)`.
  Linki kopiują kod dosłownie, więc przed ich odświeżeniem ustaw `SCENA = 'calosc'`.
- `delaytime` jest w sekundach i dobrany do tempa: ósemka z kropką to
  `60 / BPM * .75` (.357 przy 126 BPM, .469 przy 96). Po zmianie tempa przelicz go.
- Warstwy grające razem muszą mieć zgodną harmonię. Breakdown w 01 ma własne
  akordy (`jpChords`, `jpRoots`), więc nie łącz go z `chords` i `roots`.
  W 02 własną harmonię mają odpoczynek, boss, karczma, tajemnica i zwycięstwo
  (prefiksy `rest`, `boss`, `tavern`, `myst`, `win`).

Orbity (efekty takie jak `room` i `delay` są wspólne dla orbity). Stopa ścisza
orbity 2 i 3 przez `duckorbit("2:3")`:

| Orbita | 01 | 02 |
|---|---|---|
| 1 (domyślna) | perkusja | perkusja |
| 2 | pady, akordy, leady | pady, akordy, drony, chór |
| 3 | bas i sub | bas i sub |
| 4 | pluck, arpeggio, koto (delay) | arpeggio, kalimba, wibrafon, czelesta (delay) |
| 5 | pianino, flet | leady, skrzypce, fanfara |
| 6 | – | perkusja z dużym pogłosem (`ticks`, werbel i tomy bossa) |

## Sprawdzanie

- `node --check plik.js` łapie tylko błędy składni JavaScriptu.
- Pełniejszy test wypisuje, które dźwięki i orbity grają w kolejnych taktach;
  porównaj wynik z tabelą sekcji. W katalogu tymczasowym poza repo uruchom
  `npm init -y && npm i @strudel/core @strudel/mini @strudel/transpiler`
  i zapisz tam `check.mjs`:

  ```js
  // node check.mjs <plik.js> <liczba taktow> [scena]
  import { readFileSync } from 'node:fs';
  import * as core from '@strudel/core';
  import * as mini from '@strudel/mini';
  import { transpiler } from '@strudel/transpiler';
  const [file, bars, scene] = process.argv.slice(2);
  await core.evalScope(core, mini);
  mini.miniAllStrings();
  globalThis.setcpm = () => {};
  let pat;
  core.Pattern.prototype.p = function () { pat = this; return this; }; // lapie `$:`
  let code = readFileSync(file, 'utf8');
  if (scene) code = code.replace(/const SCENA = '.*'/, `const SCENA = '${scene}'`);
  await core.evaluate(code, transpiler);
  for (let c = 0; c < +bars; c += 4) {
    const names = pat.queryArc(c, c + 4).filter((h) => h.hasOnset())
      .map((h) => `${h.value.s}@${h.value.orbit ?? 1}`);
    console.log(`${c + 1}-${c + 4}:`, [...new Set(names)].join(' '));
  }
  ```

  Komunikat `cannot use window: not in browser?` jest niegroźny.
- Żaden z tych testów nie ocenia dźwięku. Mów wprost, że miks trzeba
  sprawdzić na słuch.

## Git

- Gałąź `main`, remote `origin`. Commituj i wypychaj tylko na prośbę.
- Opisy commitów po angielsku, w trybie rozkazującym, np. `Add Neon Hanami, first Strudel track`.
