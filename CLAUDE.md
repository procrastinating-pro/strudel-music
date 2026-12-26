# CLAUDE.md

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
pliku `.js`**. Nie edytuj ich ręcznie.

Po zmianie aranżacji popraw tabelę sekcji w README utworu, a po zmianie
tempa, tonacji lub długości także tabelę w głównym README.

## Budowa pliku utworu

Kolejność: nagłówek (`// NN - Tytul | gatunek | BPM | tonacja`, a pod nim `@title`,
`@by procrastinating-pro` i `@license CC BY 4.0`), `setcpm(BPM/4)`,
nuty, perkusja, brzmienia, build-up, aranżacja.

- Jeden cykl = jeden takt 4/4. Melodie zapisuj na siatce 16 kroków na takt;
  suma kroków z `@` musi dawać 16.
- Nuty trzymaj w osobnych `const`, oddzielnie od brzmień, żeby dało się je
  użyć w kilku instrumentach.
- Całość gra jedno `$: arrange([takty, stack(...)], ...)`. Sekcje po 8 taktów,
  bo automatyka build-upu (`.slow(8)`, maska `gap`) zakłada tę długość.
- Utwór pod sesje RPG może mieć przełącznik scen (`SCENA`, wzór: 02). Wtedy na końcu
  jest `$: sceny[SCENA]`, a każda scena to osobne `arrange(...)`.
- Warstwy grające razem muszą mieć zgodną harmonię. Breakdown w 01 ma własne
  akordy (`jpChords`, `jpRoots`), więc nie łącz go z `chords` i `roots`.

Orbity w 01 (efekty takie jak `room` i `delay` są wspólne dla orbity):

| Orbita | Co gra |
|---|---|
| 1 (domyślna) | perkusja |
| 2 | pady, akordy, leady; ściszane przez stopę |
| 3 | bas i sub; ściszane przez stopę |
| 4 | pluck, arpeggio, koto (delay) |
| 5 | pianino, flet |

## Sprawdzanie

- `node --check plik.js` łapie tylko błędy składni JavaScriptu.
- Pełniejszy test: w katalogu tymczasowym poza repo zainstaluj `@strudel/core`,
  `@strudel/mini` i `@strudel/transpiler`, wykonaj plik i przez `queryArc`
  sprawdź, czy każda sekcja gra zaplanowane warstwy.
- Żaden z tych testów nie ocenia dźwięku. Mów wprost, że miks trzeba
  sprawdzić na słuch.

## Git

- Gałąź `main`, remote `origin`. Commituj i wypychaj tylko na prośbę.
- Opisy commitów po angielsku, w trybie rozkazującym, np. `Add Neon Hanami, first Strudel track`.
