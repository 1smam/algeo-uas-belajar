/* Kerangka halaman Algeo UAS Belajar: topbar, sidebar, tema, progres belajar. */
(function () {
  'use strict';
  const NAV = [
    { id: 'eigen',      file: 'materi/01-eigen.html',              title: 'Eigen & Diagonalisasi',     sub: 'Algeo #19–20 · λ, ruang eigen, Aᵏ' },
    { id: 'svd',        file: 'materi/02-svd.html',                title: 'SVD',                       sub: 'Algeo #21–22 · UΣVᵀ, rank, kompresi' },
    { id: 'lu',         file: 'materi/03-dekomposisi-lu.html',     title: 'Dekomposisi LU',            sub: 'Algeo #23 · LU-Gauss, Crout, det' },
    { id: 'qr',         file: 'materi/04-dekomposisi-qr.html',     title: 'Dekomposisi QR',            sub: 'Algeo #24 · Gram-Schmidt, least squares' },
    { id: 'kompleks',   file: 'materi/05-aljabar-kompleks.html',   title: 'Aljabar Kompleks',          sub: 'Algeo #25 · polar, rotor 2D, Cⁿ' },
    { id: 'quaternion', file: 'materi/06-quaternion.html',         title: 'Aljabar Quaternion',        sub: 'Algeo #26–27 · q₁q₂, invers, rotasi 3D' },
    { id: 'ga',         file: 'materi/07-aljabar-geometri.html',   title: 'Aljabar Geometri',          sub: 'Algeo #28–29 · wedge, luas, volume' },
    { id: 'gp',         file: 'materi/08-perkalian-geometri.html', title: 'Perkalian Geometri',        sub: 'Algeo #30–31 · ab, rotor, invers, meet' }
  ];
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || 'home';
  const PFX = 'algeo:';
  const kname = k => (k.startsWith(PFX) ? k : PFX + k);
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(kname(k))) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(kname(k), JSON.stringify(v)); } catch (e) {} }
  };
  window.ALGEOStore = store;
  window.ALGEONav = NAV;

  // tema (algeo:theme)
  const saved = store.get('theme', null);
  if (saved) document.documentElement.dataset.theme = saved;

  const content = document.createElement('article');
  while (document.body.firstChild && document.body.firstChild.tagName !== 'SCRIPT') content.appendChild(document.body.firstChild);
  const inner = content.querySelector(':scope > article');
  const articleEl = inner || content;

  const done = store.get('done', {});
  const bar = document.createElement('div'); bar.className = 'progress';
  const top = document.createElement('header'); top.className = 'topbar';
  top.innerHTML = '<button class="iconbtn" id="menuBtn" aria-label="Menu">☰</button>' +
    '<a class="brand" href="' + root + 'index.html">Algeo <span>UAS</span> Belajar</a><span class="sp"></span>' +
    '<a class="iconbtn" style="text-decoration:none" href="' + root + 'lab.html">Lab</a>' +
    '<a class="iconbtn" style="text-decoration:none" href="' + root + 'latihan.html">Latihan</a>' +
    '<button class="iconbtn" id="themeBtn" aria-label="Ganti tema">◐</button>';

  const side = document.createElement('nav'); side.className = 'side';
  let s = '<h4>Materi</h4>';
  NAV.forEach((n, i) => {
    s += '<a href="' + root + n.file + '" class="' + (n.id === page ? 'cur ' : '') + (done[n.id] ? 'done' : '') + '"><span>' +
      '<b>' + (i + 1) + '. ' + n.title + '</b><br><small style="color:var(--muted)">' + n.sub + '</small></span><span class="tick">✔</span></a>';
  });
  s += '<h4>Alat bantu</h4><a href="' + root + 'lab.html" class="' + (page === 'lab' ? 'cur' : '') + '">Lab kalkulator</a>' +
       '<a href="' + root + 'latihan.html" class="' + (page === 'latihan' ? 'cur' : '') + '">Latihan &amp; kuis</a>' +
       '<a href="' + root + 'index.html" class="' + (page === 'home' ? 'cur' : '') + '">Beranda &amp; strategi UAS</a>';
  side.innerHTML = s;

  const shell = document.createElement('div'); shell.className = 'shell';
  const main = document.createElement('main');
  main.appendChild(articleEl);
  shell.append(side, main);
  document.body.prepend(bar, top, shell);

  const idx = NAV.findIndex(n => n.id === page);
  if (idx >= 0) {
    const mk = document.createElement('div');
    mk.className = 'markdone';
    mk.innerHTML = '<input type="checkbox" id="doneChk" style="width:20px;height:20px"> <label for="doneChk"><b>Tandai bab ini selesai dipelajari</b> (tersimpan di browser ini)</label>';
    articleEl.appendChild(mk);
    const chk = mk.querySelector('input'); chk.checked = !!done[page];
    chk.onchange = () => {
      done[page] = chk.checked; store.set('done', done);
      side.querySelector('a.cur').classList.toggle('done', chk.checked);
    };
    const pg = document.createElement('div'); pg.className = 'pager';
    pg.innerHTML = (idx > 0 ? '<a href="' + root + NAV[idx - 1].file + '">← ' + NAV[idx - 1].title + '</a>' : '<span></span>') +
      (idx < NAV.length - 1 ? '<a href="' + root + NAV[idx + 1].file + '">' + NAV[idx + 1].title + ' →</a>' : '<a href="' + root + 'latihan.html">Latihan soal →</a>');
    articleEl.appendChild(pg);
  }

  document.getElementById('menuBtn').onclick = () => side.classList.toggle('open');
  side.addEventListener('click', e => { if (e.target.closest('a')) side.classList.remove('open'); });
  document.getElementById('themeBtn').onclick = () => {
    const cur = document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const nx = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nx; store.set('theme', nx);
  };
  addEventListener('scroll', () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%';
  }, { passive: true });
})();
