// Halaman satu petak: nama bagiannya, tombol tonton, pekerja, dan kuis
(() => {
  const { el } = Web;

  Web.kotakPekerja = (id) => {
    const t = Web.TOPIK.find((x) => x.id === id);
    const isi = Web.ISI[id];
    Web.pesan(`<h2>Siapa bekerja di ${t.nama.toLowerCase()}?</h2>
      <div class="pekerja">${isi.kerja
        .map(([g, n, k]) => `<figure><img src="gambar/${g}.webp" alt="" /><figcaption><b>${n}</b>${k}</figcaption></figure>`)
        .join('')}</div>
      <p style="margin-top: 34px"><a href="#nonton-pekerjaan-1@${isi.mulaiKerja}">Tonton videonya</a></p>`);
  };

  const garis = (label = []) => {
    el('petak-label').innerHTML = label
      .map(([n, x, y]) => `<span class="label" style="left:${x}px;top:${y}px">${n}</span>`)
      .join('');
    el('petak-garis').innerHTML = label
      .map(
        ([, x, y, a, b]) =>
          `<path d="M${x} ${y} ${a} ${b}" stroke="#2e2016" stroke-width="5"/><circle cx="${a}" cy="${b}" r="11" fill="#b0300c"/>`,
      )
      .join('');
  };

  const buka = (id) => {
    const i = Web.TOPIK.findIndex((t) => t.id === id);
    if (i < 0) {
      location.replace('#peta');
      return;
    }
    const t = Web.TOPIK[i];
    const isi = Web.ISI[id];
    Web.latar(el('petak-latar'), id);
    garis(isi?.label);
    const kuis = Web.KUIS[id] ? `<a class="biasa" href="#kuis-${id}">Kuis</a>` : '';
    el('petak-kartu').innerHTML = `<header><span class="no">${i + 1}</span><h1>${t.nama}</h1></header>${
      `<p>${t.video ? isi.kalimat : 'Tempat ini masih disiapkan. Tunggu, ya!'}</p>${t.video ? '' : '<div class="topo-kecil" id="petak-topo"></div>'}`
    }`;
    if (!t.video) {
      Web.poseTopo(el('petak-topo'), 'belum');
      Web.topoBicara(el('petak-topo'), ['sapa-5'], 500);
    }
    el('petak-tombol').innerHTML = `<a class="biasa" href="#peta">&larr; Peta</a><span class="renggang"></span>${
      t.video ? '<button class="biasa" id="tanya-kerja">Siapa bekerja di sini?</button>' : ''
    }${kuis}${
      t.video ? `<a class="utama" href="#nonton-${t.video}">Tonton video<small>${Web.lama(Web.VIDEO[t.video].lama)}</small></a>` : ''
    }`;
    if (t.video) el('tanya-kerja').onclick = () => Web.kotakPekerja(id);
  };

  Web.daftarkan('petak', buka, Web.topoDiam);
})();
