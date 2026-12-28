// Kuis dua soal tiap bentang alam. Muncul di atas video begitu bentang alamnya selesai, atau dibuka sendiri lewat #kuis dan #kuis-gunung.
(() => {
  const { el } = Web;
  const SUARA = {
    benar: ['Hebat, kamu benar!', 'Ya, tepat sekali!', 'Betul! Kamu teliti sekali.'],
    belum: ['Hampir! Ayo, coba lagi.', 'Tidak apa-apa. Yuk, kita pikirkan lagi.', 'Kamu pasti bisa. Coba pilih yang lain.'],
  };
  const giliran = { benar: 0, belum: 0 };
  let kuis = null;
  let idKuis = '';
  let nomor = 0;
  let sesudah = null; // dipanggil saat kuis di atas video selesai atau dilewati

  const pose = (nama) => Web.poseTopo(el('kuis-topo'), nama);
  const ucapkan = (daftar, tunda) => Web.topoBicara(el('kuis-topo'), daftar, tunda);
  const bacakan = (awalan = []) => ucapkan([...awalan, `soal-${idKuis}-${nomor + 1}`], 300);

  // Suara dan tulisan di balon Topo selalu kalimat yang sama
  const tanggapi = (jenis, penjelasan) => {
    const i = giliran[jenis]++ % 3;
    Web.bunyi(jenis);
    pose(jenis);
    ucapkan([`${jenis}-${i + 1}`], 450);
    balon(jenis, SUARA[jenis][i], penjelasan);
  };

  const balon = (jenis, judul, isi) => {
    el('kuis-balon').className = `kuis-balon ${jenis}`;
    el('kuis-balon').innerHTML = `<div><strong>${judul}</strong>${isi}</div>`;
  };

  const tombolLanjut = (kata, f) => {
    el('kuis-lanjut').textContent = kata;
    el('kuis-lanjut').hidden = false;
    el('kuis-lanjut').onclick = f;
  };

  const siapkan = (judul, kecil) => {
    el('kuis-nomor').innerHTML = `${judul}${kecil ? ` <span class="merah">${kecil}</span>` : ''}`;
    el('kuis-lanjut').hidden = true;
    pose('tanya');
  };

  const tampilkanSoal = () => {
    const s = kuis.soal[nomor];
    siapkan(`Kuis ${kuis.nama}`, `${nomor + 1} dari ${kuis.soal.length}`);
    balon('tanya', nomor ? 'Yuk, jawab!' : 'Sekarang, ayo kita jawab kuisnya!', 'Sentuh jawaban yang menurutmu tepat.');
    bacakan(nomor ? [] : ['sapa-3']);
    el('kuis-kartu').innerHTML = `${s.cerita ? `${s.cerita} ` : ''}<strong>${s.tanya}</strong>
      <button class="dengar" id="kuis-dengar" aria-label="Dengarkan soalnya lagi"><svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#2e2016" stroke-width="2.2" stroke-linecap="round"><path d="M4 9.5v5h3.5l5 4v-13l-5 4z" fill="#2e2016" stroke-linejoin="round"/><path d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.6a7.6 7.6 0 0 1 0 10.8"/></svg></button>`;
    el('kuis-pilihan').innerHTML = s.pilihan
      .map((p, i) => `<button class="pilih" data-i="${i}" style="animation-delay:${0.35 + i * 0.3}s"><span class="no">${'ABC'[i]}</span>${p}</button>`)
      .join('');
  };

  const selesai = () => {
    siapkan(`Kuis ${kuis.nama}`, 'selesai');
    pose('selesai');
    Web.bunyi('benar');
    ucapkan(['selesai'], 450);
    balon('benar', 'Hebat!', 'Kuisnya sudah selesai.');
    el('kuis-kartu').innerHTML = `<strong>Yang sudah kamu pelajari</strong>`;
    el('kuis-pilihan').innerHTML = kuis.soal.map((s) => `<p class="ingat">${s.alasan}</p>`).join('');
    if (sesudah) tombolLanjut('Lanjut menonton', () => akhiri());
    else tombolLanjut('Pilih kuis lain', () => (location.hash = 'kuis'));
  };

  const jawab = (b) => {
    const s = kuis.soal[nomor];
    const i = Number(b.dataset.i);
    if (i !== s.benar) {
      b.disabled = true;
      tanggapi('belum', s.petunjuk[i]);
      return;
    }
    el('kuis-pilihan')
      .querySelectorAll('.pilih')
      .forEach((x) => (x.disabled = true));
    b.classList.add('betul');
    tanggapi('benar', s.alasan);
    const terakhir = nomor === kuis.soal.length - 1;
    tombolLanjut(terakhir ? 'Selesai' : 'Soal berikutnya', () => {
      if (terakhir) selesai();
      else {
        nomor++;
        tampilkanSoal();
      }
    });
  };

  const tutup = () => {
    Web.topoDiam();
    sesudah = null;
    el('kuis').classList.remove('buka');
  };

  const akhiri = () => {
    const f = sesudah;
    tutup();
    f?.();
  };

  const daftar = () => {
    siapkan('Kuis', '');
    el('kuis-lewati').hidden = true;
    balon('tanya', 'Mau kuis yang mana?', 'Tiap kuis ada dua soal.');
    el('kuis-kartu').innerHTML = '<strong>Pilih kuisnya</strong>';
    el('kuis-pilihan').innerHTML = Object.entries(Web.KUIS)
      .map(([id, k], i) => `<a class="pilih" href="#kuis-${id}" style="animation-delay:${i * 0.12}s"><span class="no">${i + 1}</span>${k.nama}</a>`)
      .join('');
    el('kuis').classList.add('buka');
  };

  const mulai = (id) => {
    kuis = Web.KUIS[id];
    idKuis = id;
    nomor = 0;
    el('kuis-lewati').hidden = !sesudah;
    el('kuis').classList.add('buka');
    tampilkanSoal();
  };

  // Dipakai ruang nonton: kuis tampil di atas video yang sedang berhenti
  Web.kuisDiVideo = (id, f) => {
    sesudah = f;
    mulai(id);
  };
  Web.tutupKuis = tutup;
  Web.kuisTerbuka = () => el('kuis').classList.contains('buka');

  el('kuis-lewati').onclick = akhiri;
  el('kuis-kartu').addEventListener('click', (e) => {
    if (e.target.closest('.dengar')) bacakan();
  });
  el('kuis-pilihan').addEventListener('click', (e) => {
    const b = e.target.closest('button.pilih');
    if (b && !b.disabled) jawab(b);
  });
  Web.daftarkan('kuis', (id) => (Web.KUIS[id] ? mulai(id) : daftar()), tutup);
})();
