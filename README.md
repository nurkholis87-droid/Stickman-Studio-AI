# Stickman Studio AI

Aplikasi web/PWA dan APK Android debug untuk membuat animasi Stickman vertikal.

## Fitur saat ini
- Karakter Stickman 2D digambar dan dianimasikan frame demi frame menggunakan HTML Canvas.
- Naskah per adegan yang dapat diedit.
- Pratinjau vertikal 9:16.
- Narasi opsional melalui Text-to-Speech bawaan perangkat (ketersediaan suara Indonesia bergantung pada browser/HP).
- Perekaman satu putaran cerita ke WebM melalui MediaRecorder (uji perangkat tetap diperlukan).
- PWA dan cache offline dasar.

## Menjalankan
Buka `index.html` melalui server statis atau aktifkan GitHub Pages dari Settings → Pages → Deploy from a branch → main → /(root).

## Catatan penting
Ini masih versi pengembangan. APK debug sudah dapat dibangun melalui GitHub Actions, tetapi belum diuji pada beragam perangkat Android dan bukan rilis Play Store. Ekspor saat ini WebM, belum MP4. Suara TTS bergantung pada voice Bahasa Indonesia di perangkat dan bukan rekaman narator manusia.

## Rencana berikutnya
1. Uji kompatibilitas perekaman di Android.
2. Tingkatkan rig karakter, gerak antaradegan, dan editor timeline.
3. Tambahkan pipeline render MP4 (FFmpeg) melalui backend/runner.
4. Bungkus aplikasi dengan Capacitor dan siapkan build APK via GitHub Actions.

## Build APK Android
1. Buka tab **Actions** di GitHub.
2. Pilih workflow **Build Stickman Studio AI APK**.
3. Tekan **Run workflow** pada branch `main`.
4. Setelah status hijau, buka hasil run dan unduh artifact **Stickman-Studio-AI-debug-apk**.

Workflow menyiapkan project Android dengan Capacitor dan menghasilkan APK debug untuk uji coba. APK debug belum ditandatangani sebagai rilis Play Store.
