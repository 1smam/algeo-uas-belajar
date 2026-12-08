/* Kalkulator & simulator interaktif Algeo. Dipasang ke <div class="tool" data-tool="nama"> */
(function () {
  'use strict';
  const A = window.ALGEOAlgos;
  const $ = (r, s) => r.querySelector(s.replace(/#(\w+)/g, '[data-i="$1"]'));
  const nums = s => String(s).split(/[\s,;]+/).filter(Boolean).map(Number).filter(x => !isNaN(x));
  const mat = s => s.trim().split('\n').map(l => nums(l)).filter(r => r.length);
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const fld = (id, label, val, type) => '<div><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + esc(val) + '"></div>';

  const fmt = x => {
    if (x == null || isNaN(x)) return '—';
    const v = Math.abs(x) < 1e-9 ? 0 : x;
    if (Math.abs(v - Math.round(v)) < 1e-7) return String(Math.round(v));
    return v.toFixed(4).replace(/\.?0+$/, '');
  };
  const fmtSigned = (v, unit, first) => {
    const n = Math.abs(v) < 1e-9 ? 0 : v;
    if (n === 0) return '';
    const neg = n < 0, a = Math.abs(n);
    const numStr = (unit && Math.abs(a - 1) < 1e-7) ? '' : fmt(a);
    const sign = first ? (neg ? '−' : '') : (neg ? ' − ' : ' + ');
    return sign + numStr + unit;
  };
  const fmtLinear = pairs => {
    let out = '';
    pairs.forEach(([v, u]) => {
      const part = fmtSigned(v, u, out === '');
      if (part) out += part;
    });
    return out || '0';
  };
  const fmtC = z => z ? fmtLinear([[z.re, ''], [z.im, 'i']]) : 'tak terdefinisi';
  const fmtQ = q => q ? fmtLinear([[q[0], ''], [q[1], 'i'], [q[2], 'j'], [q[3], 'k']]) : 'tak terdefinisi';
  const fmtV3 = v => '(' + v.map(fmt).join(', ') + ')';
  const fmtE3 = v => fmtLinear([[v[0], 'e₁'], [v[1], 'e₂'], [v[2], 'e₃']]);
  const fmtBiv = B => fmtLinear([[B.e12, 'e₁₂'], [B.e23, 'e₂₃'], [B.e31, 'e₃₁']]);
  const matTable = (M, title) => {
    let h = (title ? '<p style="margin:10px 0 4px"><b>' + title + '</b></p>' : '') + '<table>';
    M.forEach(r => { h += '<tr>' + r.map(x => '<td>' + fmt(x) + '</td>').join('') + '</tr>'; });
    return h + '</table>';
  };

  const T = {};

  /* ---------- 1. Eigen & Pangkat Matriks ---------- */
  T.eigen = {
    title: 'Kalkulator Nilai Eigen, Polinom Karakteristik & Aᵏ (2×2 atau 3×3)',
    html: () => '<div class="row"><div><label>Matriks persegi A (2×2 atau 3×3, pisah spasi/baris)</label>' +
      '<textarea id="m">4 -2 -3\n3 -1 -3\n2 -2 -1</textarea></div>' +
      '<div>' + fld('k', 'Pangkat k untuk Aᵏ', 10, 'number') +
      '<p style="color:var(--muted);font-size:.82rem;margin-top:8px">Default: Kuis 3 2025 no. 1 (λ = 2, 1, −1; tr(A¹⁰) = 1026).</p></div></div>' +
      '<button class="btn">Hitung</button><div class="out"></div>',
    run(root) {
      const M = mat($(root, '#m').value);
      const k = Math.max(0, Math.min(30, Math.trunc(+$(root, '#k').value || 0)));
      const n = M.length;
      if ((n !== 2 && n !== 3) || M.some(r => r.length !== n)) {
        $(root, '.out').innerHTML = '<div class="box bad">Masukkan matriks persegi 2×2 atau 3×3.</div>';
        return;
      }
      let out = '';
      if (n === 2) {
        const r = A.eigen2x2(M);
        const poly = 'λ²' + fmtSigned(-r.trace, 'λ', false) + fmtSigned(r.det, '', false) + ' = 0';
        out += '<div class="formula">tr(A) = ' + fmt(r.trace) + '   |   det(A) = ' + fmt(r.det) + '   |   Δ = ' + fmt(r.disc) +
          '\nPersamaan karakteristik: ' + poly + '</div>';
        if (r.real) {
          out += '<p><span class="pill">λ = ' + r.eigenvalues.map(fmt).join(', ') + '</span> ' +
            '<span class="pill ' + (r.diagonalizableReal ? 'good' : 'bad') + '">' +
            (r.diagonalizableReal ? 'Dapat didiagonalisasi (ℝ)' : 'Tidak dapat didiagonalisasi') + '</span></p>';
          out += '<table><tr><th>λ</th><th>Vektor eigen (satuan)</th></tr>' +
            r.eigenvectors.map(e => '<tr><td>' + fmt(e.lambda) + '</td><td>(' + e.v.map(fmt).join(', ') + ')</td></tr>').join('') + '</table>';
        } else {
          out += '<p><span class="pill">λ kompleks: ' + r.eigenvalues.map(fmtC).join(' , ') + '</span></p>';
        }
      } else {
        const r = A.charPoly3(M);
        const poly = 'λ³' + fmtSigned(-r.trace, 'λ²', false) + fmtSigned(r.sumMinors, 'λ', false) + fmtSigned(-r.det, '', false) + ' = 0';
        out += '<div class="formula">tr(A) = ' + fmt(r.trace) + '   |   Σ minor 2×2 = ' + fmt(r.sumMinors) + '   |   det(A) = ' + fmt(r.det) +
          '\nPersamaan karakteristik: ' + poly + '</div>';
        const lamTxt = r.roots.map(fmt).concat(r.complexRoots.map(fmtC)).join(', ');
        const totalBasis = r.eigenspaces.reduce((s, e) => s + e.basis.length, 0);
        out += '<p><span class="pill">λ = ' + lamTxt + '</span> ' +
          (r.complexRoots.length === 0 ? '<span class="pill ' + (totalBasis === 3 ? 'good' : 'bad') + '">' +
            (totalBasis === 3 ? 'Dapat didiagonalisasi (3 vektor eigen bebas)' : 'Hanya ' + totalBasis + ' vektor eigen bebas') + '</span>' : '') + '</p>';
        if (r.eigenspaces.length) {
          out += '<table><tr><th>λ</th><th>Basis ruang eigen (dinormalkan)</th></tr>' +
            r.eigenspaces.map(e => '<tr><td>' + fmt(e.lambda) + '</td><td>' + e.basis.map(fmtV3).join(' ; ') + '</td></tr>').join('') + '</table>';
        }
      }
      const Ak = A.matPow(M, k);
      out += '<p><b>tr(A<sup>' + k + '</sup>) = ' + fmt(A.trace(Ak)) + '</b> &nbsp;·&nbsp; det(A<sup>' + k + '</sup>) = ' + fmt(A.det(Ak)) + '</p>' + matTable(Ak, 'A^' + k);
      $(root, '.out').innerHTML = out;
    }
  };

  /* ---------- 2. SVD & Kompresi ---------- */
  T.svd = {
    title: 'Kalkulator SVD (A = U Σ Vᵀ) & Rasio Kompresi',
    html: () => '<div class="row"><div><label>Matriks A (ukuran m×2 atau 2×n)</label>' +
      '<textarea id="m">1 1\n0 1\n1 0</textarea></div>' +
      '<div><b>Kompresi citra rank-r</b>' +
      fld('cm', 'Tinggi citra m', 1000, 'number') +
      fld('cn', 'Lebar citra n', 1000, 'number') +
      fld('cr', 'Rank aproksimasi r', 100, 'number') + '</div></div>' +
      '<button class="btn">Hitung SVD</button><div class="out"></div>',
    run(root) {
      const M = mat($(root, '#m').value);
      const m = M.length, n = M[0] ? M[0].length : 0;
      if (!m || !n || M.some(r => r.length !== n) || (m !== 2 && n !== 2)) {
        $(root, '.out').innerHTML = '<div class="box bad">Masukkan matriks persegi panjang dengan m=2 atau n=2 (mis. 2×2, 3×2, atau 2×3).</div>';
        return;
      }
      const r = A.svd2x2or3x2(M);
      const cmp = A.svdCompression(+$(root, '#cm').value, +$(root, '#cn').value, +$(root, '#cr').value);
      let out = '<p><span class="pill">σ = ' + r.sigmas.map(fmt).join(', ') + '</span> ' +
        '<span class="pill good">rank(A) = ' + r.rank + '</span> ' +
        '<span class="pill">λ(AᵀA) = ' + r.eigenvalues.map(fmt).join(', ') + '</span></p>';
      out += '<div class="row"><div>' + matTable(r.ATA, 'AᵀA') + '</div>' +
        '<div>' + matTable(r.Sigma, 'Σ (' + m + '×' + n + ')') + '</div></div>';
      out += '<div class="row"><div>' + matTable(r.U, 'U (' + m + '×' + m + ')') + '</div>' +
        '<div>' + matTable(r.VT, 'Vᵀ (' + n + '×' + n + ')') + '</div></div>';
      out += '<div class="formula">Kompresi rank-' + (+$(root, '#cr').value) + ' pada ' + (+$(root, '#cm').value) + '×' + (+$(root, '#cn').value) +
        ':\nAsli = m·n = ' + cmp.original.toLocaleString('id-ID') + ' bilangan\n' +
        'Rank-r = r(m+n+1) = ' + cmp.compressed.toLocaleString('id-ID') + ' bilangan (' + (cmp.ratio * 100).toFixed(2) + '%, hemat ' + cmp.savedPct.toFixed(2) + '%)</div>';
      $(root, '.out').innerHTML = out;
    }
  };

  /* ---------- 3. Dekomposisi LU ---------- */
  T.lu = {
    title: 'Kalkulator Dekomposisi LU (PA = LU, det & SPL Ax = b)',
    html: () => '<div class="row"><div><label>Matriks persegi A (n×n)</label>' +
      '<textarea id="m">4 3 -1\n-2 -4 5\n1 2 6</textarea></div>' +
      '<div>' + fld('b', 'Vektor b (opsional, pisah spasi)', '1 2 3') +
      '<label style="display:flex;gap:8px;align-items:center;margin-top:12px"><input type="checkbox" id="pv" style="width:auto"> Gunakan partial pivoting selalu (PA = LU)</label>' +
      '<p style="color:var(--muted);font-size:.82rem;margin-top:6px">Jika tidak dicentang, tukar baris hanya dilakukan saat pivot = 0 (seperti LU-Gauss slide).</p></div></div>' +
      '<button class="btn">Faktorkan LU</button><div class="out"></div>',
    run(root) {
      const M = mat($(root, '#m').value);
      const n = M.length;
      if (!n || M.some(r => r.length !== n)) {
        $(root, '.out').innerHTML = '<div class="box bad">Matriks A harus persegi (n×n).</div>';
        return;
      }
      const bv = nums($(root, '#b').value);
      const pivot = $(root, '#pv').checked;
      const r = A.luDecompose(M, bv.length === n ? bv : null, pivot);
      let out = '<p><span class="pill">Tukar baris p = ' + r.swaps + '</span> ' +
        '<span class="pill ' + (r.singular ? 'bad' : 'good') + '">det(A) = (−1)^' + r.swaps + ' · ∏uᵢᵢ = ' + fmt(r.det) + '</span></p>';
      if (r.singular) out += '<div class="box bad">Matriks singular (pivot nol tak terhindarkan); SPL tidak punya solusi tunggal.</div>';
      out += '<div class="row"><div>' + matTable(r.L, 'L (segitiga bawah)') + '</div>' +
        '<div>' + matTable(r.U, 'U (segitiga atas)') + '</div></div>';
      if (r.x) {
        out += '<div class="formula">Pb = (' + r.Pb.map(fmt).join(', ') + ')\n' +
          '1) Substitusi maju  Ly = Pb  →  y = (' + r.y.map(fmt).join(', ') + ')\n' +
          '2) Substitusi mundur Ux = y  →  x = (' + r.x.map(fmt).join(', ') + ')</div>';
      }
      if (r.steps.length) {
        out += '<details><summary>Langkah eliminasi (' + r.steps.length + ')</summary><ol>' +
          r.steps.map(s => '<li><code>' + esc(s) + '</code></li>').join('') + '</ol></details>';
      }
      $(root, '.out').innerHTML = out;
    }
  };

  /* ---------- 4. Dekomposisi QR & Kuadrat Terkecil ---------- */
  T.qr = {
    title: 'Kalkulator Dekomposisi QR (Gram-Schmidt) & Kuadrat Terkecil',
    html: () => '<div class="row"><div><label>Matriks A (m×n dengan m ≥ n)</label>' +
      '<textarea id="m">1 1 0\n1 0 1\n0 1 1\n0 0 1</textarea></div>' +
      '<div>' + fld('b', 'Vektor b (m elemen, untuk Rx = Qᵀb)', '2 2 2 1') +
      '<p style="color:var(--muted);font-size:.82rem;margin-top:8px">Default: UAS 2025 Essay 6 (hasil x = (1, 1, 1), galat = 0).</p></div></div>' +
      '<button class="btn">Hitung QR</button><div class="out"></div>',
    run(root) {
      const M = mat($(root, '#m').value);
      const m = M.length, n = M[0] ? M[0].length : 0;
      if (!m || !n || M.some(r => r.length !== n) || m < n) {
        $(root, '.out').innerHTML = '<div class="box bad">Matriks A harus m×n dengan m ≥ n.</div>';
        return;
      }
      const bv = nums($(root, '#b').value);
      const r = A.qrGramSchmidt(M, bv.length === m ? bv : null);
      if (r.rankDeficient) {
        $(root, '.out').innerHTML = '<div class="box bad">Kolom A bergantung linier; Gram-Schmidt tidak bisa dinormalkan penuh.</div>';
        return;
      }
      let out = '<div class="row"><div>' + matTable(r.Q, 'Q (' + m + '×' + n + ', kolom ortonormal)') + '</div>' +
        '<div>' + matTable(r.R, 'R = QᵀA (' + n + '×' + n + ', segitiga atas)') + '</div></div>';
      out += '<details><summary>Vektor ortogonal uᵢ sebelum normalisasi</summary><ul>' +
        r.u.map((u, i) => '<li><code>u' + (i + 1) + ' = (' + u.map(fmt).join(', ') + ')</code></li>').join('') + '</ul></details>';
      if (r.x) {
        out += '<div class="formula">Qᵀb = (' + r.Qtb.map(fmt).join(', ') + ')\n' +
          'Solusi Rx = Qᵀb  →  x = (' + r.x.map(fmt).join(', ') + ')\n' +
          'Galat kuadrat terkecil ‖Ax − b‖ = ' + fmt(r.residual) + '</div>';
      }
      $(root, '.out').innerHTML = out;
    }
  };

  /* ---------- 5. Aljabar Kompleks & Rotor 2D ---------- */
  T.complex = {
    title: 'Kalkulator Bilangan Kompleks, Polar, Rotor 2D & Akar ke-n',
    html: () => '<div class="row">' +
      fld('a1', 'z₁ real (a₁)', 4) + fld('b1', 'z₁ imajiner (b₁)', 1) +
      fld('a2', 'z₂ real (a₂)', 1) + fld('b2', 'z₂ imajiner (b₂)', -2) + '</div>' +
      '<div class="row">' + fld('th', 'Sudut rotasi θ (derajat) untuk z₁', 90) + fld('nr', 'Akar ke-n dari z₁', 3, 'number') + '</div>' +
      '<button class="btn">Hitung</button><div class="out"></div>',
    run(root) {
      const v = id => +$(root, '#' + id).value;
      const r = A.complexOps([v('a1'), v('b1')], [v('a2'), v('b2')], v('th'), v('nr'));
      const out = '<div class="formula">' +
        'z₁ = ' + fmtC(r.z1) + '   |   z̄₁ = ' + fmtC(r.conj1) + '   |   |z₁| = ' + fmt(r.mod1) + '   |   arg = ' + fmt(r.polar1.deg) + '°\n' +
        'z₂ = ' + fmtC(r.z2) + '   |   z̄₂ = ' + fmtC(r.conj2) + '   |   |z₂| = ' + fmt(r.mod2) + '   |   arg = ' + fmt(r.polar2.deg) + '°\n' +
        'Polar z₁ = ' + fmt(r.polar1.r) + ' · e^(i · ' + fmt(r.polar1.deg) + '°)</div>' +
        '<table><tr><th>Operasi</th><th>Hasil</th></tr>' +
        '<tr><td>z₁ + z₂</td><td>' + fmtC(r.add) + '</td></tr>' +
        '<tr><td>z₁ − z₂</td><td>' + fmtC(r.sub) + '</td></tr>' +
        '<tr><td>z₁ · z₂</td><td>' + fmtC(r.mul) + '</td></tr>' +
        '<tr><td>z₁ / z₂</td><td>' + fmtC(r.div) + '</td></tr>' +
        '<tr><td>Rotasi z₁ sebesar ' + fmt(v('th')) + '° CCW (× e^(iθ))</td><td>' + fmtC(r.rotCCW) + '</td></tr>' +
        '<tr><td>Rotasi z₁ sebesar ' + fmt(v('th')) + '° CW (× e^(−iθ))</td><td>' + fmtC(r.rotCW) + '</td></tr>' +
        '<tr><td>Luas segitiga O, z₁, z₂</td><td>' + fmt(r.triArea) + '</td></tr></table>' +
        '<details><summary>Akar ke-' + r.roots.length + ' dari z₁ (w^n = z₁)</summary><ol>' +
        r.roots.map((rt, k) => '<li>k=' + k + ': <code>' + fmtC(rt) + '</code> (r = ' + fmt(rt.r) + ', θ = ' + fmt(rt.deg) + '°)</li>').join('') +
        '</ol></details>';
      $(root, '.out').innerHTML = out;
    }
  };

  /* ---------- 6. Aljabar Quaternion & Rotasi 3D ---------- */
  T.quat = {
    title: 'Kalkulator Quaternion (q₁q₂, Invers, Bagi) & Rotasi 3D (q p q⁻¹)',
    html: () => '<b>Aritmetika q₁ dan q₂ (format: a b c d untuk a + bi + cj + dk)</b>' +
      '<div class="row">' + fld('q1', 'q₁ (default UAS 2025 Essay 1)', '2 3 -1 2') + fld('q2', 'q₂', '1 -1 2 1') + '</div>' +
      '<b style="display:block;margin-top:12px">Rotasi 3D vektor v terhadap sumbu u sejauh θ CCW</b>' +
      '<div class="row">' + fld('vv', 'Vektor v (x y z)', '1 2 -1') + fld('uu', 'Sumbu putar u (akan dinormalkan)', '1 1 0') + fld('th', 'Sudut θ (derajat)', 180) + '</div>' +
      '<button class="btn">Hitung</button><div class="out"></div>',
    run(root) {
      const q1 = nums($(root, '#q1').value), q2 = nums($(root, '#q2').value);
      const vv = nums($(root, '#vv').value), uu = nums($(root, '#uu').value), th = +$(root, '#th').value;
      if (q1.length !== 4 || q2.length !== 4 || vv.length !== 3 || uu.length !== 3) {
        $(root, '.out').innerHTML = '<div class="box bad">q₁ & q₂ butuh 4 angka (a b c d); v & u butuh 3 angka (x y z).</div>';
        return;
      }
      const r = A.quatOps(q1, q2);
      const rot = A.quatRotate(vv, uu, th);
      const out = '<table><tr><th>Operasi</th><th>Hasil</th></tr>' +
        '<tr><td>q₁ + q₂</td><td>' + fmtQ(r.add) + '</td></tr>' +
        '<tr><td>q₁ − q₂</td><td>' + fmtQ(r.sub) + '</td></tr>' +
        '<tr><td>q₁ · q₂</td><td><b>' + fmtQ(r.mul) + '</b></td></tr>' +
        '<tr><td>q₂ · q₁ (bandingkan!)</td><td>' + fmtQ(r.mulRev) + '</td></tr>' +
        '<tr><td>‖q₁‖ , ‖q₂‖</td><td>√' + fmt(r.normSq1) + ' ≈ ' + fmt(r.norm1) + ' &nbsp;|&nbsp; √' + fmt(r.normSq2) + ' ≈ ' + fmt(r.norm2) + '</td></tr>' +
        '<tr><td>q₁⁻¹ = q̄₁ / ‖q₁‖²</td><td>' + fmtQ(r.inv1) + '</td></tr>' +
        '<tr><td>q₁ / q₂ = q₁ · q₂⁻¹</td><td>' + fmtQ(r.div) + '</td></tr></table>' +
        '<div class="formula">Rotasi 3D: v = ' + fmtV3(vv) + ', sumbu u = ' + fmtV3(uu) + ', θ = ' + fmt(th) + '° CCW\n' +
        'û   = ' + fmtV3(rot.uHat) + '\n' +
        'q   = cos(θ/2) + sin(θ/2)û = ' + fmtQ(rot.q) + '\n' +
        'q⁻¹ = ' + fmtQ(rot.qInv) + '\n' +
        'qp  = ' + fmtQ(rot.qp) + '\n' +
        'v′  = q p q⁻¹ = ' + fmtV3(rot.vPrime) + '</div>';
      $(root, '.out').innerHTML = out;
    }
  };

  /* ---------- 7. Aljabar Geometri & Meet ---------- */
  T.ga = {
    title: 'Kalkulator Aljabar Geometri (Wedge, Volume, ab, aB, Invers & Meet)',
    html: () => '<b>1) Operasi vektor a, b, c di ℝ³ (default UAS 2025 Essay 4)</b>' +
      '<div class="row">' + fld('va', 'Vektor a (e₁ e₂ e₃)', '2 -1 3') + fld('vb', 'Vektor b (e₁ e₂ e₃)', '-1 4 2') + fld('vc', 'Vektor c (e₁ e₂ e₃)', '1 1 -1') + '</div>' +
      '<b style="display:block;margin-top:12px">2) Operasi Meet X ∨ Y = (I X) · Y (koefisien e₁₂, e₂₃, e₃₁; default UAS 2025 Essay 5)</b>' +
      '<div class="row">' + fld('bx', 'Bivektor X (e₁₂ e₂₃ e₃₁)', '1 1 0') + fld('by', 'Bivektor Y (e₁₂ e₂₃ e₃₁)', '0 0 -1') + '</div>' +
      '<button class="btn">Hitung</button><div class="out"></div>',
    run(root) {
      const a = nums($(root, '#va').value), b = nums($(root, '#vb').value), c = nums($(root, '#vc').value);
      const bx = nums($(root, '#bx').value), by = nums($(root, '#by').value);
      if (a.length !== 3 || b.length !== 3 || c.length !== 3 || bx.length !== 3 || by.length !== 3) {
        $(root, '.out').innerHTML = '<div class="box bad">Setiap vektor dan bivektor membutuhkan tepat 3 angka.</div>';
        return;
      }
      const r = A.gaOps(a, b, c);
      const X = { e12: bx[0], e23: bx[1], e31: bx[2] };
      const Y = { e12: by[0], e23: by[1], e31: by[2] };
      const dualX = A.gaDual(X);
      const meetXY = A.gaMeet(X, Y);
      const gpStr = fmtLinear([[r.gpAB.s, ''], [r.gpAB.e12, 'e₁₂'], [r.gpAB.e23, 'e₂₃'], [r.gpAB.e31, 'e₃₁']]);
      const aBStr = fmtLinear([[r.aB.vec[0], 'e₁'], [r.aB.vec[1], 'e₂'], [r.aB.vec[2], 'e₃'], [r.aB.e123, 'e₁₂₃']]);

      const out = '<table><tr><th>Besaran</th><th>Hasil</th></tr>' +
        '<tr><td>a · b (skalar)</td><td>' + fmt(r.dot) + '</td></tr>' +
        '<tr><td>a ∧ b (bivektor)</td><td><b>' + fmtBiv(r.wedge) + '</b></td></tr>' +
        '<tr><td>Luas jajar genjang |a ∧ b|</td><td><b>' + fmt(r.area) + '</b> (√' + fmt(r.area * r.area) + ')</td></tr>' +
        '<tr><td>Proyeksi pada e₁₂ / e₂₃ / e₃₁</td><td>e₁₂: ' + fmt(r.proj.e12) + ' &nbsp;|&nbsp; e₂₃: ' + fmt(r.proj.e23) + ' &nbsp;|&nbsp; e₃₁: ' + fmt(r.proj.e31) + '</td></tr>' +
        '<tr><td>Trivektor a ∧ b ∧ c &amp; Volume</td><td>' + fmt(r.det3) + ' e₁₂₃  →  <b>Volume = ' + fmt(r.volume) + '</b></td></tr>' +
        '<tr><td>Perkalian geometri ab = a·b + a∧b</td><td>' + gpStr + '</td></tr>' +
        '<tr><td>Invers vektor a⁻¹ , b⁻¹</td><td>a⁻¹ = ' + fmtE3(r.invA) + ' &nbsp;|&nbsp; b⁻¹ = ' + fmtE3(r.invB) + '</td></tr>' +
        '<tr><td>Dengan B = b ∧ c = ' + fmtBiv(r.B) + '</td><td>a·B = ' + fmtE3(r.aDotB) + '<br>B·a = ' + fmtE3(r.BDotA) + '<br>aB = ' + aBStr + '</td></tr></table>' +
        '<div class="formula">Operasi Meet:\nX  = ' + fmtBiv(X) + '   |   Y = ' + fmtBiv(Y) + '\n' +
        'X* = I·X = ' + fmtE3(dualX) + '\n' +
        'X ∨ Y = X* · Y = ' + fmtE3(meetXY) + '</div>';
      $(root, '.out').innerHTML = out;
    }
  };

  /* ---------- pemasangan ---------- */
  document.querySelectorAll('.tool[data-tool]').forEach(root => {
    const t = T[root.dataset.tool];
    if (!t) return;
    root.innerHTML = '<div class="tt">' + t.title + '</div>' + t.html();
    root.querySelectorAll('[id]').forEach(e => { e.dataset.i = e.id; e.removeAttribute('id'); });
    root.querySelectorAll('label[for]').forEach(l => l.removeAttribute('for'));
    root.querySelectorAll('.btn').forEach(b => b.addEventListener('click', () => t.run(root)));
    root.querySelectorAll('input,select,textarea').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter' && i.tagName !== 'TEXTAREA') t.run(root); }));
    if (t.after) t.after(root);
    t.run(root);
  });
})();
