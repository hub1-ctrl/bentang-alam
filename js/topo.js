// Topo bicara: suara dan bentuk mulutnya berjalan bersama. Gambarnya berisi lima bentuk mulut bersebelahan (lihat data-mulut.js).
(() => {
  const suara = new Audio();
  let jam = 0;
  let giliran = 0; // naik setiap ada ucapan baru, supaya sambungan ucapan lama berhenti

  const mulut = (topo, i) => (topo.style.backgroundPositionX = `${i * 25}%`);

  Web.poseTopo = (topo, nama) => {
    topo.style.backgroundImage = `url(gambar/topo-${nama}.webp)`;
    mulut(topo, 0);
  };

  Web.topoDiam = () => {
    giliran++;
    clearTimeout(jam);
    suara.pause();
  };

  const gerakkan = (topo, nama, no) => {
    const jalan = no === giliran && !suara.paused && !suara.ended;
    mulut(topo, jalan ? Number(Web.MULUT[nama][Math.floor(suara.currentTime * 24)] || 0) : 0);
    if (jalan) requestAnimationFrame(() => gerakkan(topo, nama, no));
  };

  // daftar = nama suara yang diucapkan berurutan. Menjawab true kalau suaranya boleh berbunyi di browser ini.
  Web.topoBicara = (topo, daftar, tunda = 0) => {
    Web.topoDiam();
    const no = giliran;
    return new Promise((jadi) => {
      const ucapkan = ([nama, ...sisa], jeda) => {
        jam = setTimeout(async () => {
          suara.src = `suara/${nama}.mp3`;
          suara.onended = () => {
            mulut(topo, 0);
            if (sisa.length && no === giliran) ucapkan(sisa, 350);
          };
          try {
            await suara.play();
          } catch {
            jadi(false);
            return;
          }
          jadi(true);
          gerakkan(topo, nama, no);
        }, jeda);
      };
      ucapkan(daftar, tunda);
    });
  };
})();
