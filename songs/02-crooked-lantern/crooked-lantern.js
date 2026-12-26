// 02 - Crooked Lantern | wonky synth jazz | 96 BPM (walka 128) | e-dorycka
// @title Crooked Lantern
// @by procrastinating-pro
// @license CC BY 4.0

// ============ SCENA ============
// Zmien slowo i nacisnij Ctrl+Enter:
// 'calosc' | 'odpoczynek' | 'podroz' | 'skradanie' | 'walka'
const SCENA = 'calosc'

setcpm((SCENA === 'walka' ? 128 : 96) / 4)

// ============ NUTY (e-dorycka: e fs g a b cs d) ============
// Kazdy [ ] to jeden takt, 16 krokow. ~ = pauza, d4@3 = nuta na 3 kroki

// Em9 A13 Gmaj7#11 F#m7
const chords = note("<[e3,g3,d4,fs4] [a2,g3,cs4,fs4] [g2,fs3,b3,cs4] [fs2,e3,a3,cs4]>")
const roots = note("<e2 a1 g1 fs1>")

// arpeggio lamane na grupy 5+3+5+3
const arpNotes = note(`<
  [e4 b4 d5 fs5 g4 e4 b4 d5 fs5 g4 e4 b4 d5 g5 fs5 d5]
  [a4 cs5 e5 g5 fs4 a4 cs5 e5 g5 fs4 a4 cs5 e5 b5 g5 e5]
  [g4 b4 cs5 fs5 d5 g4 b4 cs5 fs5 d5 g4 b4 cs5 a5 fs5 cs5]
  [fs4 a4 cs5 e5 b4 fs4 a4 cs5 e5 b4 fs4 a4 cs5 a5 e5 cs5]
>`)

const melody = note(`<
  [b4@3 d5@2 e5@3 fs5@4 d5@2 b4@2]
  [cs5@3 e5@2 g5@3 fs5@3 e5 cs5@4]
  [d5@2 ~ b4@3 fs5@4 a5@3 g5 fs5@2]
  [e5@6 ~ cs5@2 a4@2 b4@5]
>`)

const sneakMotif = note(`<
  [e4 ~ ~ g4 ~ ~ cs5 ~ ~ ~ b4 ~ ~ ~ ~ ~]
  [~ ~ e4 ~ ~ fs4 ~ ~ g4 ~ ~ ~ ~ ~ d4 ~]
  [e4 ~ ~ g4 ~ ~ d5 ~ ~ ~ cs5 ~ ~ ~ ~ ~]
  [~ ~ b4 ~ ~ g4 ~ ~ fs4 ~ ~ ~ e4 ~ ~ ~]
>`)

const battleRiff = note(`<
  [e5 ~ e5 g5 ~ e5 ~ b5 ~ a5 g5 ~ fs5 ~ d5 ~]
  [cs5 ~ cs5 e5 ~ g5 ~ fs5 ~ e5 cs5 ~ a4 ~ b4 ~]
  [b4 ~ d5 fs5 ~ g5 ~ a5 ~ fs5 d5 ~ cs5 ~ d5 ~]
  [e5 ~ cs5 a4 ~ cs5 ~ e5 ~ fs5 a5 ~ g5 ~ fs5 ~]
>`)

// odpoczynek ma wlasna harmonie: Gmaj9 D6/9 Em9 A9sus
const restChords = note("<[g2,fs3,a3,b3] [d3,fs3,b3,e4] [e3,g3,d4,fs4] [a2,g3,b3,d4]>")
const restRoots = note("<g1 d2 e2 a1>")
const restMelody = note(`<
  [d5@6 b4@2 a4@4 fs4@4]
  [a4@4 b4@2 d5@6 ~@4]
  [g4@4 b4@4 fs5@6 e5@2]
  [d5@4 b4@4 a4@8]
>`)

// ============ PERKUSJA ============
const kick = s("bd").struct("x ~ ~ ~ ~ ~ x ~ ~ ~ x ~ ~ x ~ ~")
  .bank("RolandTR808").gain(.75).duckorbit("2:3").duckattack(.15).duckdepth(.5)
const snare = s("~ sd ~ sd").bank("RolandTR808").gain(.4).room(.2)
const hats = s("hh*16").bank("RolandTR808")
  .gain("[.22 .08 .14 .1]*4").swingBy(.2, 8)
const ticks = s("rim").struct("~ ~ ~ x ~ ~ ~ ~ ~ ~ x ~ ~ ~ ~ ~")
  .bank("RolandTR808").gain(.18).room(.5).delay(.3).orbit(6)
const heartbeat = s("[bd bd ~ ~] ~").bank("RolandTR808").lpf(200).gain(.55)
const battleKick = s("bd").struct("x ~ ~ x ~ ~ x ~ x ~ ~ x ~ ~ x ~")
  .bank("RolandTR808").gain(.85).duckorbit("2:3").duckattack(.12).duckdepth(.6)
const toms = s("<[~ ~ ~ [lt lt]] [~ ~ mt [lt lt lt lt]]>")
  .bank("RolandTR808").gain(.45).room(.3)

// ============ BRZMIENIA ============
// vib + vibmod = plywajacy, lekko rozstrojony syntezator
const keys = chords.s("sawtooth").attack(.03).decay(.5).sustain(.4).release(.3)
  .lpf(sine.range(600, 1600).slow(4)).lpq(4)
  .vib(4).vibmod(.12).gain(.2).room(.4).orbit(2)

const arp = arpNotes.s("triangle").decay(.12).sustain(0)
  .gain(.28).pan(sine.range(.25, .75).slow(3)).swingBy(.2, 8)
  .delay(.3).delaytime(.234).delayfeedback(.4).room(.3).orbit(4)

const lead = melody.s("square").attack(.02).decay(.2).sustain(.5).release(.15)
  .lpf(2200).vib(5).vibmod(.25).gain(.18).room(.4).orbit(5)

const bass = roots.struct("x ~ ~ x ~ ~ x ~ ~ ~ x ~ ~ x ~ ~")
  .s("sawtooth").decay(.2).sustain(.3).lpf(350).lpenv(2.5).lpdecay(.12)
  .gain(.4).orbit(3)

const drone = note("[e2,b2]").s("sawtooth").attack(.3).release(.5)
  .lpf(sine.range(200, 500).slow(8)).gain(.18).room(.7).orbit(2)
const sneak = sneakMotif.s("gm_kalimba").gain(.45)
  .delay(.4).delaytime(.469).delayfeedback(.45).room(.7).orbit(4)

const battleBass = roots.struct("x*16").s("sawtooth").decay(.09).sustain(.2)
  .lpf("<500 700 600 900>").lpenv(2).distort(.5).gain(.32).orbit(3)
const battleLead = battleRiff.s("square").decay(.12).sustain(.25).release(.08)
  .lpf(3000).vib(6).vibmod(.15).gain(.2).room(.25).orbit(5)

const restPad = restChords.s("sawtooth").attack(.4).release(.8)
  .lpf(700).vib(3).vibmod(.1).gain(.16).room(.8).orbit(2)
const restVibes = restMelody.s("gm_vibraphone").gain(.45)
  .room(.7).delay(.2).delaytime(.469).orbit(4)
const restSub = restRoots.s("sine").attack(.05).release(.2).gain(.35).orbit(3)

// ============ SCENY ============
const odpoczynek = stack(restPad, restVibes, restSub)
const podrozLekka = stack(keys, arp, bass, hats)
const podroz = stack(keys, arp, bass, kick, snare, hats)
const skradanie = stack(drone, sneak, heartbeat, ticks)
const walkaLekka = stack(battleBass, battleKick, snare, hats, toms, arp)
const walka = stack(walkaLekka, battleLead, keys)

// kazda scena rozwija sie w petli
const sceny = {
  odpoczynek: arrange([8, odpoczynek], [8, stack(restPad, restSub)]),
  podroz: arrange([8, podrozLekka], [8, podroz], [8, stack(podroz, lead)], [8, podroz]),
  skradanie: arrange([8, skradanie], [8, stack(drone, heartbeat, ticks)]),
  walka: arrange([8, walkaLekka], [16, walka]),
  // 64 takty, 2:40
  calosc: arrange(
    [8, odpoczynek],
    [8, podrozLekka],
    [8, stack(podroz, lead)],
    [8, skradanie],
    [8, walkaLekka],
    [8, walka],
    [8, stack(podroz, lead)],
    [8, odpoczynek]
  )
}

$: sceny[SCENA]
