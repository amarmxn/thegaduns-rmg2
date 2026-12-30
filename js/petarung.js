/* Badan petarung: rangka jagoan dari Rolling Madness (Pelari) dipakai ulang, ditambah pose berantem dan badan musuh. */
'use strict';
// urutan sendi: pinggang x y z, kepala x y, tangan kiri x z siku, tangan kanan x z siku, kaki kiri x z lutut, kaki kanan x z lutut
const SENDI = ['hx', 'hy', 'hz', 'kx', 'ky', 'Lx', 'Lz', 'Lf', 'Rx', 'Rz', 'Rf', 'ax', 'az', 'af', 'bx', 'bz', 'bf'];
const KUDA = { hx: -.16, hy: -.3, hz: 0, kx: 0, ky: .28, Lx: 1.0, Lz: -.12, Lf: 1.45, Rx: .75, Rz: .12, Rf: 1.75, ax: .5, az: -.24, af: -.75, bx: -.12, bz: .26, bf: -.5 };
const pose = (o, dasar = KUDA) => { const p = Object.assign({}, dasar, o); const a = SENDI.map(s => p[s]); a.bebas = o.bebas || 0; a.putar = o.putar || 0; return a; };
const JURUS = {
  kuda: pose({}),
  jab0: pose({ hy: .1, Lx: .7, Lf: 1.9 }), jab: pose({ hx: -.24, hy: -.62, ky: .5, Lx: 1.6, Lz: .12, Lf: .04, Rx: .8, Rf: 1.9, ax: .85, af: -.85, bx: -.45, bf: -.35 }),
  silang0: pose({ hy: -.55, Rx: .1, Rf: 2.0 }), silang: pose({ hx: -.3, hy: .72, ky: -.5, Rx: 1.62, Rz: -.14, Rf: .04, Lx: .7, Lf: 1.9, ax: .95, af: -.95, bx: -.6, bf: -.25 }),
  siku0: pose({ hy: .5, hx: -.1, Lx: .5, Lf: 2.1, Lz: -.8 }), siku: pose({ hx: -.2, hy: -.95, ky: .7, Lx: 1.45, Lz: -.5, Lf: 2.2, ax: 1.0, af: -.9, bx: -.6, bf: -.3 }),
  atas0: pose({ hx: -.5, hy: -.5, Rx: -.35, Rf: 1.7, ax: 1.1, af: -1.7, bx: .5, bf: -1.6 }), atas: pose({ hx: .2, hy: .6, kx: .25, Rx: 2.75, Rz: -.15, Rf: .35, Lx: .3, Lf: 1.6, ax: .3, af: -.3, bx: -.5, bf: -.15 }),
  tendang0: pose({ hx: -.05, hy: .1, bx: 1.35, bf: -2.1, ax: .2, af: -.4, bebas: 1 }), tendang: pose({ hx: .42, hy: .35, kx: -.3, bx: 1.85, bz: .1, bf: -.04, ax: .05, af: -.2, Lx: .9, Lz: -.7, Lf: .9, Rx: -.5, Rz: .8, Rf: .6, bebas: 1 }),
  sapu0: pose({ hx: -.3, hy: -.7, bx: -.4, bf: -1.4, ax: .7, af: -1.1, Lx: .8, Lz: -1.1, Lf: .3, Rx: .2, Rz: 1.1, Rf: .4, bebas: 1 }), sapu: pose({ hx: -.1, hy: .3, kx: .1, bx: 1.1, bz: 1.05, bf: -.05, ax: .35, af: -.6, Lx: .1, Lz: -1.4, Lf: .2, Rx: .1, Rz: 1.3, Rf: .2, bebas: 1 }),
  terjang: pose({ hx: .3, hy: .3, kx: -.25, ax: 1.3, af: -2.2, bx: 1.5, bf: -.03, Lx: 1.2, Lz: -.7, Lf: .8, Rx: -.7, Rz: .7, Rf: .5, bebas: 3 }), // tendangan sambil melompat
  hantam0: pose({ hx: .25, kx: -.1, Lx: 2.9, Lz: .15, Lf: .5, Rx: 2.9, Rz: -.15, Rf: .5 }), hantam: pose({ hx: -.95, hy: 0, kx: .5, ky: 0, Lx: 1.05, Lz: .1, Lf: .1, Rx: 1.05, Rz: -.1, Rf: .1, ax: 1.3, af: -1.5, bx: .2, bf: -1.2 }),
  seluncur: pose({ hx: .75, hy: .2, hz: .1, kx: -.55, Lx: -.6, Lz: -.5, Lf: .1, Rx: 1.1, Rz: .6, Rf: .4, ax: 1.25, az: -.1, af: -2.2, bx: 1.62, bz: .1, bf: -.03, bebas: 2 }),
  ayun0: pose({ hx: .05, hy: .85, ky: -.6, Rx: 2.6, Rz: .5, Rf: .9 }), ayun: pose({ hx: -.45, hy: .75, ky: -.5, Rx: 1.2, Rz: -.25, Rf: .05, Lx: -.2, Lz: -.6, Lf: 1.0, ax: 1.05, af: -1.0, bx: -.55, bf: -.3 }), ayunsamping0: pose({ hy: -1.0, ky: .8, Rx: 1.3, Rz: 1.2, Rf: .5, Lx: .2, Lz: -.7 }), ayunsamping: pose({ hx: -.2, hy: 1.0, ky: -.8, Rx: 1.45, Rz: -.5, Rf: .05, Lx: -.1, Lz: -.8, Lf: .7, ax: .9, af: -.9, bx: -.5, bf: -.3 }),
  timpuk0: pose({ hx: .25, hy: -.7, ky: .6, Rx: 2.7, Rz: .5, Rf: 1.5, Lx: 1.3, Lf: .3, ax: 1.0, af: -.9 }), timpuk: pose({ hx: -.55, hy: .8, ky: -.6, Rx: 1.1, Rz: -.3, Rf: .1, Lx: -.3, Lf: .8, ax: 1.0, af: -.9, bx: -.7, bf: -.2 }),
  peluit: pose({ hx: .12, hy: 0, kx: .2, ky: 0, Rx: 1.35, Rz: -.45, Rf: 1.95, Lx: 2.6, Lz: -.5, Lf: .2, ax: .15, af: -.2, bx: .1, bf: -.2 }),
  seruduk: pose({ hx: -1.0, hy: 0, kx: .5, ky: 0, Lx: -.4, Lz: -.5, Lf: .8, Rx: -.4, Rz: .5, Rf: .8, ax: .9, af: -1.0, bx: -.4, bf: -.7 }),
  sakit1: pose({ hx: .4, hy: .35, kx: .45, ky: .2, Lx: .2, Lz: -.8, Lf: .7, Rx: -.1, Rz: .8, Rf: .6, ax: .5, af: -.6, bx: -.3, bf: -.5 }), sakit2: pose({ hx: -.62, hy: -.3, kx: .1, ky: -.2, Lx: .9, Lz: .2, Lf: 1.5, Rx: .9, Rz: -.2, Rf: 1.5, ax: .7, af: -1.1, bx: .1, bf: -.9 }),
  terbang: pose({ hx: -.35, kx: .3, ky: 0, hy: 0, Lx: 1.4, Lz: -.6, Lf: .3, Rx: 1.5, Rz: .6, Rf: .2, ax: .9, af: -.8, bx: .6, bf: -.4, bebas: 3 }), kapar: pose({ hx: 0, hy: 0, kx: 0, ky: .4, Lx: .1, Lz: -1.3, Lf: .4, Rx: .1, Rz: 1.2, Rf: .3, ax: .1, az: -.25, af: -.2, bx: .35, bz: .2, bf: -.7, bebas: 3 }),
  bangun: pose({ hx: -.9, hy: .2, kx: .5, Lx: .8, Lf: .6, Rx: .5, Rf: .4, ax: 1.5, af: -2.2, bx: .6, bf: -2.0 }),
  pusing: pose({ hx: -.35, hy: 0, kx: -.3, ky: 0, Lx: .15, Lz: -.15, Lf: .1, Rx: .15, Rz: .15, Rf: .1, ax: .3, af: -.6, bx: .2, bf: -.5 }),
  menang: pose({ hx: .1, hy: .1, kx: .15, ky: 0, Lx: .2, Lz: -.9, Lf: 1.9, Rx: 2.9, Rz: .15, Rf: .1, ax: .15, af: -.2, bx: .05, bf: -.2 }), dorongkanan: pose({ hx: -.2, hy: .6, ky: -.4, Rx: 1.55, Rz: 0, Rf: .05, Lx: 1.2, Lf: 1.4 }),
};
const _v3 = new THREE.Vector3();
// pasang satu pose (hasil campuran) ke rangka; lunak = 0..1 seberapa cepat mengejar
Pelari.prototype.pose = function (P, lunak = 1, cermin = 0) {
  const [L, R] = this.lengan, [a, b] = this.kaki, H = this.hip, K = this.kepala, g = (o, s, v) => { o.rotation[s] += (v - o.rotation[s]) * lunak; };
  let q = P; if (cermin) q = [P[0], -P[1], -P[2], P[3], -P[4], P[8], -P[9], P[10], P[5], -P[6], P[7], P[14], -P[15], P[16], P[11], -P[12], P[13]];
  g(H, 'x', q[0]); g(H, 'y', q[1]); g(H, 'z', q[2]); g(K, 'x', q[3]); g(K, 'y', q[4]); g(L, 'x', q[5]); g(L, 'z', q[6]); L.f.rotation.set(L.f.rotation.x + (q[7] - L.f.rotation.x) * lunak, 0, 0); g(R, 'x', q[8]); g(R, 'z', q[9]); R.f.rotation.set(R.f.rotation.x + (q[10] - R.f.rotation.x) * lunak, 0, 0);
  g(a, 'x', q[11]); g(a, 'z', q[12]); g(a.f, 'x', q[13]); g(b, 'x', q[14]); g(b, 'z', q[15]); g(b.f, 'x', q[16]);
  const B = P.bebas || 0; [a, b].forEach((o, i) => { const lepas = B === 3 || B === 2 || B === (cermin ? 2 - i : i) && B; g(o.e, 'x', lepas ? .12 : -(o.rotation.x + o.f.rotation.x)); });
  this.body.position.set(0, 0, 0); this.body.rotation.set(0, 0, 0); this.sx = this.turun = 0; H.scale.setScalar(1); this.body.scale.setScalar(1);
};
Pelari.prototype.netral = function () { for (const o of this.kaki) o.rotation.y = 0; this.sumbu.position.set(0, 0, 0); this.sumbu.rotation.set(0, 0, 0); this.sumbu.scale.setScalar(1); };
const campur = (A, B, u) => { const r = A.map((v, i) => v + (B[i] - v) * u); r.bebas = u > .5 ? B.bebas : A.bebas; return r; };

/* ---------- musuh: rangka yang sama, badan lain. Bentuk disimpan supaya puluhan musuh berbagi geometri. ---------- */
const GeoLawan = {};
class Lawan extends Pelari {
  bagi(n, fn, x = 0, y = 0, z = 0) { const k0 = this.T.id + '/' + n; let G = GeoLawan[k0]; if (!G) { const k = new Kit(); fn(k); G = GeoLawan[k0] = k.build(); } const m = new THREE.Mesh(G, this.mat); m.position.set(x, y, z); return m; }
  pakai(T) {
    const B = this.body; B.clear(); this.T = T; const W = T.lebar, D = T.dalam, H = T.badan, q = T.tebal, a = this.la = .38 * T.kaki, C = T.C, S = C.kulit, l = T.kaki > 1 ? 1.15 : .98, pg = this.pangkal = a * 2 + SOL;
    this.hip = new THREE.Group(); this.hip.position.y = pg + .02; B.add(this.hip); const c = C.baju, z = -D / 2, buntung = T.baju === 'rompi' || T.baju === 'singlet', panjang = T.baju === 'hoodie' || T.baju === 'jaket';
    this.hip.add(this.bagi('badan', k => {
      if (T.baju === 'rompi') { k.rb(z, .02, D, H, W, C.dalam || S, { b: .1, seg: 4 }); k.rb(z - .02, .0, D + .04, H * .98, W + .035, c, { b: .08, seg: 3 }); k.box(0, H * .5, z - .02, W * .4, H * .98, .03, C.dalam || S); for (const s of [-1, 1]) { k.box(s * W * .21, H * .5, z - .036, .03, H * .98, .02, C.baju2); k.box(s * W * .34, H * .3, z - .034, W * .18, .12, .02, C.baju2); } }
      else { k.rb(z - .01, -.1, D + .02, H + .12, W + .02, c, { b: T.perut ? .15 : .09, seg: 4 }); }
      if (T.perut) k.ball(0, .2, -.05, W * .5, T.baju === 'rompi' ? C.dalam || S : c, { sy: .85, sx: 1.04, n: 18, m: 12 });
      if (T.baju === 'hoodie') { k.ball(0, H + .02, .12, .2, c, { sx: 1.2, sy: .7, n: 12, m: 8 }); k.rb(z - .03, .04, .05, .17, W * .6, c, { b: .02 }); for (const s of [-1, 1]) k.box(s * .055, H - .12, z - .03, .018, .18, .015, '#f4f1e6'); }
      if (T.baju === 'jaket') { k.box(0, H * .46, z - .022, .03, H, .02, '#d9dde2'); for (const s of [-1, 1]) { k.box(s * .085, H, z + .04, .15, .08, .13, C.baju2, { rz: s * .42 }); k.box(s * W * .3, .12, z - .02, .12, .02, .02, '#d9dde2'); } k.box(0, .0, 0, W + .04, .08, D + .05, C.baju2); }
      if (T.baju === 'kaus' || T.baju === 'singlet') k.cyl(0, H + .02, 0, .115, .145, .05, C.baju2, { n: 14 });
      const zb = D / 2 + (T.baju === 'rompi' ? .026 : .016) + (T.perut ? .0 : 0); if (T.punggung) k.dec(T.punggung, 0, H * .52, zb, W * .82, H * .78, { glow: .15 }); if (T.dada && T.baju !== 'rompi') k.dec(T.dada, 0, H * .56, z - (T.perut ? .21 : .02), W * (T.perut ? .5 : .62), W * (T.perut ? .4 : .5), { ry: Math.PI });
      if (T.pita) for (const y of [.12, .34]) k.box(0, y, 0, W + .055, .055, D + .065, '#eef6c8', { glow: .6 });
      if (T.sabuk) { k.box(0, -.06, 0, W + .05, .1, D + .06, '#15161a'); k.box(0, -.06, z - .04, .13, .1, .03, '#c8ccd4'); }
      k.cyl(0, H + .06, 0, .1 * q, .12 * q, .16, S, { n: 14 }); if (T.kalung) for (let i = 0; i < 11; i++) { const u = (i / 10 - .5) * 2.6; k.ball(Math.sin(u) * .15, H - .02 - Math.cos(u) * .11, z - .03 + (1 - Math.cos(u)) * .06, .022, '#ffd21f', { n: 7, m: 5 }); }
      if (!T.perut) k.lentur(0, lekuk(W, H, .8), .09);
    }, 0, .06), this.bagi('panggul', k => { k.rb(z, -.12, D, .25, W * .92, C.celana, { b: .1, seg: 3 }); if (T.perut) k.ball(0, .02, .04, W * .46, C.celana, { sy: .55, n: 14 }); }));
    this.kepala = new THREE.Group(); this.kepala.position.y = H + .15; this.hip.add(this.kepala); const kp = this.bagi('kepala', k => {
      Anak.kepala(k, C); const R = C.warnaRambut; for (const s of [-1, 1]) if (!C.kacamata) k.box(s * .1, .312, -.258, .15, .042, .06, '#17120f', { rz: s * .46 }); // alis galak
      if (T.kumis) for (const s of [-1, 1]) { k.ball(s * .062, .135, -.25, .066, '#17120f', { sx: 1.3, sy: .52, sz: .55, n: 10, m: 7 }); k.ball(s * .14, .112, -.225, .036, '#17120f', { sy: .8, n: 8, m: 6 }); }
      if (T.masker) { k.ball(0, .13, -.075, .2, T.masker, { sx: 1.02, sy: .72, n: 16, m: 10 }); for (const s of [-1, 1]) k.box(s * .215, .2, -.03, .02, .03, .22, T.masker); }
      if (T.hitam) for (const s of [-1, 1]) { k.box(s * .1, .27, -.25, .165, .1, .06, '#101216', { ry: s * -.14 }); k.box(s * .23, .29, -.1, .025, .03, .28, '#101216'); k.box(s * .1 - .03, .275, -.285, .02, .06, .004, '#cfe0ff', { rz: -.45 }); }
      if (T.seringai) { for (const s of [-1, 1]) { k.box(s * .045, .108, -.243, .1, .034, .03, '#fff', { rz: s * .42 }); k.box(s * .045, .084, -.238, .1, .014, .034, '#5c1016', { rz: s * .42 }); } k.box(.165, .17, -.172, .016, .11, .02, '#b0564a', { rz: .3, ry: -.6 }); }
      if (T.peluit) { k.cyl(0, .09, -.285, .035, .035, .05, '#ffd21f', { rz: Math.PI / 2, n: 10 }); k.box(0, .105, -.25, .04, .03, .09, '#ffd21f'); }
      if (T.bandana) { k.cyl(0, .4, .015, .252, .258, .075, T.bandana, { n: 20 }); k.box(.06, .36, .29, .05, .2, .03, T.bandana, { rx: .3, rz: .3 }); k.box(-.04, .35, .29, .05, .22, .03, T.bandana, { rx: .3, rz: -.2 }); }
    }); kp.scale.setScalar(T.kepala || 1.06); this.kepala.add(kp);
    this.lengan = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * (W / 2 + .05 * q), H - .01, 0); const n = s < 0 ? 'L' : 'R';
      p.add(this.bagi('atas' + n, k => { const e = buntung ? S : c; k.ball(0, -.035, 0, .092 * q, T.baju === 'rompi' ? S : e, { sy: 1.1, n: 14, m: 10 }); k.lim(0, -.12 * l, 0, .14 * q, .26 * l, .15 * q, e); k.lim(0, -.25 * l, 0, .1 * q, .12, .1 * q, panjang ? c : S); if (T.tato && s > 0) for (const y of [.12, .17]) k.lim(0, -y, 0, .146 * q, .018, .156 * q, '#2f5a7a'); }));
      const f = new THREE.Group(); f.position.y = -.27 * l; f.add(this.bagi('bawah' + n, k => { const e = panjang ? c : S; k.ball(0, 0, 0, (panjang ? .068 : .056) * q, e, { n: 12, m: 9 }); k.lim(0, -.12 * l, 0, (panjang ? .128 : .106) * q, .25 * l, (panjang ? .13 : .106) * q, e, { t: .76 }); if (T.gelang) k.lim(0, -.2 * l, 0, .112 * q, .07, .112 * q, T.gelang); }));
      p.tg = {}; for (const b of ['santai', 'kepal', 'mekar']) { const m = this.bagi('tangan' + n + b, k => k.tangan(0, s, q * 1.12, S, b), 0, -.25 * l, 0); m.visible = b === 'santai'; f.add(m); p.tg[b] = m; }
      if (s > 0 && T.senjata) { const m = this.senjata = this.bagi('senjata', k => SENJATA[T.senjata](k), 0, -.33 * l, 0); f.add(m); }
      p.add(f); p.f = f; this.hip.add(p); return p; });
    this.kaki = [-1, 1].map(s => { const p = new THREE.Group(), n = s < 0 ? 'L' : 'R', pd = C.bawahan === 'pendek', g = (C.bawahan === 'gombrong' ? 1.22 : 1) * q, c = C.celana; p.position.set(s * W * .27, pg, 0);
      p.add(this.bagi('paha' + n, k => { k.lim(0, -a * .47, 0, .2 * g, a * 1.06, .215 * g, c, { t: pd ? 1 : .86 }); }));
      const f = new THREE.Group(); f.position.y = -a; f.add(this.bagi('betis' + n, k => { k.ball(0, 0, 0, (pd ? .078 : .096) * g, pd ? S : c, { n: 12, m: 9 }); k.lim(0, -a * .45, 0, (pd ? .13 : .18) * g, a * .98, (pd ? .135 : .19) * g, pd ? S : c, { t: C.bawahan === 'gombrong' ? 1.08 : .84 }); if (pd) k.lim(0, -a * .75, 0, .135 * q, a * .4, .14 * q, '#f4f1e6'); if (C.bawahan === 'jogger') k.lim(0, -a * .88, 0, .155 * q, .07, .165 * q, C.baju2); })); p.add(f); p.f = f;
      const e = new THREE.Group(); e.position.y = -a; f.add(e); p.e = e; e.add(this.bagi('sepatu' + n, k => { const w = .15 + .03 * q; k.rb(-.12, -SOL, .38, .06, w + .015, '#f4f1e6', { b: .02 }); k.rb(-.115, -SOL + .05, .36, .09, w, C.sepatu, { b: .035 }); k.rb(-.11, -.06, .2, .12, w * .96, C.sepatu, { b: .035 }); k.box(0, .0, -.1, w * .6, .02, .1, '#fff', { rx: .35 }); })); B.add(p); return p; });
    if (this.garis) Garis.pasang(this.body);
  }
}
// barang di genggaman: pangkal di telapak, memanjang ke depan (-z)
const SENJATA = {
  pentungan: k => { k.cyl(0, 0, -.32, .04, .034, .86, '#17181c', { rx: -Math.PI / 2, n: 12 }); k.cyl(0, 0, -.1, .05, .05, .05, '#ffd21f', { rx: -Math.PI / 2, n: 12 }); k.ball(0, 0, -.75, .044, '#17181c', { n: 10, m: 7 }); },
  papan: (k, c = '#ff5a1f') => { const q = new Kit(); Anak.papan(q, { papan: c, roda: '#f4f1e6' }); Anak.tempel(k, q, { ry: Math.PI / 2, rz: 0, z: -.42, y: -.12, s: 1, sx: .92 }); },
  kerucut: k => { k.box(0, .0, .0, .5, .5, .06, '#23262e'); k.add(new THREE.ConeGeometry(.2, .85, 14), '#ff6a1f', { z: -.44, rx: -Math.PI / 2, glow: .15 }); k.cyl(0, 0, -.42, .1, .135, .16, '#fff', { rx: -Math.PI / 2, n: 14, glow: .2 }); },
  sandal: k => { k.rb(.0, -.03, .42, .06, .17, '#2b6fd6', { b: .025 }); k.rb(.01, .03, .4, .02, .15, '#f4f1e6', { b: .01 }); for (const s of [-1, 1]) Anak.ruas(k, [0, .1, -.27], [s * .075, .04, -.14], .025, .025, '#e5322d'); },
};
const wujud = (rambut, C) => Object.assign(Anak.baru(rambut, 'santai', 'kaus'), { plester: false, pelindung: false, kacamata: false, sisi: 1 }, C);
/* id, nama, ukuran, dan sifat berantem: hp, laju, pukulan, jeda antar serangan */
const LAWAN = {
  preman: { n: 'Preman Palak', lebar: .52, dalam: .32, badan: .6, kaki: 1.04, tebal: 1.12, baju: 'rompi', punggung: 'geng', tato: 1, gelang: '#17181c', hp: 36, laju: 2.7, kuat: 6, jeda: 1.5, nilai: 100, serang: ['jab', 'silang', 'tendang'], V: [{ rambut: 'mohawk', warnaRambut: '#f04a8a', baju: '#23262e', baju2: '#8a929b', dalam: '#c94a3a', celana: '#2f4f86', bawahan: 'jin', kulit: '#b07a52', sepatu: '#17181c' }, { rambut: 'jabrik', warnaRambut: '#e0b65a', baju: '#6b2230', baju2: '#ffd21f', dalam: '#f4f1e6', celana: '#23262e', bawahan: 'jin', kulit: '#c99468', sepatu: '#8a2a1f' }] },
  papan: { n: 'Anak Papan', lebar: .46, dalam: .28, badan: .56, kaki: .98, tebal: .98, baju: 'hoodie', punggung: 'geng', senjata: 'papan', hp: 30, laju: 3.6, kuat: 8, jeda: 1.9, nilai: 150, serang: ['ayunsamping', 'ayun'], V: [{ rambut: 'kupluk', topi: '#d8242c', baju: '#1d2029', baju2: '#d8242c', celana: '#6b6248', bawahan: 'gombrong', kulit: '#d9a377', sepatu: '#f4f1e6' }, { rambut: 'topibalik', topi: '#2b6fd6', baju: '#3b3f4d', baju2: '#ffd21f', celana: '#23262e', bawahan: 'gombrong', kulit: '#b07a52', sepatu: '#e5322d' }] },
  timpuk: { n: 'Tukang Timpuk', lebar: .46, dalam: .28, badan: .57, kaki: 1.02, tebal: .95, baju: 'kaus', dada: 'pusaran', senjata: 'sandal', hp: 24, laju: 2.9, kuat: 7, jeda: 2.4, nilai: 150, jauh: 5.2, serang: ['timpuk'], V: [{ rambut: 'ember', topi: '#2bb673', baju: '#ff7a2a', baju2: '#fff36b', celana: '#5c646e', bawahan: 'pendek', kulit: '#8f5f3e', sepatu: '#2b6fd6' }, { rambut: 'belahpinggir', warnaRambut: '#17120f', baju: '#35c8f0', baju2: '#f4f1e6', celana: '#8a6a45', bawahan: 'pendek', kulit: '#d8a77c', sepatu: '#e5322d', kacamata: true }] },
  bodong: { n: 'Si Bodong', lebar: .78, dalam: .5, badan: .66, kaki: .98, tebal: 1.42, baju: 'singlet', perut: 1, kalung: 1, kepala: 1.12, gelang: '#e5322d', hp: 92, laju: 1.9, kuat: 13, jeda: 2.3, nilai: 300, zirah: 1, serang: ['hantam', 'seruduk'], V: [{ rambut: 'cepak', warnaRambut: '#17120f', baju: '#f4f1e6', baju2: '#d9dde2', celana: '#7a2230', bawahan: 'pendek', kulit: '#a8714a', sepatu: '#17181c' }, { rambut: 'kuncir', warnaRambut: '#17120f', baju: '#7b3fc4', baju2: '#ffd21f', celana: '#23262e', bawahan: 'pendek', kulit: '#c99468', sepatu: '#ff7a2a' }] },
  satpam: { n: 'SATPAM GALAK', bos: 1, besar: 1.28, lebar: .64, dalam: .38, badan: .64, kaki: 1.06, tebal: 1.24, baju: 'kaus', punggung: 'satpam', dada: 'satpamdepan', sabuk: 1, kumis: 1, senjata: 'pentungan', hp: 330, laju: 2.8, kuat: 11, jeda: 1.5, nilai: 3000, serang: ['ayun', 'ayunsamping'], V: [{ rambut: 'cepak', warnaRambut: '#17120f', baju: '#7a5c70', baju2: '#63485a', celana: '#2c2327', bawahan: 'polos', kulit: '#a8714a', sepatu: '#17181c' }] },
  parkir: { n: 'JURAGAN PARKIR', bos: 1, besar: 1.42, lebar: .8, dalam: .48, badan: .68, kaki: .98, tebal: 1.45, baju: 'rompi', perut: 1, pita: 1, punggung: 'jupar', peluit: 1, kumis: 1, kalung: 1, senjata: 'kerucut', kepala: 1.1, hp: 430, laju: 2.3, kuat: 13, jeda: 1.6, nilai: 4000, serang: ['ayun', 'hantam'], V: [{ rambut: 'topi', topi: '#1f6fc4', warnaRambut: '#17120f', baju: '#ff6a1f', baju2: '#ffd21f', dalam: '#2f4f86', celana: '#3a3f49', bawahan: 'polos', kulit: '#8f5f3e', sepatu: '#17181c' }] },
  bospapan: { n: 'BOS PAPAN HITAM', bos: 1, besar: 1.3, lebar: .58, dalam: .34, badan: .64, kaki: 1.14, tebal: 1.14, baju: 'hoodie', punggung: 'dilarang', seringai: 1, senjata: 'papan', hp: 520, laju: 3.7, kuat: 12, jeda: 1.25, nilai: 6000, serang: ['ayunsamping', 'ayun', 'tendang'], V: [{ rambut: 'kupluk', topi: '#d8242c', warnaRambut: '#17120f', baju: '#1d2029', baju2: '#8f1219', celana: '#6b2230', bawahan: 'gombrong', kulit: '#d9a377', sepatu: '#17181c' }] },
};
for (const k in LAWAN) LAWAN[k].jenis = k;
/* serangan: d lama, k [mulai, selesai] saat mengenai, x jangkauan, dmg pengali tenaga, dorong, naik (melempar ke udara), F = urutan pose [waktu, pose] */
const SERANGAN = {
  jab: { d: .26, k: [.07, .15], x: 1.35, dmg: 1, dorong: 1.6, maju: 1.5, F: [[0, 'jab0'], [.07, 'jab'], [.16, 'jab'], [.26, 'kuda']], lanjut: 'silang' },
  silang: { d: .28, k: [.08, .17], x: 1.45, dmg: 1.1, dorong: 1.8, maju: 2, F: [[0, 'silang0'], [.08, 'silang'], [.18, 'silang'], [.28, 'kuda']], lanjut: 'siku' },
  siku: { d: .3, k: [.09, .18], x: 1.3, dmg: 1.35, dorong: 2.2, maju: 2.6, F: [[0, 'siku0'], [.09, 'siku'], [.19, 'siku'], [.3, 'kuda']], lanjut: 'atas' },
  atas: { d: .5, k: [.13, .27], x: 1.4, dmg: 2.4, dorong: 3.4, naik: 8.2, maju: 2.4, berat: 1, F: [[0, 'atas0'], [.12, 'atas0'], [.18, 'atas'], [.36, 'atas'], [.5, 'kuda']] },
  tendang: { d: .46, k: [.15, .27], x: 1.75, dmg: 2, dorong: 6.5, naik: 3.6, maju: 1.6, berat: 1, F: [[0, 'tendang0'], [.12, 'tendang0'], [.17, 'tendang'], [.3, 'tendang'], [.46, 'kuda']], lanjut: 'sapu', roda: 1 },
  sapu: { d: .56, k: [.12, .4], x: 1.65, belakang: 1, dmg: 2.1, dorong: 5.5, naik: 4.6, maju: 2.4, berat: 1, putar: 1, F: [[0, 'sapu0'], [.1, 'sapu'], [.42, 'sapu'], [.56, 'kuda']], roda: 1 },
  terjang: { d: 9, k: [.05, 9], x: 1.4, dmg: 1.7, dorong: 5, naik: 3.4, udara: 1, berat: 1, F: [[0, 'terjang'], [9, 'terjang']], roda: 1 },
  seluncur: { d: .62, k: [.04, .5], x: 1.35, dmg: 1.5, dorong: 3.4, naik: 5, maju: 10.5, berat: 1, F: [[0, 'seluncur'], [.5, 'seluncur'], [.62, 'kuda']], roda: 1 },
  hantam: { d: 1.0, k: [.52, .64], x: 1.7, dmg: 1.2, dorong: 5, naik: 4.5, maju: 1, berat: 1, F: [[0, 'hantam0'], [.46, 'hantam0'], [.54, 'hantam'], [.8, 'hantam'], [1.0, 'kuda']], getar: .25 },
  ayun: { d: .85, k: [.42, .54], x: 1.95, dmg: 1.1, dorong: 5, naik: 3.6, maju: 2.4, berat: 1, F: [[0, 'ayun0'], [.38, 'ayun0'], [.45, 'ayun'], [.64, 'ayun'], [.85, 'kuda']] },
  ayunsamping: { d: .8, k: [.38, .52], x: 1.95, z: 1.05, dmg: .9, dorong: 3.4, maju: 2.8, F: [[0, 'ayunsamping0'], [.34, 'ayunsamping0'], [.42, 'ayunsamping'], [.6, 'ayunsamping'], [.8, 'kuda']] },
  timpuk: { d: .85, k: [9, 9], x: 0, dmg: 1, F: [[0, 'timpuk0'], [.42, 'timpuk0'], [.5, 'timpuk'], [.7, 'timpuk'], [.85, 'kuda']], lempar: .47 },
  seruduk: { d: 1.5, k: [.5, 1.25], x: 1.15, dmg: 1, dorong: 7, naik: 5, F: [[0, 'hantam0'], [.45, 'bangun'], [.5, 'seruduk'], [1.25, 'seruduk'], [1.5, 'kuda']], lari: 7.5, berat: 1 },
};
// pijakan kaki versi berskala: badan yang dibesarkan (Faris raksasa, bos) tidak boleh turun berlebihan sampai tenggelam
Pelari.prototype.tapak = function () { this.g.updateMatrixWorld(true); let y = 1e9; for (const p of this.kaki) for (const z of [.085, -.215]) y = Math.min(y, p.e.localToWorld(this.v.set(0, -SOL, z)).y); this.sumbu.position.y -= (y - this.g.position.y) / this.g.scale.y; };
