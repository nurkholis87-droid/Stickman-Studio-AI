# Stickman Studio AI

Aplikasi web/PWA dan APK Android untuk membuat animasi cerita vertikal.

## Fitur yang tersedia

- Studio Stickman 2D berbasis HTML Canvas dengan naskah per adegan.
- **Cartoon Comedy Studio (eksperimental):** pembuat adegan kartun 2D vektor dengan karakter pasangan konsisten, latar kamar, ekspresi dasar, gerak prosedural, nyamuk, efek cahaya, botol, dan caption.
- Naskah dapat dipecah menjadi beberapa adegan melalui baris baru atau pemisah |.
- Pratinjau vertikal 9:16 dan pengaturan durasi per adegan.
- Rekam dan unduh video WebM langsung dari canvas.
- Narasi TTS pada studio Stickman lama menggunakan suara yang tersedia di perangkat.
- PWA dan cache offline dasar.

## Batasan penting

Cartoon Comedy Studio saat ini adalah renderer prosedural berbasis vektor, **bukan model AI generatif gambar/video**. Ia mengenali kata kunci tertentu pada naskah untuk memilih aksi dan efek. Detail wajah, pose, dan latar belum setara dengan kartun AI profesional pada referensi. Rekaman dari studio kartun baru saat ini WebM tanpa narasi audio terintegrasi; dukungan MP4 dan pipeline audio/video lanjutan belum tersedia. Hasil harus diuji di perangkat Android sasaran.

APK yang dibuat workflow adalah APK debug untuk pengujian, bukan APK release Play Store.

## Menjalankan

Buka `index.html` melalui server statis atau aktifkan GitHub Pages dari Settings → Pages → Deploy from a branch → main → /(root).

## Build APK Android

1. Buka tab **Actions**.
2. Pilih workflow **Build Stickman Studio AI APK**.
3. Jalankan workflow pada branch `main` atau buka run otomatis dari pull request.
4. Unduh artifact **Stickman-Studio-AI-debug-apk** setelah job berhasil.

