/* Logika matematika murni IF2123 Aljabar Linier dan Geometri (UMD: browser + Node). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ALGEOAlgos = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const EPS = 1e-10;
  const clean = x => (Math.abs(x) < 1e-11 ? 0 : x);
  const dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
  const norm = u => Math.sqrt(dot(u, u));
  const scale = (u, k) => u.map(x => clean(x * k));
  const addV = (u, v) => u.map((x, i) => clean(x + v[i]));
  const subV = (u, v) => u.map((x, i) => clean(x - v[i]));
  const cross3 = (a, b) => [
    clean(a[1] * b[2] - a[2] * b[1]),
    clean(a[2] * b[0] - a[0] * b[2]),
    clean(a[0] * b[1] - a[1] * b[0])
  ];
  const normalize = u => {
    const n = norm(u);
    return n < EPS ? u.map(() => 0) : u.map(x => clean(x / n));
  };

  /* ---------- Operasi matriks dasar ---------- */
  function trace(A) {
    let s = 0;
    for (let i = 0; i < A.length; i++) s += A[i][i];
    return clean(s);
  }

  function transpose(A) {
    const m = A.length, n = A[0].length;
    const T = Array.from({ length: n }, () => Array(m).fill(0));
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) T[j][i] = A[i][j];
    return T;
  }

  function matMul(A, B) {
    const m = A.length, k = A[0].length, n = B[0].length;
    const C = Array.from({ length: m }, () => Array(n).fill(0));
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) {
        let s = 0;
        for (let t = 0; t < k; t++) s += A[i][t] * B[t][j];
        C[i][j] = clean(s);
      }
    return C;
  }

  function matVec(A, v) {
    return A.map(row => clean(dot(row, v)));
  }

  function matPow(A, k) {
    const n = A.length;
    let res = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
    let base = A.map(r => r.slice());
    let p = Math.trunc(k);
    while (p > 0) {
      if (p & 1) res = matMul(res, base);
      p >>= 1;
      if (p > 0) base = matMul(base, base);
    }
    return res;
  }

  function det(A) {
    const n = A.length;
    if (n === 1) return clean(A[0][0]);
    if (n === 2) return clean(A[0][0] * A[1][1] - A[0][1] * A[1][0]);
    if (n === 3) {
      return clean(
        A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) -
        A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) +
        A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0])
      );
    }
    const M = A.map(r => r.slice());
    let sign = 1, d = 1;
    for (let k = 0; k < n; k++) {
      let piv = k;
      for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[piv][k])) piv = i;
      if (Math.abs(M[piv][k]) < EPS) return 0;
      if (piv !== k) { [M[k], M[piv]] = [M[piv], M[k]]; sign = -sign; }
      d *= M[k][k];
      for (let i = k + 1; i < n; i++) {
        const f = M[i][k] / M[k][k];
        for (let j = k + 1; j < n; j++) M[i][j] -= f * M[k][j];
      }
    }
    return clean(sign * d);
  }

  /* ---------- Bab 1: Nilai Eigen & Diagonalisasi ---------- */
  function eigen2x2(A) {
    const a = A[0][0], b = A[0][1], c = A[1][0], d = A[1][1];
    const tr = clean(a + d), dt = clean(a * d - b * c);
    const disc = clean(tr * tr - 4 * dt);
    if (disc < -1e-9) {
      const re = clean(tr / 2), im = clean(Math.sqrt(-disc) / 2);
      return {
        trace: tr, det: dt, disc, real: false,
        eigenvalues: [{ re, im }, { re, im: -im }],
        eigenvectors: [],
        diagonalizableReal: false
      };
    }
    const s = Math.sqrt(Math.max(0, disc));
    const l1 = clean((tr + s) / 2), l2 = clean((tr - s) / 2);
    const vecsFor = lam => {
      const r0 = [lam - a, -b], r1 = [-c, lam - d];
      const n0 = norm(r0), n1 = norm(r1);
      if (n0 < EPS && n1 < EPS) return [[1, 0], [0, 1]];
      if (n0 >= n1) return [normalize([b, lam - a])];
      return [normalize([lam - d, c])];
    };
    let eigvecs;
    if (Math.abs(l1 - l2) < 1e-8) {
      eigvecs = vecsFor(l1).map(v => ({ lambda: l1, v }));
    } else {
      eigvecs = [
        { lambda: l1, v: vecsFor(l1)[0] },
        { lambda: l2, v: vecsFor(l2)[0] }
      ];
    }
    return {
      trace: tr, det: dt, disc, real: true,
      eigenvalues: [l1, l2],
      eigenvectors: eigvecs,
      diagonalizableReal: eigvecs.length === 2
    };
  }

  function nullBasis3(M) {
    const [r0, r1, r2] = M;
    const cands = [cross3(r0, r1), cross3(r0, r2), cross3(r1, r2)];
    let best = cands[0], bn = norm(cands[0]);
    for (let i = 1; i < 3; i++) {
      const cn = norm(cands[i]);
      if (cn > bn) { bn = cn; best = cands[i]; }
    }
    if (bn > 1e-7) return [normalize(best)];
    // Rank 1 atau 0: cari baris tak nol terbesar
    const rows = [r0, r1, r2].sort((x, y) => norm(y) - norm(x));
    if (norm(rows[0]) < 1e-7) return [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    const n = normalize(rows[0]);
    const ref = Math.abs(n[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0];
    const v1 = normalize(cross3(n, ref));
    const v2 = normalize(cross3(n, v1));
    return [v1, v2];
  }

  function charPoly3(A) {
    const tr = trace(A);
    const m01 = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    const m02 = A[0][0] * A[2][2] - A[0][2] * A[2][0];
    const m12 = A[1][1] * A[2][2] - A[1][2] * A[2][1];
    const sumMinors = clean(m01 + m02 + m12);
    const dt = det(A);
    // λ³ + b λ² + c λ + d0 = 0
    const b = -tr, c = sumMinors, d0 = -dt;
    const p = c - (b * b) / 3;
    const q = (2 * b * b * b) / 27 - (b * c) / 3 + d0;
    const disc = (q * q) / 4 + (p * p * p) / 27;

    const evalP = x => ((x + b) * x + c) * x + d0;
    const evalDP = x => (3 * x + 2 * b) * x + c;
    const polish = x0 => {
      let x = x0;
      for (let i = 0; i < 30; i++) {
        const fx = evalP(x), dfx = evalDP(x);
        if (Math.abs(fx) < 1e-13 || Math.abs(dfx) < 1e-12) break;
        x -= fx / dfx;
      }
      return Math.abs(x - Math.round(x)) < 1e-7 ? Math.round(x) : clean(x);
    };

    let roots = [];
    let complexRoots = [];
    if (disc <= 1e-9) {
      if (Math.abs(p) < 1e-12) {
        const t = -Math.cbrt(q);
        const r = polish(t - b / 3);
        roots = [r, r, r];
      } else {
        const rRad = 2 * Math.sqrt(Math.max(0, -p / 3));
        const arg = Math.max(-1, Math.min(1, (3 * q) / (2 * p) * Math.sqrt(-3 / p)));
        const phi = Math.acos(arg);
        for (let k = 0; k < 3; k++) {
          const t = rRad * Math.cos((phi - 2 * Math.PI * k) / 3);
          roots.push(polish(t - b / 3));
        }
        roots.sort((x, y) => y - x);
      }
    } else {
      const sd = Math.sqrt(disc);
      const u = Math.cbrt(-q / 2 + sd);
      const v = Math.cbrt(-q / 2 - sd);
      const r1 = polish(u + v - b / 3);
      roots = [r1];
      // Bagi (λ - r1) → λ² + (b+r1)λ + (c + r1(b+r1)) = 0
      const qb = b + r1, qc = c + r1 * qb;
      const re = clean(-qb / 2);
      const im = clean(Math.sqrt(Math.max(0, qc - (qb * qb) / 4)));
      complexRoots = [{ re, im }, { re, im: -im }];
    }

    // Hitung vektor eigen untuk akar real unik
    const uniqueReal = [];
    roots.forEach(r => {
      if (!uniqueReal.some(u => Math.abs(u - r) < 1e-6)) uniqueReal.push(r);
    });
    const eigenspaces = uniqueReal.map(lam => {
      const M = A.map((row, i) => row.map((v, j) => (i === j ? lam - v : -v)));
      return { lambda: lam, basis: nullBasis3(M) };
    });

    return {
      coeffs: [1, clean(b), clean(c), clean(d0)],
      trace: tr, sumMinors, det: dt,
      roots, complexRoots, eigenspaces
    };
  }

  /* ---------- Bab 2: SVD (m×2 atau 2×n) ---------- */
  function completeOrthonormal(vecs, m) {
    const out = vecs.map(v => v.slice());
    for (let k = 0; k < m && out.length < m; k++) {
      let e = Array(m).fill(0);
      e[k] = 1;
      for (const u of out) e = subV(e, scale(u, dot(e, u)));
      const n = norm(e);
      if (n > 1e-7) out.push(scale(e, 1 / n));
    }
    return out;
  }

  function svdCols2(A) {
    const m = A.length; // m >= 2, n = 2
    const AT = transpose(A);
    const ATA = matMul(AT, A);
    const p = ATA[0][0], q = ATA[0][1], s = ATA[1][1];
    const tr = p + s;
    const diff = Math.sqrt((p - s) * (p - s) + 4 * q * q);
    const l1 = clean((tr + diff) / 2);
    const l2 = clean(Math.max(0, (tr - diff) / 2));
    const s1 = clean(Math.sqrt(Math.max(0, l1)));
    const s2 = clean(Math.sqrt(Math.max(0, l2)));

    let v1, v2;
    if (Math.abs(q) > 1e-11) {
      v1 = normalize([l1 - s, q]);
      v2 = [clean(-v1[1]), clean(v1[0])];
    } else if (p >= s) {
      v1 = [1, 0]; v2 = [0, 1];
    } else {
      v1 = [0, 1]; v2 = [1, 0];
    }
    const V = [[v1[0], v2[0]], [v1[1], v2[1]]];
    const VT = transpose(V);
    const sigmas = [s1, s2];
    const rank = sigmas.filter(x => x > 1e-8).length;

    const uCols = [];
    if (s1 > 1e-8) uCols.push(scale(matVec(A, v1), 1 / s1));
    if (s2 > 1e-8) uCols.push(scale(matVec(A, v2), 1 / s2));
    const uFull = completeOrthonormal(uCols, m);
    const U = transpose(uFull); // kolom-kolomnya uFull
    const Sigma = Array.from({ length: m }, (_, i) =>
      Array.from({ length: 2 }, (_, j) => (i === j ? sigmas[i] : 0))
    );
    return { ATA, eigenvalues: [l1, l2], sigmas, rank, U, Sigma, V, VT };
  }

  function svd2x2or3x2(A) {
    const m = A.length, n = A[0].length;
    if (n === 2) return svdCols2(A);
    if (m === 2) {
      // A = (A^T)^T = (U' Σ' V'^T)^T = V' Σ'^T U'^T
      const resT = svdCols2(transpose(A));
      return {
        ATA: matMul(transpose(A), A),
        eigenvalues: resT.eigenvalues,
        sigmas: resT.sigmas,
        rank: resT.rank,
        U: resT.V,
        Sigma: transpose(resT.Sigma),
        V: resT.U,
        VT: transpose(resT.U)
      };
    }
    throw new Error('SVD kalkulator mendukung matriks dengan m=2 atau n=2.');
  }

  function svdCompression(m, n, r) {
    const original = m * n;
    const compressed = r * (m + n + 1);
    const ratio = original ? compressed / original : 0;
    return { original, compressed, ratio, savedPct: (1 - ratio) * 100 };
  }

  /* ---------- Bab 3: Dekomposisi LU ---------- */
  function luDecompose(A, b, pivot) {
    const n = A.length;
    const U = A.map(r => r.slice());
    const L = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
    const P = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
    const perm = Array.from({ length: n }, (_, i) => i);
    const steps = [];
    let swaps = 0, singular = false;

    for (let k = 0; k < n; k++) {
      let piv = k;
      if (pivot) {
        for (let i = k + 1; i < n; i++) if (Math.abs(U[i][k]) > Math.abs(U[piv][k])) piv = i;
      } else if (Math.abs(U[k][k]) < EPS) {
        for (let i = k + 1; i < n; i++) if (Math.abs(U[i][k]) > EPS) { piv = i; break; }
      }
      if (Math.abs(U[piv][k]) < EPS) {
        singular = true;
        steps.push('Pivot kolom ' + (k + 1) + ' bernilai 0 (matriks singular).');
        break;
      }
      if (piv !== k) {
        [U[k], U[piv]] = [U[piv], U[k]];
        [P[k], P[piv]] = [P[piv], P[k]];
        [perm[k], perm[piv]] = [perm[piv], perm[k]];
        for (let j = 0; j < k; j++) [L[k][j], L[piv][j]] = [L[piv][j], L[k][j]];
        swaps++;
        steps.push('Tukar R' + (k + 1) + ' ↔ R' + (piv + 1));
      }
      for (let i = k + 1; i < n; i++) {
        const m = clean(U[i][k] / U[k][k]);
        L[i][k] = m;
        U[i][k] = 0;
        for (let j = k + 1; j < n; j++) U[i][j] = clean(U[i][j] - m * U[k][j]);
        steps.push('R' + (i + 1) + ' ← R' + (i + 1) + ' − (' + m.toFixed(4).replace(/\.?0+$/, '') + ')·R' + (k + 1));
      }
    }

    let prodU = 1;
    for (let i = 0; i < n; i++) prodU *= U[i][i];
    const detVal = singular ? 0 : clean((swaps % 2 ? -1 : 1) * prodU);

    let Pb = null, y = null, x = null;
    if (b && b.length === n && !singular) {
      Pb = perm.map(idx => b[idx]);
      y = Array(n).fill(0);
      for (let i = 0; i < n; i++) {
        let s = Pb[i];
        for (let j = 0; j < i; j++) s -= L[i][j] * y[j];
        y[i] = clean(s);
      }
      x = Array(n).fill(0);
      for (let i = n - 1; i >= 0; i--) {
        let s = y[i];
        for (let j = i + 1; j < n; j++) s -= U[i][j] * x[j];
        x[i] = clean(s / U[i][i]);
      }
    }
    return { L, U, P, perm, swaps, det: detVal, Pb, y, x, singular, steps };
  }

  /* ---------- Bab 4: Dekomposisi QR (Gram-Schmidt) ---------- */
  function qrGramSchmidt(A, b) {
    const m = A.length, n = A[0].length;
    const cols = Array.from({ length: n }, (_, j) => A.map(row => row[j]));
    const u = [], e = [];
    let rankDeficient = false;

    for (let j = 0; j < n; j++) {
      let uj = cols[j].slice();
      for (let i = 0; i < j; i++) {
        const proj = dot(cols[j], e[i]);
        uj = subV(uj, scale(e[i], proj));
      }
      const nj = norm(uj);
      u.push(uj);
      if (nj < EPS) {
        rankDeficient = true;
        e.push(Array(m).fill(0));
      } else {
        e.push(scale(uj, 1 / nj));
      }
    }
    const Q = transpose(e); // m x n
    const R = matMul(e, A).map((row, i) => row.map((v, j) => (j < i ? 0 : clean(v))));

    let Qtb = null, x = null, residual = null;
    if (b && b.length === m && !rankDeficient) {
      Qtb = matVec(e, b);
      x = Array(n).fill(0);
      for (let i = n - 1; i >= 0; i--) {
        let s = Qtb[i];
        for (let j = i + 1; j < n; j++) s -= R[i][j] * x[j];
        x[i] = clean(s / R[i][i]);
      }
      const Ax = matVec(A, x);
      residual = clean(norm(subV(Ax, b)));
    }
    return { u, Q, R, Qtb, x, residual, rankDeficient };
  }

  /* ---------- Bab 5: Aljabar Kompleks ---------- */
  function toC(z) {
    return Array.isArray(z) ? { re: Number(z[0]), im: Number(z[1]) } : { re: Number(z.re), im: Number(z.im) };
  }

  function complexOps(z1In, z2In, thetaDeg, nRoot) {
    const z1 = toC(z1In), z2 = toC(z2In || [0, 0]);
    const add = { re: clean(z1.re + z2.re), im: clean(z1.im + z2.im) };
    const sub = { re: clean(z1.re - z2.re), im: clean(z1.im - z2.im) };
    const mul = {
      re: clean(z1.re * z2.re - z1.im * z2.im),
      im: clean(z1.re * z2.im + z1.im * z2.re)
    };
    const den = z2.re * z2.re + z2.im * z2.im;
    const div = den < EPS ? null : {
      re: clean((z1.re * z2.re + z1.im * z2.im) / den),
      im: clean((z1.im * z2.re - z1.re * z2.im) / den)
    };
    const conj1 = { re: z1.re, im: clean(-z1.im) };
    const conj2 = { re: z2.re, im: clean(-z2.im) };
    const mod1 = clean(Math.hypot(z1.re, z1.im));
    const mod2 = clean(Math.hypot(z2.re, z2.im));
    const rad1 = Math.atan2(z1.im, z1.re);
    const rad2 = Math.atan2(z2.im, z2.re);
    const deg1 = clean(((rad1 * 180 / Math.PI) + 360) % 360);
    const deg2 = clean(((rad2 * 180 / Math.PI) + 360) % 360);

    const th = (Number(thetaDeg || 0) * Math.PI) / 180;
    const ct = Math.cos(th), st = Math.sin(th);
    const rotCCW = {
      re: clean(z1.re * ct - z1.im * st),
      im: clean(z1.re * st + z1.im * ct)
    };
    const rotCW = {
      re: clean(z1.re * ct + z1.im * st),
      im: clean(-z1.re * st + z1.im * ct)
    };

    const n = Math.max(1, Math.trunc(Number(nRoot || 3)));
    const rn = Math.pow(mod1, 1 / n);
    const roots = [];
    for (let k = 0; k < n; k++) {
      const a = (rad1 + 2 * Math.PI * k) / n;
      const deg = clean(((a * 180 / Math.PI) % 360 + 360) % 360);
      roots.push({ re: clean(rn * Math.cos(a)), im: clean(rn * Math.sin(a)), r: clean(rn), deg });
    }
    const triArea = clean(0.5 * Math.abs(z1.re * z2.im - z2.re * z1.im));

    return {
      z1, z2, add, sub, mul, div, conj1, conj2, mod1, mod2,
      polar1: { r: mod1, rad: rad1, deg: deg1 },
      polar2: { r: mod2, rad: rad2, deg: deg2 },
      rotCCW, rotCW, roots, triArea
    };
  }

  /* ---------- Bab 6: Aljabar Quaternion ---------- */
  function qMul(a, b) {
    return [
      clean(a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3]),
      clean(a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2]),
      clean(a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1]),
      clean(a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0])
    ];
  }
  function qConj(q) { return [q[0], clean(-q[1]), clean(-q[2]), clean(-q[3])]; }
  function qNormSq(q) { return clean(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]); }
  function qInv(q) {
    const ns = qNormSq(q);
    return ns < EPS ? null : qConj(q).map(x => clean(x / ns));
  }

  function quatOps(q1, q2) {
    const add = addV(q1, q2);
    const sub = subV(q1, q2);
    const mul = qMul(q1, q2);
    const mulRev = qMul(q2, q1);
    const conj1 = qConj(q1), conj2 = qConj(q2);
    const normSq1 = qNormSq(q1), normSq2 = qNormSq(q2);
    const norm1 = clean(Math.sqrt(normSq1)), norm2 = clean(Math.sqrt(normSq2));
    const inv1 = qInv(q1), inv2 = qInv(q2);
    const div = inv2 ? qMul(q1, inv2) : null;
    return { add, sub, mul, mulRev, conj1, conj2, normSq1, normSq2, norm1, norm2, inv1, inv2, div };
  }

  function quatRotate(v, axis, thetaDeg) {
    const uHat = normalize(axis);
    const half = (Number(thetaDeg) * Math.PI) / 360;
    const c = clean(Math.cos(half)), s = clean(Math.sin(half));
    const q = [c, clean(s * uHat[0]), clean(s * uHat[1]), clean(s * uHat[2])];
    const qInvVal = qConj(q);
    const p = [0, v[0], v[1], v[2]];
    const qp = qMul(q, p);
    const pPrime = qMul(qp, qInvVal);
    return { uHat, q, qInv: qInvVal, qp, pPrime, vPrime: [pPrime[1], pPrime[2], pPrime[3]] };
  }

  /* ---------- Bab 7–8: Aljabar Geometri & Perkalian Geometri ---------- */
  function gaWedge(a, b) {
    return {
      e12: clean(a[0] * b[1] - a[1] * b[0]),
      e23: clean(a[1] * b[2] - a[2] * b[1]),
      e31: clean(a[2] * b[0] - a[0] * b[2])
    };
  }

  function gaDual(B) {
    // I = e123: I·e12 = -e3, I·e23 = -e1, I·e31 = -e2
    return [clean(-B.e23), clean(-B.e31), clean(-B.e12)];
  }

  function gaVecDotBiv(u, B) {
    // u · B = 1/2 (uB - Bu)
    return [
      clean(u[2] * B.e31 - u[1] * B.e12),
      clean(u[0] * B.e12 - u[2] * B.e23),
      clean(u[1] * B.e23 - u[0] * B.e31)
    ];
  }

  function gaMeet(B1, B2) {
    // A ∨ B = (I A) · B
    return gaVecDotBiv(gaDual(B1), B2);
  }

  function gaVecInv(v) {
    const ns = dot(v, v);
    return ns < EPS ? null : v.map(x => clean(x / ns));
  }

  function gaOps(a, b, c) {
    const abDot = clean(dot(a, b));
    const wedge = gaWedge(a, b);
    const area = clean(Math.sqrt(wedge.e12 * wedge.e12 + wedge.e23 * wedge.e23 + wedge.e31 * wedge.e31));
    const proj = {
      e12: Math.abs(wedge.e12),
      e23: Math.abs(wedge.e23),
      e31: Math.abs(wedge.e31)
    };
    const gpAB = { s: abDot, e12: wedge.e12, e23: wedge.e23, e31: wedge.e31 };
    const invA = gaVecInv(a);
    const invB = gaVecInv(b);

    let det3 = null, volume = null, B = null, aDotB = null, BDotA = null, aB = null, meetAB_BC = null;
    if (c && c.length === 3) {
      det3 = det([a, b, c]);
      volume = Math.abs(det3);
      B = gaWedge(b, c);
      // a · (b ∧ c) = (a·b)c - (a·c)b
      aDotB = subV(scale(c, dot(a, b)), scale(b, dot(a, c)));
      BDotA = scale(aDotB, -1);
      aB = { vec: aDotB, e123: det3 };
      meetAB_BC = gaMeet(wedge, B);
    }
    return {
      dot: abDot, wedge, area, proj, det3, volume,
      gpAB, invA, invB, B, aDotB, BDotA, aB, meetAB_BC
    };
  }

  return {
    trace, det, transpose, matMul, matVec, matPow,
    eigen2x2, charPoly3,
    svd2x2or3x2, svdCompression,
    luDecompose,
    qrGramSchmidt,
    complexOps,
    quatOps, quatRotate,
    gaWedge, gaDual, gaVecDotBiv, gaMeet, gaVecInv, gaOps
  };
});
