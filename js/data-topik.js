// Semua isi web. Menambah video baru: isi `video` di topiknya, taruh berkasnya di folder video, lalu tambahkan ke VIDEO.
window.Web = {};

// nama = letak tulisan di peta; area = tengah petak yang bisa diklik
Web.TOPIK = [
  { id: 'gunung', nama: 'Gunung', x: 868, y: 58, area: [868, 225], video: 'gunung' },
  { id: 'lembah', nama: 'Lembah', x: 772, y: 427, area: [760, 345], video: 'lembah' },
  { id: 'dataran-tinggi', nama: 'Dataran tinggi', x: 1100, y: 160, area: [1060, 255], video: 'dataran-tinggi' },
  { id: 'bukit', nama: 'Bukit', x: 1196, y: 424, area: [1160, 335], video: 'bukit' },
  { id: 'dataran-rendah', nama: 'Dataran rendah', x: 1078, y: 549, area: [1070, 470] },
  { id: 'pantai', nama: 'Pantai', x: 983, y: 688, area: [985, 600] },
  { id: 'tanjung', nama: 'Tanjung', x: 1388, y: 670, area: [1420, 590] },
  { id: 'sungai', nama: 'Sungai', x: 802, y: 549, area: [835, 480] },
  { id: 'danau', nama: 'Danau', x: 622, y: 551, area: [645, 470] },
  { id: 'rawa', nama: 'Rawa', x: 727, y: 674, area: [735, 610] },
  { id: 'teluk', nama: 'Teluk', x: 1190, y: 669, area: [1190, 615] },
  { id: 'selat', nama: 'Selat', x: 592, y: 789, area: [590, 745] },
  { id: 'laut', nama: 'Laut', x: 1096, y: 810, area: [1080, 760] },
];

// Tombol video di peta yang bukan bentang alam. setelah = dibuka sesudah topik nomor berapa saat nama-nama bermunculan; tetap = namanya tidak menutup
Web.KHUSUS = [
  { nama: 'Start', x: 962, y: 427, ke: 'nonton-pembuka', setelah: 0, gambar: 'putar', tetap: true },
  { nama: 'Pekerjaan', x: 1330, y: 537, ke: 'nonton-pekerjaan-1', setelah: 4, gambar: 'tas' },
];

// Kalimatnya sama dengan naskah video yang sudah dicek. label = [tulisan, x tulisan, y tulisan, x titik, y titik]
Web.ISI = {
  gunung: {
    kalimat: 'Bagian bumi yang <b>menjulang tinggi</b>. Bentuknya seperti kerucut.',
    label: [
      ['Puncak', 402, 232, 692, 196],
      ['Lereng', 394, 420, 604, 400],
      ['Kaki gunung', 374, 640, 522, 604],
    ],
    kerja: [
      ['penjaga-hutan', 'Penjaga hutan', 'Merawat hutan yang membantu menyimpan air.'],
      ['pemandu', 'Pemandu wisata', 'Menemani orang yang datang berkunjung.'],
    ],
    mulaiKerja: 7,
  },
  lembah: {
    kalimat: '<b>Tanah rendah</b> di antara gunung atau bukit. Bentuknya seperti huruf V.',
    label: [
      ['Sungai', 262, 560, 452, 590],
      ['Dasar lembah', 400, 870, 590, 850],
    ],
    kerja: [
      ['petani-padi', 'Petani padi', 'Sawah di dasar lembah mudah mendapat air.'],
      ['peternak-ikan', 'Peternak ikan', 'Kolamnya diisi air dari sungai.'],
    ],
    mulaiKerja: 25.3,
  },
  'dataran-tinggi': {
    kalimat: 'Tanah yang <b>datar dan luas</b>, letaknya jauh di atas permukaan laut.',
    label: [['Tanah datar', 300, 905, 600, 905]],
    kerja: [
      ['petani-sayur', 'Petani sayur', 'Kentang dan kubis cocok tumbuh di tempat sejuk.'],
      ['peternak-susu', 'Peternak sapi perah', 'Sapi perah juga cocok di tempat sejuk.'],
    ],
    mulaiKerja: 41.3,
  },
  bukit: {
    kalimat: 'Tanah yang menonjol ke atas, tetapi <b>lebih rendah daripada gunung</b>.',
    label: [['Puncak bukit', 262, 470, 560, 352]],
    kerja: [
      ['pemetik-teh', 'Pemetik teh', 'Memetik daun teh di lereng bukit yang sejuk.'],
      ['petani-kopi', 'Petani kopi', 'Menanam kopi di lereng bukit.'],
    ],
    mulaiKerja: 62,
  },
};

// Urutan satu pelajaran penuh; kuisnya muncul di tiap bagian
Web.PELAJARAN = ['pembuka', 'gunung', 'lembah', 'dataran-tinggi', 'bukit', 'pekerjaan-1'];

// bab = [judul, detik mulai]; kuis = detik video berhenti untuk kuis (tanpa angka = di akhir video), di sela sesudah "Hebat!" dan sebelum "Berikutnya"
Web.VIDEO = {
  pembuka: {
    judul: 'Pembuka',
    lama: 54.3,
    lanjut: { ke: '#peta', kata: 'Buka peta' },
    bab: [
      ['Halo dari Topo', 0],
      ['Apa itu bentang alam?', 8],
      ['Daratan dan perairan', 26.2],
      ['Mencari Indonesia', 36.8],
    ],
  },
  gunung: {
    judul: 'Gunung',
    lama: 163.5,
    kuis: 158.6,
    lanjut: { ke: '#nonton-lembah', kata: 'Lanjut ke lembah' },
    bab: [
      ['Amati bentuknya', 0],
      ['Ciri-ciri gunung', 19.4],
      ['Cara terbentuknya', 50],
      ['Gunung berapi', 81.2],
      ['Gunung Merapi', 111.2],
      ['Pegunungan', 122.8],
    ],
  },
  lembah: {
    judul: 'Lembah',
    lama: 164.0,
    kuis: 151.95,
    menyambung: 6.875, // di pelajaran penuh, kartu judul dilewati karena sudah diumumkan di akhir video sebelumnya
    lanjut: { ke: '#nonton-dataran-tinggi', kata: 'Lanjut ke dataran tinggi' },
    bab: [
      ['Amati bentuknya', 0],
      ['Lembah dengan tangan', 28.3],
      ['Cara terbentuknya', 60.9],
      ['Coba dengan pasir', 91.4],
      ['Ngarai Sianok', 116.0],
    ],
  },
  'dataran-tinggi': {
    judul: 'Dataran tinggi',
    lama: 127.3,
    kuis: 121.3,
    menyambung: 6.083, // di pelajaran penuh, kartu judul dilewati karena sudah diumumkan di akhir video sebelumnya
    lanjut: { ke: '#nonton-bukit', kata: 'Lanjut ke bukit' },
    bab: [
      ['Apa itu dataran?', 0],
      ['Mengukur tingginya', 23.0],
      ['Dataran Tinggi Dieng', 53.9],
      ['Cara terbentuknya', 80.5],
    ],
  },
  bukit: {
    judul: 'Bukit',
    lama: 56.2,
    kuis: 51.8,
    lanjut: { ke: '#nonton-pekerjaan-1', kata: 'Siapa bekerja di sana?' },
    bab: [
      ['Bukit dan gunung', 0],
      ['Gunung menjadi bukit', 19.2],
      ['Bukit Wairinding', 36.8],
    ],
  },
  'pekerjaan-1': {
    judul: 'Pekerjaan',
    sampai: 1170, // garis perjalanan hijau sampai bukit
    lama: 85.3,
    lanjut: { ke: '#peta', kata: 'Kembali ke peta' },
    bab: [
      ['Topo masuk ke lubang', 0],
      ['Di gunung', 7],
      ['Di lembah', 25.3],
      ['Di dataran tinggi', 41.3],
      ['Di bukit', 62],
    ],
  },
};
