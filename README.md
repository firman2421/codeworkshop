# CODEWORKSHOP — Pengelolaan Lokakarya Pemrograman

**Proyek UAS Pemrograman Web 1**

## Identitas Mahasiswa

- Nama: Firman
- Nomor Absen: 26
- NIM: [Lengkapi NIM]
- Mata Kuliah: Pemrograman Web 1
- Program Studi: Sistem Informasi S-1
- Perguruan Tinggi: Universitas Pamulang, Kampus Serang

## 1. Deskripsi Aplikasi

CODEWORKSHOP merupakan website simulasi pengelolaan kegiatan lokakarya
pemrograman. Website ini membantu calon peserta melihat daftar workshop,
mencari topik pembelajaran, memeriksa susunan acara, mengisi formulir,
memilih jenis tiket, dan melihat riwayat pendaftaran.

Project dibuat sebagai aplikasi sisi depan untuk kebutuhan UAS. Data workshop,
mentor, jadwal, kapasitas, dan harga merupakan data simulasi.

## 2. Konsep dan Identitas Visual

Konsep desain yang digunakan adalah **Swiss Tech Conference**. Tampilan
mengadaptasi karakter poster konferensi teknologi dengan tipografi tegas,
penomoran acara, susunan informasi editorial, dan tata letak modular.

### Palet warna

| Nama warna | Kode | Penggunaan |
|---|---|---|
| Deep Forest | `#173B35` | Latar utama dan navigasi |
| Signal Orange | `#FF684A` | Aksen, nomor, dan tombol utama |
| Pale Mint | `#D9E9DE` | Bidang informasi dan penekanan |
| Light Gray | `#F0F1ED` | Latar halaman |
| Charcoal | `#222724` | Teks utama |

### Tipografi

- **Barlow Condensed** untuk judul dan angka besar.
- **Source Sans 3** untuk isi dan informasi umum.
- **Fira Code** untuk label teknis dan penanda data.

Website tidak menggunakan Space Grotesk, Inter, atau Playfair Display.

## 3. Tujuan Aplikasi

1. Menyediakan informasi workshop pemrograman yang dapat dipilih peserta.
2. Memudahkan pencarian dan penyaringan workshop berdasarkan kategori
   serta tingkat kemampuan.
3. Menampilkan susunan acara, waktu, materi, mentor, dan durasi kegiatan.
4. Menyediakan formulir pendaftaran dan pemesanan tiket.
5. Menghitung biaya tiket secara otomatis berdasarkan jenis dan jumlah tiket.
6. Menyimpan data pendaftaran dan menampilkan riwayat melalui LocalStorage.

## 4. Halaman dan Fitur

### A. Beranda — `index.html`

- Poster utama informasi kegiatan.
- Pengantar CODEWORKSHOP.
- Kisi bidang pembelajaran.
- Daftar agenda workshop terdekat dengan nomor kegiatan.
- Tautan menuju daftar workshop dan formulir pendaftaran.

### B. Daftar Workshop — `workshops.html`

- Delapan pilihan workshop.
- Pencarian langsung berdasarkan nama, kategori, deskripsi, kode, atau mentor.
- Filter kategori workshop.
- Filter tingkat kemampuan.
- Informasi mentor, tanggal, durasi, tingkat, harga, dan ketersediaan kursi.
- Tombol untuk melihat materi setiap workshop.
- Tautan menuju formulir pendaftaran.
- Timeline vertikal susunan acara yang berubah sesuai workshop pilihan.

### C. Pendaftaran — `register.html`

- Formulir data peserta.
- Validasi nama, email, nomor WhatsApp, instansi, dan pilihan workshop.
- Pilihan tiket Reguler, Mahasiswa, dan Premium.
- Pengaturan jumlah tiket.
- Pilihan metode pembayaran simulasi.
- Ringkasan tiket yang diperbarui secara otomatis.
- Perhitungan harga satuan dan total pembayaran.
- Pemeriksaan ketersediaan kursi.
- Kode pendaftaran setelah data berhasil disimpan.
- Riwayat pendaftaran yang tersimpan pada browser.

## 5. Teknologi yang Digunakan

- HTML5 dengan elemen semantik.
- CSS3 untuk tata letak dan desain responsif.
- JavaScript Vanilla untuk logika aplikasi.
- jQuery 3.7.1 untuk fitur pencarian langsung workshop.
- LocalStorage untuk menyimpan data pendaftaran pada browser.

Tidak menggunakan framework antarmuka atau backend.

## 6. Penerapan Konsep Pemrograman

### Function

Function digunakan untuk memisahkan proses aplikasi menjadi bagian yang
lebih mudah dipahami. Contohnya:

- `formatRupiah()` untuk mengubah angka menjadi format mata uang Rupiah.
- `cariWorkshop()` untuk mengambil data workshop.
- `hitungKursiTersedia()` untuk menghitung sisa kursi.
- `hitungHargaTiket()` untuk menghitung harga tiket.
- `validasiFormulir()` untuk memeriksa data pendaftaran.
- `tampilkanRiwayatPendaftaran()` untuk menampilkan data tersimpan.

### Selection

Percabangan `if`, `else if`, dan `else` digunakan untuk memeriksa kelengkapan
formulir, menentukan status ketersediaan kursi, memilih harga tiket, dan
menampilkan pesan kesalahan.

### Looping

Perulangan digunakan melalui metode `map()`, `filter()`, `find()`,
`forEach()`, dan `reduce()`. Contohnya adalah menampilkan daftar workshop,
menyaring hasil pencarian, membangun timeline, serta menjumlahkan tiket dan
total biaya pendaftaran.

### Object dan Array

`DATA_WORKSHOP` merupakan array yang berisi objek data workshop. Setiap objek
menyimpan identitas, kategori, deskripsi, mentor, jadwal, tingkat, harga,
kapasitas, dan daftar materi.

`JENIS_TIKET` merupakan objek yang menyimpan faktor pengali harga untuk setiap
jenis tiket. Data pendaftaran juga disimpan dalam bentuk objek.

### DOM Manipulation

Manipulasi DOM digunakan untuk memperbarui daftar workshop, hasil pencarian,
timeline kegiatan, ringkasan tiket, pesan validasi, konfirmasi pendaftaran,
dan riwayat peserta.

### EventListener

`addEventListener()` digunakan untuk menangani klik navigasi, perubahan filter,
input pencarian, perubahan pilihan tiket, perubahan jumlah tiket, dan
pengiriman formulir.

### jQuery

jQuery digunakan pada kolom pencarian workshop. Event `input` membaca kata
kunci saat peserta mengetik, kemudian memperbarui daftar workshop tanpa
memuat ulang halaman.

### LocalStorage

Data pendaftaran disimpan menggunakan kunci `codeWorkshopRegistrations`.
Data dibaca kembali untuk menampilkan riwayat dan menghitung tiket yang sudah
dipesan. Penyimpanan ini hanya berlaku pada browser dan perangkat yang sama.

## 7. Aturan Harga Tiket

Harga Reguler menggunakan harga dasar workshop.

- Reguler: 100% dari harga dasar.
- Mahasiswa: 80% dari harga dasar.
- Premium: 160% dari harga dasar.

Total biaya dihitung dari harga satu tiket dikalikan jumlah tiket.

## 8. Pemeriksaan Kapasitas

Sisa kursi dihitung dari kapasitas workshop dikurangi jumlah peserta awal dan
jumlah tiket yang telah tercatat pada LocalStorage. Sistem memeriksa kembali
ketersediaan sebelum menyimpan pendaftaran.

Karena aplikasi tidak menggunakan server, pemeriksaan kapasitas hanya berlaku
pada data lokal browser yang sedang digunakan. Data pada perangkat berbeda
tidak tersinkronisasi.

## 9. Struktur Folder Project

```text
codeworkshop-firman/
├── index.html
├── workshops.html
├── register.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── .gitkeep
└── README.md
```

Seluruh halaman menggunakan satu berkas CSS dan satu berkas JavaScript agar
struktur project tetap sederhana sesuai kebutuhan tugas.

## 10. Cara Menjalankan Project

1. Unduh dan ekstrak berkas ZIP.
2. Buka folder `codeworkshop-firman` menggunakan Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server.
4. Pastikan koneksi internet tersedia untuk memuat Google Fonts dan jQuery CDN.
5. Gunakan navigasi samping untuk membuka halaman Beranda, Daftar Workshop,
   dan Pendaftaran.
6. Uji seluruh fitur sesuai skenario pengujian.

## 11. Skenario Pengujian

1. Buka halaman Beranda dan periksa navigasi.
2. Buka Daftar Workshop dan cari workshop menggunakan kata kunci.
3. Uji filter kategori dan tingkat kemampuan.
4. Buka materi workshop melalui tombol Lihat Materi.
5. Pilih workshop pada bagian susunan acara dan periksa timeline.
6. Klik tombol Daftar pada salah satu workshop.
7. Kirim formulir dalam keadaan kosong untuk menguji validasi.
8. Masukkan alamat email atau nomor WhatsApp yang tidak valid.
9. Ganti jenis tiket dan periksa perubahan harga.
10. Ubah jumlah tiket dan periksa total biaya.
11. Pilih metode pembayaran simulasi dan simpan pendaftaran.
12. Periksa kode pendaftaran dan riwayat pada bagian bawah halaman.
13. Muat ulang halaman untuk memastikan data tetap tersimpan.

## 12. Batasan Aplikasi

- Aplikasi merupakan simulasi sisi depan dan belum menggunakan backend.
- Pembayaran tidak terhubung dengan bank atau penyedia dompet digital.
- Tidak ada transaksi uang sungguhan.
- Data workshop dan mentor merupakan data contoh.
- LocalStorage hanya menyimpan data pada browser dan perangkat yang sama.
- Menghapus data situs pada browser dapat menghilangkan riwayat pendaftaran.

## 13. Hal yang Perlu Dilengkapi Sebelum Dikumpulkan

- Lengkapi NIM mahasiswa pada bagian Identitas Mahasiswa.
- Jalankan project melalui Live Server.
- Uji setiap halaman dan fitur pada browser.
- Sesuaikan identitas kampus atau informasi lain jika diminta dosen.
