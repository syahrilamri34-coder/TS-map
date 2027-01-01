# TS MAP 3.1

Versi PWA untuk diuji dan dipasang pada telefon Android.

## Fungsi
- Peta interaktif 2D/3D dengan MapLibre dan OpenFreeMap.
- Cari destinasi menggunakan OpenStreetMap Nominatim.
- GPS peranti dan laluan memandu menggunakan OSRM.
- Penanda laporan jalan pada peta (setempat pada sesi semasa).
- Fail manifest dan service worker untuk pemasangan PWA.

## Cara pasang pada telefon
1. Muat naik kandungan folder `dist` ke hosting HTTPS seperti GitHub Pages atau Netlify.
2. Buka alamat laman itu menggunakan Chrome Android.
3. Pilih menu Chrome (⋮) > **Install app** atau **Add to Home screen**.
4. Benarkan kebenaran lokasi apabila diminta.

## Nota penting
- Ini ialah PWA, bukan APK Android native.
- Peta, carian dan pengiraan laluan memerlukan internet dan servis pihak ketiga.
- Service worker menyimpan rangka aplikasi sahaja; ia tidak menyimpan semua data peta untuk offline.
- Laporan jalan belum dihantar ke server atau dikongsi dengan pengguna lain.
- GPS dan pemasangan PWA biasanya memerlukan HTTPS (atau localhost).
