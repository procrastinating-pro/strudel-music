// 01 - Neon Hanami | festival house | 126 BPM | d-moll
// @title Neon Hanami
// @by procrastinating-pro
// @license CC BY 4.0
// Wklej na strudel.cc: Ctrl+Enter = graj, Ctrl+. = stop

setcpm(126/4) // tempo: BPM / 4

// ============ NUTY (d-moll) ============
// Kazdy [ ] to jeden takt, 16 krokow. ~ = pauza, d4@3 = nuta na 3 kroki

// glowny temat
const melody = note(`<
  [a4 ~ f4 ~ ~ bb4 ~ a4 ~ ~ f4 ~ e4 ~ ~ ~]
  [c5 ~ ~ a4 ~ ~ e4 ~ g4 ~ a4 ~ ~ ~ c5 ~]
  [d5 ~ a4 ~ ~ d5 ~ e5 ~ ~ a4 ~ f4 ~ ~ ~]
  [f5 ~ ~ e5 ~ c5 ~ ~ a4 ~ ~ c5 ~ e5 ~ ~]
>`)

// --- breakdown w japonskim stylu, 8 taktow ---
// oparty na skali hirajoshi (d e f a bb), c i g jako dzwieki przejsciowe
// [c5 d5@5]@3 = krotka przednutka c5 przed d5
const jpMelody = note(`<
  [a4@2 bb4 a4 f4@2 a4@2 [c5 d5@5]@3 c5 a4@4]
  [g4@2 a4 g4 e4@2 g4@2 [d5 e5@5]@3 d5 c5@4]
  [e5@2 f5 e5 c5@2 a4@2 g4@3 a4 e4@4]
  [f4 a4 d5 e5 [e5 f5@7]@4 e5@2 d5@2 a4@4]
  [bb4@2 a4 bb4 d5@2 f5@2 [g5 a5@5]@3 g5 f5@4]
  [e5@2 d5 e5 g5@2 e5@2 c5@3 d5 e5@4]
  [f5@3 e5 d5@2 a4@2 g5@3 f5 e5@2 c5@2]
  [d5@4 e5@2 a4@2 cs5@2 d5 e5 bb5 a5 e5 cs5]
>`)

// rozlozone akordy: Bbmaj9 C6/9 Am7 Dm9 Gm9 Am7 Bbmaj7-C7 A7sus-A7
const jpBroken = note(`<
  [bb2 f3 a3 c4 d4 c4 a3 f3]
  [c3 g3 d4 e4 g4 e4 d4 g3]
  [a2 e3 g3 c4 e4 c4 g3 e3]
  [d3 a3 c4 e4 f4 e4 c4 a3]
  [g2 d3 f3 a3 bb3 a3 f3 d3]
  [a2 e3 g3 c4 e4 c4 g3 e3]
  [bb2 f3 a3 d4 c3 g3 bb3 e4]
  [a2 e3 g3 d4 a2 e3 g3 cs4]
>`)

const jpChords = note(`<
  [bb2,f3,a3,d4] [c3,g3,d4,e4] [a2,e3,g3,c4] [d3,a3,c4,f4]
  [g2,d3,f3,bb3] [a2,e3,g3,c4] [[bb2,f3,a3,d4] [c3,g3,bb3,e4]]
  [[a2,e3,g3,d4] [a2,e3,g3,cs4]]
>`)
const jpRoots = note("<bb1 c2 a1 d2 g1 a1 [bb1 c2] a1>")

// szybkie biegi koto w przerwach melodii
const kotoRuns = note(`<
  [~@12 d5 f5 a5 bb5]
  [~@12 e5 g5 a5 c6]
  [~@12 a5 e5 c5 a4]
  [~@8 d6 bb5 a5 f5 e5 d5 bb4 a4]
  [~@12 d5 f5 a5 d6]
  [~@12 e6 c6 a5 e5]
  [~@4 d5 f5 a5 d6 ~@4 c5 e5 g5 c6]
  [~@8 a4 bb4 cs5 e5 a5 bb5 cs6 e6]
>`)

// dlugie nuty fletu
const fluteLine = note("<d5 e5 c5 [f5@3 e5] d5 [e5@3 g5] [f5 e5] [d5 cs5]>")

// odpowiedz na glowny temat w drugim dropie
const answer = note(`<
  [~ ~ ~ ~ d5 ~ ~ ~ ~ f5 ~ ~ ~ ~ d5 ~]
  [~ ~ ~ ~ e5 ~ ~ ~ ~ ~ ~ g5 ~ e5 ~ ~]
  [~ ~ ~ ~ f5 ~ ~ ~ ~ a5 ~ ~ ~ ~ f5 ~]
  [~ ~ ~ ~ g5 ~ ~ ~ ~ ~ ~ ~ c6 ~ a5 g5]
>`)

const arpNotes = note(`<
  [bb3 d4 f4 a4]*4
  [c4 e4 g4 d5]*4
  [d4 f4 a4 c5]*4
  [f4 a4 c5 e5]*4
>`)

const chords = note("<[bb2,d3,f3,a3] [c3,e3,g3,d4] [d3,f3,a3,c4] [f3,a3,c4,e4]>")
const roots = note("<bb1 c2 d2 f1>")

// ============ PERKUSJA ============
const kick = s("bd*4").bank("RolandTR909").gain(.95)
  .duckorbit("2:3").duckattack(.18).duckdepth(.8)
const clap = s("~ cp ~ cp").bank("RolandTR909").gain(.6).room(.2)
const openHat = s("[~ oh]*4").bank("RolandTR909").gain(.3).cut(1)
const shaker = s("hh*16").bank("RolandTR909").gain("[.12 .22 .16 .28]*4")
const hats = stack(openHat, shaker)
const crash = s("<cr ~ ~ ~ ~ ~ ~ ~>").bank("RolandTR909").gain(.4).room(.4)
const fill = s("<~ ~ ~ ~ ~ ~ ~ [~ ~ sd*2 sd*4]>").bank("RolandTR909").gain(.4)

// ============ BRZMIENIA ============
const pad = chords.s("sawtooth")
  .attack(.2).release(.4).lpf(900)
  .gain(.22).room(.6).orbit(2)

const arp = arpNotes.s("triangle")
  .decay(.09).sustain(0).gain(.22)
  .pan(sine.range(.25, .75).slow(2))
  .delay(.3).delaytime(.357).delayfeedback(.4).orbit(4)

const pluck = melody.s("triangle")
  .decay(.15).sustain(0).gain(.5)
  .delay(.35).delaytime(.357).delayfeedback(.4)
  .room(.4).orbit(4)

// breakdown
const jpPiano = jpMelody.s("piano").gain(.65)
  .velocity(perlin.range(.75, 1)).room(.6).orbit(5)
const jpPianoHigh = jpMelody.add(note(12)).s("piano").gain(.2).room(.6).orbit(5)
const jpLeft = jpBroken.s("piano").gain(.4)
  .velocity(perlin.range(.7, 1)).room(.6).orbit(5)
const koto = kotoRuns.s("gm_koto").gain(.35).pan(.7)
  .delay(.3).delaytime(.357).delayfeedback(.35).room(.5).orbit(4)
const flute = fluteLine.s("gm_shakuhachi")
  .attack(.08).release(.3).gain(.25).pan(.35).room(.8).orbit(5)
const jpPad = jpChords.s("sawtooth")
  .attack(.3).release(.5).lpf(800).gain(.15).room(.7).orbit(2)
const jpSub = jpRoots.s("sine").attack(.02).release(.1).gain(.4).orbit(3)

// glowny temat na pianinie, zapowiada drugi drop
const pianoHook = melody.s("piano").gain(.6).room(.5).orbit(5)

const sub = roots.s("sine").attack(.02).release(.1).gain(.45).orbit(3)

const stabs = chords.struct("x ~ ~ x ~ ~ x ~ ~ x ~ x ~ ~ x ~")
  .s("supersaw").decay(.18).sustain(.15).release(.1)
  .lpf(5000).gain(.4).room(.3).orbit(2)

const bass = roots.struct("~ x x ~ x ~ x x ~ x ~ x x ~ x ~")
  .s("sawtooth").decay(.14).sustain(.2)
  .lpf(500).lpenv(3).lpdecay(.1).lpq(6)
  .distort(.6).gain(.4).orbit(3)

const lead = melody.s("supersaw")
  .decay(.2).sustain(.3).release(.12)
  .lpf(6500).gain(.4).room(.3).orbit(2)

const leadHigh = lead.add(note(12)).gain(.18)

const answerLead = answer.s("square")
  .decay(.12).sustain(.1).release(.08)
  .lpf(3500).gain(.2).pan(.65).room(.3).orbit(2)

// ============ BUILD-UP ============
// maska ucisza ostatnia cwiercnute przed dropem
const gap = "<1 1 1 1 1 1 1 [1 1 1 0]>"

const roll = s("<sd*4 sd*4 sd*4 sd*4 sd*8 sd*8 sd*16 sd*16>")
  .bank("RolandTR909").gain(saw.range(.15, .5).slow(8)).mask(gap)
const riser = s("white*16").decay(.08).sustain(0)
  .hpf(saw.range(300, 7000).slow(8))
  .gain(saw.range(.03, .22).slow(8)).mask(gap)
const chordRise = chords.struct("x*8").s("supersaw")
  .decay(.12).sustain(.2).release(.08)
  .lpf(saw.range(300, 5000).slow(8))
  .gain(.28).orbit(2).mask(gap)

// ============ ARANZACJA (88 taktow, ok. 2:48) ============
$: arrange(
  [8, stack(pad, arp)],                                              // intro
  [8, stack(pad, pluck, sub, shaker)],                               // temat
  [8, stack(pluck.mask(gap), chordRise, roll, riser)],               // build-up 1
  [8, stack(crash, kick, clap, bass, stabs, fill)],                  // drop 1a
  [8, stack(crash, kick, clap, hats, bass, stabs, lead, fill)],      // drop 1b
  [8, stack(crash, jpPiano, jpLeft, koto)],                          // breakdown a
  [8, stack(jpPiano, jpPianoHigh, jpLeft, koto, flute, jpPad, jpSub)], // breakdown b
  [8, stack(pianoHook.mask(gap), chordRise, roll, riser)],           // build-up 2
  [8, stack(crash, kick, clap, hats, bass, stabs, lead, fill)],      // drop 2a
  [8, stack(crash, kick, clap, hats, bass, stabs, lead, leadHigh, answerLead, fill)], // drop 2b
  [8, stack(crash, kick, shaker, pad, arp)]                          // outro
)
