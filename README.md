# TopUpGame – Prototype (React + Vite)

## Menjalankan
    npm install
    npm run dev

## Alur
Beranda -> pilih menu -> (Top Up / Beli Akun / Joki / Jual Akun) pilih game -> halaman layanan
        -> (Artikel Figure / Gaming Parts) langsung ke daftar produk
        -> pop up konfirmasi + metode pembayaran -> halaman pembayaran -> riwayat transaksi

## Gambar
- Cover game      : public/images/games/<id>.jpg      (lihat README.txt di folder itu)
- Gambar produk   : public/images/products/<id>.jpg
Tanpa gambar, sistem menampilkan placeholder otomatis.

## Struktur
- src/data.js              : daftar game, paket, produk, metode pembayaran
- src/App.jsx              : Beranda, Pembayaran, Riwayat, dan alur utama
- src/pages/GamePicker.jsx : pilih game (dipakai Top Up, Beli Akun, Joki, Jual Akun)
- src/pages/TopUp.jsx, BuyAccount.jsx, Joki.jsx, SellAccount.jsx, Shop.jsx
- src/components/          : Confirm (pop up), Bits (Cover, Head)
