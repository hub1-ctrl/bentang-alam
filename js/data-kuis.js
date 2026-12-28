// Dua kuis tiap bentang alam, hanya dari yang diucapkan Topo di videonya. Ini latihan, bukan pretest atau posttest.
// benar = pilihan yang tepat (0 = A, 1 = B, 2 = C); petunjuk = yang muncul kalau pilihan itu belum tepat
Web.KUIS = {
  gunung: {
    nama: 'Gunung',
    soal: [
      { cerita: 'Dika mendaki gunung. Ia sudah sampai di bagian paling atas.', tanya: 'Apa nama bagian itu?', pilihan: ['Kaki gunung', 'Lereng', 'Puncak'], benar: 2, petunjuk: ['Kaki gunung letaknya paling bawah.', 'Lereng itu sisi gunung yang miring.', ''], alasan: 'Bagian paling atas gunung namanya puncak.' },
      { cerita: 'Karpet didorong dari dua sisi, lalu tengahnya terlipat naik.', tanya: 'Kejadian apa di bumi yang mirip itu?', pilihan: ['Dua lempeng bertabrakan', 'Sungai mengalir', 'Hujan turun'], benar: 0, petunjuk: ['', 'Ingat, karpetnya didorong dari dua sisi. Apa yang saling mendorong di dalam bumi?', 'Ingat, karpetnya didorong dari dua sisi. Apa yang saling mendorong di dalam bumi?'], alasan: 'Dua lempeng bertabrakan, lalu batuannya terlipat naik menjadi gunung.' },
    ],
  },
  lembah: {
    nama: 'Lembah',
    soal: [
      { cerita: 'Rani berdiri di tanah yang rendah. Di kiri dan kanannya ada gunung.', tanya: 'Rani ada di mana?', pilihan: ['Puncak', 'Lembah', 'Lereng'], benar: 1, petunjuk: ['Puncak itu bagian paling tinggi. Rani ada di tanah yang rendah.', '', 'Lereng itu sisi yang miring. Rani ada di tanah rendah di tengahnya.'], alasan: 'Tanah rendah di antara gunung atau bukit namanya lembah.' },
      { cerita: 'Banyak lembah makin lama makin dalam.', tanya: 'Apa yang mengikis tanahnya?', pilihan: ['Cahaya matahari', 'Awan', 'Aliran sungai'], benar: 2, petunjuk: ['Ingat gundukan pasir yang disiram air. Apa yang mengalir di dasar lembah?', 'Ingat gundukan pasir yang disiram air. Apa yang mengalir di dasar lembah?', ''], alasan: 'Sungai membawa pasir dan batu kecil yang mengikis tanah sedikit demi sedikit.' },
    ],
  },
  'dataran-tinggi': {
    nama: 'Dataran tinggi',
    soal: [
      { cerita: '', tanya: 'Apa persamaan dataran tinggi dan dataran rendah?', pilihan: ['Sama-sama datar', 'Sama-sama di tepi laut', 'Sama-sama runcing'], benar: 0, petunjuk: ['', 'Dataran tinggi letaknya jauh di atas permukaan laut. Perhatikan kata "dataran".', 'Yang runcing itu gunung. Perhatikan kata "dataran".'], alasan: 'Keduanya sama-sama datar dan luas. Yang berbeda hanya tingginya.' },
      { cerita: '', tanya: 'Mengapa udara di Dataran Tinggi Dieng sejuk?', pilihan: ['Karena dekat laut', 'Karena letaknya tinggi', 'Karena tanahnya datar'], benar: 1, petunjuk: ['Dieng letaknya jauh di atas permukaan laut.', '', 'Dataran rendah juga datar, tetapi udaranya lebih hangat. Apa yang berbeda?'], alasan: 'Dieng letaknya kira-kira 2.000 mdpl, jadi udaranya lebih sejuk daripada di tepi laut.' },
    ],
  },
  bukit: {
    nama: 'Bukit',
    soal: [
      { cerita: 'Bukit dan gunung sama-sama menonjol ke atas.', tanya: 'Apa bedanya?', pilihan: ['Bukit lebih tinggi', 'Bukit bentuknya datar', 'Bukit lebih rendah'], benar: 2, petunjuk: ['Ingat gambar bukit di sebelah gunung. Mana yang lebih tinggi?', 'Bukit juga menonjol ke atas. Coba bandingkan tingginya.', ''], alasan: 'Bukit juga menonjol ke atas, tetapi lebih rendah daripada gunung.' },
      { cerita: 'Ada bukit yang dahulu berupa gunung.', tanya: 'Apa yang mengikisnya sampai rendah?', pilihan: ['Lava dan abu', 'Hujan dan angin', 'Magma'], benar: 1, petunjuk: ['Lava dan abu menumpuk, jadi gunungnya malah makin tinggi.', '', 'Magma ada di dalam bumi. Cari yang mengenai gunung dari luar.'], alasan: 'Hujan dan angin mengikisnya sedikit demi sedikit, seperti sabun yang mengecil.' },
    ],
  },
  'pekerjaan-1': {
    nama: 'Pekerjaan',
    soal: [
      { cerita: 'Di dataran tinggi, kentang dan kubis tumbuh subur.', tanya: 'Pekerjaan apa yang cocok di sana?', pilihan: ['Nelayan', 'Petani sayur', 'Petani garam'], benar: 1, petunjuk: ['Nelayan menangkap ikan di laut. Kentang dan kubis itu apa, ya?', '', 'Garam dibuat dari air laut. Kentang dan kubis itu apa, ya?'], alasan: 'Kentang dan kubis itu sayuran, jadi banyak yang menjadi petani sayur.' },
      { cerita: '', tanya: 'Mengapa sawah di lembah mudah mendapat air?', pilihan: ['Di dasarnya sering ada sungai', 'Letaknya di puncak', 'Dekat dengan laut'], benar: 0, petunjuk: ['', 'Lembah itu tanah yang rendah, bukan puncak. Apa yang mengalir di dasarnya?', 'Air laut asin, tidak cocok untuk sawah padi. Apa yang mengalir di dasar lembah?'], alasan: 'Di dasar lembah sering ada sungai, jadi sawah mudah mendapat air.' },
    ],
  },
};

// foto dan video asli yang tampil di video yang sudah jadi
Web.SUMBER = [
  ['Gunung saat fajar (video)', 'Patusi 19', 'Pexels', 'https://www.pexels.com/video/majestic-mount-and-bull-in-rice-field-at-dawn-36524731/'],
  ['Gunung Merapi (video)', 'Ferianto Aryo Nugroho', 'Pexels', 'https://www.pexels.com/video/merapi-mountain-on-aerial-view-18066631/'],
  ['Kawasan Bromo (video)', 'ArtHouse Studio', 'Pexels', 'https://www.pexels.com/video/an-aerial-footage-of-the-volcanoes-of-east-java-indonesia-4581197/'],
  ['Ngarai Sianok', 'Adhmi', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ngarai_Sianok_Bukittinggi.jpg'],
  ['Dataran Tinggi Dieng', 'Dava guna', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tugu_Selamat_Datang_di_Dieng.jpg'],
  ['Bukit Wairinding, Sumba', 'Rafly Rinaldy', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Panorama_Bukit_Wairinding.jpg'],
  ['Peta dunia dan Indonesia', 'Natural Earth', 'Bebas dipakai', 'https://www.naturalearthdata.com/'],
];
