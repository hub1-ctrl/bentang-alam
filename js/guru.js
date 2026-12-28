// Halaman guru: tujuan, cara pakai, lama video, kunci kuis, dan sumber foto
(() => {
  const { el } = Web;

  const kunci = () =>
    Web.pesan(
      `<h2>Kunci kuis</h2><ol class="kunci">${Object.values(Web.KUIS)
        .flatMap((k) => k.soal)
        .map((s) => `<li>${s.cerita} ${s.tanya} <b>${'ABC'[s.benar]}. ${s.pilihan[s.benar]}</b></li>`)
        .join('')}</ol>`,
    );
  const sumber = () =>
    Web.pesan(`<h2>Sumber foto, video asli, dan peta</h2><table>${Web.SUMBER.map(
      ([n, p, l, u]) => `<tr><td>${n}</td><td>${p}</td><td>${l}</td><td><a href="${u}" target="_blank" rel="noopener">Lihat</a></td></tr>`,
    ).join('')}</table><p style="margin-top: 20px; font-size: 27px; font-weight: 400">Foto dipotong dan diberi bingkai supaya pas di video.</p>`);
  const hapus = () => {
    Web.pesan('<h2>Hapus semua bintang?</h2><p style="font-weight: 400; margin-bottom: 30px">Bintang di papan ini kembali menjadi nol, dan pelajaran penuh dimulai dari awal.</p><button class="biasa krem" id="ya-hapus">Ya, hapus</button>');
    el('ya-hapus').onclick = () => {
      Web.hapusBintang();
      Web.tulisTempat(null);
      el('kotak').close();
    };
  };

  Web.daftarkan('guru', () => {
    el('guru-buku').innerHTML = `<div>
        <h2>Tujuan belajar</h2>
        <ul><li>Membedakan 13 bentang alam daratan dan perairan.</li><li>Menjelaskan mengapa keadaan alam memengaruhi pekerjaan orang.</li></ul>
        <h2>Di kelas</h2>
        <ol><li>Buka web ini sekali saat ada internet. Tunggu sampai peta menulis <b>Siap dipakai tanpa internet</b>.</li><li>Pilih <b>Pelajaran penuh</b>, atau pilih satu topik di peta.</li><li>Sentuh videonya untuk menampilkan tombol. Tekan <b>Jeda</b> saat Topo bertanya.</li><li>Kuis muncul sendiri sesudah tiap bentang alam. Jawab bersama-sama.</li></ol>
      </div><div>
        <h2>Lama tiap video</h2>
        <table>${Object.entries(Web.VIDEO)
          .map(([id, v]) => `<tr><td><a href="#nonton-${id}">${v.judul}</a></td><td>${Web.lama(v.lama)}</td></tr>`)
          .join('')}</table>
        <h2>Lainnya</h2>
        <div class="tombol"><button class="biasa krem" id="g-kunci">Kunci kuis</button><button class="biasa krem" id="g-sumber">Sumber foto dan peta</button><button class="biasa krem" id="g-hapus">Hapus bintang, mulai dari awal</button></div>
      </div>`;
    el('g-kunci').onclick = kunci;
    el('g-sumber').onclick = sumber;
    el('g-hapus').onclick = hapus;
  });
})();
