// Dijalankan terakhir: pasang latar tetap, tombol Mulai, lalu buka halaman sesuai alamat
(() => {
  const { el } = Web;
  document.querySelectorAll('[data-latar]').forEach((h) => Web.latar(h, h.dataset.latar));
  Web.poseTopo(el('depan-topo'), 'tanya');
  el('depan-topo').onclick = () => Web.topoBicara(el('depan-topo'), ['sapa-1']);
  Web.daftarkan('depan', null, Web.topoDiam);

  el('tombol-mulai').onclick = () => {
    Web.layarPenuhPapan();
    location.hash = 'peta';
  };

  Web.tampilkan();
  addEventListener('load', () => {
    new Image().src = 'gambar/peta.webp';
    Web.mulaiUnduh();
  });
})();
