/* Bank soal kuis IF2123 Aljabar Linier dan Geometri (64 soal terverifikasi, 8 per bab). */
window.QUIZ = [
  /* ===== 1. EIGEN & DIAGONALISASI (8) ===== */
  {
    t: 'eigen',
    q: 'Jika persamaan karakteristik matriks persegi A adalah p(λ) = λ² + 1, manakah pernyataan yang PASTI benar? (UAS 2025 PG 1)',
    o: [
      'A memiliki balikan (invertible)',
      'Nilai eigen A sama dengan nilai eigen bentuk eselon tereduksi A',
      'SPL (λI − A)x = 0 hanya punya solusi trivial',
      '0 merupakan salah satu nilai eigen matriks A'
    ],
    a: 0,
    w: 'Akar λ² + 1 = 0 adalah ±i, jadi λ = 0 bukan nilai eigen (det(A) = p(0) = 1 ≠ 0), sehingga A pasti punya balikan. OBE mengubah nilai eigen, dan (λI−A)x = 0 justru wajib punya solusi tak-trivial.'
  },
  {
    t: 'eigen',
    q: 'Matriks persegi Z berorde 3 memiliki nilai eigen a, b, dan c. Nilai eigen matriks Zᵀ (transpose Z) adalah… (UAS 2020/2021)',
    o: ['a, b, c', '−a, −b, −c', '1/a, 1/b, 1/c', 'a², b², c²'],
    a: 0,
    w: 'det(λI − Zᵀ) = det((λI − Z)ᵀ) = det(λI − Z), sehingga polinom karakteristik dan nilai eigen Zᵀ persis sama dengan Z.'
  },
  {
    t: 'eigen',
    q: 'Manakah pernyataan yang SALAH mengenai diagonalisasi matriks n×n? (UAS 2020/2021 & 2022/2023)',
    o: [
      'Jika A tidak dapat didiagonalisasi, maka A pasti tidak memiliki balikan',
      'Jika A = PDP⁻¹, maka tr(A) = tr(D) dan det(A) = det(D)',
      'A memiliki balikan jika dan hanya jika 0 bukan nilai eigen A',
      'Jika A dapat didiagonalisasi dan invertible, maka A⁻¹ juga dapat didiagonalisasi'
    ],
    a: 0,
    w: 'Diagonalisasi tidak setara dengan keterbalikan. Contoh: matriks shear [[1,1],[0,1]] punya det = 1 ≠ 0 (invertible), tetapi tidak dapat didiagonalisasi karena ruang eigen λ=1 hanya berdimensi 1.'
  },
  {
    t: 'eigen',
    q: 'Diketahui matriks A = [[4,−2,−3],[3,−1,−3],[2,−2,−1]] memiliki nilai eigen λ = 2, 1, −1. Nilai tr(A¹⁰) adalah… (Kuis 3 2025)',
    o: ['1026', '1024', '1025', '1022'],
    a: 0,
    w: 'Nilai eigen A¹⁰ adalah λᵢ¹⁰, yaitu 2¹⁰ = 1024, 1¹⁰ = 1, dan (−1)¹⁰ = 1. Trace adalah jumlah nilai eigen: 1024 + 1 + 1 = 1026.'
  },
  {
    t: 'eigen',
    q: 'Matriks A dapat didiagonalisasi menjadi D = diag(0, 1, 1). Nilai D²³⁰¹ dan det(A²³⁰¹) berturut-turut adalah… (Kuis 3 2024)',
    o: ['D²³⁰¹ = D dan det(A²³⁰¹) = 0', 'D²³⁰¹ = I dan det(A²³⁰¹) = 1', 'D²³⁰¹ = 0 dan det(A²³⁰¹) = 0', 'D²³⁰¹ = 2301·D dan det(A²³⁰¹) = 0'],
    a: 0,
    w: 'Karena 0²³⁰¹ = 0 dan 1²³⁰¹ = 1, maka D²³⁰¹ = D. Karena salah satu nilai eigen adalah 0, maka det(A) = 0 sehingga det(A²³⁰¹) = 0.'
  },
  {
    t: 'eigen',
    q: 'Mengapa pernyataan "Jika Ax = λx untuk suatu skalar λ ≠ 0, maka x adalah vektor eigen A" bernilai SALAH? (UAS 2025 PG 1)',
    o: [
      'Karena x bisa berupa vektor nol, sedangkan vektor eigen wajib tak-nol',
      'Karena λ harus bilangan bulat positif',
      'Karena A harus matriks simetri',
      'Karena x harus berdimensi 3'
    ],
    a: 0,
    w: 'A·0 = λ·0 selalu terpenuhi untuk skalar λ berapa pun, namun definisi vektor eigen mensyaratkan x ≠ 0.'
  },
  {
    t: 'eigen',
    q: 'Nilai-nilai eigen dari matriks segitiga atas A = [[3, 5, −1], [0, −2, 7], [0, 0, 4]] adalah…',
    o: ['3, −2, 4', '3, 5, −1', '0, 0, 0', '5, 7, −1'],
    a: 0,
    w: 'Untuk matriks segitiga (atas maupun bawah), det(λI − A) = (λ−3)(λ+2)(λ−4) sehingga nilai eigennya langsung elemen diagonal utamanya.'
  },
  {
    t: 'eigen',
    q: 'Syarat perlu dan cukup agar matriks A berukuran n×n dapat didiagonalisasi adalah…',
    o: [
      'Memiliki tepat n vektor eigen yang bebas linier (total dimensi semua ruang eigen = n)',
      'Semua elemen diagonal A tidak nol',
      'Determinan A tidak sama dengan nol',
      'Semua nilai eigen A bernilai positif'
    ],
    a: 0,
    w: 'Matriks P = [p₁ … pₙ] harus punya invers agar A = PDP⁻¹, yang hanya terjadi bila kolom-kolom vektor eigennya berjumlah n dan bebas linier.'
  },

  /* ===== 2. SVD (8) ===== */
  {
    t: 'svd',
    q: 'Manakah pasangan pernyataan tentang SVD yang keduanya SALAH? (UAS 2025 PG 2)',
    o: [
      'Setiap matriks n×n dapat didiagonalisasi ortogonal; dan nilai eigen AᵀA adalah nilai singular A',
      'AᵀA selalu simetri; dan setiap matriks m×n dapat didekomposisi SVD',
      'Setiap matriks m×n dapat di-SVD; dan rank(A) sama dengan jumlah σ tak-nol',
      'AᵀA simetri; dan kolom U saling ortonormal'
    ],
    a: 0,
    w: 'Hanya matriks simetri yang pasti dapat didiagonalisasi ortogonal, dan nilai singular adalah AKAR dari nilai eigen AᵀA (σᵢ = √λᵢ), bukan λᵢ itu sendiri.'
  },
  {
    t: 'svd',
    q: 'Jika matriks persegi A (n×n) difaktorkan menjadi SVD A = UΣVᵀ, manakah pernyataan yang BENAR? (UAS 2025 PG 3)',
    o: [
      '|det(U)| = 1 dan |det(V)| = 1',
      'det(A) selalu sama dengan σ₁σ₂…σₙ (tanpa nilai mutlak)',
      'U dan V harus selalu matriks segitiga atas',
      'Nilai singular σᵢ boleh bernilai negatif'
    ],
    a: 0,
    w: 'U dan V matriks ortogonal (QᵀQ = I), sehingga det(U) = ±1 dan det(V) = ±1 → |det(U)| = |det(V)| = 1. Adapun det(A) bisa negatif, jadi yang benar adalah |det(A)| = σ₁…σₙ.'
  },
  {
    t: 'svd',
    q: 'Untuk matriks A = [[1,1],[0,1],[1,0]] (ukuran 3×2), diketahui AᵀA = [[2,1],[1,2]]. Nilai singular dan rank(A) adalah… (Kuis 3 2025)',
    o: ['σ₁ = √3, σ₂ = 1, rank = 2', 'σ₁ = 3, σ₂ = 1, rank = 2', 'σ₁ = √3, σ₂ = 0, rank = 1', 'σ₁ = 2, σ₂ = 1, rank = 2'],
    a: 0,
    w: 'Polinom karakteristik AᵀA adalah λ² − 4λ + 3 = (λ−3)(λ−1) = 0 → λ = 3, 1. Maka σ₁ = √3, σ₂ = √1 = 1, dan karena keduanya tak-nol, rank(A) = 2.'
  },
  {
    t: 'svd',
    q: 'Jika A adalah matriks berukuran m×n, maka matriks AᵀA berukuran… dan sifatnya… (UAS 2022/2023)',
    o: [
      'n×n, selalu simetri dan dapat didiagonalisasi secara ortogonal',
      'm×m, selalu simetri dan invertible',
      'n×n, semua nilai eigennya pasti negatif',
      'm×n, berbentuk matriks diagonal'
    ],
    a: 0,
    w: 'Aᵀ berukuran n×m dan A berukuran m×n, maka AᵀA berukuran n×n. Karena (AᵀA)ᵀ = AᵀA, ia selalu simetri sehingga dapat didiagonalisasi secara ortogonal dengan λ ≥ 0.'
  },
  {
    t: 'svd',
    q: 'Sebuah citra abu-abu 1000×1000 dikompresi dengan SVD rank r = 100. Banyaknya bilangan yang perlu disimpan adalah…',
    o: ['200.100 bilangan', '100.000 bilangan', '200.000 bilangan', '100.100 bilangan'],
    a: 0,
    w: 'Rumus penyimpanan aproksimasi rank-r adalah r(m + n + 1) = 100 × (1000 + 1000 + 1) = 200.100 bilangan (hemat ~80% dibanding 1.000.000).'
  },
  {
    t: 'svd',
    q: 'Pada prosedur SVD Cara 1, setelah vektor singular kanan satuan vᵢ dari AᵀA diperoleh (dengan σᵢ > 0), cara aman menghitung uᵢ agar tanda konsisten adalah…',
    o: ['uᵢ = (1/σᵢ) · A vᵢ', 'uᵢ = σᵢ · Aᵀ vᵢ', 'uᵢ = (1/σᵢ²) · A vᵢ', 'uᵢ = Aᵀ vᵢ / ‖vᵢ‖'],
    a: 0,
    w: 'Dari A = UΣVᵀ didapat Avᵢ = σᵢuᵢ, sehingga uᵢ = (1/σᵢ)Avᵢ otomatis satuan dan konsisten tandanya dengan vᵢ.'
  },
  {
    t: 'svd',
    q: 'Jika A berukuran 4×3 memiliki SVD dengan nilai singular σ₁ = 5, σ₂ = 2, σ₃ = 0, maka dimensi U, Σ, Vᵀ dan rank(A) adalah…',
    o: [
      'U: 4×4, Σ: 4×3, Vᵀ: 3×3, rank = 2',
      'U: 3×3, Σ: 4×3, Vᵀ: 4×4, rank = 3',
      'U: 4×3, Σ: 3×3, Vᵀ: 3×4, rank = 2',
      'U: 4×4, Σ: 3×3, Vᵀ: 3×3, rank = 3'
    ],
    a: 0,
    w: 'Pada SVD penuh A(m×n) = U(m×m) Σ(m×n) Vᵀ(n×n), di sini m=4, n=3. Banyaknya σ tak-nol adalah 2, maka rank(A) = 2.'
  },
  {
    t: 'svd',
    q: 'Ekspansi SVD A = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ + … + σₖuₖvₖᵀ menyatakan A sebagai jumlah k matriks yang masing-masing memiliki…',
    o: ['rank 1', 'rank k', 'determinan 1', 'bentuk matriks segitiga atas'],
    a: 0,
    w: 'Setiap hasil luar (outer product) uᵢvᵢᵀ adalah matriks m×n ber-rank 1, dibobotkan oleh nilai singular σᵢ.'
  },

  /* ===== 3. DEKOMPOSISI LU (8) ===== */
  {
    t: 'lu',
    q: 'Manakah pernyataan yang BENAR mengenai Dekomposisi LU? (UAS 2025 PG 3)',
    o: [
      'Jika A dapat difaktorkan menjadi A = LU tanpa penukaran baris, maka det(A) = det(U)',
      'Setiap matriks persegi A selalu dapat didekomposisi menjadi A = LU tanpa penukaran baris',
      'Elemen diagonal matriks U pada LU-Gauss selalu bernilai 1',
      'Untuk menyelesaikan LUx = b, kita selesaikan Ux = b terlebih dahulu'
    ],
    a: 0,
    w: 'Karena L segitiga bawah berdiagonal 1 (det(L) = 1), bila A = LU tanpa tukar baris maka det(A) = det(L)det(U) = det(U). Bila pivot = 0, A tidak bisa di-LU tanpa pivoting.'
  },
  {
    t: 'lu',
    q: 'Matriks A = [[4,3,−1],[−2,−4,5],[1,2,6]] difaktorkan dengan LU-Gauss tanpa tukar baris menjadi U berdiagonal (4, −2.5, 8.5). Berapakah det(A)?',
    o: ['−85', '85', '−42.5', '10'],
    a: 0,
    w: 'Tanpa tukar baris, det(A) = u₁₁·u₂₂·u₃₃ = 4 × (−2.5) × 8.5 = −85.'
  },
  {
    t: 'lu',
    q: 'Jika selama proses dekomposisi PA = LU terjadi p kali pertukaran baris (tanpa penskalaan baris), rumus determinan A adalah…',
    o: ['det(A) = (−1)^p · u₁₁u₂₂…uₙₙ', 'det(A) = p · u₁₁u₂₂…uₙₙ', 'det(A) = u₁₁u₂₂…uₙₙ', 'det(A) = (−1)^p / (u₁₁…uₙₙ)'],
    a: 0,
    w: 'Setiap pertukaran dua baris membalik tanda determinan (× −1), sementara det(L) = 1 dan det(U) = ∏uᵢᵢ.'
  },
  {
    t: 'lu',
    q: 'Urutan langkah yang benar untuk menyelesaikan SPL Ax = b setelah memperoleh A = LU adalah…',
    o: [
      'Selesaikan Ly = b (substitusi maju), lalu selesaikan Ux = y (substitusi mundur)',
      'Selesaikan Uy = b (substitusi mundur), lalu selesaikan Lx = y (substitusi maju)',
      'Selesaikan Lx = b (substitusi mundur), lalu selesaikan Ux = y (substitusi maju)',
      'Hitung L⁻¹ dan U⁻¹ secara terpisah lalu jumlahkan'
    ],
    a: 0,
    w: 'Dari LUx = b, misalkan y = Ux. Pertama cari y dari sistem segitiga bawah Ly = b (maju), lalu cari x dari segitiga atas Ux = y (mundur).'
  },
  {
    t: 'lu',
    q: 'Saat menjalankan LU-Gauss dan menemukan pivot uₖₖ = 0 sehingga baris Rₖ dan Rₚ ditukar, apa lagi yang WAJIB ikut ditukar?',
    o: [
      'Baris yang sama pada vektor b serta elemen L di kolom-kolom sebelah kiri diagonal (kolom 1..k−1)',
      'Hanya baris pada matriks U, tidak perlu mengubah b dan L',
      'Seluruh kolom k dan kolom p pada matriks L',
      'Hanya baris pada vektor b, elemen L dibiarkan tetap'
    ],
    a: 0,
    w: 'Pertukaran baris pada persamaan harus diterapkan ke b (menjadi Pb) dan ke pengali L yang sudah terbentuk di sebelah kiri kolom k agar PA = LU tetap konsisten.'
  },
  {
    t: 'lu',
    q: 'Pada metode LU-Gauss untuk eliminasi Rᵢ ← Rᵢ − mᵢⱼ Rⱼ, nilai pengali mᵢⱼ disimpan di posisi… pada matriks L.',
    o: ['Baris i, kolom j (di bawah diagonal utama)', 'Baris j, kolom i (di atas diagonal utama)', 'Diagonal utama (i, i)', 'Baris i, kolom j dengan tanda dibalik (−mᵢⱼ)'],
    a: 0,
    w: 'L menyimpan mᵢⱼ = (elemen yang dieliminasi)/(pivot) pada posisi (i, j) dengan diagonal utama semuanya 1.'
  },
  {
    t: 'lu',
    q: 'Pada matriks A = [[2,2,−2],[4,4,1],[−2,2,4]] (Kuis 2022), setelah kolom 1 dieliminasi muncul pivot 0 di (2,2) sehingga dilakukan 1 kali tukar baris R₂↔R₃ dan diperoleh diagonal U = (2, 4, 5). Berapakah det(A)?',
    o: ['−40', '40', '0', '−20'],
    a: 0,
    w: 'Ada 1 kali tukar baris (p = 1), jadi det(A) = (−1)¹ × 2 × 4 × 5 = −40.'
  },
  {
    t: 'lu',
    q: 'Kapan suatu matriks persegi A tidak dapat difaktorkan menjadi PA = LU dengan U nonsingular (memiliki solusi SPL tunggal)?',
    o: [
      'Ketika matriks A singular (pada satu tahap seluruh kandidat pivot di kolom k bernilai nol)',
      'Ketika elemen a₁₁ = 0 walaupun a₂₁ ≠ 0',
      'Ketika matriks A tidak simetri',
      'Ketika det(A) bernilai negatif'
    ],
    a: 0,
    w: 'Jika a₁₁ = 0 tetapi ada elemen tak-nol di bawahnya, tukar baris (PA = LU) menyelesaikan masalah. Kegagalan total hanya terjadi bila matriks singular (det = 0).'
  },

  /* ===== 4. DEKOMPOSISI QR (8) ===== */
  {
    t: 'qr',
    q: 'Pemfaktoran matriks A menjadi perkalian matriks berkolom vektor satuan ortogonal Q dengan matriks segitiga atas R disebut… (UAS 2021/2022 & 2022/2023)',
    o: ['Dekomposisi QR', 'Dekomposisi LU', 'Dekomposisi Cholesky', 'Diagonalisasi Ortogonal'],
    a: 0,
    w: 'Pada A = QR, Q berisi kolom-kolom ortonormal hasil Gram-Schmidt (QᵀQ = I) dan R adalah matriks segitiga atas.'
  },
  {
    t: 'qr',
    q: 'Jika A (m×n) = QR dengan kolom Q ortonormal, rumus cepat untuk menghitung matriks segitiga atas R adalah…',
    o: ['R = QᵀA', 'R = AQᵀ', 'R = QA', 'R = Q⁻¹ + A'],
    a: 0,
    w: 'Kalikan kedua ruas A = QR dari kiri dengan Qᵀ: QᵀA = QᵀQR = IR = R.'
  },
  {
    t: 'qr',
    q: 'Pada UAS 2025 Essay 6, matriks A = [[1,1,0],[1,0,1],[0,1,1],[0,0,1]] punya kolom pertama a₁ = (1,1,0,0)ᵀ. Vektor e₁ dan entri r₁₁ adalah…',
    o: ['e₁ = (1,1,0,0)ᵀ/√2 dan r₁₁ = √2', 'e₁ = (1,1,0,0)ᵀ/2 dan r₁₁ = 2', 'e₁ = (1,0,0,0)ᵀ dan r₁₁ = 1', 'e₁ = (1,1,1,0)ᵀ/√3 dan r₁₁ = √3'],
    a: 0,
    w: 'u₁ = a₁ = (1,1,0,0)ᵀ, panjangnya ‖u₁‖ = √(1²+1²) = √2 = r₁₁, sehingga e₁ = u₁/√2.'
  },
  {
    t: 'qr',
    q: 'Untuk menyelesaikan persoalan kuadrat terkecil min ‖Ax − b‖² menggunakan A = QR, persamaan segitiga atas yang diselesaikan adalah… (UAS 2025 Essay 6b)',
    o: ['Rx = Qᵀb', 'Qx = Rᵀb', 'Rᵀx = Qb', 'Rx = Qb'],
    a: 0,
    w: 'Substitusi A = QR ke persamaan normal AᵀAx = Aᵀb memberi RᵀQᵀQRx = RᵀQᵀb → RᵀRx = RᵀQᵀb → Rx = Qᵀb.'
  },
  {
    t: 'qr',
    q: 'Pada proses Gram-Schmidt, setelah memperoleh vektor satuan ortogonal e₁ dan e₂, vektor ortogonal ketiga u₃ dihitung dengan…',
    o: [
      'u₃ = a₃ − (a₃·e₁)e₁ − (a₃·e₂)e₂',
      'u₃ = a₃ + (a₃·e₁)e₁ + (a₃·e₂)e₂',
      'u₃ = a₃ − (a₃·a₁)a₁ − (a₃·a₂)a₂',
      'u₃ = (a₃·e₁)e₁ + (a₃·e₂)e₂'
    ],
    a: 0,
    w: 'Gram-Schmidt membuang proyeksi a₃ pada tiap vektor basis ortonormal sebelumnya: u₃ = a₃ − (a₃·e₁)e₁ − (a₃·e₂)e₂, lalu e₃ = u₃/‖u₃‖.'
  },
  {
    t: 'qr',
    q: 'Jika A = diag(2, 3, 4), maka hasil dekomposisi QR dengan diagonal R positif adalah… (Kuis 3 2025 no. 3)',
    o: ['Q = I₃ dan R = diag(2, 3, 4)', 'Q = diag(2, 3, 4) dan R = I₃', 'Q = diag(1/2, 1/3, 1/4) dan R = I₃', 'Tidak dapat di-QR karena matriks diagonal'],
    a: 0,
    w: 'Kolom-kolom matriks diagonal sudah saling tegak lurus; setelah dinormalkan menjadi kolom I₃, dan R = QᵀA = A.'
  },
  {
    t: 'qr',
    q: 'Apakah dekomposisi QR suatu matriks selalu unik jika tanda diagonal R tidak dibatasi?',
    o: [
      'Tidak unik: tanda kolom eᵢ pada Q boleh dibalik asalkan baris i pada R ikut dibalik',
      'Selalu unik tanpa syarat apa pun',
      'Hanya unik bila matriks A berukuran 2×2',
      'Tidak pernah ada untuk matriks tak-persegi'
    ],
    a: 0,
    w: 'Membalik tanda eᵢ menjadi −eᵢ dan baris ke-i pada R menjadi −rᵢ menjaga hasil kali QR tetap sama. QR menjadi unik bila semua rᵢᵢ > 0.'
  },
  {
    t: 'qr',
    q: 'Agar matriks A (m×n, m ≥ n) memiliki dekomposisi QR dengan R nonsingular (semua rᵢᵢ ≠ 0), syaratnya adalah…',
    o: ['Kolom-kolom A bebas linier', 'A harus persegi (m = n)', 'A harus matriks simetri', 'Semua entri A harus positif'],
    a: 0,
    w: 'Jika ada kolom yang merupakan kombinasi linier kolom sebelumnya, Gram-Schmidt menghasilkan uⱼ = 0 sehingga rⱼⱼ = 0.'
  },

  /* ===== 5. ALJABAR KOMPLEKS (8) ===== */
  {
    t: 'kompleks',
    q: 'Hasil pembagian bilangan kompleks (4 + i) / (1 − 2i) adalah… (Kuis 3 2025)',
    o: ['(2 + 9i) / 5', '(6 + 9i) / 5', '(2 − 7i) / 5', '(4 − 2i) / 3'],
    a: 0,
    w: 'Kalikan dengan konjugat penyebut (1 + 2i): (4+i)(1+2i) / (1²+2²) = (4 + 8i + i + 2i²) / 5 = (2 + 9i) / 5.'
  },
  {
    t: 'kompleks',
    q: 'Untuk memutar bilangan kompleks z sebesar 90° berlawanan arah jarum jam (CCW) di bidang kompleks, kita kalikan z dengan… (UAS 2022/2023 PG 10)',
    o: ['i (yaitu e^(iπ/2))', '−i (yaitu e^(−iπ/2))', '−1 (yaitu e^(iπ))', '1 + i'],
    a: 0,
    w: 'Perkalian z·e^(iθ) memutar z sebesar θ CCW. Untuk θ = 90° = π/2, e^(iπ/2) = cos 90° + i sin 90° = i.'
  },
  {
    t: 'kompleks',
    q: 'Bilangan kompleks x = −1 + i diputar sebesar 90° SEARAH jarum jam (CW). Bayangannya adalah… (Kuis 3 2025 no. 6)',
    o: ['1 + i', '−1 − i', '1 − i', '−1 + i'],
    a: 0,
    w: 'Rotasi 90° searah jarum jam = kali (−i): (−1 + i)(−i) = i − i² = 1 + i.'
  },
  {
    t: 'kompleks',
    q: 'Bentuk polar dari z = 1 + i adalah √2·e^(iπ/4). Menggunakan teorema De Moivre, nilai z⁴ adalah…',
    o: ['−4', '4', '4i', '−4i'],
    a: 0,
    w: 'z⁴ = (√2)⁴ · e^(i·4·π/4) = 4 · e^(iπ) = 4(−1) = −4.'
  },
  {
    t: 'kompleks',
    q: 'Bayangan bilangan kompleks z = 2 − 6i jika diputar 60° berlawanan arah jarum jam adalah… (UAS 2023/2024 PG 9)',
    o: [
      '(1 + 3√3) + (√3 − 3)i',
      '(1 − 3√3) + (√3 + 3)i',
      '1 + 3√3 − 4i',
      '(1 + 3√3) − (3 + √3)i'
    ],
    a: 0,
    w: 'z′ = (2 − 6i)(cos 60° + i sin 60°) = (2 − 6i)(½ + i√3/2) = (1 + 3√3) + (√3 − 3)i.'
  },
  {
    t: 'kompleks',
    q: 'Persamaan z³ = i memiliki tiga akar kompleks dengan modulus 1. Sudut argumen ketiga akar tersebut adalah… (UAS 2023/2024 Essay 3)',
    o: ['30°, 150°, 270°', '0°, 120°, 240°', '45°, 165°, 285°', '90°, 210°, 330°'],
    a: 0,
    w: 'Karena i = e^(i·90°), maka θₖ = (90° + 360°k) / 3 untuk k = 0, 1, 2 → 30°, 150°, 270° (salah satu akarnya adalah −i).'
  },
  {
    t: 'kompleks',
    q: 'Untuk dua vektor kompleks u = (u₁, u₂) dan v = (v₁, v₂) di ℂ², definisi hasil kali titik (dot product) kompleks u·v adalah…',
    o: ['u₁v̄₁ + u₂v̄₂', 'u₁v₁ + u₂v₂', 'ū₁v̄₁ + ū₂v̄₂', '|u₁v₁| + |u₂v₂|'],
    a: 0,
    w: 'Di ruang vektor kompleks ℂⁿ, dot product menggunakan konjugat pada vektor kedua agar u·u = |u₁|² + |u₂|² selalu real tak-negatif.'
  },
  {
    t: 'kompleks',
    q: 'Luas segitiga dengan titik sudut O(0,0), z₁ = −1 − i, dan z₂ = 1 − i di bidang kompleks adalah… (Kuis 3 2025 no. 6)',
    o: ['1', '2', '√2', '0.5'],
    a: 0,
    w: 'Luas segitiga O-z₁-z₂ = ½|a₁b₂ − a₂b₁| = ½|(−1)(−1) − (1)(−1)| = ½|1 + 1| = 1.'
  },

  /* ===== 6. ALJABAR QUATERNION (8) ===== */
  {
    t: 'quaternion',
    q: 'Manakah pernyataan tentang aljabar quaternion yang TIDAK BENAR? (UAS 2025 PG 5)',
    o: [
      'Unit quaternion memenuhi i² = j² = k² = 1',
      'Perkalian dua quaternion tidak bersifat komutatif',
      'Untuk setiap quaternion q berlaku q·q̄ = ‖q‖²',
      'Jika q⁻¹ = q̄, maka ‖q‖² = 1'
    ],
    a: 0,
    w: 'Definisi dasar Hamilton adalah i² = j² = k² = ijk = −1 (bukan +1).'
  },
  {
    t: 'quaternion',
    q: 'Aljabar quaternion (bilangan kompleks quadruplet) pertama kali ditemukan pada tahun 1843 oleh… (UAS 2023/2024 PG 1–2)',
    o: [
      'Sir William Rowan Hamilton',
      'William Kingdon Clifford',
      'Hermann Günther Grassmann',
      'Carl Friedrich Gauss'
    ],
    a: 0,
    w: 'Hamilton menemukan quaternion (1843); Grassmann memperkenalkan outer product; Clifford memperkenalkan perkalian geometri.'
  },
  {
    t: 'quaternion',
    q: 'Pernyataan: "Untuk setiap quaternion q tanpa syarat apa pun berlaku q·q⁻¹ = q⁻¹·q = 1." Pernyataan ini… (UAS 2023/2024 PG 3)',
    o: ['Salah, karena q = 0 tidak memiliki invers', 'Benar untuk semua quaternion termasuk 0', 'Salah, karena q·q⁻¹ ≠ q⁻¹·q', 'Benar hanya untuk quaternion murni'],
    a: 0,
    w: 'Invers q⁻¹ = q̄/‖q‖² hanya terdefinisi bila ‖q‖ ≠ 0 (yaitu q ≠ 0).'
  },
  {
    t: 'quaternion',
    q: 'Diberikan q₁ = 2 + 3i − j + 2k dan q₂ = 1 − i + 2j + k. Hasil perkalian q₁q₂ adalah… (UAS 2025 Essay 1a)',
    o: ['5 − 4i − 2j + 9k', '5 + 4i + 2j − 9k', '−1 − 4i − 2j + 9k', '5 − 2i − 4j + 9k'],
    a: 0,
    w: 'Skalar: 2(1) − (3(−1) + (−1)(2) + 2(1)) = 2 − (−3) = 5. Vektor: 2(−1,2,1) + 1(3,−1,2) + (3,−1,2)×(−1,2,1) = (−4,−2,9).'
  },
  {
    t: 'quaternion',
    q: 'Vektor v = (1, 2, −1) dirotasi 180° CCW terhadap sumbu u = (1, 1, 0). Vektor bayangan v′ adalah… (UAS 2025 Essay 1d)',
    o: ['(2, 1, 1)', '(−1, −2, 1)', '(2, 1, −1)', '(1, 2, 1)'],
    a: 0,
    w: 'Untuk θ = 180°, v′ = 2(û·v)û − v. Dengan û = (1,1,0)/√2, û·v = 3/√2 → 2(û·v)û = (3,3,0) → v′ = (3,3,0) − (1,2,−1) = (2,1,1).'
  },
  {
    t: 'quaternion',
    q: 'Vektor v = (2, −4, 5) diputar 120° CCW terhadap sumbu u = (1, 1, 1). Bayangan v′ adalah… (UAS 2019/2020)',
    o: ['(5, 2, −4)', '(−4, 5, 2)', '(−2, 4, −5)', '(2, 5, −4)'],
    a: 0,
    w: 'Rotasi 120° CCW terhadap (1,1,1) memetakan i→j→k→i, sehingga menggeser koordinat siklik (x,y,z) → (z,x,y) = (5, 2, −4).'
  },
  {
    t: 'quaternion',
    q: 'Untuk dua quaternion sembarang p dan q, sifat konjugat dan norma hasil kali yang BENAR adalah… (UAS 2020/2021 PG 18)',
    o: [
      'conj(pq) = conj(q)·conj(p) dan ‖pq‖ = ‖p‖·‖q‖',
      'conj(pq) = conj(p)·conj(q) dan ‖pq‖ = ‖p‖·‖q‖',
      'conj(pq) = conj(q)·conj(p) dan ‖pq‖ = ‖p‖ + ‖q‖',
      'conj(pq) = −conj(p)·conj(q) dan ‖pq‖ = ‖p‖·‖q‖'
    ],
    a: 0,
    w: 'Karena perkalian quaternion tidak komutatif, konjugat membalik urutan faktor: (pq)̄ = q̄ p̄, sedangkan norma bersifat multiplikatif ‖pq‖ = ‖p‖‖q‖.'
  },
  {
    t: 'quaternion',
    q: 'Rotasi pertama q₁ = i (180° sumbu X) diikuti rotasi kedua q₂ = j (180° sumbu Y) setara dengan satu rotasi q = q₂q₁ sebesar… (Kuis 3 2025 no. 8)',
    o: [
      '180° terhadap sumbu (0, 0, −1) karena j·i = −k',
      '180° terhadap sumbu (0, 0, 1) karena i·j = k',
      '90° terhadap sumbu (0, 0, 1)',
      '360° (identitas)'
    ],
    a: 0,
    w: 'Pada komposisi rotasi, rotasi yang dilakukan lebih akhir diletakkan di kiri: q = q₂q₁ = j·i = −k = cos 90° + sin 90°(−k) → θ = 180°, sumbu −k = (0,0,−1).'
  },

  /* ===== 7. ALJABAR GEOMETRI (8) ===== */
  {
    t: 'ga',
    q: 'Konsep outer product (wedge product ∧) pertama kali diperkenalkan oleh… (UAS 2025 PG 10)',
    o: ['Hermann Günther Grassmann', 'Sir William Rowan Hamilton', 'William Kingdon Clifford', 'Josiah Willard Gibbs'],
    a: 0,
    w: 'Grassmann memperkenalkan outer product; Hamilton memperkenalkan quaternion; Clifford menyatukan dot + outer menjadi perkalian geometri.'
  },
  {
    t: 'ga',
    q: 'Diberikan u = e₁ + 2e₂ + 3e₃ dan v = 2e₁ − e₂ + e₃. Proyeksi wedge product u ∧ v pada bidang e₂ ∧ e₃ adalah… (UAS 2025 PG 6)',
    o: ['5(e₂ ∧ e₃)', '−5(e₂ ∧ e₃)', '7(e₂ ∧ e₃)', '−7(e₂ ∧ e₃)'],
    a: 0,
    w: 'Koefisien e₂₃ adalah u₂v₃ − u₃v₂ = (2)(1) − (3)(−1) = 2 + 3 = 5, sehingga proyeksinya 5(e₂ ∧ e₃).'
  },
  {
    t: 'ga',
    q: 'Untuk a = 2e₁ − e₂ + 3e₃ dan b = −e₁ + 4e₂ + 2e₃, luas jajar genjang |a ∧ b| dan luas bayangannya pada e₁ ∧ e₂ berturut-turut adalah… (UAS 2025 Essay 4)',
    o: ['7√6 dan 7', '7√3 dan 14', '14√2 dan 7', '7√6 dan 14'],
    a: 0,
    w: 'a ∧ b = 7e₁₂ − 14e₂₃ − 7e₃₁. Luas = √(49 + 196 + 49) = √294 = 7√6, dan luas proyeksi pada e₁₂ adalah |7| = 7.'
  },
  {
    t: 'ga',
    q: 'Volume parallelepiped yang dibentuk a = 2e₁ + e₂, b = e₁ + 2e₂ + e₃, c = e₂ + 2e₃ adalah… (UAS 2025 PG 7)',
    o: ['4 satuan volume', '2 satuan volume', '6 satuan volume', '8 satuan volume'],
    a: 0,
    w: 'Volume = |det[[2,1,0],[1,2,1],[0,1,2]]| = |2(4−1) − 1(2−0)| = |6 − 2| = 4.'
  },
  {
    t: 'ga',
    q: 'Volume parallelepiped untuk a = (2,−1,3), b = (−1,4,2), c = (1,1,−1) adalah… (UAS 2025 Essay 4c)',
    o: ['28', '14', '26', '0 (koplanar)'],
    a: 0,
    w: 'det = 2(−4−2) − (−1)(1−2) + 3(−1−4) = −12 − 1 − 15 = −28. Volume = |−28| = 28.'
  },
  {
    t: 'ga',
    q: 'Volume parallelepiped yang dibentuk oleh a = 2e₁, b = e₁ + 2e₂, dan c = 3e₃ adalah… (UAS 2020/2021 & 2023/2024)',
    o: ['12', '8', '6', '17'],
    a: 0,
    w: 'Matriks barisnya segitiga bawah [[2,0,0],[1,2,0],[0,0,3]], determinannya 2 × 2 × 3 = 12.'
  },
  {
    t: 'ga',
    q: 'Titik sudut segitiga di ℝ² adalah A(−2, 3), B(5, −2), dan C(4, 7). Luas segitiga ABC memakai wedge product adalah… (UAS 2021/2022 PG 16)',
    o: ['29', '58', '24', '31'],
    a: 0,
    w: 'b − a = 7e₁ − 5e₂ dan c − a = 6e₁ + 4e₂. (b−a) ∧ (c−a) = (7·4 − (−5)·6)e₁₂ = 58e₁₂. Luas segitiga = ½ × 58 = 29.'
  },
  {
    t: 'ga',
    q: 'Manakah pernyataan yang BENAR mengenai wedge product dan multivektor? (UAS 2020/2021 PG 22)',
    o: [
      'a ∧ b = −b ∧ a, dan multivektor tidak harus mengandung semua grade sekaligus',
      'a ∧ b = b ∧ a (bersifat komutatif)',
      'Multivektor pasti selalu mengandung trivektor',
      'a ∧ a = |a|²'
    ],
    a: 0,
    w: 'Wedge product bersifat anti-komutatif (a∧b = −b∧a) sehingga a∧a = 0. Multivektor adalah kombinasi linier blade beraneka grade dan beberapa koefisiennya boleh nol.'
  },

  /* ===== 8. PERKALIAN GEOMETRI (8) ===== */
  {
    t: 'gp',
    q: 'Perkalian geometri (geometric product ab = a·b + a∧b) pertama kali ditemukan oleh… (UAS 2025 PG 9)',
    o: ['William Kingdon Clifford', 'Hermann Günther Grassmann', 'Sir William Rowan Hamilton', 'Leonhard Euler'],
    a: 0,
    w: 'William Kingdon Clifford menyatukan aljabar Grassmann dan quaternion Hamilton menjadi aljabar geometri (Clifford algebra).'
  },
  {
    t: 'gp',
    q: 'Di ℝ² diketahui a = 2e₁ + e₂, b = e₁ − e₂, dan I = e₁₂. Nilai dari (ab)I adalah… (UAS 2025 PG 8)',
    o: ['3 + e₁₂', '3 − e₁₂', '−3 + e₁₂', '1 − 3e₁₂'],
    a: 0,
    w: 'ab = (2−1) + (−2−1)e₁₂ = 1 − 3e₁₂. Maka (ab)I = (1 − 3e₁₂)e₁₂ = e₁₂ − 3(−1) = 3 + e₁₂.'
  },
  {
    t: 'gp',
    q: 'Untuk vektor a = a₁e₁ + a₂e₂ + a₃e₃ di ℝ³, efek geometri dari perkalian e₁₂ a adalah… (UAS 2025 PG 4)',
    o: [
      'Memutar proyeksi a di bidang e₁∧e₂ sebesar 90° SEARAH jarum jam + volume a₃ beralas e₁∧e₂ tinggi a₃',
      'Memutar proyeksi a di bidang e₁∧e₂ sebesar 90° BERLAWANAN jarum jam + volume a₃',
      'Memutar proyeksi a di bidang e₂∧e₃ sebesar 90° searah jarum jam',
      'Menghasilkan skalar murni tanpa bagian trivektor'
    ],
    a: 0,
    w: 'e₁₂ a = a₂e₁ − a₁e₂ + a₃e₁₂₃ (putar 90° searah jarum jam di bidang e₁∧e₂ + trivektor a₃e₁₂₃). Sebaliknya, a e₁₂ memutar 90° berlawanan jarum jam.'
  },
  {
    t: 'gp',
    q: 'Untuk bivektor B = b ∧ c dan vektor a di ℝ³, ekspresi B · a sama dengan… (UAS 2025 PG 11)',
    o: ['½(Ba − aB) = (a·c)b − (a·b)c', '½(aB − Ba) = (a·b)c − (a·c)b', '½(aB + Ba)', '0 selalu'],
    a: 0,
    w: 'Karena a·B = ½(aB − Ba) = (a·b)c − (a·c)b dan B·a = −a·B, maka B·a = ½(Ba − aB) = (a·c)b − (a·b)c.'
  },
  {
    t: 'gp',
    q: 'Dalam perkalian geometri di ℝ³, hasil perkalian sebuah vektor a dengan bivektor B = b ∧ c adalah… (UAS 2023/2024 PG 6 & 2025 PG 12)',
    o: [
      'Kombinasi vektor (a·B) dan trivektor (a∧B), dengan a∧B = B∧a = ½(aB + Ba)',
      'Kombinasi skalar dan bivektor',
      'Hanya bivektor murni',
      'Kombinasi skalar dan vektor'
    ],
    a: 0,
    w: 'Grade vektor (1) × grade bivektor (2) menghasilkan grade |1−2| = 1 (vektor a·B) dan grade 1+2 = 3 (trivektor a∧B).'
  },
  {
    t: 'gp',
    q: 'Invers vektor v = e₁ + 2e₂ − e₃ dalam aljabar geometri adalah… (UAS 2025 Essay 2b)',
    o: ['(e₁ + 2e₂ − e₃) / 6', '(e₁ − 2e₂ + e₃) / 6', '(e₁ + 2e₂ − e₃) / √6', '−(e₁ + 2e₂ − e₃) / 6'],
    a: 0,
    w: 'v⁻¹ = v / |v|² dengan |v|² = 1² + 2² + (−1)² = 6, sehingga v⁻¹ = (e₁ + 2e₂ − e₃)/6 (cek: v·v⁻¹ = |v|²/6 = 1).'
  },
  {
    t: 'gp',
    q: 'Dengan pseudoscalar I = e₁₂₃ di ℝ³, bentuk paling sederhana dari I⁷ adalah… (UAS 2020/2021 & 2023/2024 PG 10)',
    o: ['−e₁₂₃ (yaitu −I)', 'e₁₂₃ (yaitu I)', '−1', '1'],
    a: 0,
    w: 'Di ℝ³, I² = −1 sehingga I⁴ = 1 dan I⁷ = I⁴ · I² · I = (1)(−1)I = −I = −e₁₂₃.'
  },
  {
    t: 'gp',
    q: 'Dua bidang di ℝ³ dinyatakan sebagai X = e₂₃ + e₁₂ dan Y = e₁₃ (= −e₃₁). Hasil operasi meet X ∨ Y = (I X) · Y adalah… (UAS 2025 Essay 5)',
    o: ['e₁ − e₃', 'e₁ + e₃', '−e₁ − e₃', 'e₂ − e₃'],
    a: 0,
    w: 'Dual X* = e₁₂₃(e₂₃ + e₁₂) = −e₁ − e₃. Kemudian X ∨ Y = ½((−e₁−e₃)e₁₃ − e₁₃(−e₁−e₃)) = e₁ − e₃.'
  }
];
