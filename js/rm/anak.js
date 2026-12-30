/* Orang-orang di jalan: anak skate Papuri (Anak) dan pemotor Summa (Pemotor).
   Anak skate Papuri: tiap kali game dibuka, serombongan anak baru diacak (rambut, baju, celana, papan, gaya).
   Proporsinya mengikuti jagoan di pemain.js: jagoan sekitar 2,3 satuan, anak skate sekitar 1,9 di atas papan. */
'use strict';
const RAMBUT = ['mohawk', 'kribo', 'gondrong', 'kuncir', 'jabrik', 'mangkok', 'topi', 'topibalik', 'kupluk', 'helm', 'hijab', 'kepang', 'ember', 'belahpinggir'];
const ATASAN = ['kaus', 'hoodie', 'flanel', 'belang', 'basket', 'kaus', 'panjang'], BAWAHAN = ['pendek', 'gombrong', 'jogger', 'pendek', 'jin'], POSE = ['imbang', 'santai', 'dorong', 'raih', 'jongkok', 'dada'];
const WARNA_ANAK = ['#e5322d', '#2b6fd6', '#ffd21f', '#2bb673', '#f04a8a', '#ff7a2a', '#7b3fc4', '#35c8f0', '#f4f1e6', '#23262e'], KULIT = ['#d8a77c', '#c99468', '#b07a52', '#8f5f3e', '#e3b68f'];
const acak = a => { a = a.slice(); for (let i = a.length; --i > 0;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const beda = (...x) => { let c; do c = pick(WARNA_ANAK); while (x.includes(c)); return c; };

const Anak = {
  // daftar ciri; rambut dan pose dibagi dari tumpukan yang dikocok supaya tidak ada yang kembar
  daftar(n) { const r = acak(RAMBUT), p = acak([...POSE, ...POSE, ...POSE]), a = acak([...ATASAN, ...ATASAN]); return Array.from({ length: n }, (_, i) => this.baru(r[i % r.length], p[i % p.length], a[i % a.length])); },
  baru(rambut, pose, atasan) {
    const baju = beda(), celana = pick(['#2f4f86', '#23262e', '#6b6248', '#8a6a45', '#5c646e', beda(baju)]);
    const sisi = pick([-1, 1]); return { sisi, rambut, pose, atasan, baju, baju2: beda(baju, celana), celana, bawahan: pick(BAWAHAN), kulit: pick(KULIT), warnaRambut: pick(['#17120f', '#17120f', '#2a1a12', '#5a3420', '#e0b65a', '#f04a8a', '#35c8f0']), topi: beda(baju), sepatu: pick(['#e5322d', '#23262e', '#f4f1e6', '#2b6fd6', '#ffd21f']), papan: beda(), roda: pick(['#ffd21f', '#f4f1e6', '#2bb673', '#f04a8a']), pelindung: rambut === 'helm' || Math.random() < .25, kacamata: Math.random() < .2, plester: Math.random() < .25, gambar: pick(sisi < 0 ? ['lambang', 'pusaran'] : ['lambang', 'pusaran', 'graf0', 'graf1', 'graf2']) /* gambar bertulisan tidak boleh ikut dicerminkan */, tinggi: rnd(.94, 1.05), lebar: rnd(.92, 1.14) };
  },
  ruas(k, a, b, w, d, c, o = {}) { // balok dari titik a ke titik b
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), l = A.distanceTo(B), G = new THREE.BoxGeometry(w, l + (o.lebih || 0), d); G.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())); const m = A.add(B).multiplyScalar(.5); k.add(G, c, { x: m.x, y: m.y, z: m.z, tile: o.tile });
  },
  // tempelkan kit lain: s = skala, ry = putaran, lalu geser
  tempel(k, q, o) { const M = new THREE.Matrix4().compose(new THREE.Vector3(o.x || 0, o.y || 0, o.z || 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), new THREE.Vector3(o.sx || 1, o.s || 1, o.sx || 1)), N = new THREE.Matrix3().getNormalMatrix(M), v = new THREE.Vector3(); for (let i = 0; i < q.p.length; i += 3) { v.set(q.p[i], q.p[i + 1], q.p[i + 2]).applyMatrix4(M); k.p.push(v.x, v.y, v.z); v.set(q.n[i], q.n[i + 1], q.n[i + 2]).applyMatrix3(N).normalize(); k.n.push(v.x, v.y, v.z); } for (const s of ['c', 'u', 'g']) for (let i = 0; i < q[s].length; i++) k[s].push(q[s][i]); },
  kepala(k, C) { // menghadap -z, dagu di y 0
    const S = C.kulit, R = C.warnaRambut, W = C.topi, dasar = (sy = .88) => { k.ball(0, .315, .045, .243, R, { sy, n: 14, m: 9 }); k.ball(0, .2, .075, .215, R, { n: 12, m: 8 }); };
    k.ball(0, .235, 0, .235, S, { sx: .95, sy: 1.08, n: 16, m: 12 }); k.cyl(0, 0, .01, .08, .09, .16, S);
    for (const s of [-1, 1]) { if (C.rambut !== 'hijab') k.ball(s * .222, .215, 0, .052, S, { n: 8, m: 6 }); if (C.imut) { /* anak kecil: mata besar berbinar, alis tipis, pipi merona */ k.ball(s * .096, .235, -.2, .075, '#fff', { sx: .85, sy: 1.15, sz: .5, n: 14, m: 10 }); k.ball(s * .092, .23, -.226, .058, '#3a1d12', { sx: .85, sy: 1.18, sz: .38, n: 12, m: 9 }); k.ball(s * .092 - .018, .262, -.249, .02, '#fff', { n: 7, m: 5 }); k.ball(s * .092 + .018, .205, -.246, .01, '#fff', { n: 6, m: 4 }); k.box(s * .096, .352, -.198, .07, .012, .02, '#3a2418', { rz: -s * .12 }); k.ball(s * .15, .15, -.168, .036, '#ff9f9a', { sy: .6, sz: .4, n: 8, m: 6 }); k.box(s * .022, .108, -.217, .034, .012, .014, '#a3423c', { rz: s * .55 }); }
      else { k.ball(s * .088, .255, -.206, .058, '#fff', { sx: .9, sy: 1.12, sz: .55, n: 12, m: 9 }); k.ball(s * .086, .252, -.229, .04, '#2a1710', { sx: .85, sy: 1.15, sz: .4, n: 10, m: 8 }); k.ball(s * .086 - .012, .272, -.246, .012, '#fff', { n: 6, m: 5 }); k.box(s * .09, .318, -.222, .11, .014, .024, '#17120f', { rz: -s * .08 }); k.box(s * .09, .356, -.206, .1, .017, .024, C.rambut === 'hijab' ? '#17120f' : R, { rz: -s * .1 }); k.box(s * .04, .104, -.215, .05, .013, .016, '#8a3a30', { rz: s * .5 }); }
      if (C.kacamata) { k.add(new THREE.TorusGeometry(.066, .012, 5, 14), '#17181c', { x: s * .088, y: .255, z: -.262 }); k.box(s * .2, .262, -.13, .02, .02, .26, '#17181c'); } }
    if (!C.imut) k.box(0, .092, -.222, .045, .013, .018, '#8a3a30'); k.ball(0, C.imut ? .168 : .185, C.imut ? -.234 : -.236, C.imut ? .02 : .028, S, { n: 8, m: 6 }); if (C.kacamata) k.box(0, .262, -.268, .05, .016, .016, '#17181c'); if (C.plester) k.box(.115, .165, -.203, .09, .03, .02, '#f3dfb0', { rz: .5, ry: -.45 });
    const poni = (n, y, r) => { for (let i = 0; i < n; i++) { const x = (i / (n - 1) - .5) * .34; k.ball(x, y - Math.abs(x) * .12, -.185 + x * x * .9, r, R, { n: 7, m: 5 }); } };
    switch (C.rambut) {
      case 'mohawk': for (let i = 0; i < 7; i++) { const a = -.75 + i * .4; k.add(new THREE.ConeGeometry(.062, .25 - Math.abs(i - 2.5) * .018, 5), R, { x: 0, y: .27 + Math.cos(a) * .3, z: .02 + Math.sin(a) * .28, rx: a }); } for (const s of [-1, 1]) k.ball(s * .035, .315, .045, .222, '#3a2c24', { n: 12, m: 8 }); break;
      case 'kribo': for (let i = 0; i < 26; i++) { const y = 1 - i / 25 * 1.25, q = i * 2.4, e = Math.sqrt(Math.max(0, 1 - y * y)); if (Math.cos(q) * e < -.55 && y < .45) continue; k.ball(Math.sin(q) * e * .27, .36 + y * .25, .05 + Math.cos(q) * e * .25, .115, R, { n: 7, m: 5 }); } break;
      case 'gondrong': dasar(); poni(5, .43, .068); for (const s of [-1, 1]) this.ruas(k, [s * .2, .36, .02], [s * .215, -.12, .05], .075, .2, R); k.box(0, .1, .16, .38, .56, .12, R); break;
      case 'kuncir': dasar(); poni(4, .44, .07); k.cyl(0, .44, .27, .05, .05, .06, C.baju2, { rx: 1.2 }); this.ruas(k, [0, .45, .28], [0, .16, .44], .12, .12, R); this.ruas(k, [0, .18, .43], [0, -.06, .4], .09, .09, R); break;
      case 'jabrik': dasar(.8); for (let i = 0; i < 15; i++) { const q = i * 2.4, e = Math.sqrt(i / 15) * .2, x = Math.sin(q) * e, z = Math.cos(q) * e; k.add(new THREE.ConeGeometry(.065, .2, 5), R, { x: x * 1.05, y: .54 - e * .65, z: .02 + z * 1.05, rx: z * 4, rz: -x * 4 }); } break;
      case 'mangkok': k.ball(0, .315, .03, .262, R, { sy: .92, n: 16, m: 10 }); k.cyl(0, .315, .02, .264, .27, .13, R, { n: 18 }); k.cyl(0, .315, -.012, .235, .235, .1, R, { n: 18 }); break;
      case 'topi': dasar(.8); k.ball(0, .345, .02, .256, W, { sy: .92, n: 16, m: 9 }); k.cyl(0, .35, .02, .262, .264, .07, W, { n: 18 }); k.box(0, .345, -.32, .32, .028, .24, C.baju2, { rx: -.1 }); k.ball(0, .585, .02, .026, C.baju2, { n: 6, m: 4 }); break;
      case 'topibalik': dasar(.8); k.ball(0, .345, .02, .256, W, { sy: .92, n: 16, m: 9 }); k.cyl(0, .35, .02, .262, .264, .07, W, { n: 18 }); k.box(0, .33, .33, .3, .028, .22, C.baju2, { rx: .2 }); k.box(0, .37, -.235, .16, .05, .03, S); poni(3, .355, .038); break;
      case 'kupluk': dasar(.8); k.ball(0, .375, .02, .262, W, { sy: 1, n: 16, m: 9 }); k.cyl(0, .355, .015, .272, .276, .11, C.baju2, { n: 18 }); k.ball(0, .66, .03, .06, C.baju2, { n: 8, m: 6 }); poni(4, .31, .034); break;
      case 'helm': dasar(.8); k.ball(0, .35, .02, .285, W, { sy: .92, n: 16, m: 9 }); k.cyl(0, .33, .02, .287, .287, .06, '#23262e', { n: 18 }); for (const x of [-.12, 0, .12]) for (const z of [-.06, .1]) k.box(x, .595 - Math.abs(x) * .35, z, .035, .03, .1, '#23262e'); for (const s of [-1, 1]) this.ruas(k, [s * .235, .3, -.01], [s * .07, .0, -.13], .025, .015, '#23262e'); break;
      case 'hijab': k.ball(0, .27, .045, .268, W, { sy: 1.08, n: 16, m: 10 }); k.add(new THREE.TorusGeometry(.205, .052, 7, 20), W, { x: 0, y: .235, z: -.105, sy: 1.12 }); k.cyl(0, -.05, .01, .17, .3, .22, W, { n: 14 }); k.ball(0, -.06, -.12, .15, W, { sy: .7, n: 10, m: 7 }); break;
      case 'kepang': dasar(); poni(5, .44, .066); for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) k.ball(s * (.225 + i * .012), .17 - i * .085, .03 - i * .01, .056 - i * .004, R, { n: 7, m: 5 }); k.ball(s * .285, -.26, -.02, .045, C.baju2, { n: 6, m: 5 }); } break;
      case 'ember': dasar(.8); k.cyl(0, .44, .02, .2, .255, .22, W, { n: 16 }); k.cyl(0, .325, .02, .26, .37, .07, W, { n: 18 }); k.cyl(0, .365, .02, .258, .262, .035, C.baju2, { n: 16 }); poni(4, .29, .034); break;
      case 'peci': dasar(.8); k.cyl(0, .44, .02, .222, .24, .2, W, { n: 18 }); k.cyl(0, .545, .02, .2, .222, .02, W, { n: 18 }); break;
      case 'bogo': case 'bogohijab': case 'bogopanjang': // helm setengah muka dengan kaca bening
        if (C.rambut === 'bogohijab') { k.ball(0, .2, .05, .255, C.baju2, { sy: 1.1, n: 14, m: 9 }); k.add(new THREE.TorusGeometry(.2, .045, 6, 18), C.baju2, { y: .225, z: -.105, sy: 1.12 }); k.cyl(0, -.06, .01, .16, .3, .22, C.baju2, { n: 14 }); } else { dasar(.8); if (C.rambut === 'bogopanjang') { k.box(0, .0, .15, .34, .6, .11, R); for (const s of [-1, 1]) this.ruas(k, [s * .2, .25, .03], [s * .2, -.12, .06], .07, .16, R); } }
        k.add(new THREE.SphereGeometry(.31, 18, 9, 0, 6.3, 0, 1.62), W, { y: .3, z: .03, rx: .34 }); for (const s of [-1, 1]) { k.ball(s * .27, .2, .03, .11, W, { sx: .55, sy: 1.25, n: 10, m: 7 }); k.cyl(s * .315, .33, -.02, .035, .035, .03, '#dfe4ea', { rz: Math.PI / 2, n: 10 }); } k.box(0, .425, -.262, .4, .03, .06, '#23262e'); k.add(new THREE.CylinderGeometry(.33, .345, .1, 14, 1, true, Math.PI * .7, Math.PI * .6), '#9fc6d6', { y: .5, z: .02, rx: -.25 }); break;
      case 'fullface': k.ball(0, .27, .02, .315, W, { sy: 1.05, n: 18, m: 12 }); k.rb(.1, .0, .22, .15, .36, W, { b: .06 }); k.ball(0, .3, -.065, .262, '#1b2230', { sx: 1.02, sy: .5, n: 16, m: 8 }); k.box(0, .57, .03, .1, .06, .42, C.baju2); for (const s of [-1, 1]) k.cyl(s * .3, .3, -.02, .045, .045, .05, C.baju2, { rz: Math.PI / 2, n: 10 }); break;
      default: dasar(); k.ball(-.05, .46, -.07, .17, R, { sx: 1.25, sy: .55, n: 12, m: 7 }); this.ruas(k, [.02, .5, -.17], [.2, .36, -.15], .1, .07, R); this.ruas(k, [-.04, .5, -.17], [-.19, .39, -.15], .09, .07, R);
    }
  },
  badan(k, C, P) { // menghadap -z; pinggul di P.pinggul; mengembalikan titik leher
    const [px, py, pz] = P.pinggul, L = P.rebah, w = .43 * C.lebar, D = .26 * C.lebar, H = .52, c = C.baju, q = new Kit(), S = C.kulit;
    q.rb(-D / 2, 0, D, H, w, c, { b: .08, seg: 2 }); q.rb(-D / 2 - .01, -.09, D + .02, .16, w + .02, C.atasan === 'flanel' ? C.baju2 : c, { b: .04 });
    if (C.atasan === 'kaus' || C.atasan === 'panjang') { const bt = C.gambar.startsWith('bintang'); q.dec(C.gambar, 0, .27, -D / 2 - .012, w * (bt ? .78 : .66), w * (bt ? .78 : .55), { ry: Math.PI }); if (C.punggung) q.dec(C.punggung, 0, .28, D / 2 + .012, w * .9, w * .62); else q.dec(C.gambar, 0, .27, D / 2 + .012, w * (bt ? .8 : .74), w * (bt ? .8 : .62)); q.cyl(0, H + .005, 0, .1, .115, .035, C.baju2, { n: 12 }); }
    if (C.atasan === 'belang') for (const y of [.05, .17, .29, .41]) q.box(0, y, 0, w + .012, .055, D + .012, C.baju2);
    if (C.atasan === 'hoodie') { q.rb(D / 2 - .015, .03, .05, .17, w * .62, c, { b: .02 }); q.ball(0, H + .0, .1, .17, c, { sx: 1.15, sy: .7, n: 12, m: 7 }); q.ball(0, H + .03, .1, .11, '#23262e', { sx: 1.1, sy: .5, n: 10, m: 6 }); for (const s of [-1, 1]) q.box(s * .05, .4, -D / 2 - .012, .018, .17, .015, '#f4f1e6'); q.dec(C.gambar, 0, C.punggung ? .22 : .27, D / 2 + .012, w * (C.punggung ? .84 : .7), w * (C.punggung ? .84 : .55)); }
    if (C.atasan === 'flanel') { for (const s of [-1, 1]) q.box(s * w * .34, .23, -D / 2 - .006, w * .34, .6, .03, '#fff', { tile: 'kotak' }); q.box(0, .23, D / 2 + .006, w + .01, .6, .03, '#fff', { tile: 'kotak' }); for (const s of [-1, 1]) q.box(s * (w / 2 + .003), .23, 0, .03, .6, D, '#fff', { tile: 'kotak' }); }
    if (C.atasan === 'jaket') { q.box(0, .24, -D / 2 - .004, .03, .54, .02, '#e8ebee'); for (const s of [-1, 1]) { q.box(s * .07, H + .01, -D / 2 + .05, .13, .07, .1, C.baju2, { rz: s * .4 }); q.box(s * w * .3, .08, -D / 2 - .006, .1, .02, .02, C.baju2); } q.box(0, .43, 0, w + .012, .05, D + .012, C.baju2); q.dec(C.gambar, 0, .22, D / 2 + .012, w * .78, w * .62); }
    if (C.atasan === 'seragam') { q.box(0, .24, -D / 2 - .004, .02, .5, .02, '#d9dde2'); q.box(w * .24, .34, -D / 2 - .006, .1, .1, .015, '#e4e8ec'); q.box(0, .3, -D / 2 - .014, .05, .34, .015, '#7d8794'); }
    if (C.atasan === 'basket') { q.cyl(0, H + .005, 0, .12, .13, .03, C.baju2, { n: 12 }); for (const s of [-1, 1]) q.box(s * (w / 2 + .002), .22, 0, .02, .56, .08, C.baju2); q.dec('pusaran', 0, .27, D / 2 + .012, w * .6, w * .6); }
    this.tempel(k, q, { x: px, y: py + .07, z: pz, rx: -L });
    const t = (x, y) => [px + x, py + .07 + y * Math.cos(L), pz - y * Math.sin(L)];
    k.rb(-D / 2 * .95 - pz, py - .1, D * .95, .2, w * .94, C.celana, { b: .06, x: px }); // panggul
    for (const s of C.satu ? [-1] : [-1, 1]) { // tangan: bahu, siku, telapak (satu: tangan kanan dibuat terpisah)
      const [e, h] = P.tangan[s < 0 ? 0 : 1], b = t(s * (w / 2 + .035), H - .07), polos = C.atasan === 'basket', pj = ['hoodie', 'panjang', 'jaket'].includes(C.atasan), fl = C.atasan === 'flanel', lc = C.atasan === 'belang' ? C.baju2 : c, tl = fl ? { tile: 'kotak', lebih: .04 } : { lebih: .04 }, f = fl ? '#fff' : lc;
      if (polos) { k.ball(...b, .065, S, { n: 8, m: 6 }); this.ruas(k, b, e, .09, .09, S, { lebih: .03 }); } else { k.ball(...b, .082, fl ? '#b3222a' : lc, { n: 9, m: 6 }); const m = pj ? e : b.map((v, i) => v + (e[i] - v) * .68); this.ruas(k, b, m, .135, .14, f, tl); if (!pj) this.ruas(k, m, e, .09, .09, S, { lebih: .03 }); }
      k.ball(...e, pj ? .066 : .05, pj ? lc : S, { n: 8, m: 6 }); this.ruas(k, e, h, pj ? .115 : .078, pj ? .115 : .078, pj ? lc : S); k.ball(...h, .058, S, { n: 8, m: 6 }); if (C.pelindung) { k.ball(e[0], e[1], e[2] + .02, .075, '#23262e', { n: 8, m: 6 }); this.ruas(k, h.map((v, i) => v + (e[i] - v) * .15), h.map((v, i) => v + (e[i] - v) * .45), .105, .105, '#23262e'); } else if (s > 0 && C.plester) this.ruas(k, h.map((v, i) => v + (e[i] - v) * .2), h.map((v, i) => v + (e[i] - v) * .36), .092, .092, C.baju2);
    }
    for (const s of C.sekaki ? [-1] : [-1, 1]) { // kaki: pangkal paha, lutut, mata kaki
      const [l, m] = P.kaki[s < 0 ? 0 : 1], a = [px + s * w * .25, py - .02, pz], b = C.bawahan, kt = b === 'sarung' ? 'kotak' : undefined, g = b === 'gombrong' || kt ? .2 : b === 'pendek' ? .19 : .155, c = C.celana;
      this.ruas(k, a, l, g, g, kt ? '#fff' : c, { lebih: .05, tile: kt }); if (b === 'pendek') { this.ruas(k, l, m, .1, .1, S, { lebih: .02 }); this.ruas(k, l.map((v, i) => v + (m[i] - v) * .58), m, .115, .115, '#f4f1e6'); this.ruas(k, l.map((v, i) => v + (m[i] - v) * .66), l.map((v, i) => v + (m[i] - v) * .74), .12, .12, C.baju2); k.ball(...l, .062, S, { n: 8, m: 6 }); }
      else { k.ball(...l, g * .56, kt ? '#a3222a' : c, { n: 9, m: 6 }); this.ruas(k, l, m, g * (b === 'gombrong' ? 1 : .86), g * (b === 'gombrong' ? 1.05 : .88), kt ? '#fff' : c, { tile: kt }); if (b === 'jogger') this.ruas(k, l.map((v, i) => v + (m[i] - v) * .86), m, .15, .15, C.baju2); if (b === 'jin') { k.box(l[0], l[1], l[2] - g * .47, .09, .035, .02, S); this.ruas(k, l.map((v, i) => v + (m[i] - v) * .88), m, .15, .16, '#a9c8ec'); } }
      if (C.pelindung) { k.ball(l[0], l[1], l[2] - .05, .095, '#23262e', { n: 9, m: 6 }); k.ball(l[0], l[1], l[2] - .09, .06, C.baju2, { n: 8, m: 5 }); }
      const x = m[0], y = m[1] - .115, z = m[2] - .055; k.rb(-z - .17, y, .33, .06, .135, '#f4f1e6', { b: .02, x }); k.rb(-z - .165, y + .045, .31, .075, .125, C.sepatu, { b: .025, x }); k.rb(-z - .16, y + .08, .17, .09, .12, C.sepatu, { b: .025, x }); k.box(x, y + .125, z - .055, .07, .02, .1, '#fff', { rx: .25 });
    }
    return t(0, H + .02);
  },
  papan(k, C) { // sepanjang x, roda menyentuh y 0
    k.rb(-.12, .125, .24, .03, .72, C.papan, { b: .012 }); k.box(0, .158, 0, .72, .008, .225, '#23262e'); for (const s of [-1, 1]) { k.box(s * .43, .168, 0, .19, .03, .22, C.papan, { rz: s * .38 }); k.box(s * .428, .187, 0, .185, .008, .215, '#23262e', { rz: s * .38 }); k.cyl(s * .515, .204, 0, .11, .11, .03, C.papan, { rz: s * .38, n: 14 }); k.box(s * .26, .095, 0, .07, .06, .1, '#aab1bc'); k.cyl(s * .26, .065, 0, .015, .015, .24, '#aab1bc', { rx: Math.PI / 2, n: 6 }); for (const z of [-.1, .1]) { k.cyl(s * .26, .062, z, .062, .062, .06, C.roda, { rx: Math.PI / 2, n: 12 }); k.cyl(s * .26, .062, z, .022, .022, .065, '#5c646e', { rx: Math.PI / 2, n: 6 }); } }
  },
  // gaya badan di atas papan; sumbu x = arah laju (kaki depan di +x)
  gaya: {
    imbang: { pinggul: [0, .82, .06], rebah: .3, kaki: [[[-.33, .55, -.12], [-.27, .275, .03]], [[.33, .56, -.12], [.27, .275, .03]]], tangan: [[[-.5, 1.22, .02], [-.72, 1.34, -.06]], [[.5, 1.2, -.02], [.74, 1.24, -.12]]] },
    santai: { pinggul: [0, .93, .03], rebah: .06, kaki: [[[-.2, .6, -.08], [-.22, .275, .03]], [[.2, .6, -.08], [.24, .275, .03]]], tangan: [[[-.34, 1.12, .1], [-.27, .9, -.08]], [[.35, 1.12, .06], [.37, .87, -.05]]] },
    dorong: { pinggul: [.08, .88, .02], rebah: .38, kaki: [[[-.2, .62, -.02], [-.42, .32, .24]], [[.24, .58, -.13], [.2, .275, .02]]], tangan: [[[-.36, 1.14, .16], [-.5, .98, .3]], [[.42, 1.13, -.24], [.36, 1.1, -.48]]] },
    raih: { pinggul: [-.02, .66, .14], rebah: .85, kaki: [[[-.36, .52, -.16], [-.27, .275, .03]], [[.36, .52, -.16], [.27, .275, .03]]], tangan: [[[-.42, 1.02, .08], [-.66, 1.24, .16]], [[.33, .66, -.34], [.2, .26, -.16]]] },
    jongkok: { pinggul: [0, .64, .13], rebah: .62, kaki: [[[-.38, .52, -.15], [-.27, .275, .03]], [[.38, .52, -.15], [.27, .275, .03]]], tangan: [[[-.48, .96, -.12], [-.66, .92, -.34]], [[.5, .94, -.12], [.72, .98, -.3]]] },
    dada: { pinggul: [0, .9, .04], rebah: .12, kaki: [[[-.25, .59, -.1], [-.25, .275, .03]], [[.25, .59, -.1], [.26, .275, .03]]], tangan: [[[-.36, 1.12, .06], [-.3, .9, -.08]], [[.42, 1.42, -.04], [.4, 1.72, -.08]]] },
  },
  rakit(k, C) { // menghadap samping di atas papan; papan searah laju (-z), kepala menengok ke depan
    const q = new Kit(), P = this.gaya[C.pose]; this.papan(q, C); if (C.pose === 'dorong') P.kaki[0][1] = [-.42, .125, .24]; const n = this.badan(q, C, P), h = new Kit(); this.kepala(h, C);
    this.tempel(q, h, { x: n[0], y: n[1] + .06, z: n[2] - .02, ry: C.pose === 'dada' ? -.7 : -1.15, rx: 0 });
    this.tempel(k, q, { z: -.55, ry: Math.PI / 2, s: C.tinggi }); // +x menjadi -z
    if (C.sisi < 0) { for (let i = 0; i < k.p.length; i += 3) { k.p[i] *= -1; k.n[i] *= -1; } for (const [s, z] of [['p', 3], ['n', 3], ['c', 3], ['u', 2], ['g', 1]]) for (let t = 0; t < k[s].length; t += z * 3) for (let j = 0; j < z; j++) [k[s][t + z + j], k[s][t + 2 * z + j]] = [k[s][t + 2 * z + j], k[s][t + z + j]]; } // kaki kiri atau kanan di depan
  },
};

/* Pemotor Summa: tiap watak punya pakaian, helm, dan bawaan sendiri; warna, kulit, dan jenis motornya diacak. */
const Pemotor = {
  duduk: { pinggul: [0, .9, .1], rebah: .1, kaki: [[[-.19, .84, -.33], [-.15, .47, -.27]], [[.19, .84, -.33], [.15, .47, -.27]]], tangan: [[[-.37, 1.16, -.12], [-.31, 1.13, -.5]], [[.37, 1.16, -.12], [.31, 1.13, -.5]]] },
  bonceng: { pinggul: [0, .95, .56], rebah: .08, kaki: [[[-.27, .88, .14], [-.25, .5, .3]], [[.27, .88, .14], [.25, .5, .3]]], tangan: [[[-.34, 1.2, .38], [-.2, 1.13, .1]], [[.34, 1.2, .38], [.2, 1.13, .1]]] },
  watak: {
    ojek: () => ({ atasan: 'jaket', baju: '#1fa64a', baju2: '#17181c', gambar: 'ojek', rambut: 'bogo', topi: '#1fa64a', bawahan: 'jin', celana: '#23262e' }),
    kurir: () => ({ atasan: 'jaket', baju: '#ff7a2a', baju2: '#23262e', gambar: 'paket', rambut: 'bogo', topi: '#23262e', bawahan: 'jogger', celana: '#5c646e', bawa: 'paket' }),
    ibu: () => { const c = pick(['#f04a8a', '#7b3fc4', '#35c8f0', '#ffb01f']); return { atasan: 'panjang', baju: c, baju2: pick(['#f4f1e6', '#f7b7cf', '#b9a4e6']), gambar: 'pusaran', rambut: 'bogohijab', topi: pick(['#f04a8a', '#f4f1e6', '#ffd21f']), bawahan: 'gombrong', celana: '#4a3b5c', bawa: 'belanja', kacamata: Math.random() < .4 }; },
    bapak: () => ({ atasan: 'kaus', baju: '#f4f1e6', baju2: '#d9dde2', gambar: 'lambang', rambut: 'peci', topi: '#17181c', bawahan: 'sarung', celana: '#8f1620', kacamata: Math.random() < .5, lebar: 1.16, warnaRambut: '#5b5b5b' }),
    sekolah: () => ({ atasan: 'seragam', baju: '#f7f8fa', baju2: '#7d8794', rambut: pick(['bogo', 'bogopanjang', 'bogohijab']), topi: pick(WARNA_ANAK), bawahan: 'jin', celana: '#7d8794', sepatu: '#23262e', bawa: 'tas' }),
    anakmotor: () => ({ atasan: 'hoodie', baju: pick(['#23262e', '#7b3fc4', '#e5322d']), rambut: 'fullface', topi: pick(['#e5322d', '#f4f1e6', '#23262e', '#2bb673']), bawahan: 'jin', celana: '#2f4f86', kacamata: false }),
    gaul: () => ({ atasan: pick(['flanel', 'belang', 'kaus']), rambut: pick(['bogo', 'bogopanjang']), topi: pick(WARNA_ANAK), bawahan: pick(['jin', 'pendek', 'gombrong']) }),
    pedagang: () => ({ atasan: 'belang', rambut: 'ember', topi: '#e2c08e', bawahan: 'pendek', bawa: 'krupuk', lebar: 1.1 }),
  },
  orang(w) { return Object.assign(Anak.baru('bogo', 'santai', 'kaus'), { pelindung: false, plester: false }, this.watak[w]()); },
  daftar() { const j = acak(['matic', 'bebek', 'klasik', 'matic', 'bebek', 'klasik', 'matic', 'bebek', 'klasik', 'matic', 'bebek', 'klasik']); return [['ojek'], ['ojek', 'gaul'], ['kurir'], ['ibu'], ['ibu', 'sekolah'], ['bapak'], ['bapak', 'ibu'], ['sekolah', 'sekolah'], ['anakmotor'], ['gaul', 'gaul'], ['pedagang'], ['anakmotor', 'gaul']].map((x, i) => ({ jenis: j[i], cat: beda(), o: x.map(w => this.orang(w)) })); },
  motor(k, M) { // sumbu sama dengan tubuh pengendara: depan -z, jok di y .84
    const c = M.cat, J = M.jenis, roda = z => { k.add(new THREE.TorusGeometry(.225, .072, 8, 20), '#1d1f26', { x: 0, y: .3, z, ry: Math.PI / 2 }); k.cyl(0, .3, z, .17, .17, .05, J === 'klasik' ? '#f4f1e6' : '#8a929b', { rz: Math.PI / 2, n: 14 }); k.cyl(0, .3, z, .05, .05, .16, '#dfe4ea', { rz: Math.PI / 2, n: 8 }); };
    roda(.62); roda(-1.02); for (const s of [-1, 1]) Anak.ruas(k, [s * .085, 1.0, -.76], [s * .085, .3, -1.02], .045, .05, '#c8ccd4');
    if (J === 'klasik') { // skuter bodi bulat
      k.rb(-.9, .42, .95, .34, .3, c, { b: .1, seg: 3 }); for (const s of [-1, 1]) k.ball(s * .17, .52, .42, .27, c, { sx: .5, sy: .75, sz: 1.35, n: 14, m: 9 }); k.rb(-.02, .27, .68, .08, .42, c, { b: .03 }); k.ext([[.56, .3], [.68, .3], [.86, 1.0], [.76, 1.06]], .58, c, { b: .05, seg: 3 }); k.ball(0, .44, -1.02, .26, c, { sx: .5, sy: .85, sz: 1.15, n: 14, m: 9 }); k.cyl(0, 1.13, -.78, .13, .11, .14, c, { rx: Math.PI / 2, n: 14 }); k.cyl(0, 1.13, -.86, .095, .095, .04, '#fff3c4', { rx: Math.PI / 2, n: 14, glow: 1 }); for (const s of [-1, 1]) k.box(s * .285, .68, -.72, .02, .62, .03, '#e8ebee', { rx: .24 });
    } else {
      k.ext([[-.95, .74], [-.86, .52], [-.3, .4], [.08, .36], [.12, .5], [.06, .76], [-.9, .84]], J === 'matic' ? .34 : .28, c, { b: .06 }); k.ext([[-.8, .6], [-.2, .48], [-.1, .58], [-.75, .7]], J === 'matic' ? .355 : .295, pick(['#f4f1e6', '#23262e']), { b: .01 });
      if (J === 'matic') { k.rb(0, .27, .64, .09, .38, '#23262e', { b: .03 }); k.ext([[.54, .32], [.7, .34], [.92, .98], [.86, 1.1], [.74, 1.04]], .52, c, { b: .06 }); } else { k.ext([[.05, .42], [.62, .5], [.84, .98], [.72, 1.02], [.5, .72], [.05, .66]], .2, c, { b: .05 }); for (const s of [-1, 1]) k.ext([[.5, .34], [.62, .34], [.84, .92], [.72, .92]], .07, c, { b: .02, x: s * .21 }); k.rb(0, .28, .44, .2, .22, '#5c646e', { b: .04 }); for (const s of [-1, 1]) k.box(s * .2, .29, -.27, .2, .045, .1, '#23262e'); }
      k.ext([[.7, .5], [.76, .58], [1.02, .68], [1.3, .56], [1.33, .48], [1.02, .6]], .17, c, { b: .02 }); k.rb(.66, 1.03, .2, .19, .3, c, { b: .05 }); k.box(0, 1.12, -.875, .24, .11, .04, '#fff3c4', { glow: 1 });
    }
    k.rb(-.82, .8, .98, .08, .29, '#23262e', { b: .035 }); k.box(0, 1.13, -.58, .7, .04, .04, '#3a3f49'); for (const s of [-1, 1]) { k.cyl(s * .31, 1.13, -.55, .032, .032, .13, '#17181c', { rz: Math.PI / 2, n: 8 }); Anak.ruas(k, [s * .24, 1.14, -.6], [s * .34, 1.38, -.64], .018, .018, '#17181c'); k.ball(s * .35, 1.41, -.64, .07, '#23262e', { sz: .35, n: 10, m: 7 }); k.ball(s * .35, 1.41, -.625, .055, '#bfe0ea', { sz: .3, n: 10, m: 7 }); k.box(s * .19, .7, .9, .06, .05, .05, '#ff9d12', { glow: 1 }); k.box(s * .23, .43, .3, .16, .04, .07, '#5c646e'); }
    k.box(0, .74, .93, .2, .09, .05, '#ff2a1f', { glow: 1 }); k.box(0, .56, .95, .27, .13, .02, '#17181c'); k.dec('plat', 0, .56, .965, .25, .1); k.dec('plat', 0, .8, J === 'klasik' ? -.87 : -.93, .25, .1, { ry: Math.PI, rx: -.25 }); k.cyl(.2, .36, .56, .065, .05, .62, '#8a929b', { rx: Math.PI / 2 - .12, n: 10 }); k.box(.245, .4, .56, .02, .09, .34, '#23262e', { rx: .12 }); k.box(-.12, .36, .42, .1, .2, .5, '#3a3f49');
  },
  bawaan(k, b, boncengan) {
    if (b === 'paket') { k.box(0, 1.02, .66, .5, .05, .5, '#3a3f49'); k.box(0, 1.36, .64, .62, .62, .56, '#ff7a2a'); k.box(0, 1.69, .64, .65, .06, .59, '#23262e'); k.dec('paket', 0, 1.36, .925, .54, .4); for (const s of [-1, 1]) k.dec('paket', s * .315, 1.36, .64, .46, .36, { ry: s * Math.PI / 2 }); k.box(-.05, 1.85, .62, .42, .26, .36, '#c99b62'); k.box(-.05, 1.85, .62, .05, .27, .37, '#e2c08e'); }
    if (b === 'belanja') { for (const s of [-1, 1]) { k.ball(s * .33, .66, -.62, .15, s < 0 ? '#e5322d' : '#f4f1e6', { sy: 1.25, sz: .8, n: 10, m: 7 }); k.box(s * .33, .9, -.6, .05, .2, .03, s < 0 ? '#e5322d' : '#f4f1e6'); for (let i = 0; i < 3; i++) this.sayur(k, s * .33 + (i - 1) * .07, .8, -.62, i); } if (!boncengan) { k.box(0, 1.02, .62, .5, .26, .42, '#2b8fd6'); k.dec('sayur', 0, 1.02, .835, .42, .18); for (let i = 0; i < 7; i++) k.ball(-.18 + i % 4 * .12, 1.17, .5 + (i / 4 | 0) * .2, .08, ['#e5322d', '#4fae3c', '#f28c28', '#ffd21f'][i % 4], { n: 7, m: 5 }); } }
    if (b === 'krupuk') { k.box(0, .98, .62, .9, .05, .4, '#8d6b48'); for (const s of [-1, 1]) { k.cyl(s * .33, 1.32, .62, .2, .2, .62, '#dfeef2', { n: 12 }); k.cyl(s * .33, 1.66, .62, .21, .21, .07, '#e5322d', { n: 12 }); for (let i = 0; i < 8; i++) k.ball(s * .33 + Math.cos(i * 2.4) * .13, 1.1 + i * .065, .62 + Math.sin(i * 2.4) * .13, .085, i % 2 ? '#ffe2a8' : '#f7b7cf', { n: 6, m: 4 }); } }
  },
  sayur(k, x, y, z, i) { if (i === 1) { k.cyl(x, y + .1, z, .03, .02, .3, '#6fc04a', { n: 6 }); k.ball(x, y + .25, z, .08, '#4fae3c', { n: 6, m: 5 }); } else k.cyl(x, y + .04, z, .025, .035, .22, i ? '#f28c28' : '#f4f1e6', { n: 6 }); },
  rakit(k, M) {
    const q = new Kit(); this.motor(q, M); M.o.forEach((C, i) => { const n = Anak.badan(q, C, i ? this.bonceng : this.duduk), h = new Kit(); Anak.kepala(h, C); Anak.tempel(q, h, { x: n[0], y: n[1] + .06, z: n[2] - .02, ry: i ? pick([-.6, .6]) : 0 }); if (C.bawa === 'tas' && i === M.o.length - 1) { const z = i ? .83 : .37; q.rb(-z - .1, 1.0, .2, .4, .32, C.topi, { b: .05 }); q.box(0, 1.1, z + .11, .24, .16, .04, C.baju2); } });
    this.bawaan(q, M.o[0].bawa, M.o.length > 1); Anak.tempel(k, q, { z: -.98 });
  },
};
