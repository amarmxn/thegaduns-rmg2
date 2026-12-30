/* Gerakan khas tiap jagoan: satu slide (dash), satu tendangan, dan beberapa kombo dengan urutan tombol sendiri.
   Nama slide diambil dari trik slide inline skate: powerslide, soul, parallel, acid, J-slide, magic, UFO, acid cross, fast slide. */
'use strict';
Object.assign(JURUS, {
  /* slide; pose dengan yaw menghadap kamera, jadi kaki kiri (a) yang di depan arah luncur */
  s_power: pose({ hx: -.55, hy: 0, hz: -.25, kx: .3, ky: -.5, ax: .15, az: -1.12, af: -.05, bx: 1.0, bz: .3, bf: -1.75, Lx: .4, Lz: -1.5, Lf: .3, Rx: .3, Rz: 1.3, Rf: .9 }),
  s_soul: pose({ hx: -.35, hy: .15, kx: .15, ky: 0, ax: 1.28, az: -.05, af: -.04, bx: .75, bz: .15, bf: -2.15, Lx: 1.5, Lz: -.3, Lf: .1, Rx: -.8, Rz: .5, Rf: .3 }),
  s_parallel: pose({ hx: -.45, hy: .1, hz: .42, kx: .2, ky: -.6, ax: .75, az: -.72, af: -1.0, bx: .75, bz: -.55, bf: -1.0, Lx: 1.3, Lz: -.9, Lf: .3, Rx: 1.3, Rz: .5, Rf: .4 }),
  s_acid: pose({ hx: .38, hy: -.2, kx: -.3, ky: .2, ax: 1.32, az: .3, af: -.04, bx: .7, bz: .25, bf: -2.0, Lx: 1.15, Lz: -.95, Lf: .55, Rx: .5, Rz: -.25, Rf: 1.55 }),
  s_j: pose({ hx: -.3, hy: -.15, hz: -.2, kx: .1, ky: -.6, ax: .1, az: -1.05, af: -.05, bx: .95, bz: -.5, bf: -1.5, Lx: 1.0, Lz: -1.35, Lf: .05, Rx: 2.6, Rz: .5, Rf: .9 }),
  s_magic: pose({ hx: -.4, hy: 0, kx: .2, ky: 0, ax: .7, az: -.85, af: -1.0, bx: .7, bz: .85, bf: -1.0, Lx: 1.2, Lz: -1.5, Lf: .5, Rx: 1.2, Rz: 1.5, Rf: .5 }),
  s_ufo: pose({ hx: -.12, hy: .95, kx: 0, ky: .2, ax: .95, az: .04, af: -1.55, bx: .95, bz: -.04, bf: -1.55, Lx: 1.35, Lz: -.35, Lf: .45, Rx: 1.35, Rz: .35, Rf: .45 }), // UFO: lutut rapat, kaki lebar, badan rendah, dada dan tangan ke arah luncur
  s_cross: pose({ hx: -.2, hy: -.3, hz: .2, kx: .05, ky: -.4, ax: .95, az: -.05, af: -1.8, bx: .85, bz: -.95, bf: -.05, Lx: .3, Lz: -1.4, Lf: .4, Rx: 1.8, Rz: -.4, Rf: 1.5 }),
  s_fast: pose({ hx: .25, hy: .2, kx: -.25, ky: 0, ax: .8, az: 0, af: -.03, bx: .25, bz: .15, bf: -2.2, Lx: -.8, Lz: -.4, Lf: 1.3, Rx: 1.2, Rz: .1, Rf: 1.4, bebas: 1 }),
  /* pukulan */
  tampar0: pose({ hy: -.7, Rx: 1.1, Rz: 1.4, Rf: .3 }), tampar: pose({ hx: -.2, hy: .8, ky: -.5, Rx: 1.45, Rz: -.5, Rf: .1, Lx: .2, Lz: -.8, ax: .8, af: -.8, bx: -.4 }),
  tamparki0: pose({ hy: .7, Lx: 1.1, Lz: -1.4, Lf: .3 }), tamparki: pose({ hx: -.2, hy: -.9, ky: .6, Lx: 1.45, Lz: .5, Lf: .1, Rx: .2, Rz: .8, ax: .8, af: -.8, bx: -.4 }),
  perut0: pose({ hx: -.35, hy: 0, Lx: -.3, Lz: -.9, Lf: .8, Rx: -.3, Rz: .9, Rf: .8, ax: .9, af: -1.4, bx: .2, bf: -1.2 }), perut: pose({ hx: .62, hy: 0, kx: -.5, ky: 0, Lx: -.7, Lz: -1.1, Lf: .5, Rx: -.7, Rz: 1.1, Rf: .5, ax: .5, af: -.3, bx: -.6, bf: -.1 }),
  kepala0: pose({ hx: .45, hy: 0, kx: .4, ky: 0, Lx: .8, Lz: -.9, Lf: .8, Rx: .5, Rz: .1, Rf: 1.6 }), kepala: pose({ hx: -1.05, hy: 0, kx: -.2, ky: 0, Lx: .6, Lz: -.9, Lf: .9, Rx: .2, Rz: .4, Rf: 1.4, ax: 1.0, af: -.9, bx: -.5, bf: -.4 }),
  gitar0: pose({ hy: -.6, hx: .15, Rx: 2.4, Rz: .9, Rf: .4, Lx: 1.0, Lz: -.9, Lf: .7 }), gitar: pose({ hx: -.35, hy: .5, ky: -.3, Rx: .5, Rz: -.4, Rf: .5, Lx: 1.3, Lz: -1.0, Lf: .5, ax: .9, af: -.8, bx: -.5 }),
  tusuk0: pose({ hy: -.85, Rx: .2, Rf: 2.3, Rz: .3, Lx: 1.4, Lf: .1 }), tusuk: pose({ hx: -.42, hy: 1.0, ky: -.8, Rx: 1.55, Rz: -.05, Rf: 0, Lx: -.7, Lz: -.4, Lf: .2, ax: 1.2, af: -1.2, bx: -.8, bf: -.05 }),
  cakar0: pose({ hx: .1, hy: -.4, Lx: 2.6, Lz: -.4, Lf: .8, Rx: 2.6, Rz: .5, Rf: .8 }), cakar: pose({ hx: -.55, hy: .3, Lx: .9, Lz: .25, Lf: .2, Rx: .9, Rz: -.3, Rf: .2, ax: 1.1, af: -1.1, bx: -.6, bf: -.2 }),
  telapak0: pose({ hy: 0, hx: .1, Lx: .6, Lf: 2.2, Rx: .6, Rf: 2.2 }), telapak: pose({ hx: -.4, hy: 0, ky: 0, Lx: 1.55, Lz: .12, Lf: .02, Rx: 1.55, Rz: -.12, Rf: .02, ax: 1.0, af: -1.0, bx: -.7, bf: -.1 }),
  cap0: pose({ hx: .3, hy: -.4, Rx: 2.95, Rz: .2, Rf: .5, Lx: 1.2, Lf: .4 }), cap: pose({ hx: -.75, hy: .5, Rx: 1.0, Rz: -.1, Rf: .05, Lx: .3, Lz: -.8, ax: 1.2, af: -1.3, bx: -.3, bf: -.8 }),
  tamparbalik: pose({ hx: .05, hy: -.5, ky: .3, Rx: 1.5, Rz: 1.2, Rf: .1, Lx: .3, Lf: 1.5 }),
  /* tendangan, kaki kanan (b) */
  jejak: pose({ hx: .3, hy: 0, kx: -.25, ky: 0, bx: 1.5, bf: -.02, bz: 0, ax: .15, af: -.45, Lx: .6, Lz: -1.0, Lf: .8, Rx: .5, Rz: 1.0, Rf: .8, bebas: 1 }),
  kapak0: pose({ hx: .35, hy: .1, kx: -.2, bx: 2.65, bf: -.03, ax: -.1, af: -.05, Lx: .3, Lz: -.9, Lf: .4, Rx: -.6, Rz: .6, bebas: 1 }), kapak: pose({ hx: -.35, hy: .1, bx: 1.05, bf: -.02, ax: .3, af: -.7, Lx: .2, Lz: -1.1, Rx: -.5, Rz: .8, bebas: 1 }),
  depak0: pose({ hx: -.4, hy: .1, bx: 1.2, bf: -1.9, ax: .3, af: -.5, bebas: 1 }), depak: pose({ hx: -1.15, hy: .1, kx: .4, ky: -.4, bx: -1.45, bf: -.04, bz: .05, ax: .55, af: -.35, Lx: .9, Lf: .8, Rx: .6, Rf: 1.2, bebas: 1 }),
  lutut0: pose({ hx: -.4, bx: -.5, bf: -1.4, ax: .8, af: -1.4 }), lutut: pose({ hx: .1, hy: .3, bx: 2.0, bf: -2.3, ax: -.15, af: -.15, Lx: 2.3, Lz: -.2, Lf: .9, Rx: -.4, Rf: 1.4, bebas: 1 }),
  gasing: pose({ hx: .12, hy: 0, hz: -.3, kx: 0, ky: 0, bx: .35, bz: 1.5, bf: -.03, ax: .05, af: -.12, Lx: 2.7, Lz: -.45, Lf: .4, Rx: 2.7, Rz: .45, Rf: .4, bebas: 1 }),
  gunting: pose({ hx: .05, hy: .3, bx: 1.6, bf: -.03, ax: -1.05, af: -.2, Lx: 1.2, Lz: -1.0, Lf: .3, Rx: -.6, Rz: 1.0, Rf: .3, bebas: 3 }), gunting2: pose({ hx: .1, hy: -.3, ax: 1.6, af: -.03, bx: -1.05, bf: -.2, Lx: -.6, Lz: -1.0, Lf: .3, Rx: 1.2, Rz: 1.0, Rf: .3, bebas: 3 }),
  samping: pose({ hx: .1, hy: 0, hz: -.75, kx: 0, ky: -.6, az: -1.5, ax: .1, af: -.03, bx: .1, bz: .35, bf: -.3, Lx: .3, Lz: -.8, Lf: 1.2, Rx: .8, Rz: .3, Rf: 1.6 }),
  bola0: pose({ hx: -.2, hy: -.6, bx: -1.15, bf: -1.3, ax: .5, af: -.7, Lx: 1.2, Lz: -.8, Lf: .3, Rx: -.6, Rz: .6, bebas: 1 }), duduk: pose({ hx: -.1, hy: 0, kx: .3, ky: 0, ax: 1.5, az: -.35, af: -.4, bx: 1.5, bz: .35, bf: -.4, Lx: 1.0, Lz: -1.3, Lf: .4, Rx: 1.0, Rz: 1.3, Rf: .4, bebas: 3 }),
  gulung: pose({ hx: -.9, kx: -.3, ky: 0, hy: 0, ax: 1.9, af: -2.2, bx: 1.9, bf: -2.2, Lx: 1.3, Lf: 1.3, Rx: 1.3, Rf: 1.3, bebas: 3 }),
});
Object.assign(SENJATA, { bola: k => { k.ball(0, 0, 0, .24, '#fff', { n: 16, m: 12 }); for (let i = 0; i < 7; i++) { const a = i * 2.4, y = 1 - i / 3, r = Math.sqrt(Math.max(0, 1 - y * y)); k.ball(Math.cos(a) * r * .19, y * .19, Math.sin(a) * r * .19, .075, '#1f4fd6', { n: 7, m: 5 }); } } });
/* bikin serangan: d lama, k1..k2 saat kena, x jangkauan, dmg, dorong, naik, maju, pose ancang-ancang dan pose kena.
   Tambahan: yaw badan menghadap kamera, putar n kali, jungkir n salto, loncat, ulang jeda pukulan beruntun, serong meliuk, ef efek, getar gempa, bola tendang bola */
const G = (d, k1, k2, x, dmg, dorong, naik, maju, a, b, o = {}) => Object.assign({ d, k: [k1, k2], x, dmg, dorong, naik, maju, F: [[0, a], [k1 * .8, a], [k1, b], [Math.min(d - .06, k2 + .03), b], [d, 'kuda']], berat: naik ? 1 : 0 }, o);
const S = (p, d, x, dmg, dorong, naik, maju, o = {}) => Object.assign({ d, k: [.05, d - .1], x, dmg, dorong, naik, maju, F: [[0, p], [d - .1, p], [d, 'kuda']], berat: 1, roda: 1, slide: 1, yaw: 0 }, o);
/* s slide, t tendangan (nama), M gerakan milik jagoan, K kombo: [nama, urutan tombol, gerakan]. P pukul, T tendang, S slide */
const GERAK = {
  bulluk: { s: 'POWERSLIDE BADAG', t: 'TENDANG BADAG', M: {
    S: S('s_power', .7, 1.45, 1.9, 7, 5.5, 6.4, { yaw: 1.2, ef: 'debu', getar: .12 }), p1: G(.32, .1, .19, 1.4, 1.2, 2, 0, 1.6, 'tampar0', 'tampar'), p2: G(.32, .1, .19, 1.4, 1.2, 2, 0, 1.6, 'tamparki0', 'tamparki'), p3: G(.6, .18, .34, 1.35, 2.7, 8, 5, 4.2, 'perut0', 'perut', { ef: 'debu' }),
    t1: G(.56, .2, .32, 1.6, 2.4, 8, 3.4, 1.8, 'tendang0', 'jejak', { roda: 1, ef: 'debu' }), t2: G(.85, .42, .62, 1.7, 2.6, 5, 7, 2.2, 'gulung', 'duduk', { loncat: 6.2, belakang: 1, getar: .3, ef: 'debu' }), pt: G(.8, .32, .46, 1.8, 2.7, 6, 6, 1.4, 'hantam0', 'hantam', { belakang: 1, getar: .28 }) },
    K: [['SERUDUK BUNCIT', 'PPP', 'p1 p2 p3'], ['GEDEBUK KASUR', 'PT', 'p1 pt'], ['DUDUK LESEHAN', 'TT', 't1 t2'], ['POWER BUNCIT', 'SP', 'S p3']] },
  faris: { s: 'SOUL SLIDE JANGKUNG', t: 'KAKI TIANG', M: {
    S: S('s_soul', .72, 1.95, 1.5, 3, 5.5, 6.6, { ef: 'debu' }), p1: G(.28, .08, .16, 1.55, 1, 1.6, 0, 1.4, 'jab0', 'jab'), p2: G(.3, .09, .18, 1.65, 1.1, 1.8, 0, 1.6, 'silang0', 'silang'), p3: G(.36, .11, .2, 1.6, 1.3, 2, 0, 1.8, 'cap0', 'cap'), p4: G(.55, .16, .3, 1.6, 2.5, 3, 9.2, 2, 'atas0', 'atas'),
    t1: G(.58, .24, .36, 1.95, 2.1, 3, 2.8, 1.2, 'kapak0', 'kapak', { roda: 1, getar: .1 }), t2: G(.5, .16, .28, 2.05, 1.8, 2.4, 0, 1.8, 'tendang0', 'jejak', { roda: 1 }), t3: G(.62, .12, .44, 2.05, 2.5, 7, 5.5, 2, 'sapu0', 'sapu', { roda: 1, putar: 1, belakang: 1 }), pt: G(.75, .1, .6, 2, .95, 3, 4, 1.8, 'sapu0', 'sapu', { roda: 1, putar: 2, belakang: 1, ulang: .24 }) },
    K: [['UPPERCUT MENARA', 'PPPP', 'p1 p2 p3 p4'], ['KIPAS ANGIN', 'PPT', 'p1 p2 pt'], ['LANGKAH RAKSASA', 'TTT', 't1 t2 t3'], ['SOUL KAPAK', 'ST', 'S t1']] },
  rt: { s: 'PARALLEL KORSLET', t: 'TENDANG SETRUM', M: {
    S: S('s_parallel', .62, 1.4, .62, 2.6, 3.6, 7.2, { yaw: 1.2, ulang: .16, ef: 'listrik' }), p1: G(.24, .07, .14, 1.35, .95, 1.5, 0, 1.5, 'jab0', 'jab'), p2: G(.26, .08, .16, 1.4, 1.1, 1.7, 0, 1.8, 'silang0', 'silang'), p3: G(.28, .08, .17, 1.3, 1.2, 1.8, 0, 2, 'siku0', 'siku'), p4: G(.5, .14, .32, 1.55, 1.1, 4, 6.5, 2.2, 'telapak0', 'telapak', { ulang: .09, ef: 'listrik' }),
    t1: G(.46, .13, .3, 1.7, 1, 4.5, 2.6, 1.8, 'tendang0', 'tendang', { roda: 1, ulang: .1, ef: 'listrik' }), t2: G(.55, .13, .32, 1.45, 2.4, 4, 7.6, 4, 'lutut0', 'lutut', { loncat: 5.4, ef: 'listrik' }), r1: G(.3, .1, .18, 1.55, 1.1, 1.4, 0, 1.6, 'sapu0', 'jejak', { roda: 1 }), r2: G(.28, .08, .16, 1.4, 1.2, 1.6, 0, 1.8, 'siku0', 'siku'), r3: G(.62, .12, .46, 1.8, 1.2, 5, 5.4, 2, 'sapu0', 'gasing', { roda: 1, putar: 1.5, belakang: 1, ulang: .18, ef: 'listrik' }) },
    K: [['NAIK DAYA', 'PPPP', 'p1 p2 p3 p4'], ['RONDA MALAM', 'PTPT', 'p1 r1 r2 r3'], ['LUTUT JEGLEK', 'TT', 't1 t2'], ['KORSLET TOTAL', 'SP', 'S p4']] },
  tyo: { s: 'ACID SLIDE METAL', t: 'TENDANG DISTORSI', M: {
    S: S('s_acid', .7, 1.65, 1.55, 4, 6, 6.4, { yaw: .45, ef: 'angin' }), p1: G(.3, .1, .18, 1.4, 1.1, 1.8, 0, 1.6, 'gitar0', 'gitar'), p2: G(.32, .1, .19, 1.3, 1.3, 1.6, 0, 2, 'kepala0', 'kepala'), p3: G(.78, .12, .58, 1.4, 1.05, 3.4, 5, 2.2, 'kepala0', 'kepala', { angguk: 3, ulang: .19 }),
    t1: G(.5, .16, .3, 1.75, 2.1, 5.5, 3.4, 1.8, 'sapu0', 'tendang', { roda: 1, ef: 'angin' }), t2: G(.8, .1, .62, 1.75, .9, 1, 7, 1, 'sapu0', 'gasing', { roda: 1, putar: 3, belakang: 1, ulang: .17, loncat: 5.2, ef: 'puting' }), pt: G(.62, .2, .36, 1.9, 2.6, 7.5, 5, 2, 'gitar0', 'ayunsamping', { putar: 1, belakang: 1, ef: 'angin' }), tp: G(.6, .16, .36, 1.75, 2.6, 4, 8.6, 1.8, 'atas0', 'atas', { belakang: 1, z: 1.1, kapar: 1, ef: 'puting' }) },
    K: [['HEADBANG', 'PPP', 'p1 p2 p3'], ['SOLO GITAR', 'PPT', 'p1 p2 pt'], ['TENDANG PUYUH', 'TT', 't1 t2'], ['ENCORE', 'TTP', 't1 t2 tp']] },
  dosen: { s: 'J-SLIDE JELUJUR', t: 'TENDANG TUSUK JARUM', M: {
    S: S('s_j', .78, 1.4, .72, 1.6, 3.4, 5.8, { yaw: 1.2, serong: 1, ulang: .2, z: 1.0, ef: 'benang' }), p1: G(.28, .08, .16, 1.65, .95, 1.4, 0, 1.4, 'tusuk0', 'tusuk'), p2: G(.26, .08, .16, 1.65, 1, 1.4, 0, 1.4, 'jab0', 'jab'), p3: G(.28, .08, .16, 1.7, 1.15, 1.6, 0, 1.6, 'tusuk0', 'tusuk'), p4: G(.72, .14, .54, 1.75, .62, 1.6, 0, 1.6, 'tusuk0', 'tusuk', { cepat: 1, ulang: .1, ef: 'benang', akhir: [6, 5] }),
    t1: G(.56, .1, .4, 1.8, .85, 1.4, 0, 1.6, 'tendang0', 'jejak', { roda: 1, cepat: 1, ulang: .13, ef: 'benang', akhir: [5, 3] }), t2: G(.42, .13, .25, 1.75, 1.5, 1.8, 0, 2, 'sapu0', 'tendang', { roda: 1 }), t3: G(.62, .12, .42, 1.7, 1.4, 5, 5.6, 1.8, 'gunting', 'gunting2', { roda: 1, belakang: 1, loncat: 5.6, ulang: .16 }), pt: G(.4, .13, .24, 1.6, 1.5, -1.6, 0, .6, 'jejak', 'sapu0', { roda: 1, ef: 'benang' }), pp: G(.52, .15, .28, 1.75, 2.6, 6.5, 5, 2.6, 'tusuk0', 'tusuk', { ef: 'benang' }) },
    K: [['REVISI TOTAL', 'PPPP', 'p1 p2 p3 p4'], ['TARIK BENANG', 'PTP', 'p1 pt pp'], ['GUNTING KAIN', 'TTT', 't1 t2 t3'], ['JELUJUR TUSUK', 'SP', 'S pp']] },
  jp: { s: 'MAGIC SLIDE', t: 'TENDANG GASING', M: {
    S: S('s_magic', .74, 1.5, .8, 3, 4.6, 6.2, { putar: 2, belakang: 1, ulang: .2, ef: 'pusar' }), p1: G(.25, .07, .15, 1.35, .95, 1.5, 0, 1.6, 'jab0', 'jab'), p2: G(.32, .1, .22, 1.4, 1.15, 1.6, 0, 1.8, 'silang0', 'tamparbalik', { putar: 1, belakang: 1 }), p3: G(.3, .09, .18, 1.4, 1.3, 1.8, 0, 2, 'cakar0', 'cakar'), p4: G(.55, .14, .36, 1.5, 1.35, 5, 5.6, 2.8, 'cakar0', 'cakar', { ulang: .12, ef: 'cakar' }),
    t1: G(.55, .1, .4, 1.7, 1.1, 3, 3.4, 1.8, 'gasing', 'gasing', { roda: 1, putar: 1.5, belakang: 1, ulang: .16 }), t2: G(.45, .1, .32, 1.7, 1.6, 2, 0, 2, 'sapu0', 'sapu', { roda: 1, putar: -1, belakang: 1 }), t3: G(.85, .1, .68, 1.75, .95, 2.2, 6.6, 2, 'gasing', 'gasing', { roda: 1, putar: 4, belakang: 1, ulang: .15, loncat: 5.8, ef: 'pusar' }), pt: G(.6, .1, .44, 1.75, 1.3, 5.5, 4.6, 2.2, 'sapu0', 'gasing', { roda: 1, putar: 2, belakang: 1, ulang: .19, ef: 'pusar' }) },
    K: [['CAKAR MAUNG', 'PPPP', 'p1 p2 p3 p4'], ['PUSARAN CIWASTRA', 'PPT', 'p1 p2 pt'], ['GASING NAIK', 'TTT', 't1 t2 t3'], ['MAGIC CAKAR', 'SP', 'S p4']] },
  hacker: { s: 'UFO SLIDE', t: 'TENDANG BACKSPACE', M: {
    S: S('s_ufo', .64, 1.5, 1.5, 4.5, 5, 7, { yaw: 1.2, lipat: 1.05, ef: 'hijau' }), p1: G(.22, .06, .13, 1.35, .75, 1, 0, 1.2, 'jab0', 'jab'), p2: G(.22, .06, .13, 1.35, .75, 1, 0, 1.2, 'silang0', 'silang'), p3: G(.22, .06, .13, 1.35, .8, 1, 0, 1.2, 'jab0', 'jab'), p4: G(.22, .06, .13, 1.4, .85, 1, 0, 1.4, 'silang0', 'silang'), p5: G(.55, .16, .3, 1.7, 2.6, 8, 4.8, 2.2, 'telapak0', 'telapak', { ef: 'hijau' }),
    t1: G(.5, .16, .29, 1.8, 2.1, 6, 3.4, 1.4, 'depak0', 'depak', { roda: 1, balik: 1 }), t2: G(.3, .09, .18, 1.4, 1.2, 1.2, 0, 2, 'siku0', 'siku'), t3: G(.78, .1, .4, 1.55, 2.6, 3, 8, .8, 'lutut0', 'terjang', { roda: 1, jungkir: 1, loncat: 7, ef: 'hijau' }), pt: G(.34, .1, .2, 1.7, 1.2, 1.2, 0, 1.6, 'tendang0', 'jejak', { roda: 1 }), pt2: G(.6, .12, .44, 1.75, 2.5, 7, 5, 1.8, 'sapu0', 'sapu', { roda: 1, putar: 1, belakang: 1, ef: 'hijau' }) },
    K: [['COPY PASTE', 'PPPPP', 'p1 p2 p3 p4 p5'], ['CTRL ALT DEL', 'PPTT', 'p1 p2 pt pt2'], ['CTRL Z', 'TPT', 't1 t2 t3'], ['ENTER ENTER', 'SP', 'S p5']] },
  auditor: { s: 'ACID CROSS PEDAS', t: 'TENDANG TEMUAN', M: {
    S: S('s_cross', .7, 1.45, .75, 2.4, 4.6, 6.6, { yaw: 1.0, ulang: .19, ef: 'api' }), p1: G(.26, .08, .15, 1.4, 1, 1.5, 0, 1.6, 'jab0', 'jab'), p2: G(.3, .09, .18, 1.35, 1.2, 1.7, 0, 1.8, 'siku0', 'siku'), p3: G(.32, .1, .2, 1.45, 1.3, 1.7, 0, 2, 'tamparki0', 'tamparki'), p4: G(.62, .22, .36, 1.6, 2.9, 4.5, 4.6, 2, 'cap0', 'cap', { getar: .2, ef: 'api' }),
    t1: G(.5, .16, .3, 1.8, 2, 5.5, 3.4, 1.6, 'tendang0', 'samping', { roda: 1, yaw: 1.2, ef: 'api' }), t2: G(.55, .1, .4, 1.8, 1.5, 1.6, 0, 1.6, 'sapu0', 'gasing', { roda: 1, putar: 1, belakang: 1, ef: 'api' }), tp: G(.6, .18, .34, 1.5, 2.6, 3.4, 8.4, 2.2, 'atas0', 'atas', { ef: 'api' }), pt: G(.66, .12, .46, 1.75, 1.35, 5, 5, 3, 'gunting', 'gunting2', { roda: 1, loncat: 5, ulang: .17, ef: 'api' }) },
    K: [['CAP MERAH', 'PPPP', 'p1 p2 p3 p4'], ['SIDAK DADAKAN', 'PPPT', 'p1 p2 p3 pt'], ['SAMBAL NAIK', 'TTP', 't1 t2 tp'], ['ACID CAP', 'SP', 'S p4']] },
  opik: { s: 'FAST SLIDE', t: 'TENDANG PENALTI', M: {
    S: S('s_fast', .5, 1.4, 1.35, 7, 4.2, 8.4, { ef: 'biru' }), p1: G(.19, .05, .11, 1.3, .8, 1, 0, 1.5, 'jab0', 'jab'), p2: G(.19, .05, .11, 1.35, .8, 1, 0, 1.5, 'silang0', 'silang'), p3: G(.2, .05, .12, 1.3, .9, 1, 0, 1.6, 'siku0', 'siku'), p4: G(.2, .05, .12, 1.35, .9, 1, 0, 1.6, 'silang0', 'silang'), p5: G(.5, .12, .32, 1.5, 1.35, 5, 6, 3.4, 'atas0', 'atas', { ulang: .11, ef: 'biru' }),
    t1: G(.5, .17, .28, 1.65, 1.5, 5, 3, 1.2, 'bola0', 'tendang', { roda: 1, bola: 1 }), t2: G(.82, .12, .46, 1.6, 2.4, 6, 6, 1, 'gulung', 'terjang', { roda: 1, jungkir: 1, loncat: 7.4, bola: 2, ef: 'biru' }), r1: G(.28, .09, .17, 1.6, 1.1, 1.1, 0, 1.8, 'tendang0', 'jejak', { roda: 1 }), r2: G(.2, .05, .12, 1.4, 1, 1, 0, 1.6, 'silang0', 'silang'), r3: G(.55, .1, .38, 1.75, 2.5, 7, 5, 2.4, 'sapu0', 'sapu', { roda: 1, putar: 1, belakang: 1, bola: 1, ef: 'biru' }) },
    K: [['LEMBUR', 'PPPPP', 'p1 p2 p3 p4 p5'], ['UMPAN SATU DUA', 'PTPT', 'p1 r1 r2 r3'], ['SALTO TRIBUN', 'TT', 't1 t2'], ['FAST LEMBUR', 'SP', 'S p5']] },
};
/* ubah daftar kombo jadi peta urutan tombol, contoh W.PPT = 'bulluk.pt' */
for (const id in GERAK) { const g = GERAK[id]; g.W = {}; for (const n in g.M) SERANGAN[id + '.' + n] = g.M[n];
  const pasang = (h, m, n) => { if (g.W[h] && g.W[h].m !== id + '.' + m) throw Error('Kombo bentrok ' + id + ' ' + h); if (!g.M[m]) throw Error('Gerakan hilang ' + id + ' ' + m); g.W[h] = { m: id + '.' + m, n: n || g.W[h] && g.W[h].n }; };
  pasang('S', 'S'); pasang('P', 'p1'); pasang('T', 't1'); for (const [nama, urut, L] of g.K) L.split(' ').forEach((m, i, a) => pasang(urut.slice(0, i + 1), m, i === a.length - 1 ? nama : '')); }
