/* Gaya anime: cahaya bertingkat, garis tepi, awan lukis, wajah lukis, dan alat pelentur bentuk badan. */
'use strict';
const Garis = {
  init(scene) {
    const d = new Uint8Array(32); [40, 40, 40, 40, 150, 255, 255, 255].forEach((v, i) => d.set([v, v, v, 255], i * 4)); const g = this.tingkat = new THREE.DataTexture(d, 8, 1); g.minFilter = g.magFilter = THREE.NearestFilter; g.needsUpdate = true;
    this.mat = new THREE.ShaderMaterial({ side: THREE.BackSide, fog: true, uniforms: Object.assign({ uW: { value: .0042 } }, THREE.UniformsUtils.clone(THREE.UniformsLib.fog), Bend), vertexColors: true,
      vertexShader: `uniform float uW, uCurve, uSide; attribute vec3 halus; varying vec3 vw;
        #include <fog_pars_vertex>
        void main(){ vec4 q = vec4(position, 1.); vec3 n = halus;
          #ifdef USE_INSTANCING
            q = instanceMatrix * q; n = mat3(instanceMatrix) * n;
          #endif
          vec4 mvPosition = modelViewMatrix * q; n = normalize(normalMatrix * n); float z = max(.1, -mvPosition.z); mvPosition.xyz += vec3(n.xy, min(n.z, 0.)) * z * uW / projectionMatrix[1][1] * smoothstep(62., 22., z);
          float bz = max(0., -mvPosition.z - 6.); mvPosition.y -= bz * bz * uCurve; mvPosition.x += bz * bz * uSide; gl_Position = projectionMatrix * mvPosition; vw = mix(vec3(.012, .01, .035), color.rgb * .2, .45);
          #include <fog_vertex>
        }`,
      fragmentShader: `varying vec3 vw;
        #include <fog_pars_fragment>
        void main(){ gl_FragColor = vec4(vw, 1.);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }` });
  },
  // rata-rata arah permukaan pada titik yang sama, supaya garis tepi tidak pecah di sudut
  haluskan(G) {
    if (G.attributes.halus) return G; const P = G.attributes.position.array, N = G.attributes.normal.array, n = P.length / 3, peta = new Map(), id = new Int32Array(n), J = []; let j = 0;
    for (let i = 0; i < n; i++) { const k = Math.round(P[i * 3] * 900) * 73856093 ^ Math.round(P[i * 3 + 1] * 900) * 19349663 ^ Math.round(P[i * 3 + 2] * 900) * 83492791; let v = peta.get(k); if (v === undefined) { v = j++; peta.set(k, v); J.push(0, 0, 0); } id[i] = v; for (let a = 0; a < 3; a++) J[v * 3 + a] += N[i * 3 + a]; }
    const H = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const v = id[i] * 3, l = Math.hypot(J[v], J[v + 1], J[v + 2]) || 1; for (let a = 0; a < 3; a++) H[i * 3 + a] = J[v + a] / l || N[i * 3 + a]; } G.setAttribute('halus', new THREE.BufferAttribute(H, 3)); return G;
  },
  pasang(o) { const L = []; o.traverse(m => { if (m.isMesh && !m.isInstancedMesh && !m.garis && m.geometry.attributes.glow && m.material !== this.mat) L.push(m); }); for (const m of L) { const t = m.garis = new THREE.Mesh(this.haluskan(m.geometry), this.mat); t.frustumCulled = m.frustumCulled; m.add(t); } return o; },
};

/* ---------- awan kumulus dilukis sekali ke kanvas: merah = terang, biru = tutupan ---------- */
function lukisAwan() {
  const W = 2048, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const awan = (x, y, w, h) => { const B = []; for (let i = 0; i < 34; i++) { const u = r() * 2 - 1, t = Math.pow(1 - Math.abs(u) ** 1.6, .9) * h, v = r(); B.push([u * w * .5, -t * v * .82, w * (.05 + .075 * (1 - Math.abs(u))) * (1.15 - v * .35)]); } B.sort((a, b) => a[1] - b[1]);
    for (const dx of [0, W, -W]) { if (x + dx + w < 0 || x + dx - w > W) continue; g.save(); g.beginPath(); g.rect(0, 0, W, y); g.clip(); g.translate(x + dx, y);
      const isi = (warna, ox, oy, k) => { g.fillStyle = warna; for (const [a, b, q] of B) { g.beginPath(); g.arc(a + ox * q, b + oy * q, q * k, 0, 7); g.fill(); } }; isi('#0000ff', 0, 0, 1);
      for (const [a, b, q] of B) { const l = -b / h; g.fillStyle = l > .14 ? '#8c00ff' : '#4600ff'; g.beginPath(); g.arc(a - .1 * q, b - .13 * q, q * .86, 0, 7); g.fill(); if (l > .2) { g.fillStyle = '#ff00ff'; g.beginPath(); g.arc(a - .2 * q, b - .27 * q, q * .62, 0, 7); g.fill(); } } g.restore(); } };
  awan(260, 500, 620, 330); awan(900, 505, 460, 190); awan(1420, 498, 700, 400); awan(1890, 505, 380, 170); awan(620, 180, 210, 60); awan(1080, 120, 280, 70); awan(1800, 150, 230, 62);
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 2; return t;
}

/* ---------- pelentur: belah segitiga panjang, lalu bengkokkan titik beserta arah permukaannya ---------- */
Kit.prototype.lentur = function (dari, fn, maks) {
  const K = ['p', 'n', 'c', 'u', 'g'], w = { p: 3, n: 3, c: 3, u: 2, g: 1 }, V = i => K.map(k => this[k].slice(i * w[k], i * w[k] + w[k])), n = this.p.length / 3; let S = []; for (let i = dari; i < n; i += 3) S.push([V(i), V(i + 1), V(i + 2)]); for (const k of K) this[k].length = dari * w[k];
  const jr = (a, b) => (a[0][0] - b[0][0]) ** 2 + (a[0][1] - b[0][1]) ** 2 + (a[0][2] - b[0][2]) ** 2, tg = (a, b) => a.map((x, i) => x.map((v, j) => (v + b[i][j]) / 2)), M = maks * maks, a = [0, 0, 0], X = [0, 0, 0], Y = [0, 0, 0], Z = [0, 0, 0], e = 1e-3;
  while (S.length) { const T = S.pop(), l = [jr(T[0], T[1]), jr(T[1], T[2]), jr(T[2], T[0])], m = Math.max(...l); if (m > M) { const i = l.indexOf(m), A = T[i], B = T[(i + 1) % 3], C = T[(i + 2) % 3], D = tg(A, B); S.push([A, D, C], [D, B, C]); continue; }
    for (const v of T) { const [x, y, z] = v[0], [nx, ny, nz] = v[1]; fn(x, y, z, a); fn(x + e, y, z, X); fn(x, y + e, z, Y); fn(x, y, z + e, Z); for (let i = 0; i < 3; i++) { X[i] -= a[i]; Y[i] -= a[i]; Z[i] -= a[i]; } const k = (P, Q, i) => P[(i + 1) % 3] * Q[(i + 2) % 3] - P[(i + 2) % 3] * Q[(i + 1) % 3], N = [0, 1, 2].map(i => nx * k(Y, Z, i) + ny * k(Z, X, i) + nz * k(X, Y, i)), L = Math.hypot(...N) || 1;
      this.p.push(a[0], a[1], a[2]); this.n.push(N[0] / L, N[1] / L, N[2] / L); this.c.push(...v[2]); this.u.push(...v[3]); this.g.push(...v[4]); } }
  return this;
};
// anggota badan: tabung lonjong yang bisa meruncing (t = lebar ujung bawah dibanding atas)
Kit.prototype.lim = function (x, y, z, w, h, d, col, o = {}) { const t = o.t || .94; return this.add(new THREE.CylinderGeometry(.54, .54 * t, 1, 16), col, Object.assign({ x, y, z, sx: w, sy: h, sz: d }, o)); };
// gambar yang melilit lengan di sisi luar; rebah = tulisan memanjang searah lengan
Kit.prototype.lilit = function (tile, s, y, r, w, h, rebah) {
  const G = new THREE.PlaneGeometry(w, h, rebah ? 1 : 8, rebah ? 8 : 1), P = G.attributes.position, N = G.attributes.normal; if (rebah) G.rotateZ(-Math.PI / 2);
  for (let i = 0; i < P.count; i++) { const a = P.getX(i) / r; P.setX(i, Math.sin(a) * r); P.setZ(i, Math.cos(a) * r); N.setXYZ(i, Math.sin(a), 0, Math.cos(a)); } return this.add(G, '#fff', { tile, y, ry: s * Math.PI / 2 });
};
// gambar kaus yang mengikuti lengkung perut (s = -1) atau punggung (s = 1): bidang d, bola di z dengan jari-jari r
Kit.prototype.perut = function (tile, y, w, h, s, d, z, r, sx, sy) {
  const G = new THREE.PlaneGeometry(w, h, 14, 12), P = G.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), Y = P.getY(i) + y, q = 1 - (x / r / sx) ** 2 - ((Y - .2) / r / sy) ** 2; P.setXYZ(i, x * s, Y, s * (Math.max(d, z + (q > 0 ? r * Math.sqrt(q) : 0)) + .007)); }
  G.computeVertexNormals(); return this.add(G, '#fff', { tile });
};
// kepala: tengkorak bulat dengan dagu mengecil, wajah lukis ditempel mengikuti lengkungnya
Kit.prototype.muka = function (id, w, h, kulit, dagu) {
  const n0 = this.p.length / 3, A = .25 * w, B = .25 * h, C = .25, T = Atlas.tiles['wajah-' + id], nx = 14, ny = 14, x0 = .19 * w / .94; this.ball(0, .24, 0, .25, kulit, { sx: w, sy: h, n: 28, m: 20 });
  const G = new THREE.PlaneGeometry(1, 1, nx, ny), P = G.attributes.position, N = G.attributes.normal; for (let i = 0; i < P.count; i++) { const x = -P.getX(i) * 2 * x0, y = .235 + P.getY(i) * .4, q = Math.max(.02, 1 - (x / A) ** 2 - ((y - .24) / B) ** 2), z = -C * Math.sqrt(q); P.setXYZ(i, x, y, z - .0025); const v = new THREE.Vector3(x / A / A, (y - .24) / B / B, z / C / C).normalize(); N.setXYZ(i, v.x, v.y, v.z); }
  this.add(G, '#fff', { tile: 'wajah-' + id });
  return this.lentur(n0, (x, y, z, o) => { const d = clamp((.2 - y) / .24, 0, 1.2) ** 1.4 * dagu; o[0] = x * (1 - .3 * d); o[1] = y; o[2] = z * (z < 0 ? 1 - .04 * d : 1 - .22 * d); }, 1);
};
// batang tubuh: bahu landai, dada membulat, pinggang sedikit ramping
const lekuk = (W, H, kuat) => (x, y, z, o) => { const u = Math.min(1.3, Math.abs(x) / (W / 2)), v = clamp((y - H * .5) / (H * .5), 0, 1), p = Math.exp(-(((y - H * .22) / (H * .3)) ** 2)); o[0] = x * (1 - .1 * kuat * p); o[1] = y - .07 * kuat * u * u * v * v; o[2] = z * (1 - .3 * kuat * u ** 2.6) * (1 + .06 * kuat * v * (1 - u * .7)); };

/* ---------- wajah lukis tiap jagoan ---------- */
const Wajah = {
  W: 240, H: 252,
  D: { // iris, alis (tebal, miring, warna), mulut, jenggot
    bulluk: { mulut: 'kalem' }, faris: { iris: '#6b3a1c', alis: [11, .2], mulut: 'yakin' }, rt: { iris: '#4a2c18', alis: [9, -.02], mulut: 'lebar', ramah: 1 }, tyo: { alis: [8, .16], mulut: 'datar', kumis: 1 }, dosen: { alis: [9, .05], mulut: 'gigi', kumis: 1 },
    jp: { iris: '#3a2417', alis: [9, .14], mulut: 'yakin' }, hacker: { iris: '#5a3a22', alis: [10, .08], mulut: 'kalem', kumis: .7 }, auditor: { mulut: 'yakin' }, opik: { mulut: 'datar' },
  },
  init() { for (const T of TOKOH) Atlas.tile('wajah-' + T.id, this.W, this.H, g => this.gambar(g, T, this.D[T.id] || {})); },
  // satuan: 1 = ,38 lebar kepala; x kanan gambar, y ke atas dalam ukuran model
  gambar(g, T, D) {
    const X = x => (x / .38 + .5) * this.W, Y = y => (.435 - y) / .4 * this.H, kulit = new THREE.Color(T.kulit), gelap = '#' + kulit.clone().multiply(new THREE.Color('#e2c3c0')).getHexString(), R = '#1b1410'; g.fillStyle = T.kulit; g.fillRect(0, 0, this.W, this.H); g.lineCap = g.lineJoin = 'round';
    const jalur = (P, tutup) => { g.beginPath(); P.forEach((p, i) => i ? (p.length > 2 ? g.quadraticCurveTo(X(p[0]), Y(p[1]), X(p[2]), Y(p[3])) : g.lineTo(X(p[0]), Y(p[1]))) : g.moveTo(X(p[0]), Y(p[1]))); if (tutup) g.closePath(); }, garis = (P, w, c) => { g.strokeStyle = c; g.lineWidth = w; jalur(P); g.stroke(); };
    // bayangan rambut di dahi dan pipi merona
    g.fillStyle = gelap; jalur([[-.2, .45], [-.2, .345], [-.12, .392, -.07, .374], [0, .402, .06, .376], [.13, .392, .2, .345], [.2, .45]], 1); g.fill(); g.globalAlpha = .5; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) garis([[s * .128 + i * .014 - .02, .188], [s * .128 + i * .014 - .01, .204]], 3, '#d2503c'); g.globalAlpha = 1;
    for (const s of [-1, 1]) { const x = u => s * (.093 + u), y = .262;
      if (D.iris) { const mata = [[x(-.05), y - .006], [x(-.035), y + .05, x(.012), y + .05], [x(.05), y + .046, x(.056), y + .012], [x(.05), y - .034, x(.008), y - .04], [x(-.035), y - .04, x(-.05), y - .006]];
        g.save(); jalur(mata, 1); g.fillStyle = '#fff'; g.fill(); g.clip(); const cx = X(x(-.001)), cy = Y(y + .004), a = this.W * .072, b = this.H * .106, q = g.createLinearGradient(0, cy - b, 0, cy + b); q.addColorStop(0, '#120a08'); q.addColorStop(.45, D.iris); q.addColorStop(1, '#c98a4e'); g.fillStyle = q; g.beginPath(); g.ellipse(cx, cy, a, b, 0, 0, 7); g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#120a08'; g.stroke(); g.fillStyle = '#0c0606'; g.beginPath(); g.ellipse(cx, cy, a * .48, b * .52, 0, 0, 7); g.fill();
        g.fillStyle = 'rgba(40,30,80,.28)'; jalur([[x(-.06), y + .06], [x(-.06), y + .022], [x(0), y + .036, x(.065), y + .02], [x(.065), y + .06]], 1); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx - a * .38, cy - b * .36, a * .34, b * .28, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(cx + a * .4, cy + b * .42, a * .16, b * .13, 0, 0, 7); g.fill(); g.restore();
        g.fillStyle = R; jalur([[x(-.054), y - .002], [x(-.035), y + .062, x(.012), y + .061], [x(.056), y + .058, x(.071), y + .012], [x(.05), y + .043, x(.012), y + .044], [x(-.03), y + .044, x(-.054), y - .002]], 1); g.fill(); garis([[x(.052), y - .012], [x(.036), y - .038, x(.004), y - .04]], 2.5, '#4a2a20'); if (!D.ramah) garis([[x(-.03), y + .068], [x(.02), y + .08, x(.052), y + .055]], 1.8, gelap); else garis([[x(-.03), y - .056], [x(.01), y - .066, x(.045), y - .05]], 2, gelap); }
      if (D.alis) { const [t, m] = D.alis, e = t / this.H * .4, ya = .346, k = u => ya + u * m * .9; g.fillStyle = R; jalur([[x(-.055), k(-.05) - e * .6], [x(-.05), k(-.05) + e * .7], [x(.01), k(.03) + .018 + e * .5, x(.072), k(.035) - .004], [x(.01), k(.03) + .012 - e * .6, x(-.055), k(-.05) - e * .6]], 1); g.fill(); }
      garis([[s * .062, .158], [s * .088, .135, s * .09, .112]], 2, gelap); }
    // hidung, mulut, kumis, jenggot
    garis([[.014, .176], [0, .166, -.014, .176]], 2.5, '#7a3f30'); const m = .1, G = '#6b2219';
    if (D.mulut === 'lebar' || D.mulut === 'gigi') { const l = D.mulut === 'lebar' ? .075 : .05, d = D.mulut === 'lebar' ? .062 : .036, P = [[-l, m + .016], [0, m, l, m + .016], [l * .8, m - d, 0, m - d], [-l * .8, m - d, -l, m + .016]]; g.fillStyle = '#7b211c'; jalur(P, 1); g.fill(); g.save(); jalur(P, 1); g.clip(); g.fillStyle = '#fff'; jalur([[-.1, m + .03], [.1, m + .03], [.1, m - .008], [0, m - .024, -.1, m - .008]], 1); g.fill(); g.fillStyle = '#e8746a'; g.beginPath(); g.ellipse(X(0), Y(m - d), X(.035) - X(0), 9, 0, 0, 7); g.fill(); g.restore(); jalur(P, 1); g.lineWidth = 3; g.strokeStyle = G; g.stroke(); }
    else if (D.mulut === 'yakin') { garis([[-.045, m - .002], [.01, m - .016, .056, m + .016]], 3.6, G); garis([[.05, m + .02], [.062, m + .014]], 3, G); garis([[-.018, m - .028], [.018, m - .027]], 2, gelap); }
    else if (D.mulut === 'datar') { garis([[-.038, m], [0, m + .004, .04, m + .003]], 3.6, G); garis([[-.016, m - .022], [.016, m - .022]], 2, gelap); }
    else { garis([[-.052, m + .012], [0, m - .02, .052, m + .012]], 3.6, G); for (const s of [-1, 1]) garis([[s * .048, m + .017], [s * .06, m + .009]], 3, G); }
    if (D.kumis) { g.globalAlpha = D.kumis < 1 ? .75 : 1; g.fillStyle = R; for (const s of [-1, 1]) { jalur([[s * .004, .15], [s * .04, .152, s * .07, .12], [s * .04, .134, s * .004, .134]], 1); g.fill(); } jalur([[-.024, .054], [0, .066, .024, .054], [.018, .02, 0, .012], [-.018, .02, -.024, .054]], 1); g.fill(); g.globalAlpha = 1; }
  },
};
