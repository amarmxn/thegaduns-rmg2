# The Gaduns 2: Gelut Jalanan

Sekuel The Gaduns: Rolling Madness. Beat 'em up menyamping, selalu landscape, tanpa proses build: buka `index.html` lewat server web apa pun.

- `js/rm/` salinan apa adanya dari Rolling Madness (jagoan, pemandangan, suara), kecuali logo </> di dada Maestro (model.js dan pemain.js) sampai game pertama memuat logo yang sama. Jangan diubah di sini; salin ulang bila game pertama berubah.
- `js/petarung.js` pose (`JURUS`), musuh dan bos (`LAWAN`), data serangan (`SERANGAN`).
- `js/gerakan.js` slide, tendangan, dan kombo khas tiap jagoan (`GERAK`), dengan urutan tombol P/T/S.
- Nomor versi ada di `VERSI` (game.js); naikkan tiap rilis.
- `js/stage.js` tiga stage: urutan zona, gelombang musuh (`G`), dialog, barang. `ARAH` 1 = maju ke kanan, -1 = ke kiri.
- `js/efek.js` percikan, kata komik, efek skill. `js/game.js` aturan main, akal musuh, jurus bos, skill, kamera, antarmuka.
- Sifat jagoan ada di `SIFAT`, lama skill di `LAMA`, tingkat kesulitan di `SULIT` (game.js).
- Kendali: panah/WASD, J pukul, K tendang, L/spasi lompat, Shift ngebut, H skill, P jeda. Di HP: stik kiri, tombol kanan.
- `alat/` bot penguji Playwright (`node b.mjs <stage 0-2> <arah> <jagoan,...>`), sesuaikan jalur folder di `uji.mjs`.

## Main bareng (v2.0)
- `js/online.js`: ruang berkode 4 huruf, maksimal 4 orang. Pembuat ruang menghitung seluruh pertandingan, tamu mengirim tombol dan menggambar kiriman keadaan (20 kali per detik).
- Sambungan langsung lewat WebRTC; Supabase Realtime untuk bertemu, dan jalur cadangan (sekitar 7 kali per detik) bila sambungan langsung gagal. Paket gratis Supabase: 2 juta pesan per bulan, 200 sambungan.
- Hanya jalan di situs web, bukan di halaman Claude, karena halaman Claude tidak boleh menyambung ke luar.
- Keadaan tiap jagoan (skill, power, nyawa, kombo) ada di objek `Petarung`; `P` = yang sedang diproses, `SAYA` = pemain di layar ini, `PS` = semua pemain. Efek dan suara baru harus lewat `Efek`/`Suara` supaya ikut tercatat untuk tamu.
