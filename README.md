# Stickman Studio AI

Aplikasi web/PWA awal untuk membuat pratinjau animasi Stickman vertikal.

## Fitur saat ini
- Karakter Stickman 2D digambar dan dianimasikan frame demi frame menggunakan HTML Canvas.
- Naskah per adegan yang dapat diedit.
- Pratinjau vertikal 9:16.
- Narasi opsional melalui Text-to-Speech bawaan perangkat (ketersediaan suara Indonesia bergantung pada browser/HP).
- Perekaman pratinjau ke WebM melalui MediaRecorder.
- PWA dan cache offline dasar.

## Menjalankan
Buka `index.html` melalui server statis atau aktifkan GitHub Pages dari Settings → Pages → Deploy from a branch → main → /(root).

## Catatan penting
Ini fondasi versi pertama, belum APK Android dan belum mengekspor MP4. Browser Android umumnya merekam WebM; konversi MP4 dan paket APK memerlukan tahap build lanjutan. Jangan menganggap suara TTS perangkat sebagai rekaman narator manusia.

## Rencana berikutnya
1. Uji kompatibilitas perekaman di Android.
2. Tingkatkan rig karakter, gerak antaradegan, dan editor timeline.
3. Tambahkan pipeline render MP4 (FFmpeg) melalui backend/runner.
4. Bungkus aplikasi dengan Capacitor dan siapkan build APK via GitHub Actions.