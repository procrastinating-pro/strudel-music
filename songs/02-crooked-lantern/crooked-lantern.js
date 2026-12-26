// 02 - Crooked Lantern | wonky synth jazz | 72-128 BPM | e-dorycka
// @title Crooked Lantern
// @by procrastinating-pro
// @license CC BY 4.0

// ============ SCENA ============
// Zmien slowo i nacisnij Ctrl+Enter:
// 'calosc' | 'odpoczynek' | 'podroz' | 'skradanie' | 'walka'
// 'boss' | 'karczma' | 'tajemnica' | 'zwyciestwo'
const SCENA = 'calosc'

// sceny spoza listy graja w 96 BPM
const BPM = { walka: 128, boss: 84, karczma: 116, tajemnica: 72, zwyciestwo: 108 }
setcpm((BPM[SCENA] || 96) / 4)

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

// boss: ciezko, z polotonem e-f i trytonami
const bossRoots = note("<e1 e1 f1 ds1>")
const bossChords = note("<[e3,b3,g4] [e3,as3,g4] [f3,c4,a4] [ds3,a3,fs4]>")
const bossRiff = note(`<
  [e3 ~ ~ e3 ~ ~ f3 ~ g3 ~ ~ ~ as3 ~ b3 ~]
  [e3 ~ ~ e3 ~ ~ f3 ~ d4 ~ ~ ~ b3 ~ ~ ~]
  [f3 ~ ~ f3 ~ ~ g3 ~ a3 ~ ~ ~ c4 ~ b3 ~]
  [ds3 ~ ~ ds3 ~ ~ fs3 ~ a3 ~ c4 ~ b3 ~ a3 ~]
>`)

// karczma: G C Am D, melodia na 8 taktow
const tavernChords = note("<[g3,b3,d4] [c4,e4,g4] [a3,c4,e4] [d4,fs4,a4]>")
const tavernBass = note("<[g2 ~ d2 ~] [c2 ~ g2 ~] [a2 ~ e2 ~] [d2 ~ a2 ~]>")
const tavernMelody = note(`<
  [g4@2 b4@2 d5@2 b4@2 g4@2 a4 b4 d5@4]
  [e5@2 d5@2 c5@2 e5@2 g5@4 e5@4]
  [c5@2 a4@2 b4 c5 d5@2 e5@2 c5@2 a4@4]
  [fs4@2 a4@2 d5@2 c5@2 b4@2 a4@2 fs4@4]
  [b4@3 d5 g5@4 fs5@2 e5@2 d5@4]
  [e5@3 g5 e5@2 c5@2 g4@4 c5@4]
  [a4@2 c5@2 e5@2 a5@2 g5@2 e5@2 c5@4]
  [d5@2 c5@2 b4@2 a4@2 fs4@6 ~@2]
>`)

// tajemnica: akordy bez wspolnej tonacji, kazdy to inny swiat
const mystChords = note("<[c3,e3,b3,fs4] [gs2,ds3,c4,g4] [e3,gs3,ds4,as4] [a2,e3,cs4,gs4]>")
const mystMotif = note(`<
  [fs5@3 ~ e5@2 b4@4 ~@6]
  [g5@3 ~ ds5@2 c5@4 ~@6]
  [as5@3 ~ gs5@2 ds5@4 ~@2 b4@4]
  [gs5@6 e5@2 cs5@4 ~@4]
>`)
const mystSparks = note("<[b5 fs6 e6 b6]*4 [c6 g6 ds6 c7]*4 [as5 ds6 gs6 b6]*4 [e6 gs6 cs6 e7]*4>")

// zwyciestwo: 4 takty, d-dur
const winChords = note("<[d3,a3,fs4] [c3,g3,e4] [g2,d4,b4] [[a2,e3,cs4] [d3,a3,fs4]]>")
const winRoots = note("<d2 c2 g1 [a1 d2]>")
const winMelody = note(`<
  [d4@2 d4 d4 a4@4 fs4@2 a4@2 d5@4]
  [e5@4 c5@2 g4@2 c5@2 d5@2 e5@4]
  [d5@3 b4 g4@2 b4@2 d5@2 g5@6]
  [e5@4 cs5@2 e5@2 fs5@8]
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

const bossKick = s("bd").struct("x ~ ~ ~ ~ ~ x x ~ ~ ~ ~ ~ ~ ~ ~")
  .bank("RolandTR808").distort(.4).gain(.8).duckorbit("2:3").duckattack(.25).duckdepth(.6)
const bossSnare = s("~ ~ sd ~").bank("RolandTR808").gain(.55).room(.7).orbit(6)
const bossToms = s("<~ [~ ~ ~ [lt lt]] ~ [~ ~ [mt mt] [lt lt lt lt]]>")
  .bank("RolandTR808").gain(.5).room(.5).orbit(6)
const tavernBeat = stack(
  s("bd ~ bd ~").bank("RolandTR808").gain(.55),
  s("~ cp ~ cp").bank("RolandTR808").gain(.3).room(.2),
  s("hh*16").bank("RolandTR808").gain("[.18 .06 .12 .1]*4").swingBy(.3, 8)
)
const winDrums = stack(
  s("bd ~ bd [~ bd]").bank("RolandTR808").gain(.7),
  s("[~ sd]*2").bank("RolandTR808").gain(.4),
  s("<cr ~ ~ ~>").bank("RolandTR909").gain(.35).room(.4)
)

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

const bossDrone = note("[e1,e2]").s("sawtooth").attack(.2).release(.4)
  .lpf(sine.range(150, 450).slow(8)).distort(.3).gain(.2).orbit(2)
const bossBass = bossRoots.struct("x ~ ~ ~ ~ ~ x x ~ ~ x ~ ~ ~ ~ ~")
  .s("sawtooth").decay(.35).sustain(.4).lpf(400).lpenv(2).distort(.8).gain(.35).orbit(3)
const bossLow = bossRiff.s("square").decay(.18).sustain(.3).release(.1)
  .lpf(1200).vib(4).vibmod(.15).gain(.22).room(.3).orbit(5)
const bossChoir = bossChords.s("gm_choir_aahs").attack(.2).release(.5)
  .gain(.35).room(.8).orbit(2)

const tavernSqueeze = tavernChords.struct("~ x ~ x").s("gm_accordion")
  .decay(.2).sustain(.3).release(.1).gain(.3).room(.2).orbit(2)
const tavernLow = tavernBass.s("triangle").decay(.25).sustain(.2).gain(.5).orbit(3)
// vibmod = ile piw wypil skrzypek
const tavernFiddle = tavernMelody.s("gm_fiddle").vib(5).vibmod(.25)
  .gain(.4).swingBy(.3, 8).room(.3).orbit(5)

const mystPad = mystChords.s("gm_choir_aahs").attack(.6).release(1)
  .lpf(1500).gain(.28).room(.9).orbit(2)
const mystBells = mystMotif.s("gm_celesta").vib(2).vibmod(.1).gain(.45)
  .delay(.5).delaytime(.625).delayfeedback(.5).room(.8).orbit(4)
const mystDust = mystSparks.s("sine").decay(.15).sustain(0)
  .degradeBy(.65).gain(.1).pan(rand).delay(.5).room(.9).orbit(4)

const winBrass = winMelody.s("gm_brass_section").gain(.45).room(.4).orbit(5)
const winSynth = winMelody.s("square").decay(.2).sustain(.3).release(.1)
  .lpf(2500).vib(5).vibmod(.12).gain(.12).room(.4).orbit(5)
const winPad = winChords.s("sawtooth").attack(.03).release(.3)
  .lpf(1600).gain(.18).room(.5).orbit(2)
const winLow = winRoots.s("sawtooth").lpf(400).gain(.35).orbit(3)

// ============ SCENY ============
const odpoczynek = stack(restPad, restVibes, restSub)
const podrozLekka = stack(keys, arp, bass, hats)
const podroz = stack(keys, arp, bass, kick, snare, hats)
const skradanie = stack(drone, sneak, heartbeat, ticks)
const walkaLekka = stack(battleBass, battleKick, snare, hats, toms, arp)
const walka = stack(walkaLekka, battleLead, keys)
const bossWstep = stack(bossDrone, bossBass, bossKick, bossSnare)
const boss = stack(bossWstep, bossToms, bossLow, bossChoir)
const karczmaLekka = stack(tavernSqueeze, tavernLow, tavernBeat)
const karczma = stack(karczmaLekka, tavernFiddle)
const tajemnica = stack(mystPad, mystBells, mystDust)
const fanfara = stack(winBrass, winSynth, winPad, winLow, winDrums)

// kazda scena rozwija sie w petli
const sceny = {
  odpoczynek: arrange([8, odpoczynek], [8, stack(restPad, restSub)]),
  podroz: arrange([8, podrozLekka], [8, podroz], [8, stack(podroz, lead)], [8, podroz]),
  skradanie: arrange([8, skradanie], [8, stack(drone, heartbeat, ticks)]),
  walka: arrange([8, walkaLekka], [16, walka]),
  boss: arrange([4, bossWstep], [16, boss], [4, stack(bossWstep, bossChoir)]),
  karczma: arrange([16, karczma], [8, karczmaLekka]),
  tajemnica: arrange([8, tajemnica], [8, stack(mystPad, mystDust)]),
  // krotka fanfara, potem spokojne tlo
  zwyciestwo: arrange([4, fanfara], [28, odpoczynek]),
  // 96 taktow, 4:00, wszystko w 96 BPM
  calosc: arrange(
    [8, odpoczynek],
    [8, karczma],
    [8, podrozLekka],
    [8, stack(podroz, lead)],
    [8, tajemnica],
    [8, skradanie],
    [8, walkaLekka],
    [8, walka],
    [4, bossWstep],
    [8, boss],
    [4, fanfara],
    [8, stack(podroz, lead)],
    [8, odpoczynek]
  )
}

$: sceny[SCENA]
