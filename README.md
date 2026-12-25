# SKD Kilat — Belajar & Tryout SKD CPNS Ringkas

Aplikasi web statis ringan untuk persiapan **SKD CPNS (TWK, TIU, TKP)** tanpa basa-basi. Dirancang khusus untuk waktu belajar yang mepet: **Konsep Inti → Contoh Soal + Pembahasan Langsung → Latihan Drill → Mini Tryout / Simulasi SKD**.

## Isi Materi & Bank Soal
- **25 Submateri Lengkap:**
  - **TWK (8 bab, 64 latihan + 16 contoh):** Nasionalisme, Integritas, Bela Negara, Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika, Bahasa Indonesia.
  - **TIU (11 bab, 88 latihan + 22 contoh):** Verbal (Silogisme, Induktif & Analogi, Analitis), Numerik (Berhitung Cepat, Deret Angka, Perbandingan Kuantitatif, Soal Cerita, Soal Cerita Tabel), Figural berbasis vektor SVG (Serial, Analogi, Matriks 3×3).
  - **TKP (6 bab, 54 latihan + 12 contoh):** Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi TIK, Profesionalisme, Anti Radikalisme (format skor 1–5 + kunci beda Skor 5 vs 4).
- **Total:** **206 soal latihan drill + 50 contoh soal berpembahasan = 256 soal**.
- **Tryout & Simulasi CAT:**
  - **Mini Tryout Cepat** (22 soal · 20 menit + proyeksi ke skala 550)
  - **Simulasi SKD Lengkap** (110 soal · 100 menit · ambang batas Umum / Cumlaude / Disabilitas-Papua)
  - **Tryout Fokus Subtes** (TWK 30 soal, TIU 35 soal, TKP 45 soal)
  - Analitik otomatis **Bab Perlu Diperkuat** & pembahasan lengkap.
- **100% Gratis & Offline-Ready:** Progres latihan dan riwayat tryout tersimpan di `localStorage` perangkat Anda, lengkap dengan Mode Gelap dan Pencarian Cepat (`Ctrl+K` / `Cmd+K`).

## Cara Menjalankan Secara Lokal
1. **Cara tercepat:** Klik dua kali file `index.html` untuk langsung membukanya di browser (tidak perlu install Node/build tool).
2. **Atau via server lokal:**
   ```bash
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080`.

## Cara Deploy Gratis ke GitHub Pages
1. Buat repository baru di GitHub dan unggah seluruh folder proyek ini.
2. Masuk ke **Settings → Pages**.
3. Pada **Source**, pilih **Deploy from a branch** → branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Situs Anda siap diakses di `https://<username>.github.io/<nama-repo>/`.
