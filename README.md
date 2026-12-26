# Muzyka pisana kodem 🎧

Oryginalne utwory napisane w całości w [Strudelu](https://strudel.cc),
środowisku do live codingu, które działa w przeglądarce. Bez DAW-a i bez wtyczek:
każdy dźwięk to linijka kodu.

## Utwory

| # | Tytuł | Gatunek | BPM | Tonacja | Czas |
|---|---|---|---|---|---|
| 01 | [Neon Hanami](songs/01-neon-hanami/) 🌸 | festival house | 126 | d-moll | 2:48 |

## Jak odpalić

1. Otwórz [strudel.cc](https://strudel.cc).
2. Wklej zawartość pliku `.js` z folderu wybranego utworu.
3. Naciśnij `Ctrl+Enter`, żeby zagrać, i `Ctrl+.`, żeby zatrzymać.

Zmieniaj kod w trakcie grania i ponownie naciskaj `Ctrl+Enter`.

## Jak to działa

Dźwięki i rytm zapisuje się tekstem:

```js
s("bd*4")               // stopa cztery razy w takcie
s("~ cp ~ cp")          // clap na 2 i 4, ~ to pauza
note("<bb1 c2 d2 f1>")  // jedna nuta basu na takt
```

Efekty dokłada się po kropce:

```js
note("d2*8").s("sawtooth").lpf(500).distort(.6)
```

## Nazewnictwo

Każdy utwór ma swój folder z kolejnym numerem:

```
songs/
└── 01-neon-hanami/
    ├── neon-hanami.js   # kod utworu
    └── README.md        # opis, sekcje, co pokręcić
```

Tytuł to dwa słowa: **klimat + obraz**. W nazwach plików małe litery,
myślniki i bez polskich znaków.

## Więcej

- [Warsztat Strudela](https://strudel.cc/workshop/getting-started/)
