/* Main bareng sampai 4 orang. Pembuat ruang menjalankan seluruh pertandingan; tamu mengirim tombol dan menggambar kiriman keadaan.
   Jalur utama: WebRTC langsung antar perangkat. Supabase Realtime dipakai untuk saling menemukan lewat kode ruang, dan jadi jalur cadangan bila sambungan langsung gagal. */
'use strict';
const Online = (() => {
  const URL_RT = 'wss://ikfkdynsexpkxqexowwr.supabase.co/realtime/v1/websocket', KUNCI = 'sb_publishable_TXYKY67rgML6nLfXn7pIEg_D20AIAI1'; // kunci ini memang untuk umum
  const ES = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] }, HURUF = 'ABCDEFGHJKLMNPRSTUVWXYZ', WARNA = ['#ffd21f', '#5fd0ff', '#ff8ac0', '#8fe04a'], MAKS = 4;
  const O = { aktif: false, tamu: false, tuan: false, main: false, rekam: false, paksaCadangan: false }, B2 = v => Math.round(v * 100), acakId = n => { let k = ''; for (const v of crypto.getRandomValues(new Uint32Array(n))) k += HURUF[v % HURUF.length]; return k; };
  let kode = '', aku = '', slotku = 0, kini = 0, daftar = [], teman = new Map(), tuan = null, seri = 0, denyutT = 0, gen = 0;
  const jam = () => performance.now(), nick = v => String(v || '').replace(/\s+/g, ' ').trim().slice(0, 10), jagoanSah = v => TOKOH.some(t => t.id === v) ? v : TOKOH[0].id;

  /* ---------- saluran Supabase Realtime ---------- */
  const Salur = {
    ws: null, no: 0, T: new Map(), tunggu: new Map(), jr: new Map(), hb: 0,
    buka() { if (this.ws && this.ws.readyState === 1) return Promise.resolve(); if (this.janji) return this.janji; return this.janji = new Promise((ya, gagal) => { let w; try { w = this.ws = new WebSocket(URL_RT + '?apikey=' + KUNCI + '&vsn=1.0.0'); } catch (e) { return gagal(e); } const t = setTimeout(() => { gagal(Error('lama')); w.close(); }, 9000);
      w.onopen = () => { clearTimeout(t); clearInterval(this.hb); this.hb = setInterval(() => this.lempar('phoenix', 'heartbeat', {}), 25000); ya(); };
      w.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.event === 'phx_reply' && this.tunggu.has(m.ref)) { this.tunggu.get(m.ref)(m.payload.status === 'ok'); this.tunggu.delete(m.ref); } else if (m.event === 'broadcast') { const f = this.T.get(m.topic.slice(9)); if (f) try { f(m.payload.payload); } catch (x) { console.error(x); } } };
      w.onclose = () => { clearTimeout(t); clearInterval(this.hb); if (this.ws !== w) return; this.ws = null; gagal(Error('tutup')); if (this.T.size) setTimeout(() => this.ulang(), 1500); }; }).finally(() => this.janji = null); },
    async ulang() { if (this.ws || !this.T.size) return; try { await this.buka(); for (const [n, f] of [...this.T]) await this.gabung(n, f); } catch (e) { if (this.T.size) setTimeout(() => this.ulang(), 4000); } },
    lempar(topic, event, payload) { const ref = String(++this.no); if (event === 'phx_join') this.jr.set(topic, ref); const join_ref = this.jr.get(topic) || null; if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify({ topic, event, payload, ref, join_ref })); return ref; },
    async gabung(n, f) { this.T.set(n, f); await this.buka(); const ref = this.lempar('realtime:' + n, 'phx_join', { config: { broadcast: { self: false, ack: false }, presence: { enabled: false }, private: false }, access_token: KUNCI }); const ok = await new Promise(r => { this.tunggu.set(ref, r); setTimeout(() => r(false), 7000); }); if (!ok) throw Error('gabung'); },
    lepas(n) { if (this.T.delete(n)) this.lempar('realtime:' + n, 'phx_leave', {}); if (!this.T.size) this.tutup(); },
    kirim(n, payload) { this.lempar('realtime:' + n, 'broadcast', { type: 'broadcast', event: 'g', payload }); },
    tutup() { this.T.clear(); clearInterval(this.hb); const w = this.ws; this.ws = null; if (w) setTimeout(() => w.close(), 250); },
  };
  const utama = () => 'gelut2-' + kode, pribadi = id => 'gelut2-' + kode + '-' + id;

  /* ---------- sambungan langsung ---------- */
  function sambungan(q, terima) { // q = { id, pc, rapi, cepat }
    const pc = q.pc = new RTCPeerConnection(ES), pasang = c => { if (c.label === 'rapi') q.rapi = c; else q.cepat = c; c.onmessage = e => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } terima(m); }; c.onopen = c.onclose = () => ubahJalur(q); };
    pc.ondatachannel = e => pasang(e.channel); pc.onconnectionstatechange = () => { if (q.pc !== pc) return; ubahJalur(q); if (pc.connectionState === 'failed' && O.tuan && (q.coba = (q.coba || 0) + 1) < 3) setTimeout(() => teman.has(q.id) && tawarkan(q), 2500); };
    return { pc, pasang };
  }
  const kumpulIce = pc => new Promise(r => { if (pc.iceGatheringState === 'complete') return r(); const t = setTimeout(r, 1500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); r(); } }); });
  const langsung = q => !!(q.rapi && q.cepat && q.rapi.readyState === 'open' && q.cepat.readyState === 'open' && q.pc.connectionState !== 'failed' && q.pc.connectionState !== 'disconnected');
  function ubahJalur() { if (O.tuan) siarRuang(); else lukisRuang(); }
  async function tawarkan(q) { if (O.paksaCadangan || !window.RTCPeerConnection) return; try { if (q.pc) q.pc.close(); q.rapi = q.cepat = null; const { pc, pasang } = sambungan(q, m => dariTamu(q, m)); pasang(pc.createDataChannel('rapi')); pasang(pc.createDataChannel('cepat', { ordered: false, maxRetransmits: 0 })); await pc.setLocalDescription(await pc.createOffer()); await kumpulIce(pc); if (q.pc === pc) lewatSalur(q, { k: 'sdp', d: pc.localDescription }); } catch (e) { console.warn('rtc', e); } }
  async function jawab(d) { if (O.paksaCadangan || !window.RTCPeerConnection) return; try { if (tuan.pc) tuan.pc.close(); tuan.rapi = tuan.cepat = null; const { pc } = sambungan(tuan, dariTuan); await pc.setRemoteDescription(d); await pc.setLocalDescription(await pc.createAnswer()); await kumpulIce(pc); if (tuan && tuan.pc === pc) lewatSalur(tuan, { k: 'sdp', d: pc.localDescription }); } catch (e) { console.warn('rtc', e); } }
  const lewatSalur = (q, m) => Salur.kirim(pribadi(q.id), m);
  const kirimRapi = (q, m) => { if (langsung(q)) try { return q.rapi.send(JSON.stringify(m)); } catch (e) {} lewatSalur(q, m); };
  const kirimCepat = (q, m) => { if (langsung(q)) { if (q.cepat.bufferedAmount < 60000) try { q.cepat.send(JSON.stringify(m)); } catch (e) {} } else lewatSalur(q, m); };

  /* ---------- pembuat ruang ---------- */
  O.umum = m => { if (O.tuan) for (const q of teman.values()) kirimRapi(q, m); };
  O.ke = (p, m) => { for (const q of teman.values()) if (q.slot === p.slot) kirimRapi(q, m); };
  const dataRuang = () => [{ slot: 0, nama: nick(Simpan.nama), jagoan: Simpan.jagoan }, ...[...teman.values()].map(q => ({ slot: q.slot, nama: q.nama, jagoan: q.jagoan, cad: langsung(q) ? 0 : 1 }))];
  function siarRuang() { if (!O.tuan) return; daftar = dataRuang(); for (const q of teman.values()) kirimRapi(q, { k: 'ruang', slot: q.slot, daftar, kini, main: O.main }); lukisRuang(); }
  async function bikin() {
    const g = ++gen; kode = acakId(4); O.aktif = O.tuan = true; O.tamu = O.main = false; aku = 'T'; slotku = 0; kini = Math.min(kini, Simpan.buka); teman.clear(); status('Membuat ruang…'); await Salur.gabung(utama(), m => { if (!m || !O.tuan) return; if (m.k === 'halo') sambut(m); }); if (g !== gen) return; daftar = dataRuang(); denyut(); tampil('ruang'); lukisRuang();
  }
  async function sambut(m) {
    const id = String(m.id || '').slice(0, 12); if (!/^[A-Z]{8}$/.test(id)) return; let q = teman.get(id); const tolak = a => Salur.kirim(utama(), { k: 'tolak', id, a }); if (m.v !== VERSI) return tolak('versi');
    if (q) return kirimRapi(q, { k: 'ruang', slot: q.slot, daftar, kini, main: O.main }); if (teman.size >= MAKS - 1) return tolak('penuh'); const slot = [1, 2, 3].find(i => ![...teman.values()].some(q => q.slot === i));
    q = { id, slot, nama: nick(m.nama) || 'P' + (slot + 1), jagoan: jagoanSah(m.jagoan), ev: [], akhir: 0, dengar: jam(), c: [0, 0, 0, 0, 0] }; teman.set(id, q); try { await Salur.gabung(pribadi(id), m => m && teman.has(id) && dariTamu(q, m)); } catch (e) { teman.delete(id); return; }
    Suara.koin(3); siarRuang(); tawarkan(q); if (O.main && s && s.mode !== 'menu') { const p = bikinPemain({ jagoan: q.jagoan, slot, nama: q.nama }), L = tegakS()[0] || SAYA; p.atur(L.x, clamp(L.z + .8, ZA, ZB)); p.kebal = 3; PS.push(p); kirimMulai(q); for (const o of teman.values()) if (o !== q) kirimRapi(o, { k: 'susul', d: { slot, nama: q.nama, jagoan: q.jagoan } }); pesan(q.nama + ' ikut gelut!', '', 1); }
  }
  const TOMBOL = ['pukul', 'tendang', 'lompat', 'skill', 'ngebut'], batas = (v, m) => { v = +v; return isFinite(v) ? Math.max(-m, Math.min(m, v)) : 0; };
  function dariTamu(q, m) {
    q.dengar = jam(); if (m.k === 'i') { const p = PS.find(p => p.slot === q.slot); if (m.n <= q.ni) return; q.ni = m.n; if (!Array.isArray(m.c)) return; if (p && p !== SAYA) { p.K.x = batas(m.x, 100) / 100; p.K.z = batas(m.z, 100) / 100; TOMBOL.forEach((n, i) => { if (m.c[i] !== q.c[i]) p.K.tekan[n] = T; }); } q.c = m.c; }
    else if (m.k === 'sdp' && q.pc && q.pc.signalingState === 'have-local-offer') q.pc.setRemoteDescription(m.d).catch(e => console.warn('rtc', e)); else if (m.k === 'jagoan') { q.jagoan = jagoanSah(m.id); siarRuang(); } else if (m.k === 'oke') { if (cut && cut.kata && cut.t > .6) lanjutKata(); } else if (m.k === 'pamit') pergi(q);
  }
  function pergi(q) { if (!teman.delete(q.id)) return; try { q.pc && q.pc.close(); } catch (e) {} Salur.lepas(pribadi(q.id)); if (O.main) { buang(q.slot); O.umum({ k: 'pergi', slot: q.slot }); pesan(q.nama + ' keluar', '', 1); } siarRuang(); }
  function buang(slot) { const p = PS.find(p => p.slot === slot); if (!p || p === SAYA) return; PS = PS.filter(o => o !== p); buangPemain(p); for (const f of F) if (f.inc === p) f.inc = null; pakai(SAYA); if (label[slot]) label[slot].hidden = true; }
  const kirimMulai = q => { q.ev = []; kirimRapi(q, { k: 'mulai', no: s.no, dari: s.gi, seri, slot: q.slot, daftar: PS.map(p => ({ slot: p.slot, jagoan: p.id, nama: p.nick })) }); };
  O.mulai = () => { if (!O.tuan) return; O.main = true; seri++; for (const q of teman.values()) kirimMulai(q); siarRuang(); };
  O.daftar = () => O.aktif && O.main ? (O.tuan ? dataRuang() : daftar).map(d => ({ slot: d.slot, nama: d.nama, jagoan: d.jagoan, saya: d.slot === slotku })) : null;
  O.keRuang = () => { if (!O.tuan) return menu(); O.main = false; O.umum({ k: 'keruang' }); menu(true); $('menu').hidden = true; tampil('ruang'); siarRuang(); };

  /* ---------- tamu ---------- */
  async function masuk(k) {
    const g = ++gen; kode = k; aku = acakId(8); O.aktif = O.tamu = true; O.tuan = O.main = false; tuan = { id: aku, dengar: jam() }; daftar = []; status('Mencari ruang ' + k + '…'); await Salur.gabung(pribadi(aku), m => m && tuan && dariTuan(m)); await Salur.gabung(utama(), m => { if (m && m.k === 'tolak' && m.id === aku) selesai(m.a === 'penuh' ? 'Ruang itu sudah berisi 4 orang.' : 'Versi gamenya beda. Muat ulang halaman di kedua HP.'); }); 
    for (let i = 0; i < 6 && g === gen && !daftar.length; i++) { Salur.kirim(utama(), { k: 'halo', id: aku, v: VERSI, nama: nick(Simpan.nama), jagoan: Simpan.jagoan }); await tidur(1400); } if (g !== gen) return; if (!daftar.length) return selesai('Ruang ' + k + ' tidak ketemu. Cek lagi kodenya.'); Salur.lepas(utama()); denyut();
  }
  function selesai(t) { O.keluar(); if (s && s.mode !== 'menu') menu(); $('menu').hidden = true; tampil('awal'); status(t); }
  function dariTuan(m) {
    if (!tuan) return; tuan.dengar = jam(); switch (m.k) {
      case 's': return simpanKiriman(m); case 'sdp': return void jawab(m.d); case 'ruang': slotku = m.slot; daftar = m.daftar; kini = m.kini; if (!O.main) { tampil('ruang'); if (m.main) status('Menyusul ke pertandingan…'); } lukisRuang(); return;
      case 'mulai': O.main = true; seri = m.seri; slotku = m.slot; daftar = m.daftar; bersihTamu(); mulaiStage(m.no, m.dari); $('stat').hidden = true; return; case 'susul': if (!PS.some(p => p.slot === m.d.slot)) { const p = bikinPemain(m.d); p.atur(SAYA.x, 0); PS.push(p); } return; case 'pergi': return buang(m.slot);
      case 'keruang': O.main = false; bersihTamu(); menu(true); $('menu').hidden = true; tampil('ruang'); return; case 'tutup': return selesai('Pembuat ruang menutup ruangnya.');
      case 'pesan': return pesan(String(m.t), String(m.j || ''), m.kecil); case 'pita': return pitaSkill(m.id, 1); case 'kata': if (m.t) tampilKata(m.w, m.t); else $('kata').hidden = true; return;
      case 'tamat': Simpan.buka = Math.max(Simpan.buka, Math.min(STAGE.length - 1, m.no + 1)); { const b = m.nilai > Simpan.rekor; if (b) Simpan.rekor = m.nilai; catat(); panelTamat(m, b); } return; case 'kalah': Suara.henti(); return panelKalah(m.nilai);
    }
  }
  O.oke = () => tuan && kirimRapi(tuan, { k: 'oke' });
  const hit = [0, 0, 0, 0, 0]; let ki = { x: 0, z: 0, t: 0, h: '', n: 0 };
  O.tekan = n => { const i = TOMBOL.indexOf(n); if (O.tamu && O.main && i >= 0) { hit[i]++; kirimTombol(); } };
  function kirimTombol() { if (!tuan || !O.main) return; const t = jam() - ki.t, l = langsung(tuan), [x, z] = arahKendali(K), X = B2(x), Z = B2(z), h = hit.join(), beda = h !== ki.h || Math.abs(X - ki.x) > 6 || Math.abs(Z - ki.z) > 6 || !X && !Z && (ki.x || ki.z); if (t < (l ? h !== ki.h ? 0 : 30 : 130) || !beda && t < (l ? 100 : 700)) return; ki = { x: X, z: Z, t: jam(), h, n: ki.n + 1 }; kirimCepat(tuan, { k: 'i', n: ki.n, x: X, z: Z, c: hit.slice() }); }

  /* ---------- mencatat efek dan suara di pembuat ruang ---------- */
  const warnaKe = []; let dalam = 0; const catatEv = (...e) => { for (const q of teman.values()) if (q.ev.length < (e[0] === 'p' ? 26 : 70)) q.ev.push(e); };
  const BUNYI = ['mental', 'sandung', 'tabrak', 'kibas', 'seret', 'trik', 'naik', 'gempa', 'lompat', 'koin', 'daya', 'gong', 'peluit', 'hardik', 'setrum', 'api', 'angin', 'jarum', 'cakar', 'gelinding', 'pindai', 'hapus', 'salip', 'klakson', 'hiss', 'aksi', 'gugur', 'henti', 'penuh'];
  const b1 = v => Math.round(v * 100) / 100, bungkus = (o, n, f) => { const asli = o[n]; if (typeof asli !== 'function') return; o[n] = function (...a) { if (O.rekam && O.tuan && !dalam && teman.size) f(a); dalam++; try { return asli.apply(this, a); } finally { dalam--; } }; };
  function pasangCatat() {
    BUNYI.forEach((n, i) => bungkus(Suara, n, a => catatEv('s', i, ...a))); const A = v => b1(v * ARAH);
    bungkus(Efek, 'percik', a => catatEv('p', A(a[0]), b1(a[1]), b1(a[2]), a[3], a[4].join(), a[5] || 1, b1(a[6] || .13))); bungkus(Efek, 'api', a => catatEv('a', A(a[0]), b1(a[1]), b1(a[2]), b1(a[3] * ARAH), a[4] || 3)); bungkus(Efek, 'bintang', a => catatEv('b', A(a[0]), b1(a[1]), b1(a[2]), a[3] || 1, a[4] || 0));
    bungkus(Efek, 'tulis', a => a[0] !== '-' && catatEv('t', a[0], A(a[1]), b1(a[2]), b1(a[3]), a[4] || 1)); bungkus(Efek, 'cincin', a => catatEv('c', A(a[0]), b1(a[1]), a[2] || 1, a[3] || 1)); bungkus(Efek, 'kilat', a => catatEv('k', A(a[0]), b1(a[1]), b1(a[2]), A(a[3]), b1(a[4]), b1(a[5]), a[6] || .16, a[7] || .05, a[8] ? 1 : 0));
  }
  O.catatJarum = m => { if (O.tuan) catatEv('j', P.slot, Efek.jarum.indexOf(m), b1(m.fx), b1(m.fz), b1(m.miring)); };
  function mainkan(e) { const [j, a, b, c, d, g, h, i, k] = e.slice(0), A = ARAH; switch (j) {
    case 's': { const n = BUNYI[a]; if (n && Suara[n]) Suara[n](...e.slice(2)); return; } case 'p': return Efek.percik(a * A, b, c, Math.min(20, d), String(g).split(','), h, i); case 'a': return Efek.api(a * A, b, c, d * A, Math.min(8, g)); case 'b': return Efek.bintang(a * A, b, c, d, g); case 't': return Efek.tulis(a, b * A, c, d, g); case 'c': return Efek.cincin(a * A, b, c, d);
    case 'k': return Efek.kilat(a * A, b, c, d * A, g, h, i, k, e[9]); case 'j': { Efek.pakai(a & 3); const m = Efek.jarum[b]; if (m) { m.position.set(c * A, 8, d); m.miring = g; m.t = 0; } return; } } }

  /* ---------- kiriman keadaan ---------- */
  const ST = ['diam', 'jalan', 'serang', 'sakit', 'terbang', 'kapar', 'bangun', 'pusing', 'menang', 'pose', 'hancur'], JL = ['motor', 'mobil', 'skater', 'satpam', 'bospapan']; let AN, PN, MU, BR, LJ;
  const kamus = () => { if (!AN) { AN = Object.keys(SERANGAN); PN = Object.keys(JURUS); MU = Object.keys(LAWAN); BR = Object.keys(BARANG); LJ = Object.keys(SENJATA); } };
  const kemas = f => [B2(f.x), B2(f.y), B2(f.z), f.dir, ST.indexOf(f.st), B2(f.t), f.st === 'serang' ? AN.indexOf(f.an) : f.st === 'pose' ? PN.indexOf(f.pn) : 0, Math.ceil(f.hp), B2(f.sk), (f.kilat > 0 ? 1 : 0) | (f.getar > 0 ? 2 : 0) | (f.kebal > 0 ? 4 : 0) | (f.lari ? 8 : 0) | (f.hilang ? 16 : 0) | (f.sakitP === JURUS.sakit2 ? 64 : 0) | (f.vy > 0 ? 128 : 0), f.arahJatuh || 1];
  function kemasAlat(p) { Efek.pakai(p.slot); const L = [], e = Efek, X = o => B2(o.position.x * ARAH); if (e.pusar.visible) L.push([0, X(e.pusar), B2(e.pusar.position.y), B2(e.pusar.position.z), B2(e.pusar.scale.x)]); if (e.puting.visible) L.push([1, X(e.puting), 0, B2(e.puting.position.z), B2(e.puting.scale.x)]); if (e.robot.visible) L.push([2, X(e.robot), B2(e.robot.position.y), B2(e.robot.position.z), B2(e.robot.scale.x), B2((e.robot.rotation.y - Math.PI) * ARAH)]); if (e.ayam.visible) L.push([3, X(e.ayam), B2(e.ayam.position.y), B2(e.ayam.position.z), 95]); return L; }
  O.siarkan = () => {
    if (!O.tuan || !teman.size || s.mode === 'menu') return; const t = jam(); let k = null; for (const q of teman.values()) {
      if (t - q.akhir < (langsung(q) ? 48 : 145)) continue; q.akhir = t; if (!k) { kamus(); k = { k: 's', n: seri, t: Math.round(T * 1000), h: [B2(s.kiri), s.nilai, B2(goyang), $('maju').hidden ? 0 : 1], p: PS.map(p => [p.slot, p.power | 0, p.nyawa, p.skill ? B2(p.skill.t) : -1, p.hit, p.gugur ? 1 : 0, B2(p.siap), p.sasaran && p.ts > 0 ? p.sasaran.uid : 0, kemasAlat(p), ...kemas(p)]), f: F.map(f => [f.uid, MU.indexOf(f.jenis), f.v, f.maks, ...kemas(f)]), b: barang.map(b => [b.uid, BR.indexOf(b.n), B2(b.x), B2(b.y), B2(b.z), b.goy > 0 ? 1 : 0]), l: tembak.map(b => [b.uid, LJ.indexOf(b.j), B2(b.x), B2(b.y), B2(b.z), B2(b.t), b.sk]), v: kendara.map(k => [k.uid, JL.indexOf(k.jenis), k.v2, k.anim ? 1 : 0, B2(k.x), B2(k.z), k.arah, B2(k.t), k.g.visible ? 1 : 0, k.skala || 1]) }; pakai(SAYA); }
      kirimCepat(q, Object.assign({ e: q.ev }, k)); q.ev = [];
    }
  };

  /* ---------- tamu menggambar kiriman ---------- */
  let kir = [], selisih = null, jeda_ = .1, sela = .05, tibaT = 0, M = new Map(), D = null, bosAda = false;
  function bersihTamu() { kir = []; selisih = null; sela = .05; tibaT = 0; M.clear(); D = null; bosAda = false; }
  function simpanKiriman(m) { if (!O.main || m.n !== seri) return; m.t /= 1000; if (kir.length && m.t <= kir[kir.length - 1].t) return; const t = jam() / 1000, d = m.t - t; if (tibaT) sela += (Math.min(.5, t - tibaT) - sela) * .08; tibaT = t; selisih = selisih === null || Math.abs(d - selisih) > .6 ? d : selisih + (d - selisih) * (d > selisih ? .25 : .06); kir.push(m); if (kir.length > 40) kir.splice(0, 20); }
  const campurkan = (f, a, b, u, o) => { // o = letak awal data badan di dalam baris
    const L = b && Math.abs(b[o] - a[o]) < 260 ? u : 0, m = i => (a[o + i] + (b ? (b[o + i] - a[o + i]) * L : 0)) / 100, st = ST[a[o + 4]] || 'diam', fl = a[o + 9]; f.x = m(0); f.y = m(1); f.z = m(2); f.dir = a[o + 3]; if (st === 'terbang' && f.st !== 'terbang') f.putar = 0; f.st = st; f.t = b && b[o + 4] === a[o + 4] && b[o + 6] === a[o + 6] && b[o + 5] >= a[o + 5] ? (a[o + 5] + (b[o + 5] - a[o + 5]) * u) / 100 : a[o + 5] / 100;
    if (st === 'serang') { f.an = AN[a[o + 6]]; f.a = SERANGAN[f.an]; if (!f.a) f.st = 'diam'; } else { f.a = null; if (st === 'pose') f.pn = PN[a[o + 6]]; } f.hp = a[o + 7]; f.sk = m(8); if (fl & 1) f.kilat = .03; if (fl & 2) f.getar = .03; f.kebal = fl & 4 ? 1 : 0; f.lari = fl & 8 ? 1 : 0; f.hilang = fl & 16 ? 1 : 0; f.sakitP = fl & 64 ? JURUS.sakit2 : JURUS.sakit1; f.vy = fl & 128 ? 1 : -1; f.arahJatuh = a[o + 10]; if (f.hilang) f.lepas(); };
  const selaras = (jenis, baris, buat, isi, hapus) => { const ada = new Set(); for (const r of baris) { const k = jenis + r[0]; ada.add(k); let o = M.get(k); if (!o) { o = buat(r); if (!o) continue; M.set(k, o); } isi(o, r); } for (const [k, o] of M) if (k[0] === jenis && !ada.has(k)) { M.delete(k); hapus(o); } };
  O.majuTamu = dt => {
    T += dt; kirimTombol(); if (!kir.length) return banner(); kamus(); jeda_ += (Math.min(.45, sela * 1.6 + .03) - jeda_) * Math.min(1, dt * 2); const akhir = kir[kir.length - 1], rt = Math.min(akhir.t, jam() / 1000 + selisih - jeda_); let i = 0; while (i < kir.length - 1 && kir[i + 1].t <= rt) i++; for (let j = 0; j <= i; j++) if (!kir[j].x) { kir[j].x = 1; for (const e of kir[j].e) try { mainkan(e); } catch (x) {} } kir.splice(0, i);
    const a = kir[0], b = kir[1], u = b ? clamp((rt - a.t) / (b.t - a.t), 0, 1) : 0, cari = (L, id) => L && L.find(r => r[0] === id); s.lebar = LEBAR; s.kiri = (a.h[0] + (b ? (b.h[0] - a.h[0]) * u : 0)) / 100; s.nilai = a.h[1]; goyang = Math.max(goyang, a.h[2] / 100); $('maju').hidden = !a.h[3]; s.waktu += dt;
    selaras('f', a.f, r => { const j = MU[r[1]]; if (!j) return null; const f = ambil(j, r[2] % LAWAN[j].V.length); f.J.hp = r[3]; f.atur(r[4] / 100, r[6] / 100); f.uid = r[0]; f.dir = f.sd = r[7]; F.push(f); if (f.J.bos) { s.bosnya = f; $('hBos').hidden = false; $('hBosN').textContent = f.J.n; laguCepat(1.12); } return f; }, (f, r) => campurkan(f, r, cari(b && b.f, r[0]), u, 4), f => { f.lepas(); F = F.filter(o => o !== f); });
    for (const p of PS) { const r = cari(a.p, p.slot); if (!r) continue; const g = !!r[5]; if (g && !p.gugur) p.lepas(); if (!g && p.gugur) p.r.g.visible = p.by.visible = true; p.gugur = g; const hp0 = p.hp; p.power = r[1]; p.nyawa = r[2]; p.hit = r[4]; p.siap = r[6] / 100; campurkan(p, r, cari(b && b.p, p.slot), u, 9); if (p === SAYA && p.hp < hp0 - 1) getar(hp0 - p.hp > 9 ? 50 : 20); p.sasaran = r[7] ? M.get('f' + r[7]) || null : null; p.ts = p.sasaran ? 1 : 0;
      if (r[3] >= 0) { if (!p.skill) { p.r.netral(); p.skill = { id: p.id, d: LAMA[p.id], t: 0 }; p.gaya = gayaSkill(p, p.skill); } p.skill.t = r[3] / 100; } else if (p.skill) { p.skill = null; p.gaya = null; p.r.netral(); } Efek.pakai(p.slot); const L = r[8], halus = (o, q) => { const x = q[1] / 100 * ARAH; if (!o.visible || Math.abs(o.position.x - x) > 3) o.position.set(x, q[2] / 100, q[3] / 100); else o.position.lerp(WW.set(x, q[2] / 100, q[3] / 100), Math.min(1, dt * 18)); o.visible = true; o.scale.setScalar(q[4] / 100); }; let ada = 0;
      for (const q of L) { ada |= 1 << q[0]; if (q[0] === 0) { halus(Efek.pusar, q); Efek.pusar.children.forEach((m, i) => m.rotation.y = T * 21 * (1 + i * .12) + i * 2.1); } else if (q[0] === 1) { halus(Efek.puting, q); const o = Efek.puting.position; Efek.liuk(o.x, o.z, q[4] / 100, T); } else if (q[0] === 2) { halus(Efek.robot, q); Efek.robot.rotation.y = Math.PI + q[5] / 100 * ARAH; } else if (q[0] === 3) { halus(Efek.ayam, q); Efek.ayam.rotation.set(0, T * 3, .3); } } if (!(ada & 1)) Efek.pusar.visible = false; if (!(ada & 2)) Efek.puting.visible = false; if (!(ada & 4)) Efek.robot.visible = false; if (!(ada & 8)) Efek.ayam.visible = false; }
    selaras('b', a.b, r => BR[r[1]] && taruh(BR[r[1]], r[2] / 100, r[4] / 100), (o, r) => { o.t += dt; o.x = r[2] / 100; o.y = r[3] / 100; o.z = r[4] / 100; o.goy = r[5] ? .05 : 0; lukisBarang(o, dt); }, o => { scene.remove(o.m, o.by); barang = barang.filter(q => q !== o); });
    selaras('l', a.l, r => LJ[r[1]] && { m: wujudLempar(LJ[r[1]], r[6]) }, (o, r) => { const q = cari(b && b.l, r[0]), n = i => (r[i] + (q ? (q[i] - r[i]) * u : 0)) / 100; o.m.position.set(ARAH * n(2), n(3), n(4)); o.m.rotation.set(n(5) * 13, n(5) * 3, 0); }, o => scene.remove(o.m));
    selaras('v', a.v, r => { const k = wujudKendara(JL[r[1]], r[2], r[6], r[3] ? JL[r[1]] === 'satpam' ? motorSatpam : papanBos : null, r[9] === 1 ? 0 : r[9]); k.lb = JL[r[1]] === 'mobil' ? 1.15 : .85; kendara.push(k); return k; }, (k, r) => { const q = cari(b && b.v, r[0]), n = i => (r[i] + (q && q[8] === r[8] ? (q[i] - r[i]) * u : 0)) / 100; k.z = r[5] / 100; lukisJalur(k, n(7)); k.g.visible = !!r[8]; k.g.position.set(ARAH * n(4), 0, k.z); if (k.anim) k.anim.gerak(T * 14, 0); }, k => { scene.remove(k.g); if (k.j) k.j.visible = false; kendara = kendara.filter(o => o !== k); });
    ramal(dt, cari(akhir.p, SAYA.slot)); pakai(SAYA); banner();
  };
  function ramal(dt, r) { // jagoan sendiri langsung menjawab stik, lalu disesuaikan pelan-pelan dengan hitungan pembuat ruang
    const p = SAYA; if (!r) return; if (!D) D = { x: p.x, z: p.z, vx: 0, vz: 0 }; const st = ST[r[13]], bebas = (st === 'diam' || st === 'jalan') && (p.st === 'diam' || p.st === 'jalan') && !r[10] && p.y <= 0 && !p.skill && !p.siap && !p.gugur && p.hp > 0 && $('kata').hidden;
    if (!bebas) { D.vx = D.vz = 0; const e = Math.exp(-dt * 9); D.x = p.x + clamp(D.x - p.x, -1.5, 1.5) * e; D.z = p.z + clamp(D.z - p.z, -1.5, 1.5) * e; p.x = D.x; p.z = D.z; return; }
    const [ax, az] = arahKendali(K), v = 4.5 * SIFAT[p.id].laju * (p.lari ? 1.75 : 1), g = Math.min(1, dt * (p.lari ? 6 : 13)), m = Math.abs(ax) + Math.abs(az) > .15; D.vx += (ax * v - D.vx) * g; D.vz += (az * v * .68 - D.vz) * g; const sx = r[9] / 100, sz = r[11] / 100, lat = jeda_ + .06, bawa = (n, s, w) => { const e = s - n, d = .1 + Math.abs(w) * lat * 1.4; return n + Math.sign(e) * Math.max(0, Math.abs(e) - d) * Math.min(1, dt * 9) + e * Math.min(1, dt * (m ? .8 : 5)); };
    D.x = clamp(bawa(D.x + D.vx * dt, sx, D.vx), s.kiri + .5, s.kiri + s.lebar - .5); D.z = clamp(bawa(D.z + D.vz * dt, sz, D.vz), ZA, ZB); if (Math.abs(D.x - sx) > 3) D.x = sx; p.x = D.x; p.z = D.z; if (Math.abs(ax) > .2) p.dir = Math.sign(ax); p.st = m ? 'jalan' : 'diam';
  }
  function banner() { const t = jam() / 1000 - tibaT, e = $('stat'), d = O.main && tibaT && t > 2; e.hidden = !d; if (d) e.textContent = 'Menunggu pembuat ruang…'; }

  /* ---------- denyut, HUD teman, dan layar ruang ---------- */
  function denyut() { clearInterval(denyutT); denyutT = setInterval(() => { if (!O.aktif) return clearInterval(denyutT); const t = jam(); if (O.tuan) { for (const q of [...teman.values()]) { if (t - q.dengar > 15000) pergi(q); else if (t - (q.hb || 0) > 4000) { q.hb = t; kirimRapi(q, { k: 'hb' }); } } } else if (tuan) { if (t - tuan.dengar > 20000) return selesai('Sambungan ke ruang terputus.'); if (t - (tuan.hb || 0) > 4000) { tuan.hb = t; kirimRapi(tuan, { k: 'hb' }); } } }, 1000); }
  O.keluar = () => { if (!O.aktif) return; gen++; clearInterval(denyutT); if (O.tuan) O.umum({ k: 'tutup' }); else if (tuan) kirimRapi(tuan, { k: 'pamit' }); const L = [...teman.values(), tuan]; setTimeout(() => L.forEach(q => { try { q && q.pc && q.pc.close(); } catch (e) {} }), 400); teman.clear(); tuan = null; daftar = []; O.aktif = O.tamu = O.tuan = O.main = false; Salur.tutup(); bersihTamu(); for (const l of label) if (l) l.hidden = true; $('hTeman').innerHTML = ''; $('stat').hidden = true; $('tLanjut').disabled = $('kLagi').disabled = false; };
  const label = [], bar = []; const V = new THREE.Vector3();
  O.hud = () => {
    if (!O.aktif) return; const e = $('gl'), w = e.clientWidth, h = e.clientHeight; for (const p of PS) { let l = label[p.slot]; if (!l) { l = label[p.slot] = document.createElement('b'); l.className = 'label'; l.style.color = WARNA[p.slot]; $('hud').append(l); } const n = p.nick || p.r.T.n; if (l.textContent !== n) l.textContent = n; const mati = p.gugur || !$('kata').hidden; l.hidden = mati; if (!mati) { V.set(ARAH * p.x, p.y + (p.r.T.tinggi || 2.15) * p.sk + .25, p.z).project(cam); l.style.transform = `translate(-50%,-100%) translate(${((V.x + 1) * w / 2).toFixed(1)}px,${((1 - V.y) * h / 2).toFixed(1)}px)`; }
      if (p === SAYA) continue; let b = bar[p.slot]; if (!b || !b.isConnected) { b = bar[p.slot] = document.createElement('div'); b.innerHTML = '<img alt=""><p><b></b><span class="bar"><i></i></span></p>'; $('hTeman').append(b); } if (b.d !== p.id + n) { b.d = p.id + n; b.querySelector('img').src = foto[p.id].muka; b.querySelector('b').textContent = n; b.style.setProperty('--w', WARNA[p.slot]); } b.classList.toggle('gugur', p.gugur); b.querySelector('i').style.transform = `scaleX(${Math.max(0, p.hp / p.maks).toFixed(2)})`; }
    for (const i in bar) if (bar[i].isConnected && !PS.some(p => p.slot === +i)) bar[i].remove();
  };
  const status = t => { $('rStatus').textContent = t; };
  function tampil(v) { $('bareng').hidden = false; $('rAwal').hidden = v !== 'awal'; $('rRuang').hidden = v !== 'ruang'; status(''); if (v === 'awal') { $('rNama').value = Simpan.nama || ''; $('rMulai').hidden = true; for (const b of [$('rBikin'), $('rMasuk')]) b.disabled = false; } }
  function lukisRuang() {
    if ($('rRuang').hidden) return; $('rKode').textContent = kode; $('rMulai').hidden = !O.tuan; const K = $('rKursi'); K.innerHTML = ''; for (let i = 0; i < MAKS; i++) { const d = daftar.find(d => d.slot === i), e = document.createElement('div'); e.style.setProperty('--w', WARNA[i]); if (d) { const g = document.createElement('img'), b = document.createElement('b'), m = document.createElement('small'); g.alt = ''; g.src = foto[jagoanSah(d.jagoan)].muka; b.textContent = (d.nama || 'P' + (i + 1)) + (i === slotku ? ' (kamu)' : ''); m.textContent = i === 0 ? 'Pembuat ruang' : d.cad ? 'Lewat server, agak telat' : 'Sambungan langsung'; e.append(g, b, m); } else { e.className = 'kosong'; e.textContent = 'Kosong'; } K.append(e); }
    const saya = daftar.find(d => d.slot === slotku); for (const b of $('rJagoan').children) b.setAttribute('aria-checked', !!saya && b.dataset.id === saya.jagoan); [...$('rStage').children].forEach((b, i) => { b.setAttribute('aria-checked', i === kini); b.disabled = !O.tuan || i > Simpan.buka; }); if (!O.tuan) status(O.main ? '' : 'Menunggu pembuat ruang memulai…'); else status(daftar.length < 2 ? 'Bagikan kodenya ke teman, atau mulai duluan. Teman bisa menyusul.' : daftar.length + ' orang siap.');
  }
  const jalankan = async f => { for (const b of [$('rBikin'), $('rMasuk')]) b.disabled = true; Simpan.nama = nick($('rNama').value); catat(); layarPenuh(); try { await f(); } catch (e) { console.warn(e); O.keluar(); tampil('awal'); status(/claude/.test(location.hostname) ? 'Main bareng hanya jalan di versi web: amarmxn.github.io/thegaduns-rmg2' : 'Tidak bisa tersambung ke server ruang. Cek internet, lalu coba lagi.'); } };
  O.tautan = () => location.origin + location.pathname + '?ruang=' + kode;
  O.pasang = () => {
    pasangCatat(); $('mBareng').onclick = () => { Suara.kursor(); $('menu').hidden = true; tampil('awal'); Suara.putar('pilih'); }; $('rBalik').onclick = () => { if (O.aktif) { O.keluar(); tampil('awal'); } else menu(); }; $('rBikin').onclick = () => jalankan(bikin); const kirimKode = () => { const k = $('rIsi').value.toUpperCase().replace(/[^A-Z]/g, ''); if (k.length !== 4) return status('Kode ruang terdiri dari 4 huruf.'); jalankan(() => masuk(k)); }; $('rMasuk').onclick = kirimKode; $('rIsi').onkeydown = e => { if (e.key === 'Enter') kirimKode(); };
    $('rJagoan').innerHTML = TOKOH.map(t => `<button role="radio" data-id="${t.id}" aria-label="${t.n}"><img alt="" src="${foto[t.id].muka}"></button>`).join(''); for (const b of $('rJagoan').children) b.onclick = () => { Simpan.jagoan = b.dataset.id; catat(); Suara.kursor(); if (O.tuan) siarRuang(); else if (tuan) kirimRapi(tuan, { k: 'jagoan', id: Simpan.jagoan }); };
    $('rStage').innerHTML = STAGE.map(S => `<button role="radio" class="kecil">${S.n}</button>`).join(''); [...$('rStage').children].forEach((b, i) => b.onclick = () => { kini = i; Suara.kursor(); siarRuang(); }); $('rMulai').onclick = () => { if (!O.tuan) return; Suara.gong(); O.main = true; mulaiStage(kini); };
    $('rBagi').onclick = async () => { const url = O.tautan(), text = 'Ayo gelut bareng di The Gaduns 2! Kode ruang: ' + kode; try { if (navigator.share) return await navigator.share({ title: 'The Gaduns 2', text, url }); await navigator.clipboard.writeText(text + ' ' + url); status('Tautan sudah disalin. Tinggal tempel ke teman.'); } catch (e) { if (e.name !== 'AbortError') status('Kasih tahu kodenya ke teman: ' + kode); } };
    addEventListener('pagehide', () => O.keluar()); document.addEventListener('visibilitychange', () => { if (document.hidden) { K.tombol = {}; K.stik = null; if (O.tamu) kirimTombol(); } });
  };
  O.dariTautan = () => { const k = (new URLSearchParams(location.search).get('ruang') || '').toUpperCase(); if (/^[A-Z]{4}$/.test(k)) { $('menu').hidden = true; tampil('awal'); $('rIsi').value = k; status('Isi namamu, lalu tekan Masuk.'); } };
  O.ukur = () => ({ jeda: jeda_, sela, kir: kir.length, M: M.size, langsung: O.tuan ? [...teman.values()].map(langsung) : tuan && langsung(tuan), kode, slotku, teman: teman.size });
  return O;
})();
