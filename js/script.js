/* =========================================================
   CODEWORKSHOP — LOGIKA APLIKASI
   Data, pencarian, jadwal, pendaftaran, dan riwayat
   ========================================================= */

/* ---------------------------------------------------------
   1. DATA UTAMA WORKSHOP
   --------------------------------------------------------- */

const DATA_WORKSHOP = [
  {
    id: "html-css",
    kode: "WEB-101",
    nama: "Dasar HTML dan CSS",
    kategori: "Dasar HTML dan CSS",
    deskripsi: "Membangun halaman web semantik dan menata tampilannya.",
    mentor: "Nadia Putri",
    tanggal: "2027-01-16",
    tanggalLabel: "16 Januari 2027",
    durasi: "6 jam",
    tingkat: "Pemula",
    harga: 150000,
    kapasitas: 30,
    pesertaAwal: 18,
    materi: [
      "Mengenal struktur dokumen HTML",
      "Menyusun tata letak menggunakan CSS",
      "Membuat halaman profil responsif"
    ]
  },
  {
    id: "javascript",
    kode: "JS-202",
    nama: "JavaScript Interaktif",
    kategori: "JavaScript",
    deskripsi: "Mempelajari logika, fungsi, array, objek, dan interaksi halaman.",
    mentor: "Rizky Mahendra",
    tanggal: "2027-01-23",
    tanggalLabel: "23 Januari 2027",
    durasi: "6 jam",
    tingkat: "Pemula",
    harga: 175000,
    kapasitas: 28,
    pesertaAwal: 14,
    materi: [
      "Dasar sintaks JavaScript",
      "Manipulasi DOM dan EventListener",
      "Membuat aplikasi interaktif sederhana"
    ]
  },
  {
    id: "frontend",
    kode: "FE-301",
    nama: "Pengembangan Front-End",
    kategori: "Pengembangan Front-End",
    deskripsi: "Menggabungkan rancangan antarmuka dan interaksi pada browser.",
    mentor: "Alya Rahman",
    tanggal: "2027-01-30",
    tanggalLabel: "30 Januari 2027",
    durasi: "6 jam",
    tingkat: "Menengah",
    harga: 225000,
    kapasitas: 25,
    pesertaAwal: 21,
    materi: [
      "Menyusun antarmuka responsif",
      "Membuat komponen yang dapat digunakan ulang",
      "Menguji proyek pada browser"
    ]
  },
  {
    id: "backend",
    kode: "BE-302",
    nama: "Pengembangan Back-End",
    kategori: "Pengembangan Back-End",
    deskripsi: "Mengenal proses sisi server, API, rute, dan pertukaran data.",
    mentor: "Dimas Pratama",
    tanggal: "2027-02-06",
    tanggalLabel: "6 Februari 2027",
    durasi: "6 jam",
    tingkat: "Menengah",
    harga: 250000,
    kapasitas: 24,
    pesertaAwal: 9,
    materi: [
      "Memahami permintaan dan respons",
      "Mengenal alur API",
      "Menghubungkan aplikasi dengan data"
    ]
  },
  {
    id: "python",
    kode: "PY-110",
    nama: "Python untuk Pemula",
    kategori: "Python",
    deskripsi: "Belajar logika pemrograman dan otomasi menggunakan Python.",
    mentor: "Fajar Nugraha",
    tanggal: "2027-02-13",
    tanggalLabel: "13 Februari 2027",
    durasi: "5 jam",
    tingkat: "Pemula",
    harga: 165000,
    kapasitas: 32,
    pesertaAwal: 12,
    materi: [
      "Sintaks dan tipe data Python",
      "Percabangan dan perulangan",
      "Membuat skrip otomasi sederhana"
    ]
  },
  {
    id: "uiux",
    kode: "UX-120",
    nama: "Desain UI/UX untuk Pengembang",
    kategori: "Desain UI/UX",
    deskripsi: "Mengubah kebutuhan pengguna menjadi alur dan rancangan layar.",
    mentor: "Salsa Kirana",
    tanggal: "2027-02-20",
    tanggalLabel: "20 Februari 2027",
    durasi: "5 jam",
    tingkat: "Pemula",
    harga: 180000,
    kapasitas: 26,
    pesertaAwal: 10,
    materi: [
      "Mengenal alur dan kebutuhan pengguna",
      "Membuat rancangan awal antarmuka",
      "Menerapkan prinsip kemudahan penggunaan"
    ]
  },
  {
    id: "database",
    kode: "DB-210",
    nama: "Dasar Basis Data",
    kategori: "Basis Data",
    deskripsi: "Mengenal basis data relasional, SQL, dan pengelolaan informasi.",
    mentor: "Bagas Wicaksono",
    tanggal: "2027-02-27",
    tanggalLabel: "27 Februari 2027",
    durasi: "5 jam",
    tingkat: "Menengah",
    harga: 200000,
    kapasitas: 24,
    pesertaAwal: 8,
    materi: [
      "Konsep basis data relasional",
      "Menulis perintah SQL dasar",
      "Memahami kunci dan relasi tabel"
    ]
  },
  {
    id: "fullstack",
    kode: "FS-401",
    nama: "Pengembangan Web Full-Stack",
    kategori: "Full-Stack",
    deskripsi: "Menggabungkan antarmuka, proses server, dan pengelolaan data.",
    mentor: "Arif Setiawan",
    tanggal: "2027-03-06",
    tanggalLabel: "6 Maret 2027",
    durasi: "10 jam / 2 hari",
    tingkat: "Lanjutan",
    harga: 350000,
    kapasitas: 20,
    pesertaAwal: 15,
    materi: [
      "Merancang aplikasi web menyeluruh",
      "Menghubungkan antarmuka dan data",
      "Mempresentasikan proyek yang berjalan"
    ]
  }
];

/* ---------------------------------------------------------
   2. DATA TIKET DAN SUSUNAN ACARA
   --------------------------------------------------------- */

const JENIS_TIKET = {
  Reguler: {
    nama: "Reguler",
    pengali: 1
  },
  Mahasiswa: {
    nama: "Mahasiswa",
    pengali: 0.8
  },
  Premium: {
    nama: "Premium",
    pengali: 1.6
  }
};

const SUSUNAN_ACARA = [
  {
    mulai: "09.00",
    selesai: "09.30",
    nama: "Registrasi peserta",
    mentor: "Panitia kegiatan",
    durasi: "30 menit",
    keterangan: "Pemeriksaan data peserta dan persiapan perangkat."
  },
  {
    mulai: "09.30",
    selesai: "10.30",
    nama: "Pengenalan topik dan tujuan",
    mentor: "Mentor utama",
    durasi: "60 menit",
    keterangan: "Pengenalan materi, tujuan, dan hasil pembelajaran."
  },
  {
    mulai: "10.30",
    selesai: "11.30",
    nama: "Pembahasan konsep inti",
    mentor: "Mentor utama",
    durasi: "60 menit",
    keterangan: "Pembahasan konsep disertai demonstrasi dan contoh."
  },
  {
    mulai: "11.30",
    selesai: "12.30",
    nama: "Latihan terbimbing",
    mentor: "Asisten mentor",
    durasi: "60 menit",
    keterangan: "Peserta menerapkan materi melalui latihan bertahap."
  },
  {
    mulai: "12.30",
    selesai: "13.00",
    nama: "Istirahat",
    mentor: "—",
    durasi: "30 menit",
    keterangan: "Waktu istirahat dan diskusi antarpeserta."
  },
  {
    mulai: "13.00",
    selesai: "14.00",
    nama: "Praktik proyek sederhana",
    mentor: "Tim mentor",
    durasi: "60 menit",
    keterangan: "Mengerjakan proyek kecil berdasarkan materi workshop."
  },
  {
    mulai: "14.00",
    selesai: "15.00",
    nama: "Ulasan, tanya jawab, dan penutupan",
    mentor: "Mentor utama",
    durasi: "60 menit",
    keterangan: "Membahas hasil latihan dan menjawab pertanyaan peserta."
  }
];

const KUNCI_PENYIMPANAN = "codeWorkshopRegistrations";

/* ---------------------------------------------------------
   3. FUNGSI UMUM
   --------------------------------------------------------- */

/**
 * Mengubah angka menjadi format mata uang Rupiah.
 */
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(nilai) || 0);
}

/**
 * Mencegah karakter HTML dari input pengguna ditampilkan sebagai kode.
 */
function amankanTeks(teks) {
  const karakter = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  };

  return String(teks ?? "").replace(/[&<>"']/g, function (huruf) {
    return karakter[huruf];
  });
}

/**
 * Mengambil data workshop berdasarkan identitasnya.
 */
function cariWorkshop(idWorkshop) {
  return DATA_WORKSHOP.find(function (workshop) {
    return workshop.id === idWorkshop;
  });
}

/**
 * Membaca riwayat pendaftaran dari LocalStorage.
 */
function bacaPendaftaran() {
  try {
    const data = JSON.parse(
      localStorage.getItem(KUNCI_PENYIMPANAN) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch (kesalahan) {
    return [];
  }
}

/**
 * Menyimpan daftar pendaftaran ke LocalStorage.
 */
function simpanPendaftaran(dataPendaftaran) {
  localStorage.setItem(
    KUNCI_PENYIMPANAN,
    JSON.stringify(dataPendaftaran)
  );
}

/**
 * Menghitung jumlah tiket yang sudah dipesan untuk satu workshop.
 */
function hitungTiketTersimpan(idWorkshop) {
  return bacaPendaftaran()
    .filter(function (pendaftaran) {
      return pendaftaran.workshopId === idWorkshop;
    })
    .reduce(function (jumlah, pendaftaran) {
      return jumlah + Number(pendaftaran.quantity || 0);
    }, 0);
}

/**
 * Menghitung jumlah kursi yang masih tersedia.
 */
function hitungKursiTersedia(workshop) {
  if (!workshop) {
    return 0;
  }

  const tiketTersimpan = hitungTiketTersimpan(workshop.id);

  return Math.max(
    0,
    workshop.kapasitas - workshop.pesertaAwal - tiketTersimpan
  );
}

/**
 * Menghitung harga satu tiket berdasarkan jenis tiket.
 */
function hitungHargaTiket(workshop, jenisTiket) {
  if (!workshop || !JENIS_TIKET[jenisTiket]) {
    return 0;
  }

  return Math.round(
    workshop.harga * JENIS_TIKET[jenisTiket].pengali
  );
}

/**
 * Membuat kode pendaftaran sederhana.
 */
function buatKodePendaftaran() {
  const waktu = Date.now().toString().slice(-6);
  const acak = Math.random().toString(36).slice(2, 6).toUpperCase();

  return `CW-26-${waktu}-${acak}`;
}

/**
 * Menampilkan pesan singkat kepada pengguna.
 */
function tampilkanPesan(pesan, jenis = "berhasil") {
  let wadah = document.getElementById("toast-stack");

  if (!wadah) {
    wadah = document.createElement("div");
    wadah.id = "toast-stack";
    wadah.className = "toast-stack";
    wadah.setAttribute("aria-live", "polite");
    document.body.appendChild(wadah);
  }

  const elemenPesan = document.createElement("div");
  elemenPesan.className = "toast";

  if (jenis === "gagal") {
    elemenPesan.classList.add("toast-error");
  }

  elemenPesan.textContent = pesan;
  wadah.appendChild(elemenPesan);

  window.setTimeout(function () {
    elemenPesan.remove();
  }, 3200);
}

/**
 * Menentukan label tanggal singkat dalam bahasa Indonesia.
 */
function formatTanggalSingkat(tanggal) {
  const pilihan = {
    day: "2-digit",
    month: "short",
    year: "numeric"
  };

  return new Date(`${tanggal}T00:00:00`).toLocaleDateString(
    "id-ID",
    pilihan
  );
}

/* ---------------------------------------------------------
   4. NAVIGASI DAN TAMPILAN BERANDA
   --------------------------------------------------------- */

function aturNavigasi() {
  const halamanAktif = window.location.pathname.split("/").pop();
  const tautanNavigasi = document.querySelectorAll("[data-page]");

  tautanNavigasi.forEach(function (tautan) {
    if (tautan.dataset.page === halamanAktif) {
      tautan.classList.add("active");
      tautan.setAttribute("aria-current", "page");
    }
  });

  const tombolMenu = document.getElementById("menu-toggle");
  const navigasiSamping = document.getElementById("site-rail");

  if (!tombolMenu || !navigasiSamping) {
    return;
  }

  tombolMenu.addEventListener("click", function () {
    const sedangTerbuka = navigasiSamping.classList.toggle("is-open");

    tombolMenu.setAttribute(
      "aria-expanded",
      String(sedangTerbuka)
    );
  });

  document.addEventListener("click", function (peristiwa) {
    const klikDiLuar = !navigasiSamping.contains(peristiwa.target);
    const bukanTombol = !tombolMenu.contains(peristiwa.target);

    if (klikDiLuar && bukanTombol) {
      navigasiSamping.classList.remove("is-open");
      tombolMenu.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Menampilkan daftar agenda mendatang pada halaman utama.
 */
function tampilkanAgendaBeranda() {
  const wadahAgenda = document.getElementById("upcoming-list");

  if (!wadahAgenda) {
    return;
  }

  const agendaMendatang = DATA_WORKSHOP.slice(0, 5);

  wadahAgenda.innerHTML = agendaMendatang.map(function (workshop) {
    const kursi = hitungKursiTersedia(workshop);

    return `
      <li class="upcoming-item">
        <span class="upcoming-date">${amankanTeks(workshop.tanggalLabel)}</span>
        <span class="upcoming-name">
          <strong>${amankanTeks(workshop.nama)}</strong>
          <small>${amankanTeks(workshop.mentor)}</small>
        </span>
        <span class="upcoming-level">${amankanTeks(workshop.tingkat)}</span>
        <span class="upcoming-arrow" aria-hidden="true">↗</span>
      </li>
    `;
  }).join("");
}

/* ---------------------------------------------------------
   5. PENCARIAN DAN FILTER WORKSHOP
   --------------------------------------------------------- */

function siapkanDirektoriWorkshop() {
  const wadahWorkshop = document.getElementById("workshop-directory");

  if (!wadahWorkshop) {
    return;
  }

  const kolomCari = document.getElementById("workshop-search");
  const filterTingkat = document.getElementById("level-filter");
  const tombolKategori = document.getElementById("category-filters");
  const jumlahHasil = document.getElementById("workshop-result-count");
  const tampilanKosong = document.getElementById("no-workshops");
  const tombolAturUlang = document.getElementById(
    "reset-workshop-filters"
  );

  let kategoriAktif = "Semua";
  let kataKunci = "";
  let tingkatAktif = "Semua";

  /**
   * Membuat satu baris informasi workshop.
   */
  function buatBarisWorkshop(workshop, nomor) {
    const kursi = hitungKursiTersedia(workshop);
    let statusKursi = "Tersedia";
    let kelasStatus = "";

    if (kursi === 0) {
      statusKursi = "Penuh";
      kelasStatus = "full";
    } else if (kursi <= 5) {
      statusKursi = "Hampir penuh";
      kelasStatus = "limited";
    }

    const daftarMateri = workshop.materi.map(function (materi) {
      return `<li>${amankanTeks(materi)}</li>`;
    }).join("");

    const tombolDaftar = kursi === 0
      ? `<button class="button button-dark" type="button" disabled>
          Kursi penuh
        </button>`
      : `<a class="button button-orange" href="register.html?workshop=${workshop.id}">
          DAFTAR <span aria-hidden="true">↗</span>
        </a>`;

    return `
      <article class="event-row" id="${workshop.id}">
        <div class="event-number">
          <span>ACARA</span>
          <strong>${String(nomor).padStart(2, "0")}</strong>
        </div>

        <div class="event-content">
          <div class="event-category">
            <span>${amankanTeks(workshop.kode)}</span>
            <span>${amankanTeks(workshop.kategori)}</span>
          </div>

          <h2>${amankanTeks(workshop.nama)}</h2>
          <p>${amankanTeks(workshop.deskripsi)}</p>

          <div class="event-facts">
            <span>
              <b>MENTOR</b>
              ${amankanTeks(workshop.mentor)}
            </span>
            <span>
              <b>JADWAL</b>
              ${amankanTeks(workshop.tanggalLabel)}
            </span>
            <span>
              <b>TINGKAT</b>
              ${amankanTeks(workshop.tingkat)}
            </span>
            <span>
              <b>DURASI</b>
              ${amankanTeks(workshop.durasi)}
            </span>
          </div>

          <div class="event-details hidden" id="detail-${workshop.id}">
            <strong>MATERI YANG AKAN DIPELAJARI</strong>
            <ul>${daftarMateri}</ul>
          </div>
        </div>

        <div class="event-action">
          <span>BIAYA MULAI DARI</span>
          <strong>${formatRupiah(workshop.harga)}</strong>
          <span class="event-status ${kelasStatus}">
            ${statusKursi} · ${kursi} kursi
          </span>
          <button
            class="detail-toggle"
            type="button"
            data-detail="${workshop.id}"
            aria-expanded="false"
          >
            LIHAT MATERI +
          </button>
          ${tombolDaftar}
        </div>
      </article>
    `;
  }

  /**
   * Menampilkan workshop berdasarkan kata kunci dan filter.
   */
  function tampilkanWorkshop() {
    const hasilFilter = DATA_WORKSHOP.filter(function (workshop) {
      const cocokKategori = kategoriAktif === "Semua"
        || workshop.kategori === kategoriAktif;

      const cocokTingkat = tingkatAktif === "Semua"
        || workshop.tingkat === tingkatAktif;

      const sumberPencarian = [
        workshop.nama,
        workshop.kategori,
        workshop.deskripsi,
        workshop.mentor,
        workshop.kode
      ].join(" ").toLowerCase();

      const cocokKataKunci = sumberPencarian.includes(kataKunci);

      return cocokKategori && cocokTingkat && cocokKataKunci;
    });

    jumlahHasil.textContent =
      `${hasilFilter.length} dari ${DATA_WORKSHOP.length} workshop ditemukan`;

    wadahWorkshop.innerHTML = hasilFilter.map(function (workshop) {
      const nomorAsli = DATA_WORKSHOP.findIndex(function (item) {
        return item.id === workshop.id;
      }) + 1;

      return buatBarisWorkshop(workshop, nomorAsli);
    }).join("");

    const tidakAdaHasil = hasilFilter.length === 0;

    wadahWorkshop.classList.toggle("hidden", tidakAdaHasil);
    tampilanKosong.classList.toggle("hidden", !tidakAdaHasil);
  }

  /**
   * Mengaktifkan tombol filter kategori.
   */
  tombolKategori.addEventListener("click", function (peristiwa) {
    const tombol = peristiwa.target.closest("[data-category]");

    if (!tombol) {
      return;
    }

    kategoriAktif = tombol.dataset.category;

    document.querySelectorAll(".filter-button").forEach(function (item) {
      item.classList.toggle("active", item === tombol);
    });

    tampilkanWorkshop();
  });

  /**
   * Mengaktifkan filter tingkat kemampuan.
   */
  filterTingkat.addEventListener("change", function () {
    tingkatAktif = filterTingkat.value;
    tampilkanWorkshop();
  });

  /**
   * Membuka atau menutup daftar materi setiap workshop.
   */
  wadahWorkshop.addEventListener("click", function (peristiwa) {
    const tombol = peristiwa.target.closest("[data-detail]");

    if (!tombol) {
      return;
    }

    const idWorkshop = tombol.dataset.detail;
    const panelMateri = document.getElementById(`detail-${idWorkshop}`);
    const sedangTersembunyi = panelMateri.classList.toggle("hidden");

    tombol.textContent = sedangTersembunyi
      ? "LIHAT MATERI +"
      : "TUTUP MATERI −";

    tombol.setAttribute("aria-expanded", String(!sedangTersembunyi));
  });

  /**
   * Fitur pencarian langsung menggunakan jQuery.
   */
  if (window.jQuery) {
    $("#workshop-search").on("input", function () {
      kataKunci = $(this).val().trim().toLowerCase();
      tampilkanWorkshop();
    });
  } else {
    kolomCari.addEventListener("input", function () {
      kataKunci = kolomCari.value.trim().toLowerCase();
      tampilkanWorkshop();
    });
  }

  /**
   * Mengembalikan semua filter ke kondisi awal.
   */
  tombolAturUlang.addEventListener("click", function () {
    kategoriAktif = "Semua";
    kataKunci = "";
    tingkatAktif = "Semua";

    kolomCari.value = "";
    filterTingkat.value = "Semua";

    document.querySelectorAll(".filter-button").forEach(function (tombol) {
      tombol.classList.toggle(
        "active",
        tombol.dataset.category === "Semua"
      );
    });

    tampilkanWorkshop();
  });

  /**
   * Membaca kategori dari alamat halaman jika tersedia.
   */
  const parameterHalaman = new URLSearchParams(window.location.search);
  const kategoriDariAlamat = parameterHalaman.get("category");

  if (kategoriDariAlamat) {
    const tombolKategoriAwal = Array.from(
      document.querySelectorAll(".filter-button")
    ).find(function (tombol) {
      return tombol.dataset.category === kategoriDariAlamat;
    });

    if (tombolKategoriAwal) {
      kategoriAktif = kategoriDariAlamat;

      document.querySelectorAll(".filter-button").forEach(function (tombol) {
        tombol.classList.toggle("active", tombol === tombolKategoriAwal);
      });
    }
  }

  tampilkanWorkshop();

  if (window.location.hash) {
    window.setTimeout(function () {
      const tujuan = document.querySelector(window.location.hash);

      if (tujuan) {
        tujuan.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    }, 200);
  }
}

/* ---------------------------------------------------------
   6. JADWAL DAN TIMELINE KEGIATAN
   --------------------------------------------------------- */

function siapkanJadwalWorkshop() {
  const pilihanWorkshop = document.getElementById("schedule-workshop");
  const wadahTimeline = document.getElementById("schedule-timeline");

  if (!pilihanWorkshop || !wadahTimeline) {
    return;
  }

  const namaWorkshop = document.getElementById("schedule-workshop-name");
  const keteranganWorkshop = document.getElementById(
    "schedule-workshop-meta"
  );

  pilihanWorkshop.innerHTML = DATA_WORKSHOP.map(function (workshop) {
    return `
      <option value="${workshop.id}">
        ${amankanTeks(workshop.nama)}
      </option>
    `;
  }).join("");

  /**
   * Menampilkan susunan acara untuk workshop yang dipilih.
   */
  function tampilkanTimeline(idWorkshop) {
    const workshop = cariWorkshop(idWorkshop);

    if (!workshop) {
      return;
    }

    namaWorkshop.textContent = workshop.nama.toUpperCase();
    keteranganWorkshop.textContent =
      `${workshop.tanggalLabel} · ${workshop.durasi} · ${workshop.kode}`;

    wadahTimeline.innerHTML = SUSUNAN_ACARA.map(function (acara, indeks) {
      const namaSesi = indeks === 1
        ? `Pengenalan ${workshop.nama}`
        : acara.nama;

      const mentorSesi = indeks === 1
        ? workshop.mentor
        : acara.mentor;

      return `
        <article class="timeline-item">
          <div class="timeline-time">
            <strong>${acara.mulai}</strong>
            <span>${acara.selesai}</span>
          </div>

          <div class="timeline-track">
            <span class="timeline-node">
              ${String(indeks + 1).padStart(2, "0")}
            </span>
          </div>

          <div class="timeline-content">
            <div class="timeline-content-top">
              <span>SESI ${String(indeks + 1).padStart(2, "0")}</span>
              <span>${acara.durasi}</span>
            </div>

            <h3>${amankanTeks(namaSesi)}</h3>
            <p>${amankanTeks(acara.keterangan)}</p>

            <div class="timeline-meta">
              <span>MENTOR: ${amankanTeks(mentorSesi)}</span>
              <span>WAKTU: ${acara.durasi}</span>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  pilihanWorkshop.addEventListener("change", function () {
    tampilkanTimeline(pilihanWorkshop.value);
  });

  const parameterHalaman = new URLSearchParams(window.location.search);
  const workshopDariAlamat = parameterHalaman.get("workshop");

  if (workshopDariAlamat && cariWorkshop(workshopDariAlamat)) {
    pilihanWorkshop.value = workshopDariAlamat;
  }

  tampilkanTimeline(pilihanWorkshop.value || DATA_WORKSHOP[0].id);
}

/* ---------------------------------------------------------
   7. FORMULIR DAN RINGKASAN TIKET
   --------------------------------------------------------- */

function siapkanFormulirPendaftaran() {
  const formulir = document.getElementById("registration-form");

  if (!formulir) {
    return;
  }

  const pilihanWorkshop = document.getElementById("participant-workshop");
  const jumlahTiket = document.getElementById("ticket-quantity");
  const jenisTiket = document.querySelectorAll('input[name="ticket-type"]');
  const panelBerhasil = document.getElementById("registration-success");

  pilihanWorkshop.innerHTML = `
    <option value="">Pilih workshop</option>
    ${DATA_WORKSHOP.map(function (workshop) {
      return `
        <option value="${workshop.id}">
          ${amankanTeks(workshop.nama)} — ${workshop.tanggalLabel}
        </option>
      `;
    }).join("")}
  `;

  /**
   * Mengambil jenis tiket yang sedang dipilih.
   */
  function ambilJenisTiket() {
    const pilihan = Array.from(jenisTiket).find(function (radio) {
      return radio.checked;
    });

    return pilihan ? pilihan.value : "Reguler";
  }

  /**
   * Mengosongkan seluruh pesan kesalahan.
   */
  function bersihkanPesanKesalahan() {
    const daftarPesan = [
      "name-error",
      "email-error",
      "phone-error",
      "institution-error",
      "experience-error",
      "workshop-error",
      "quantity-error",
      "payment-error"
    ];

    daftarPesan.forEach(function (idElemen) {
      document.getElementById(idElemen).textContent = "";
    });
  }

  /**
   * Memperbarui ringkasan tiket saat pilihan pengguna berubah.
   */
  function perbaruiRingkasan() {
    const workshop = cariWorkshop(pilihanWorkshop.value);
    const tiket = ambilJenisTiket();
    const jumlah = Math.max(1, Number(jumlahTiket.value) || 1);
    const hargaSatuan = hitungHargaTiket(workshop, tiket);
    const hargaReguler = document.getElementById("regular-price");
    const hargaMahasiswa = document.getElementById("student-price");
    const hargaPremium = document.getElementById("premium-price");

    hargaReguler.textContent = workshop
      ? formatRupiah(hitungHargaTiket(workshop, "Reguler"))
      : "—";

    hargaMahasiswa.textContent = workshop
      ? formatRupiah(hitungHargaTiket(workshop, "Mahasiswa"))
      : "—";

    hargaPremium.textContent = workshop
      ? formatRupiah(hitungHargaTiket(workshop, "Premium"))
      : "—";

    document.getElementById("summary-workshop-name").textContent =
      workshop ? workshop.nama : "Pilih workshop";

    document.getElementById("summary-workshop-description").textContent =
      workshop
        ? workshop.deskripsi
        : "Informasi workshop akan ditampilkan setelah dipilih.";

    document.getElementById("summary-ticket-type").textContent = tiket;
    document.getElementById("summary-unit-price").textContent =
      formatRupiah(hargaSatuan);

    document.getElementById("summary-quantity").textContent = String(jumlah);
    document.getElementById("summary-total").textContent =
      formatRupiah(hargaSatuan * jumlah);

    perbaruiInformasiKapasitas(workshop);
  }

  /**
   * Memperbarui informasi jumlah kursi yang tersedia.
   */
  function perbaruiInformasiKapasitas(workshop) {
    const informasiKapasitas = document.getElementById("summary-capacity");
    const petunjukJumlah = document.getElementById("capacity-hint");

    if (!workshop) {
      informasiKapasitas.textContent =
        "Pilih workshop untuk melihat ketersediaan kursi.";

      petunjukJumlah.textContent =
        "Maksimal 5 tiket dalam satu pendaftaran.";

      jumlahTiket.max = "5";
      jumlahTiket.disabled = false;
      return;
    }

    const kursiTersedia = hitungKursiTersedia(workshop);
    const batasPemesanan = Math.min(5, kursiTersedia);

    informasiKapasitas.textContent = kursiTersedia > 0
      ? `${kursiTersedia} kursi masih tersedia.`
      : "Workshop ini sudah penuh.";

    petunjukJumlah.textContent =
      `Tersedia ${kursiTersedia} kursi. Maksimal 5 tiket per pendaftaran.`;

    jumlahTiket.max = String(Math.max(1, batasPemesanan));
    jumlahTiket.disabled = kursiTersedia === 0;

    if (kursiTersedia > 0 && Number(jumlahTiket.value) > batasPemesanan) {
      jumlahTiket.value = String(batasPemesanan);
    }
  }

  /**
   * Memeriksa seluruh data sebelum pendaftaran disimpan.
   */
  function validasiFormulir() {
    bersihkanPesanKesalahan();

    let formulirValid = true;

    const nama = document.getElementById("participant-name").value.trim();
    const email = document.getElementById("participant-email").value.trim();
    const telepon = document.getElementById("participant-phone").value.trim();
    const instansi = document.getElementById(
      "participant-institution"
    ).value.trim();

    const pengalaman = document.getElementById(
      "participant-experience"
    ).value;

    const metodePembayaran = document.getElementById(
      "payment-method"
    ).value;

    const workshop = cariWorkshop(pilihanWorkshop.value);
    const jumlah = Number(jumlahTiket.value);
    const nomorBersih = telepon.replace(/[\s()-]/g, "");

    if (nama.length < 3) {
      document.getElementById("name-error").textContent =
        "Nama minimal terdiri dari 3 karakter.";

      formulirValid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      document.getElementById("email-error").textContent =
        "Masukkan alamat email yang valid.";

      formulirValid = false;
    }

    if (!/^(\+?62|0)8[1-9][0-9]{6,10}$/.test(nomorBersih)) {
      document.getElementById("phone-error").textContent =
        "Masukkan nomor WhatsApp Indonesia yang valid.";

      formulirValid = false;
    }

    if (instansi.length < 2) {
      document.getElementById("institution-error").textContent =
        "Masukkan nama kampus atau instansi.";

      formulirValid = false;
    }

    if (!pengalaman) {
      document.getElementById("experience-error").textContent =
        "Pilih tingkat pengalaman.";

      formulirValid = false;
    }

    if (!workshop) {
      document.getElementById("workshop-error").textContent =
        "Pilih workshop yang ingin diikuti.";

      formulirValid = false;
    }

    if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 5) {
      document.getElementById("quantity-error").textContent =
        "Jumlah tiket harus antara 1 sampai 5.";

      formulirValid = false;
    } else if (workshop && jumlah > hitungKursiTersedia(workshop)) {
      document.getElementById("quantity-error").textContent =
        "Jumlah tiket melebihi kursi yang tersedia.";

      formulirValid = false;
    }

    if (!metodePembayaran) {
      document.getElementById("payment-error").textContent =
        "Pilih metode pembayaran simulasi.";

      formulirValid = false;
    }

    if (workshop && hitungKursiTersedia(workshop) === 0) {
      document.getElementById("workshop-error").textContent =
        "Workshop sudah penuh. Silakan pilih workshop lain.";

      formulirValid = false;
    }

    return formulirValid;
  }

  /**
   * Membuat objek data pendaftaran dari formulir.
   */
  function buatDataPendaftaran() {
    const workshop = cariWorkshop(pilihanWorkshop.value);
    const tiket = ambilJenisTiket();
    const jumlah = Number(jumlahTiket.value);
    const hargaSatuan = hitungHargaTiket(workshop, tiket);

    return {
      code: buatKodePendaftaran(),
      createdAt: new Date().toISOString(),
      participant: {
        name: document.getElementById("participant-name").value.trim(),
        email: document.getElementById("participant-email").value.trim(),
        phone: document.getElementById("participant-phone").value.trim(),
        institution: document.getElementById(
          "participant-institution"
        ).value.trim(),
        experience: document.getElementById(
          "participant-experience"
        ).value
      },
      workshopId: workshop.id,
      workshopTitle: workshop.nama,
      ticketType: tiket,
      quantity: jumlah,
      unitPrice: hargaSatuan,
      total: hargaSatuan * jumlah,
      paymentMethod: document.getElementById("payment-method").value,
      paymentStatus: "Simulasi · belum dibayar",
      status: "Pendaftaran tersimpan"
    };
  }

  /**
   * Menampilkan halaman konfirmasi setelah data tersimpan.
   */
  function tampilkanKonfirmasi(data) {
    formulir.classList.add("hidden");
    panelBerhasil.classList.remove("hidden");

    panelBerhasil.innerHTML = `
      <div class="success-mark">✓</div>
      <span class="eyebrow">PENDAFTARAN BERHASIL DISIMPAN</span>
      <h2>Tempatmu<br>sudah tercatat.</h2>
      <p>
        Terima kasih, ${amankanTeks(data.participant.name)}.
        Data pendaftaran tersimpan pada browser ini.
      </p>

      <div class="success-code">
        <span>KODE PENDAFTARAN</span>
        <strong>${amankanTeks(data.code)}</strong>
      </div>

      <div class="success-details">
        <p>
          <span>Workshop</span>
          <strong>${amankanTeks(data.workshopTitle)}</strong>
        </p>
        <p>
          <span>Jenis tiket</span>
          <strong>${amankanTeks(data.ticketType)} × ${data.quantity}</strong>
        </p>
        <p>
          <span>Metode pembayaran</span>
          <strong>${amankanTeks(data.paymentMethod)}</strong>
        </p>
        <p>
          <span>Total simulasi</span>
          <strong>${formatRupiah(data.total)}</strong>
        </p>
        <p>
          <span>Status pembayaran</span>
          <strong>Simulasi saja</strong>
        </p>
      </div>

      <p>
        Tidak ada pembayaran sungguhan yang diproses.
        Riwayat dapat dilihat pada bagian bawah halaman ini.
      </p>

      <div class="success-actions">
        <a class="button button-orange" href="#riwayat">
          LIHAT RIWAYAT <span aria-hidden="true">↓</span>
        </a>
        <a class="button button-dark" href="workshops.html">
          KEMBALI KE WORKSHOP
        </a>
      </div>
    `;

    panelBerhasil.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  /* Perubahan pilihan akan memperbarui ringkasan tiket. */

  pilihanWorkshop.addEventListener("change", perbaruiRingkasan);
  jumlahTiket.addEventListener("input", perbaruiRingkasan);

  jenisTiket.forEach(function (radio) {
    radio.addEventListener("change", perbaruiRingkasan);
  });

  /* Proses utama saat formulir dikirim. */

  formulir.addEventListener("submit", function (peristiwa) {
    peristiwa.preventDefault();

    if (!validasiFormulir()) {
      tampilkanPesan("Periksa kembali data pendaftaran.", "gagal");
      return;
    }

    const workshop = cariWorkshop(pilihanWorkshop.value);
    const jumlah = Number(jumlahTiket.value);

    if (jumlah > hitungKursiTersedia(workshop)) {
      document.getElementById("quantity-error").textContent =
        "Kursi yang tersedia berubah. Periksa kembali jumlah tiket.";

      perbaruiRingkasan();
      tampilkanPesan("Ketersediaan kursi telah berubah.", "gagal");
      return;
    }

    const dataPendaftaran = buatDataPendaftaran();
    const seluruhPendaftaran = bacaPendaftaran();

    seluruhPendaftaran.unshift(dataPendaftaran);
    simpanPendaftaran(seluruhPendaftaran);

    tampilkanKonfirmasi(dataPendaftaran);
    tampilkanPesan("Pendaftaran berhasil disimpan.");

    tampilkanRiwayatPendaftaran();
  });

  /* Membaca workshop dari tautan yang dipilih pada direktori. */

  const parameterHalaman = new URLSearchParams(window.location.search);
  const workshopDariAlamat = parameterHalaman.get("workshop");

  if (workshopDariAlamat && cariWorkshop(workshopDariAlamat)) {
    pilihanWorkshop.value = workshopDariAlamat;
  }

  perbaruiRingkasan();
}

/* ---------------------------------------------------------
   8. RIWAYAT PENDAFTARAN
   --------------------------------------------------------- */

function tampilkanRiwayatPendaftaran() {
  const badanTabel = document.getElementById("registration-table-body");

  if (!badanTabel) {
    return;
  }

  const seluruhPendaftaran = bacaPendaftaran();
  const pembungkusTabel = document.getElementById("history-table-wrap");
  const tampilanKosong = document.getElementById("history-empty");

  const jumlahTiket = seluruhPendaftaran.reduce(function (jumlah, data) {
    return jumlah + Number(data.quantity || 0);
  }, 0);

  const totalNilai = seluruhPendaftaran.reduce(function (jumlah, data) {
    return jumlah + Number(data.total || 0);
  }, 0);

  document.getElementById("history-count").textContent =
    String(seluruhPendaftaran.length).padStart(3, "0");

  document.getElementById("history-tickets").textContent =
    String(jumlahTiket).padStart(3, "0");

  document.getElementById("history-value").textContent =
    formatRupiah(totalNilai);

  if (seluruhPendaftaran.length === 0) {
    pembungkusTabel.classList.add("hidden");
    tampilanKosong.classList.remove("hidden");
    return;
  }

  pembungkusTabel.classList.remove("hidden");
  tampilanKosong.classList.add("hidden");

  badanTabel.innerHTML = seluruhPendaftaran.map(function (data) {
    const tanggal = new Date(data.createdAt).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    const namaPeserta = data.participant
      ? data.participant.name
      : "Peserta";

    const instansi = data.participant
      ? data.participant.institution
      : "—";

    const status = data.status || "Pendaftaran tersimpan";
    const statusBayar = data.paymentStatus || "Simulasi";

    return `
      <tr>
        <td>
          <strong>${amankanTeks(data.code)}</strong>
          <small>${tanggal}</small>
        </td>
        <td>
          <strong>${amankanTeks(namaPeserta)}</strong>
          <small>${amankanTeks(instansi)}</small>
        </td>
        <td>
          <strong>${amankanTeks(data.workshopTitle)}</strong>
          <small>Tiket ${amankanTeks(data.ticketType)}</small>
        </td>
        <td>${Number(data.quantity || 0)}</td>
        <td><strong>${formatRupiah(data.total)}</strong></td>
        <td>
          <span class="table-status">${amankanTeks(status)}</span>
          <small>${amankanTeks(statusBayar)}</small>
        </td>
      </tr>
    `;
  }).join("");
}

/* ---------------------------------------------------------
   9. MENJALANKAN FITUR SESUAI HALAMAN
   --------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {
  aturNavigasi();
  tampilkanAgendaBeranda();
  siapkanDirektoriWorkshop();
  siapkanJadwalWorkshop();
  siapkanFormulirPendaftaran();
  tampilkanRiwayatPendaftaran();
});
