import type { LocaleContent } from "./types";
import { sharedProfile } from "./shared";

export const id: LocaleContent = {
  profile: {
    roles: ["Full Stack Developer", "Flutter", "Alur kerja berbantuan AI"],
    headline: {
      lead: "Mengubah ide menjadi",
      accent: "aplikasi nyata",
      close: "yang dipakai setiap hari.",
    },
    intro:
      "Halo, saya Benson Wira Pambudi, full stack developer yang membangun aplikasi Android dengan Flutter dan sistem web dengan Laravel, PHP, dan MySQL. Saya memakai AI sebagai alat bantu, lalu memverifikasi hasilnya sampai benar-benar terbukti.",
    availability: "Terbuka untuk freelance & posisi junior",
  },
  about: {
    heading: {
      lead: "Keputusan desain, didukung",
      accent: "kode yang bekerja.",
    },
    lead: "Saya senang pada bagian pekerjaan ketika desain harus bertahan di perangkat pengguna: konten asli, layar kecil, koneksi lambat, dan pengguna keyboard.",
    paragraphs: [
      "Pekerjaan saya berada di titik pertemuan model data dan antarmuka. Proyek pribadi saya adalah aplikasi Flutter dengan Drift/SQLite atau Firebase di belakangnya, sedangkan pengalaman magang saya adalah sistem web Laravel dengan MySQL dan REST API, jadi sebuah fitur mulai dari skema dan aturan sync sebelum menjadi layar.",
      "Saya memakai AI sebagai akselerator, bukan autopilot: saya menulis spesifikasinya, meninjau hasilnya baris demi baris, dan baru menyebut selesai ketika test, analyze yang bersih, dan pengecekan manual di perangkat nyata sepakat. Kasus tepi mendapat perhatian yang sama seperti jalur utama.",
    ],
    services: [
      {
        title: "Pengembangan mobile",
        text: "Aplikasi Flutter dengan state Riverpod atau Provider, database lokal, dan perilaku offline yang dirancang sejak skema pertama.",
      },
      {
        title: "Pengembangan web",
        text: "Sistem web Laravel dan PHP dengan MySQL dan Tailwind CSS, dari alur bisnis menjadi modul yang saling terhubung lewat REST API.",
      },
      {
        title: "Data, sync, dan pengujian",
        text: "Model Drift/SQLite dan MySQL, backend Firebase dengan security rules dan Supabase Storage untuk gambar, plus unit test untuk logika yang menentukan uang dan tanggal.",
      },
    ],
    facts: [
      { label: "Fokus", value: "Aplikasi mobile Flutter dan sistem web Laravel" },
      { label: "Saat ini", value: "Mahasiswa semester 7 (magang selesai)" },
      { label: "Lokasi", value: sharedProfile.location },
    ],
  },
  projects: [
    {
      slug: "arison",
      title: "Arison",
      summary:
        "Aplikasi kasir dan pemesanan untuk usaha roti bakar dan burger keluarga: pelanggan melihat menu, memesan, dan membayar lewat QRIS, sementara pemilik mengelola produk, stok, dan penjualan harian dari akun yang sama.",
      role: "Developer solo, dari desain sampai rilis",
      statusLabel: "Usaha keluarga",
      detail: {
        timeline: "2026 - berlanjut",
        problem: [
          "Arison adalah lapak keluarga kecil yang menjual roti bakar, pisang bakar, dan burger. Pesanan diterima secara lisan di meja kasir, dan penjualan hari itu dihitung manual saat tutup, jadi kesalahan baru terlihat ketika uang dihitung.",
          "Mengganti menu berarti menulis ulang papan, dan promo hanya ada kalau ada yang ingat mengumumkannya. Stok hanya ada di kepala pemilik, dan tidak ada pandangan bersama soal apa yang terjual, apa yang habis, atau apa yang masih perlu disiapkan.",
        ],
        approach: [
          "Saya membangun satu aplikasi Flutter dengan dua sisi yang berbagi data yang sama: aplikasi pelanggan untuk melihat, memesan, dan melacak, serta dashboard pemilik untuk kasir, stok, dan laporan. Firebase Auth dan Firestore menyimpan state bersama, dengan security rules yang menentukan siapa boleh membaca apa.",
          "Pelanggan bisa melihat menu sebagai tamu dan baru masuk saat checkout, karena memaksa akun sebelum melihat menu adalah titik orang pergi. Sisi pemilik tumbuh dari rutinitas tutup toko: buka atau tutup toko, jalankan POS, sesuaikan stok, lalu baca laporan hari itu.",
        ],
        outcome: [
          {
            title: "Satu layar untuk satu hari berjualan",
            description:
              "Menu, promo, stok, pesanan, dan laporan penjualan sekarang terbuka di aplikasi yang sama, jadi keadaan usaha terlihat di satu tempat, bukan tersebar di papan, ingatan, dan buku catatan.",
          },
          {
            title: "Pesanan yang bisa dilacak pelanggan",
            description:
              "Pesanan yang masuk bisa dilacak tanpa harus bertanya di meja kasir, dan pengaturan pembayaran QRIS tinggal di aplikasi yang setiap hari memang dibuka pemilik.",
          },
          {
            title: "Promo yang benar-benar berjalan",
            description:
              "Promo yang dibuat di aplikasi langsung muncul di keranjang pelanggan, bukan bergantung pada ada yang ingat mengumumkannya.",
          },
        ],
        lessons: [
          "AuthWrapper yang hilang pernah membuat aplikasi macet di layar login, dan stream Firestore mati setelah sign-out. State auth adalah bagian dari antarmuka, bukan pipa di belakangnya, jadi sekarang dites seperti layar.",
          "Search delegate yang tidak pernah mengisi extent membuat seluruh beranda kosong. Error layout bisa menumbangkan lebih dari widget penyebabnya.",
          "Rules Firestore yang menolak baca pada koleksi users merusak profil dan poin loyalty tanpa suara. Rules adalah fitur, dan diperiksa dengan kehati-hatian yang sama seperti kode.",
        ],
        features: [
          {
            title: "Pemesanan pelanggan",
            description:
              "Lihat menu, cari produk, susun keranjang dengan promo terpasang, bayar lewat QRIS, dan ikuti pesanan sampai siap. Loading skeleton menutupi momen lambat, bukan layar kosong.",
          },
          {
            title: "Masuk sebagai tamu dulu",
            description:
              "Siapa pun bisa membuka aplikasi dan melihat menu sebelum masuk. Banner tamu menjelaskan keuntungan punya akun, dan masuk dilakukan di titik yang penting: checkout.",
          },
          {
            title: "Dashboard pemilik",
            description:
              "Layar POS untuk menerima pesanan, manajemen produk dan promo, penyesuaian stok, status buka/tutup toko, pengaturan QRIS, dan laporan penjualan untuk menutup hari.",
          },
          {
            title: "Status toko dan promo",
            description:
              "Pemilik bisa menutup toko untuk hari itu dan pelanggan langsung melihatnya. Carousel promo dan sheet detail menjaga penawaran tetap terlihat tanpa papan fisik.",
          },
        ],
        highlights: [
          {
            title: "Alur autentikasi",
            description:
              "Masuk dengan email dan Google, verifikasi email, lupa kata sandi, dan jelajah tamu, semua di balik satu auth wrapper supaya state sesi tidak melayang antar layar.",
          },
          {
            title: "Data dan security rules",
            description:
              "Koleksi Firestore untuk produk, pesanan, dan pengguna, dengan indeks untuk query yang dijalankan laporan dan rules yang membatasi baca per pengguna.",
          },
          {
            title: "Pembayaran",
            description:
              "Sheet pembayaran QRIS dan overlay proses termasuk di dalamnya, dengan pengaturan QRIS dikelola dari sisi pemilik, bukan hard-code di aplikasi.",
          },
          {
            title: "State dengan Provider",
            description:
              "Auth, keranjang, produk, pesanan, promo, bundle, dan status toko masing-masing tinggal di provider khusus, jadi layar rebuild hanya saat data yang ditampilkan berubah.",
          },
        ],
        screenTexts: [
          {
            caption: "Katalog pelanggan dengan kategori dan rekomendasi populer.",
            alt: "Katalog pelanggan Arison menampilkan menu Beef Burger dan roti bakar",
          },
          {
            caption: "Detail produk dengan pemilih jumlah dan total tambah ke keranjang.",
            alt: "Halaman detail Roti Bakar Pisang Keju Coklat seharga Rp 23.000",
          },
          {
            caption:
              "Mode kasir pemilik: ketuk item untuk membuat penjualan, total langsung terupdate.",
            alt: "Layar kasir pemilik dengan dua item total Rp 30.000",
          },
          {
            caption:
              "Dashboard pemilik: toggle buka/tutup, jumlah pesanan, dan peringatan stok menipis.",
            alt: "Dashboard pemilik Arison menampilkan nol pesanan aktif dan enam stok menipis",
          },
        ],
      },
    },
    {
      slug: "myduit",
      title: "MyDuit",
      summary:
        "Aplikasi pencatat keuangan pribadi yang bekerja offline terlebih dahulu: anggaran, tagihan, utang, dan arus kas tersimpan di perangkat, dengan sync opsional antarperangkat kalau dibutuhkan.",
      role: "Developer solo",
      statusLabel: "Proyek pribadi",
      detail: {
        timeline: "2026 - berlanjut",
        problem: [
          "Kebanyakan aplikasi keuangan meminta akun sebelum menampilkan satu angka pun. Untuk catatan uang, pertukaran itu terbalik: datanya sensitif, dan aplikasi harus mendapatkan kepercayaan dengan bekerja di perangkat terlebih dahulu.",
          "Jumlah saldo diketahui pun masih bisa terkejut. Tagihan, cicilan, piutang, dan utang berada di tempat berbeda, jadi menghitung berapa sisa sebenarnya selalu butuh aritmetika manual.",
        ],
        approach: [
          "MyDuit bersifat local-first: semua tersimpan di SQLite lewat Drift dan aplikasi berfungsi penuh tanpa akun. Sync Firebase bersifat opsional dan dilapisi di atasnya, jadi masuk menambah perangkat tanpa menjadi gerbang.",
          "Beranda menjawab satu pertanyaan terlebih dahulu: berapa sisa setelah kewajiban mendatang, termasuk yang sudah lewat jatuh tempo, plus proyeksi 12 bulan. Pengingat berbunyi pukul 08:00 pada H-3, H-1, dan hari-H, dan tagihan yang sudah dibayar bulan ini tidak diingatkan lagi.",
        ],
        outcome: [
          {
            title: "Sisa saldo, bukan cuma saldo",
            description:
              "Saldo total ditampilkan di samping sisa setelah tagihan belum dibayar dan utang jatuh tempo, jadi dompet yang terlihat sehat tidak menyembunyikan kewajiban besok.",
          },
          {
            title: "Semua kewajiban dalam satu daftar mendesak",
            description:
              "Tagihan, utang, dan piutang berbagi satu daftar yang diurutkan dari yang paling mendesak, dan mengetuk item membuka tab yang tepat, bukan membuat pengguna mencarinya.",
          },
          {
            title: "Dipakai tanpa akun sama sekali",
            description:
              "Instalasi baru langsung mencatat pengeluaran. Sync, saat diaktifkan, tidak menghilangkan apa pun dan tidak mengunci apa pun di balik login.",
          },
        ],
        lessons: [
          "Pelunasan sebagian mengajarkan bahwa sisa harus diturunkan dari riwayat pembayaran, jangan pernah diketik. Status mengikuti hitungannya: belum, sebagian, lunas.",
          "Pengingat yang berbunyi untuk tagihan yang sudah dibayar lebih buruk daripada tidak ada pengingat. Logika pengingat harus membaca catatan yang sama seperti yang dilihat pengguna, bukan jadwal terpisah.",
          "Mode privasi dan undo hapus terlihat seperti fitur kecil, tapi itulah alasan seseorang memercayakan angka asli ke aplikasi keuangan. Fitur keamanan adalah fitur inti.",
        ],
        features: [
          {
            title: "Beranda",
            description:
              "Sisa setelah kewajiban, proyeksi 12 bulan, grafik keluar/masuk 7 hari, ringkasan dompet, mode privasi yang menyembunyikan nominal, dan undo untuk penghapusan.",
          },
          {
            title: "Laporan dan anggaran",
            description:
              "Ringkasan bulanan per kategori dengan grafik donut dan breakdown, tren 6 bulan dan 7 hari, serta anggaran per kategori dengan peringatan sebelum batas dan alert saat lewat batas.",
          },
          {
            title: "Dompet",
            description:
              "Dompet tunai, bank, e-wallet, dan kartu dengan logo brand otomatis, pengelolaan brand sendiri, dan arsip yang menjaga data tetap utuh, bukan menghapusnya.",
          },
          {
            title: "Tagihan dan utang",
            description:
              "Tagihan berulang dan cicilan, plus utang dua arah: yang kamu bayar keluar dan yang orang lain kembalikan ke kamu, dengan pelunasan sebagian dilacak dari nominal awal.",
          },
        ],
        highlights: [
          {
            title: "Lapisan data local-first",
            description:
              "Drift di atas SQLite dengan record berkunci UUID, jadi penulisan lokal tidak pernah menunggu jaringan dan sync opsional punya identitas stabil untuk digabungkan.",
          },
          {
            title: "Sync Firebase opsional",
            description:
              "Autentikasi dan sync Cloud Firestore berdampingan dengan database lokal. Aplikasi tetap berfungsi penuh saat keluar akun, dan itu adalah syarat desain, bukan fallback.",
          },
          {
            title: "Pengingat terjadwal",
            description:
              "Notifikasi lokal pukul 08:00 untuk H-3, H-1, dan hari-H dalam horizon 3 bulan bergulir, ditekan untuk tagihan yang sudah lunas bulan ini.",
          },
          {
            title: "Detail keamanan uang",
            description:
              "Mode privasi menyembunyikan semua nominal di layar, undo menyelamatkan dari hapus yang keliru, dan arsip dompet menjaga riwayat tetap ada.",
          },
        ],
        screenTexts: [
          {
            caption:
              "Beranda dengan total saldo, pengingat tagihan berikutnya, dan saldo setelah kewajiban.",
            alt: "Beranda MyDuit menampilkan total saldo Rp 2.302.500 dan pengingat tagihan H-3",
          },
          {
            caption: "Lembar tambah transaksi: jumlah, dompet, kategori, catatan, dan tanggal.",
            alt: "Form pengeluaran baru Rp 35.000 kategori Makanan",
          },
          {
            caption: "Detail dompet menampilkan semua transaksi beserta waktunya.",
            alt: "Detail dompet Cash menampilkan tiga transaksi contoh",
          },
          {
            caption:
              "Tagihan dikelompokkan per minggu dengan lencana jatuh tempo (H-3) dan bayar cepat.",
            alt: "Daftar tagihan menampilkan Internet Contoh Rp 299.000 jatuh tempo tiga hari lagi",
          },
        ],
      },
    },
    {
      slug: "mykendaraan",
      title: "Motor Log",
      summary:
        "Aplikasi Android untuk mencatat konsumsi BBM dan perawatan berkala: km/L berbasis odometer, pengingat servis, dan peringatan dokumen (PKB, STNK, SIM, asuransi) yang dihitung dari catatan sendiri, bukan disimpan sebagai flag.",
      role: "Developer solo",
      statusLabel: "Proyek pribadi",
      detail: {
        timeline: "2026 - berlanjut",
        problem: [
          "Konsumsi BBM biasanya ditebak. Tanpa mencatat odometer dan liter secara bersamaan, tidak ada cara tahu apakah motor tiba-tiba lebih boros dari biasanya, atau berapa biaya BBM sebenarnya per kilometer.",
          "Perawatan dan dokumen berjalan pada interval yang tidak dihafal siapa pun: servis berdasarkan jarak atau waktu, perpanjangan PKB dan STNK, masa berlaku SIM, asuransi. Yang terlewat biasanya berarti antrean, denda, atau perjalanan yang batal.",
        ],
        approach: [
          "Odometer adalah fondasinya: setiap catatan BBM dan servis membawa tanggal dan bacaan odometer. Status dihitung dari catatan terakhir ditambah interval, tidak pernah disimpan, jadi catatan dan statusnya tidak mungkin tidak sinkron.",
          "Hitungan BBM mengikuti metode full-to-full dengan dukungan pengisian parsial, karena pengisian nyata jarang mengosongkan tangki. Peringatan berulang pada 60, 30, 7, dan 1 hari sebelum, dan semuanya tinggal di perangkat dengan ekspor backup JSON.",
        ],
        outcome: [
          {
            title: "Biaya per kilometer, per periode",
            description:
              "km/L, konsumsi rata-rata, biaya BBM, dan total biaya kepemilikan (BBM, servis, pajak) dihitung per periode dan per kendaraan, bukan ditebak di kepala.",
          },
          {
            title: "Keausan yang terlihat datangnya",
            description:
              "Warna status perawatan dan detektor anomali menandai penurunan konsumsi BBM yang tiba-tiba di beranda, sementara riwayat servis tinggal satu form multi-item.",
          },
          {
            title: "Tidak ada yang meninggalkan ponsel",
            description:
              "Tanpa server dan tanpa akun. Backup dan restore berpindah sebagai JSON berversi, dengan ekspor CSV untuk melihat angkanya di tempat lain.",
          },
        ],
        lessons: [
          "Pengisian parsial merusak hitungan BBM pertama. Perbaikannya adalah kalkulator khusus dengan unit test untuk data parsial dan tidak lengkap, bukan tambalan lain di form.",
          "Menyimpan flag status akan melayang dari kenyataan pada saat interval pertama diubah. Menghitung status dari catatan terakhir membuat edit interval aman secara konstruksi.",
          "Pengingat terjadwal gagal diam-diam saat OS membatasi kerja latar. Aplikasi sekarang menyertakan halaman bantuan penghemat baterai, bukan mengasumsikan notifikasi akan berbunyi.",
        ],
        features: [
          {
            title: "Catatan BBM",
            description:
              "Entri berbasis odometer dengan hitungan harga dan total otomatis, km/L per periode termasuk pengisian parsial, dan riwayat edit/hapus penuh.",
          },
          {
            title: "Pelacakan perawatan",
            description:
              "Item servis preset (diawali template Suzuki Smash 110) menjadi perawatan terjadwal berdasarkan jarak dan/atau waktu, mana yang lebih dulu tercapai, dicatat dalam satu form multi-item.",
          },
          {
            title: "Pengingat dokumen",
            description:
              "Catatan PKB, STNK, SIM, dan asuransi dengan notifikasi bertahap pada 60, 30, 7, dan 1 hari, plus riwayat perpanjangan di balik aksi 'sudah diperpanjang'.",
          },
          {
            title: "Tren dan backup",
            description:
              "Grafik tren konsumsi BBM, grafik biaya BBM bulanan, peringatan anomali, dan ekspor/impor JSON atau CSV dengan validasi versi skema.",
          },
        ],
        highlights: [
          {
            title: "Logika domain yang dites",
            description:
              "fuel_calculator, maintenance_status, dan odometer_estimator diuji unit, termasuk kasus pengisian parsial dan data tidak lengkap. Roadmap proyek mencatat 49 test lulus dengan analyze bersih.",
          },
          {
            title: "Dihitung, bukan disimpan",
            description:
              "Jatuh tempo dan status diturunkan dari catatan terakhir ditambah interval terkonfigurasi, jadi mengedit interval atau entri log memperbarui semua layar secara konsisten.",
          },
          {
            title: "Notifikasi lokal yang andal",
            description:
              "Notifikasi terjadwal dengan penanganan izin, penjadwalan ulang setelah reboot, dan halaman panduan penghemat baterai khusus.",
          },
          {
            title: "Data yang bisa berpindah",
            description:
              "Backup dan restore JSON berversi, ekspor CSV, dan pengingat backup berkala, karena local-first hanya bekerja kalau datanya bisa pergi.",
          },
        ],
        screenTexts: [
          {
            caption: "Hero beranda: kendaraan, odometer terkini, dan konsumsi terakhir.",
            alt: "Beranda Motor Log Honda Beat di 12.830 km dengan rata-rata 42,9 km/L",
          },
          {
            caption:
              "Form BBM mengubah rupiah menjadi liter dari harga master dan menandai pengisian penuh.",
            alt: "Pengisian Rp 50.000 Pertalite di 12.650 km dengan toggle isi penuh aktif",
          },
          {
            caption:
              "Ringkasan konsumsi antar pengisian penuh: terakhir, rata-rata, terbaik.",
            alt: "Riwayat BBM menunjukkan konsumsi 42,9 km/L dari dua pengisian penuh",
          },
          {
            caption:
              "Statistik jarak, biaya BBM, biaya per km, dan grafik konsumsi.",
            alt: "Layar statistik dengan jarak tempuh 180 km dan biaya Rp 511 per km",
          },
        ],
      },
    },
  ],
  experience: [
    {
      role: "Full Stack Developer",
      company: "CV Akses Digital, Cirebon",
      period: "Jul 2026 — Des 2026",
      tag: "Magang",
      summary:
        "Mengerjakan lima modul Sistem Manajemen Pelanggan (alur pelanggan, perintah kerja, perubahan layanan, penagihan, terminasi) plus fitur kontrak dan API integrasi inventory pada tiga sistem Laravel yang saling terhubung.",
      skills: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "REST API", "GitHub"],
    },
    {
      role: "D4 Sistem Informasi Kota Cerdas",
      company: "Politeknik Negeri Indramayu",
      period: "2023 — diperkirakan lulus 2027",
      summary:
        "Mahasiswa semester 7 di program studi D4 Sistem Informasi Kota Cerdas. Magang industri di CV Akses Digital menjadi mata kuliah Program Magang Industri, dan tugas akhir masih di depan.",
      skills: [],
    },
  ],
};
