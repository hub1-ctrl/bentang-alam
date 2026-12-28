// Ruang nonton: #nonton-gunung = satu topik, #pelajaran-gunung = pelajaran penuh yang berjalan terus.
// Kuis muncul di atas video begitu satu bentang alam selesai dijelaskan.
// Saat diputar video memenuhi layar; disentuh sekali, video mengecil ke bingkai dan tombolnya kelihatan.
(() => {
  const { el } = Web;
  const JALUR = [190, 420, 680, 1050, 1330, 1590, 1790]; // letak tujuh topik daratan di garis perjalanan
  const BATAS = [300, 540, 830, 1170, 1420, 1690, 1920]; // sampai mana garisnya hijau
  const TANAH =
    'M-10 172V112L70 96 190 22 300 104 372 140 452 146 540 92 600 62 760 62 830 104 930 124 1010 84 1090 82 1170 126 1290 138 1420 140 1530 152 1640 156 1740 128 1830 130 1930 160V172Z';
  const DIAM = 6000; // lama tombol kelihatan sebelum video membesar lagi
  let [video, cadangan] = el('pigura').querySelectorAll('video');
  let id = '';
  let penuh = false; // sedang pelajaran penuh
  let jamDiam = 0;
  let jamTunggu = 0;
  let jamUlang = 0;
  let catatan = 0;
  let sudahKuis = false; // kuis bagian ini sudah muncul
  let jamKuis = 0;

  const alamat = (nama) => `video/${nama}.mp4`;
  const berikut = () => Web.PELAJARAN[Web.PELAJARAN.indexOf(id) + 1];
  const jenis = () => (penuh ? 'pelajaran' : 'nonton');
  const main = () => !video.paused && !video.ended;

  Web.sedangDitonton = () => (id ? { id, bagian: video.duration ? video.currentTime / video.duration : 0 } : null);

  const besarkan = (ya) => {
    el('nonton').classList.toggle('penuh', ya);
    clearTimeout(jamDiam);
    if (!ya && main()) jamDiam = setTimeout(() => besarkan(main()), DIAM);
  };

  const bab = () => {
    let kini = 0;
    Web.VIDEO[id].bab.forEach(([, d], i) => {
      if (video.currentTime >= d - 0.15) kini = i;
    });
    el('nonton-bab')
      .querySelectorAll('.bab')
      .forEach((b, i) => b.classList.toggle('kini', i === kini));
  };

  const jalur = () => {
    const kini = Web.TOPIK.findIndex((t) => t.video === id);
    const sampai = Web.VIDEO[id].sampai ?? BATAS[kini] ?? 0;
    const hijau = sampai ? `<path d="${TANAH}" fill="#6fa544" stroke="#fff9ea" stroke-width="8" clip-path="url(#potong)"/>` : '';
    el('jalur').innerHTML = `<svg width="1920" height="162" viewBox="0 0 1920 162">
      <path d="${TANAH}" fill="#cfd8bb" stroke="#fff9ea" stroke-width="8"/>
      <clipPath id="potong"><rect width="${sampai}" height="162"/></clipPath>${hijau}</svg>${Web.TOPIK.slice(0, 7)
        .map((t, i) => {
          const tuju = t.video ? `${jenis()}-${t.video}` : `petak-${t.id}`;
          return `<a href="#${tuju}" style="left:${JALUR[i]}px" ${Web.labelTopik(t, i, i === kini ? 'lanjut' : '')}</a>`;
        })
        .join('')}`;
  };

  const isiPanel = () => {
    const v = Web.VIDEO[id];
    const no = penuh ? `<small>Bagian ${Web.PELAJARAN.indexOf(id) + 1} dari ${Web.PELAJARAN.length}</small>` : '';
    el('nonton-judul').innerHTML = `${v.judul}${no}`;
    el('nonton-bab').innerHTML = v.bab
      .map(([n, d]) => `<button class="bab" data-detik="${d}">${n}<span>${Web.menit(d)}</span></button>`)
      .join('');
    el('topik-berikut').innerHTML = `${berikut() ? 'Topik berikutnya' : 'Kuis'} &rarr;`;
    jalur();
    bab();
  };

  // bintang hanya untuk yang benar-benar menonton, bukan yang menggeser sampai ujung
  const ditonton = () => {
    let jumlah = 0;
    for (let i = 0; i < video.played.length; i++) jumlah += video.played.end(i) - video.played.start(i);
    return jumlah / video.duration;
  };

  const beriBintang = () => {
    const topik = Web.TOPIK.find((t) => t.video === id);
    if (!topik || ditonton() <= 0.6) return false;
    Web.beriBintang(topik.id);
    return true;
  };

  const catatTempat = () => {
    if (penuh && id && video.currentTime > 0) Web.tulisTempat({ id, detik: Math.floor(video.currentTime) });
  };

  const putar = () => {
    el('selesai').hidden = true;
    Web.topoDiam();
    video.play().catch(() => {});
  };

  const layarSelesai = (judul, tombol, suara) => {
    besarkan(false);
    el('selesai').innerHTML = `${suara ? '<div class="topo-kecil" id="selesai-topo"></div>' : ''}<h1>${judul}</h1><div class="baris">${tombol}</div>`;
    el('selesai').hidden = false;
    if (!suara) return;
    Web.poseTopo(el('selesai-topo'), 'selesai');
    Web.topoBicara(el('selesai-topo'), [suara], 700);
  };

  const kosongkan = (v) => {
    v.pause();
    v.removeAttribute('src');
    v.load();
  };

  // Video berikutnya sudah disiapkan di pemutar cadangan, jadi pergantiannya tidak berkedip
  const siapkanCadangan = () => {
    const nama = penuh && berikut();
    if (!nama) return;
    const { menyambung } = Web.VIDEO[nama];
    const sumber = `${alamat(nama)}${menyambung ? `#t=${menyambung}` : ''}`;
    if (cadangan.getAttribute('src') === sumber) return;
    cadangan.removeAttribute('poster');
    cadangan.src = sumber;
  };

  const sambung = () => {
    const nama = berikut();
    const lama = video;
    siapkanCadangan();
    [video, cadangan] = [cadangan, video];
    id = nama;
    sudahKuis = false;
    const awal = Web.VIDEO[id].menyambung || 0;
    if (Math.abs(video.currentTime - awal) > 0.05) video.currentTime = awal;
    video.addEventListener(
      'playing',
      () => {
        video.classList.add('depan');
        lama.classList.remove('depan');
        kosongkan(lama);
      },
      { once: true },
    );
    history.replaceState(null, '', `#pelajaran-${id}`);
    Web.tulisTempat({ id, detik: awal });
    isiPanel();
    putar();
  };

  const bukaKuis = (lanjut) => {
    sudahKuis = true;
    clearTimeout(jamKuis);
    jamKuis = 0;
    video.pause();
    Web.kuisDiVideo(id, lanjut);
  };

  // Kabar waktu dari pemutar hanya datang beberapa kali sedetik, jadi berhentinya dijadwalkan supaya kalimat Topo tidak terpotong
  const cekKuis = () => {
    const sisa = Web.VIDEO[id].kuis - video.currentTime;
    if (sudahKuis || jamKuis || !(sisa < 0.6 && sisa > -1) || !main()) return;
    jamKuis = setTimeout(
      () => {
        jamKuis = 0;
        const kini = Web.VIDEO[id]?.kuis - video.currentTime;
        if (!main() || !(kini < 0.1 && kini > -1)) return;
        bukaKuis(() => {
          putar();
          besarkan(true);
        });
      },
      Math.max(0, sisa * 1000),
    );
  };

  const tamat = () => {
    if (Web.KUIS[id] && !sudahKuis) {
      bukaKuis(tamat);
      return;
    }
    const dapat = beriBintang();
    if (penuh && berikut()) {
      sambung();
      return;
    }
    if (dapat || penuh) Web.bunyi('benar');
    jalur();
    if (penuh) {
      Web.tulisTempat(null);
      layarSelesai(
        'Hebat! Pelajaran hari ini selesai.',
        '<a class="biasa" href="#kuis">Ulangi kuis</a><a class="utama" href="#peta">Buka peta</a>',
        'sapa-6',
      );
      return;
    }
    const v = Web.VIDEO[id];
    const ulangKuis = Web.KUIS[id] ? `<a class="biasa" href="#kuis-${id}">Ulangi kuis</a>` : '';
    layarSelesai(
      dapat ? 'Asyik! Kamu dapat satu bintang.' : 'Videonya selesai.',
      `${ulangKuis}<a class="utama" href="${v.lanjut.ke}">${v.lanjut.kata}</a>`,
      dapat && 'sapa-4',
    );
  };

  const lompat = (d) => {
    video.currentTime = Math.max(0, Math.min(d, (video.duration || Web.VIDEO[id].lama) - 0.1));
    el('selesai').hidden = true;
  };

  const jeda = () => {
    if (main()) video.pause();
    else {
      putar();
      besarkan(true);
    }
  };

  const tombol = () => {
    el('jeda').textContent = main() ? 'Jeda' : 'Putar';
    el('pigura').classList.toggle('main', main() || video.ended);
  };

  const berhentiMenunggu = () => {
    clearTimeout(jamTunggu);
    jamTunggu = 0;
    el('menunggu').hidden = true;
  };

  // Internet putus: coba lagi sendiri dari detik yang sama
  const cobaLagi = () => {
    if (location.protocol === 'file:') {
      besarkan(false);
      el('gagal').hidden = false;
      return;
    }
    const detik = video.currentTime;
    el('menunggu').hidden = false;
    clearTimeout(jamUlang);
    jamUlang = setTimeout(() => {
      if (!id) return;
      video.src = `${alamat(id)}#t=${detik}`;
      putar();
    }, 3000);
  };

  const PENDENGAR = {
    play() {
      tombol();
    },
    pause() {
      if (video.error) return; // sedang mencoba menyambung lagi
      tombol();
      berhentiMenunggu();
      if (!video.ended) besarkan(false);
      catatTempat();
    },
    playing() {
      berhentiMenunggu();
      tombol();
    },
    waiting() {
      if (!jamTunggu) jamTunggu = setTimeout(() => (el('menunggu').hidden = false), 900);
    },
    ended() {
      tombol();
      tamat();
    },
    error() {
      if (video.getAttribute('src')) cobaLagi();
    },
    timeupdate() {
      if (!id) return;
      el('waktu').textContent = Web.menit(video.currentTime);
      if (video.duration) el('geser').value = (video.currentTime / video.duration) * 1000;
      bab();
      cekKuis();
      if (video.currentTime > 5) siapkanCadangan();
      if (Math.abs(video.currentTime - catatan) > 5) {
        catatan = video.currentTime;
        catatTempat();
      }
    },
  };
  [video, cadangan].forEach((v) =>
    Object.entries(PENDENGAR).forEach(([nama, f]) => v.addEventListener(nama, () => v === video && f())),
  );

  el('pigura').addEventListener('click', (e) => {
    if (e.target.tagName !== 'VIDEO') return;
    if (el('nonton').classList.contains('penuh')) besarkan(false);
    else if (main()) besarkan(true);
    else jeda();
  });
  el('nonton').addEventListener('pointerdown', () => {
    if (!el('nonton').classList.contains('penuh')) besarkan(false);
  });
  el('putar-besar').onclick = jeda;
  el('jeda').onclick = jeda;
  el('ulangi').onclick = () => {
    lompat(video.currentTime - 10);
    putar();
  };
  el('topik-berikut').onclick = () => (location.hash = berikut() ? `${jenis()}-${berikut()}` : 'kuis');
  el('geser').addEventListener('input', () => lompat((el('geser').value / 1000) * (video.duration || 0)));
  el('nonton-bab').addEventListener('click', (e) => {
    const b = e.target.closest('.bab');
    if (!b) return;
    lompat(Number(b.dataset.detik));
    putar();
  });

  addEventListener('keydown', (e) => {
    if (!el('nonton').classList.contains('buka') || el('kotak').open || Web.kuisTerbuka() || e.target.closest('a, button, input')) return;
    if (e.key === ' ') jeda();
    else if (e.key === 'ArrowLeft') lompat(video.currentTime - 10);
    else if (e.key === 'ArrowRight') lompat(video.currentTime + 10);
    else return;
    e.preventDefault();
  });

  const buka = (jenisnya) => (isi) => {
    const [nama, detik] = isi.split('@');
    if (!Web.VIDEO[nama]) {
      location.replace('#peta');
      return;
    }
    id = nama;
    penuh = jenisnya === 'pelajaran';
    catatan = 0;
    sudahKuis = false;
    el('gagal').hidden = true;
    el('selesai').hidden = true;
    video.classList.add('depan');
    cadangan.classList.remove('depan');
    isiPanel();
    video.poster = `gambar/sampul/${id}.webp`;
    video.src = `${alamat(id)}${detik ? `#t=${detik}` : ''}`;
    putar();
    tombol();
    besarkan(true);
  };

  const tutup = () => {
    catatTempat();
    id = '';
    clearTimeout(jamKuis);
    jamKuis = 0;
    Web.tutupKuis();
    Web.topoDiam();
    clearTimeout(jamUlang);
    clearTimeout(jamDiam);
    berhentiMenunggu();
    kosongkan(video);
    kosongkan(cadangan);
  };

  Web.daftarkan('nonton', buka('nonton'), tutup);
  Web.daftarkan('pelajaran', buka('pelajaran'), tutup, 'nonton');
})();
