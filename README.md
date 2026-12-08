# Algeo UAS Belajar

**Buka situs: https://1smam.github.io/algeo-uas-belajar/**

Ringkasan interaktif materi UAS **IF2123 Aljabar Linier dan Geometri** (materi #19–#31) dalam bahasa Indonesia: penjelasan tiap bab, kalkulator interaktif untuk soal hitungan, bank kuis 64 soal terverifikasi, dan slide PPT siap unduh. Situs statis (HTML/CSS/JS murni), jalan di browser HP maupun laptop tanpa instalasi.

## Isi

| Bab | Topik | Cakupan slide |
|---|---|---|
| 1 | Nilai Eigen, Vektor Eigen & Diagonalisasi | Algeo #19–20 · polinom karakteristik, ruang eigen, `A = PDP⁻¹`, `Aᵏ`, AHP, Eigenface |
| 2 | Singular Value Decomposition (SVD) | Algeo #21–22 · `A = UΣVᵀ`, nilai singular `σ = √λ`, rank, reduced SVD, kompresi citra |
| 3 | Dekomposisi LU | Algeo #23 · LU-Gauss, metode Crout, pertukaran baris (`PA = LU`), substitusi maju/mundur, `det(A)` |
| 4 | Dekomposisi QR & Kuadrat Terkecil | Algeo #24 · Gram-Schmidt, `R = QᵀA`, kuadrat terkecil `Rx = Qᵀb` |
| 5 | Aljabar Kompleks & Rotor 2D | Algeo #25 · aritmetika, bentuk polar & Euler, De Moivre, rotor `e^(iθ)`, vektor kompleks `ℂⁿ` |
| 6 | Aljabar Quaternion & Rotasi 3D | Algeo #26–27 · aturan `i,j,k`, `q₁q₂`, konjugat, norma, invers, rotasi `p′ = qpq⁻¹`, komposisi `q₂q₁` |
| 7 | Aljabar Geometri (Wedge, Bivector, Trivector) | Algeo #28–29 · outer product `a∧b`, luas & proyeksi bidang, volume `|det|`, potong dua garis ℝ² |
| 8 | Perkalian Geometri, Rotor & Meet | Algeo #30–31 · `ab = a·b + a∧b`, pseudoscalar `I`, `aB`, invers `v⁻¹`, rotor `RvR̃`, meet `X ∨ Y` |

**Lab kalkulator** (`lab.html`): 7 kalkulator interaktif untuk Nilai Eigen & `Aᵏ`, SVD & rasio kompresi, Dekomposisi LU (`PA = LU`), Dekomposisi QR & least squares, Bilangan Kompleks & akar ke-n, Quaternion & rotasi 3D, serta Aljabar Geometri & operasi meet. Default diisi langsung dari soal UAS 2025 dan Kuis 3 2025.

**Latihan & Bundel Soal** (`latihan.html`): peta tren soal UAS IF2123 tahun 2018–2025 dan Kuis 3 2023–2025, cheat sheet rumus lengkap UAS, serta 64 soal kuis interaktif (8 per bab) yang seluruh jawabannya diverifikasi matematis. Progres bab, tema, dan riwayat soal salah disimpan lokal pada browser dengan prefix `algeo:`.

## Slide (PPT)

Folder [`ppt/`](ppt/) berisi satu deck `.pptx` 16:9 per bab:

- [1. Nilai Eigen, Vektor Eigen & Diagonalisasi](ppt/01-eigen.pptx)
- [2. Singular Value Decomposition (SVD)](ppt/02-svd.pptx)
- [3. Dekomposisi LU](ppt/03-dekomposisi-lu.pptx)
- [4. Dekomposisi QR & Kuadrat Terkecil](ppt/04-dekomposisi-qr.pptx)
- [5. Aljabar Kompleks & Rotor 2D](ppt/05-aljabar-kompleks.pptx)
- [6. Aljabar Quaternion & Rotasi 3D](ppt/06-quaternion.pptx)
- [7. Aljabar Geometri](ppt/07-aljabar-geometri.pptx)
- [8. Perkalian Geometri, Rotor & Meet](ppt/08-perkalian-geometri.pptx)

## Menjalankan lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

Logika matematika ada di `assets/algos.js` dan dapat diuji langsung dengan Node:

```bash
node -e "const A=require('./assets/algos.js'); console.log(A.charPoly3([[4,-2,-3],[3,-1,-3],[2,-2,-1]]).roots, A.quatRotate([1,2,-1],[1,1,0],180).vPrime)"
# [ 2, 1, -1 ] [ 2, 1, 1 ]
```

## Struktur

```
index.html  lab.html  latihan.html
ppt/01..08-*.pptx         # slide per bab
materi/01..08-*.html      # satu file per bab
assets/{style.css,app.js,tools.js,algos.js,quiz.js,quiz-data.js}
```

## Catatan

Konten ditulis ulang dari slide kuliah IF2123 dan pola soal pada Bundel Soal UAS / Kuis 3; **bukan** salinan langsung slide atau bundel asli, dan berkas asli berhak cipta tidak disertakan. Tetap cocokkan dengan catatan dosen dan kunci resmi kelas Anda bila ada perbedaan notasi.
