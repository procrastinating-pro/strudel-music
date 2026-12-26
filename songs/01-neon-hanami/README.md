# 01 · Neon Hanami 🌸

Oryginalny festival house z breakdownem w japońskim stylu: pianino, koto
i flet shakuhachi między dwoma dropami.

**Kod:** [`neon-hanami.js`](neon-hanami.js) · [Jak odpalić](../../README.md#jak-odpalić)

## O utworze

- **Tempo:** 126 BPM
- **Tonacja:** d-moll
- **Długość:** 88 taktów, około 2:48, potem utwór się zapętla

| Takty | Sekcja | Co gra |
|---|---|---|
| 1-8 | Intro | pad, arpeggio |
| 9-16 | Temat | pad, pluck, sub, shaker |
| 17-24 | Build-up 1 | pluck, narastające akordy, werbel, riser |
| 25-32 | Drop 1a | stopa, clap, bas, stabs |
| 33-40 | Drop 1b | to samo + hi-haty i lead |
| 41-48 | Breakdown a | pianino w japońskim stylu (hirajōshi), biegi koto |
| 49-56 | Breakdown b | to samo + flet shakuhachi, oktawy, pad, sub |
| 57-64 | Build-up 2 | główny temat na pianinie, narastające akordy, werbel, riser |
| 65-72 | Drop 2a | pełny drop z leadem |
| 73-80 | Drop 2b | to samo + lead oktawę wyżej i druga melodia |
| 81-88 | Outro | stopa, shaker, pad, arpeggio |

## Co pokręcić

| Zmiana | Gdzie |
|---|---|
| Tempo | `setcpm(126/4)`, czyli BPM / 4 |
| Melodie | `melody`, `jpMelody` i `answer`, 16 kroków na takt |
| Akordy i bas | `chords` i `roots`, najlepiej razem |
| Mocniejsze pompowanie | `duckdepth(1)` w `kick` |
| Brudniejszy bas | większe `distort` i `lpf` w `bass` |
| Układ utworu | `arrange(...)` na końcu pliku |
