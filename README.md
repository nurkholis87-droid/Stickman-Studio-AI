# Stickman Studio AI

Aplikasi web/PWA dan APK Android untuk membuat animasi cerita vertikal.

## Fitur yang tersedia

- Studio Stickman 2D berbasis HTML Canvas dengan naskah per adegan.
- **Cartoon Comedy Studio:** renderer kartun 2D vektor dengan karakter pasangan konsisten, latar multi-lokasi, ekspresi, pose aksi (lari, duduk, menari, menangis, menelepon, tepuk tangan, menendang, melambai), properti adegan, efek, dan caption.
- Naskah dapat dipecah menjadi beberapa adegan melalui baris baru atau pemisah |; kata kunci aksi memicu pose dan properti yang sesuai.
- Transisi masuk singkat pada pergantian adegan serta gerakan berulang pada karakter dan elemen latar.
- Pratinjau vertikal 9:16 dan pengaturan durasi per adegan.
- Rekam dan unduh video WebM langsung dari canvas.
- Narasi TTS pada studio Stickman lama menggunakan suara yang tersedia di perangkat.
- PWA dan cache offline dasar.

## Batasan penting

Cartoon Comedy Studio saat ini adalah renderer prosedural berbasis vektor, **bukan model AI generatif gambar/video**. Ia mengenali kata kunci tertentu pada naskah untuk memilih pose, properti, dan efek; hasilnya belum setara dengan animasi kartun profesional pada video referensi. TTS diputar melalui mesin suara perangkat dan tidak otomatis menyatu ke audio rekaman canvas; perekaman mikrofon hanya solusi sementara yang bergantung pada perangkat/lingkungan. Ekspor menggunakan format yang didukung browser (umumnya WebM; MP4 belum dijamin). APK debug dan hasil audio/video harus diuji pada perangkat Android sasaran.

APK yang dibuat workflow adalah APK debug untuk pengujian, bukan APK release Play Store.

## Menjalankan

Buka `index.html` melalui server statis atau aktifkan GitHub Pages dari Settings → Pages → Deploy from a branch → main → /(root).

## Build APK Android

1. Buka tab **Actions**.
2. Pilih workflow **Build Stickman Studio AI APK**.
3. Jalankan workflow pada branch `main` atau buka run otomatis dari pull request.
4. Unduh artifact **Stickman-Studio-AI-debug-apk** setelah job berhasil.

