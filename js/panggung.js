// Ukuran panggung, perpindahan halaman lewat alamat (#peta, #petak-gunung, ...), layar penuh, dan kotak pesan
(() => {
  const el = (id) => document.getElementById(id);
  Web.el = el;
  Web.latar = (elemen, nama) => (elemen.style.backgroundImage = `url(gambar/${nama}.webp)`);
  Web.menit = (d) => `${Math.floor(d / 60)}:${String(Math.floor(d % 60)).padStart(2, '0')}`;
  Web.lama = (d) => {
    const m = Math.floor(Math.round(d) / 60);
    return `${m ? `${m} menit ` : ''}${Math.round(d) % 60} detik`;
  };

  const ukur = () => {
    const skala = Math.min(innerWidth / 1920, innerHeight / 1080);
    document.documentElement.style.setProperty('--skala', skala);
  };
  addEventListener('resize', ukur);
  ukur();

  // Setiap halaman mendaftarkan apa yang dilakukan saat dibuka dan ditutup
  const halaman = {};
  let kini = null;
  Web.daftarkan = (nama, buka, tutup, bagian = nama) => (halaman[nama] = { buka, tutup, bagian });

  // Versi baru dipasang saat berada di depan atau peta, supaya tidak memotong video atau kuis
  let adaVersiBaru = false;
  const segarkan = () => {
    if (adaVersiBaru && (kini === 'depan' || kini === 'peta')) location.reload();
  };
  Web.versiBaru = () => {
    adaVersiBaru = true;
    segarkan();
  };

  Web.tampilkan = () => {
    const [, nama, isi] = location.hash.match(/^#([a-z]+)-?(.*)$/) || [null, 'depan', ''];
    const tuju = halaman[nama] ? nama : 'depan';
    if (kini) halaman[kini].tutup?.();
    document.querySelectorAll('.halaman').forEach((h) => h.classList.toggle('buka', h.id === halaman[tuju].bagian));
    kini = tuju;
    halaman[tuju].buka?.(isi);
    segarkan();
  };
  addEventListener('hashchange', Web.tampilkan);

  Web.layarPenuh = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };

  // Di papan sentuh, layar penuh dinyalakan sendiri saat mulai
  const SENTUH = matchMedia('(pointer: coarse)').matches;
  Web.layarPenuhPapan = () => {
    if (SENTUH && !document.fullscreenElement) Web.layarPenuh();
  };
  if (SENTUH) addEventListener('contextmenu', (e) => e.preventDefault());

  Web.pesan = (isi) => {
    el('kotak-isi').innerHTML = isi;
    el('kotak').showModal();
  };
  el('kotak-tutup').onclick = () => el('kotak').close();
  el('kotak').addEventListener('click', (e) => {
    if (e.target === el('kotak') || e.target.closest('a')) el('kotak').close();
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-layar-penuh]')) Web.layarPenuh();
    if (e.target.closest('a, .utama')) Web.bunyi('klik');
  });
})();
