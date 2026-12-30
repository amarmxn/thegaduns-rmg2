/* Stage: pemandangan Rolling Madness dilihat dari samping, isi gelombang musuh, barang, dan bos. */
'use strict';
/* ARAH: 1 = jagoan maju ke kanan, -1 = maju ke kiri. Bisa diganti pemain di menu; semua hitungan game memakai jarak maju, lalu dikali ARAH saat digambar. */
let ARAH = 1;
const STAGE = [
  { id: 'summa', n: 'Summa', k: 'Bulevar Gedebage, dari ruko sampai sawah', lagu: 'summa', zona: ['bulevar', 'bulevar', 'danau', 'kampung', 'sawah', 'gor', 'sawah'], panjang: 128, atas: '#1d9be6', bawah: '#c4eefb', cahaya: '#fff4dd', terang: 2.6, hemi: 1.9, malam: 0, matahari: .55, bos: 'satpam',
    cerita: [['jagoan', 'Semua sepatu roda di basecamp raib! Pasti ulah Geng Papan Hitam.']], temu: [['bos', 'Woi! Dilarang inline skate di kawasan ini!'], ['jagoan', 'Bapak lagi, Bapak lagi. Minggir, Pak.']], usai: [['bos', 'Ampun! Sepatunya dibawa ke parkiran TSM...']],
    G: [[13, ['preman', 'preman']], [31, ['preman', 'papan', 'preman']], [50, ['timpuk', 'preman', 'preman'], ['papan', 'papan']], [71, ['bodong', 'preman'], ['timpuk', 'preman']], [92, ['papan', 'papan', 'timpuk'], ['bodong', 'preman', 'preman']]], bahaya: 'motor', properti: 'sampah' },
  { id: 'tsm', n: 'Parkiran TSM', k: 'Gedung parkir malam hari, awas mobil lewat', lagu: 'tsm', zona: ['tsm3', 'tsm0', 'tsm1', 'tsm2', 'tsm4', 'tsm3', 'tsm4'], panjang: 134, atas: '#101a4a', bawah: '#3b4a9a', cahaya: '#c3ceff', terang: 1.9, hemi: 1.9, malam: 1, matahari: .62, bos: 'parkir',
    cerita: [['jagoan', 'Parkiran sepi begini kok banyak preman?']], temu: [['bos', 'Parkir dua ribu. Lewat sini, sepatu rodanya tinggalin.'], ['jagoan', 'Karcisnya mana, Mang?']], usai: [['bos', 'Mundur, mundur... Bosnya nunggu di Papuri!']],
    G: [[13, ['papan', 'preman', 'preman']], [32, ['timpuk', 'timpuk', 'papan'], ['preman', 'preman']], [53, ['bodong', 'papan', 'papan']], [74, ['preman', 'preman', 'preman', 'timpuk'], ['bodong', 'timpuk']], [97, ['papan', 'papan', 'papan'], ['bodong', 'bodong']]], bahaya: 'mobil', properti: 'kerucut' },
  { id: 'papuri', n: 'Papuri', k: 'Sarang Geng Papan Hitam di skatepark', lagu: 'papuri', zona: ['papuri0', 'papuri1', 'papuri2', 'papuri3', 'papuri4', 'papuri1', 'papuri0'], panjang: 140, dalam: 1, atas: '#d9c7a6', bawah: '#d9c7a6', cahaya: '#fff4dd', terang: 2.4, hemi: 2.0, malam: 0, matahari: -9, bos: 'bospapan',
    cerita: [['jagoan', 'Itu sepatu roda kita, dipajang di atas ramp!']], temu: [['bos', 'Skatepark ini cuma buat papan. Anak roda sebaris, pulang!'], ['jagoan', 'Tempat main mah buat semua, Jang. Sini maju.']], usai: [['bos', 'Oke, oke... besok kita main bareng aja, ya?']],
    G: [[13, ['papan', 'papan', 'timpuk']], [33, ['bodong', 'papan'], ['preman', 'preman', 'timpuk']], [55, ['papan', 'papan', 'papan', 'timpuk']], [77, ['bodong', 'bodong'], ['papan', 'papan', 'timpuk']], [100, ['preman', 'preman', 'papan', 'timpuk'], ['bodong', 'papan', 'papan', 'bodong']]], bahaya: 'skater', properti: 'kotak' },
];
const Latar = {
  g: null, simpan: {},
  // bangun satu potong lalu buang bagian yang menghalangi kamera (sisi dekat jalan)
  potong(nama) {
    const kunci = nama + ARAH; if (this.simpan[kunci]) return this.simpan[kunci]; const m = nama.match(/^([a-z]+)(\d?)$/), k = new Kit(); Dunia[m[1]](k, m[2] === '' ? 0 : +m[2]);
    const dekat = ARAH, q = new Kit(), P = k.p; for (let i = 0; i < P.length; i += 9) { let a = 1e9, y = -1e9, b = -1e9; for (let j = 0; j < 9; j += 3) { const x = P[i + j] * dekat; a = Math.min(a, x); b = Math.max(b, x); y = Math.max(y, P[i + j + 1]); } const kecil = a > 4.3 && Math.max(P[i], P[i + 3], P[i + 6]) - Math.min(P[i], P[i + 3], P[i + 6]) < 1.2 && Math.max(P[i + 2], P[i + 5], P[i + 8]) - Math.min(P[i + 2], P[i + 5], P[i + 8]) < 1.2; if (kecil || a > 4.3 && y > .3 || b > 9 && y > 3 && a > 0 || y > 12 && nama.startsWith('papuri') && b > 6) continue; const v = i / 3; for (let j = 0; j < 9; j++) { q.p.push(P[i + j]); q.n.push(k.n[i + j]); q.c.push(k.c[i + j]); } for (let j = 0; j < 6; j++) q.u.push(k.u[v * 2 + j]); for (let j = 0; j < 3; j++) q.g.push(k.g[v + j]); }
    return this.simpan[kunci] = q.build();
  },
  pasang(S) {
    if (this.g) scene.remove(this.g); for (const k in this.simpan) if (!S.zona.some(z => z + ARAH === k)) { this.simpan[k].dispose(); delete this.simpan[k]; } this.g = new THREE.Group(); S.zona.forEach((z, i) => { const m = new THREE.Mesh(this.potong(z), mat); m.rotation.y = -ARAH * Math.PI / 2; m.position.x = ARAH * ((i - 1) * CH + 4); this.g.add(m); });
    if (S.id === 'summa') for (const [n, x, z, y, s] of [['masjid', 60, -92, -1, 1.15], ['stadion', 168, -100, -2, 1.1]]) { if (!this[n]) { const k = new Kit(); Dunia[n](k); this[n] = k.build(); } const m = new THREE.Mesh(this[n], mat); m.position.set(ARAH * x, y, z); m.scale.setScalar(s); this.g.add(m); }
    scene.add(this.g);
  },
};
/* barang: makanan penambah darah dan properti yang bisa dihancurkan */
const BARANG = {
  batagor: { n: 'Batagor', hp: 25, f: k => { k.cyl(0, .06, 0, .36, .26, .08, '#f4f1e6', { n: 18 }); for (let i = 0; i < 5; i++) k.ball(Math.sin(i * 1.26) * .15, .17, Math.cos(i * 1.26) * .15, .1, i % 2 ? '#d9992f' : '#e8b45a', { n: 8, m: 6, sy: .8 }); k.ball(0, .24, 0, .12, '#7d4522', { sy: .5, n: 9, m: 6 }); } },
  cuanki: { n: 'Cuanki', hp: 50, f: k => { k.cyl(0, .16, 0, .36, .2, .28, '#2b6fd6', { n: 20 }); k.cyl(0, .29, 0, .33, .33, .03, '#e8b45a', { n: 20 }); for (let i = 0; i < 4; i++) k.ball(Math.sin(i * 1.57) * .16, .33, Math.cos(i * 1.57) * .16, .09, '#d8cdb4', { n: 9, m: 7 }); k.box(.05, .38, 0, .1, .03, .3, '#6fc04a'); } },
  eskopi: { n: 'Es kopi', power: 40, f: k => { k.cyl(0, .26, 0, .19, .14, .46, '#7d4522', { n: 16 }); k.cyl(0, .5, 0, .2, .2, .05, '#fff', { n: 16 }); k.cyl(.05, .66, 0, .02, .02, .4, '#2bb673', { rz: -.2, n: 6 }); k.cyl(0, .28, 0, .185, .165, .16, '#f4ead2', { n: 16 }); } },
  sampah: { pr: 1, hp: 14, r: .5, puing: ['#27a35a', '#1d6b3c', '#c8ccd4'], f: k => { k.cyl(0, .55, 0, .42, .34, 1.1, '#27a35a', { n: 16 }); k.cyl(0, 1.14, 0, .46, .46, .1, '#1d6b3c', { n: 16 }); k.ball(0, 1.18, 0, .3, '#1d6b3c', { sy: .5, n: 12, m: 6 }); for (const y of [.35, .75]) k.cyl(0, y, 0, .4 + y * .04, .39 + y * .04, .05, '#1d6b3c', { n: 16 }); } },
  kerucut: { pr: 1, hp: 8, r: .4, puing: ['#ff6a1f', '#fff'], f: k => { k.box(0, .04, 0, .7, .08, .7, '#23262e'); k.cyl(0, .56, 0, .05, .26, 1.0, '#ff6a1f', { n: 14, glow: .2 }); k.cyl(0, .6, 0, .13, .19, .2, '#fff', { n: 14, glow: .3 }); } },
  kotak: { pr: 1, hp: 16, r: .55, puing: ['#c98a4e', '#a86c36', '#e2b06a'], f: k => { k.rb(-.45, 0, .9, .85, .9, '#c98a4e', { b: .03 }); k.box(0, .43, .455, .16, .86, .01, '#e8d3a0'); k.dec('dilarang', .24, .5, .462, .3, .3); k.box(0, .86, 0, .16, .01, .9, '#e8d3a0'); } },
};
const GeoBarang = {}; const geoBarang = n => GeoBarang[n] || (GeoBarang[n] = (() => { const k = new Kit(); BARANG[n].f(k); return Garis.haluskan(k.build()); })());
