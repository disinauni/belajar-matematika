# Changelog

Semua perubahan penting pada proyek belajar-matematika dicatat di file ini. Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

### Added
- Kerangka situs keluarga `belajar-*` (Astro v7, React islands, TypeScript strict, Tailwind v4, i18n `/id/` + `/en/`, mode gelap, progres di localStorage), diadaptasi dari belajar-sql tanpa bagian khusus SQL (playground, glosarium, sql.js).
- **Unit 1 — Mencacah Dasar** (C01–C08 rantai kombinatorika, 8 lesson × ID/EN): mencacah sistematis, diagram pohon, aturan perkalian, aturan penjumlahan, struktur soal (kali atau tambah), dengan/tanpa pengembalian, batasan, dan komplemen. Logika, komponen peraga, dan teks dibawa dari riset-prototype (PR #64, #66) dengan struktur folder yang sama di `src/kombinatorika/`.
- Unit 2–5 (C09–C40) tercantum di kurikulum sebagai "Segera Hadir", tanpa tautan ke halaman yang belum ada.
- Lencana unit diturunkan dari kurikulum (hanya unit yang sudah dibuka), bukan dari daftar jumlah lesson yang disinkronkan manual.
- Branding sendiri: favicon dan og-image ungu dengan ikon pohon pilihan (satu akar, tiga daun), ilustrasi beranda pohon 2 × 3 = 6.
- `KaTeX` untuk notasi matematika; aturan CSS global `overflow-wrap: break-word` dan gulir horizontal untuk rumus display yang lebar (temuan audit layar HP).
- CI (typecheck, unit test, build, e2e) dan `vercel.json` dengan security headers.
- Live di [belajar-matematika.disinauni.my.id](https://belajar-matematika.disinauni.my.id): `homepage` di `package.json`, badge Deploy, dan section Deployment README sekarang menunjuk ke domain itu.
- **Unit 2 — Susunan & Faktorial** (C09–C16, 8 lesson × ID/EN): objek dapat/tidak dapat dibedakan, urutan penting atau tidak, n!, faktorial rekursif dan 0! = 1, permutasi r dari n, kombinasi (dibagi k! karena kelompoknya sama besar), simetri C(n,k) = C(n,n−k), dan permutasi dengan huruf kembar. Terjemahan dibangun dulu di riset-prototype (PR #68), termasuk perbaikan teks Indonesia yang tertulis langsung di beberapa komponen peraga. Soal kata di C16 versi Inggris memakai kata dengan struktur huruf kembar yang sama (BANANAS, MAMMA), jadi semua jawaban identik dengan versi Indonesia.
- Tes yang memastikan angka yang ditulis di dalam teks terjemahan (opsi, prompt, verdict) sama dengan versi Indonesianya, karena tipe `Terjemahan<T>` hanya menjaga field bilangan.
- **Unit 3 — Kombinasi & Binomial** (C17–C24, 8 lesson × ID/EN): mencacah dua cara, argumen bijektif, pencacahan berlebih, rekurensi Pascal, dua bukti (kombinatorial dan aljabar) untuk satu identitas, teorema binomial, inklusi–eksklusi, dan prinsip sarang merpati. Unit ini beralih dari "berapa banyak?" ke membuktikan, termasuk isian ekspresi yang diperiksa mesin (C21–C23). Terjemahan dibangun dulu di riset-prototype (PR #70).
- Tes yang memastikan pemeriksa ekspresi dan umpan balik jawaban versi Inggris (C21–C23) memutuskan hal yang sama dengan versi Indonesia, karena pesannya ditulis ulang saat diterjemahkan.
- **Unit 4 — Strategi Mencacah** (C25–C32, 8 lesson × ID/EN): bintang dan sekat, empat kasus objek ke kotak, susunan melingkar, memilih strategi (per kasus, komplemen, inklusi–eksklusi), rekursi, jalur pada grid, ledakan kombinatorial, dan ruang pencarian. Terjemahan dibangun dulu di riset-prototype (PR #72), termasuk teks Inggris peraga yang sebelumnya hanya ringkasan dan teks Indonesia yang ikut tampil di versi Inggris (satuan waktu, langkah jalur, nama kegiatan). Grid C30 versi Inggris menulis langkah sebagai R/U (right/up), bukan K/A.
- **Unit 5 — Mencacah untuk Peluang** (C33–C40, 8 lesson × ID/EN): hasil yang berpeluang sama sebagai klaim yang harus dicacah, peluang sebagai rasio dua cacah, pembilang dan penyebut yang wajib mencacah benda yang sama, sebaran binomial, orde besaran, banyaknya himpunan bagian, koefisien binomial di luar kombinatorika, dan C(n, 2) sebagai satu bilangan yang ditemukan empat jalan. Dengan unit ini seluruh rantai kombinatorika C01–C40 tersedia dalam dua bahasa. Terjemahan dibangun dulu di riset-prototype (PR #75), termasuk teks Inggris peraga yang sebelumnya hanya ringkasan dan angka yang kini diformat mengikuti bahasa (3,600 dan 2.8% di versi Inggris). Urutan tembakan C36 versi Inggris ditulis H/M (hit/miss), bukan M/G.
- **Panggung peraga di C01–C06 dan C09**: setiap peraga kini dibuka dengan tebakan. Pelajar menebak sebuah angka dulu, kontrolnya terbuka sesudah itu, dan hasilnya dibandingkan dengan tebakan itu. Bendanya digambar, bukan ditulis sebagai kata: lemari kemeja dan celana dengan daftar berupa kartu pakaian (C01), pohon bergambar yang benar-benar tumbuh (C02), cabang kemeja baru yang tumbuh di pohon yang sama (C03), dua kelompok kartu bilangan yang disatukan sampai kartu irisannya menumpuk (C04), dua tafsiran soal kafe yang dibuka satu per satu (C05), bola yang diambil sendiri dari kotak (C06), serta di C09 daftar pakaian yang baris kembarnya menumpuk saat warna kemeja dihapus, ilustrasi situasi di latihan Cocokkan, dan 20 kado yang menumpuk di Cabut Nama. Geraknya memakai transisi CSS tanpa library animasi dan mati bila perangkat meminta gerak dikurangi. Dibangun dan diuji dulu di riset-prototype (PR #77, #79) setelah audit daya tarik peraga.

### Changed
- Lencana "Tamat Semua Unit" sekarang menuntut Unit 1 dan Unit 2; menamatkan Unit 1 saja tidak lagi membukanya.
- Dengan Unit 3 terbuka, lencana "Tamat Semua Unit" menuntut Unit 1–3.
- Dengan Unit 4 terbuka, lencana "Tamat Semua Unit" menuntut Unit 1–4.
- Dengan Unit 5 terbuka, lencana "Tamat Semua Unit" menuntut kelima unit.
- Di C01–C06 dan C09, prosa pembuka yang menjelaskan konsep sebelum pelajar sempat menebak diganti satu pengait pendek: situasinya saja, tanpa istilah dan tanpa angka jawaban. Sisa prosanya disunting menjadi bagian "Yang barusan terjadi" yang tampil setelah peraga selesai dan merujuk ke apa yang baru dilihat pelajar. Di layar HP, tombol tebakan pertama kini muncul jauh lebih awal. Dibangun di riset-prototype (PR #81, #83).

### Fixed
- Umpan balik versi Inggris di beberapa latihan (isian ekspresi, estimasi orde, argumen, susun pembagi) menulis "1 attempts"; kini "1 attempt".
- Judul tab beranda versi Indonesia tergandakan ("Belajar Matematika | Belajar Matematika") karena layout selalu menambahkan nama situs di belakang judul halaman, padahal judul beranda sudah berupa nama situs itu sendiri. Nama situs sekarang hanya ditambahkan bila belum ada di judul.
