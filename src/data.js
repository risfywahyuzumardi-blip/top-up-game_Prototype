export const menus = [["💎","Top Up","topup"],["🛒","Beli Akun","akun"],["🎮","Joki","joki"],["🧙","Artikel Figure","figure"],["⚙️","Gaming Parts","parts"],["💰","Jual Akun","jual"],["🎁","Claim Reward","reward"]];
export const slides = [
  ["Mobile Legends","Top up diamond instan, aman, dan murah","#1b2a7a"],
  ["Free Fire","Bonus diamond hari ini","#b4440c"],
  ["PUBG Mobile","UC murah, proses cepat","#3d4a22"],
  ["Valorant","Beli VP aman dan cepat","#7a1230"],
];
// Cover game: public/images/games/<id>.jpg
export const games = [
  { id:"mlbb", name:"Mobile Legends", unit:"Diamond", rank:"Mythic Glory", color:"#1b2a7a", srv:true },
  { id:"ff", name:"Free Fire", unit:"Diamond", rank:"Heroic", color:"#b4440c", srv:false },
  { id:"pubgm", name:"PUBG Mobile", unit:"UC", rank:"Conqueror", color:"#3d4a22", srv:false },
  { id:"valorant", name:"Valorant", unit:"VP", rank:"Immortal", color:"#7a1230", srv:false },
  { id:"genshin", name:"Genshin Impact", unit:"Genesis Crystal", rank:"AR 60", color:"#2a6f8f", srv:true },
  { id:"codm", name:"Call of Duty Mobile", unit:"CP", rank:"Legendary", color:"#444", srv:false },
];
const P = {
  mlbb:[[5,1600],[12,3500],[28,7800],[59,16000],[86,22500],[172,44000]],
  ff:[[5,800],[50,7000],[140,19000],[355,47000],[720,94000],[1450,188000]],
  pubgm:[[60,15000],[325,75000],[660,150000],[1800,380000]],
  valorant:[[475,56000],[1000,112000],[2050,225000],[3650,400000]],
  genshin:[[60,16000],[330,79000],[1090,249000],[2240,479000]],
  codm:[[31,8000],[63,16000],[128,32000],[321,79000],[645,158000]],
};
export const packs = (id) => P[id];
export const accounts = (g) => [
  ["Akun Sultan", `${g.rank} · Skin lengkap & langka`, 2500000],
  ["Akun Mid", `Rank tinggi · Banyak skin`, 900000],
  ["Akun Starter", `Level menengah · Siap push rank`, 350000],
];
export const jokiPkgs = [["Naik 1 Tier","1 hari",25000],["Paket 10 Match","1 hari",45000],["Naik 3 Tier","2-3 hari",90000],["Push Rank Tertinggi","5-7 hari",350000]];
// Gambar produk: public/images/products/<id>.jpg
export const figures = [
  {id:"fg1",name:"Figure Layla 1/7",price:650000,emoji:"🧙"},{id:"fg2",name:"Figure Alucard 1/7",price:720000,emoji:"⚔️"},
  {id:"fg3",name:"Figure Gusion 1/7",price:690000,emoji:"🗡️"},{id:"fg4",name:"Nendoroid Hero Mini",price:380000,emoji:"🎎"},
];
export const parts = [
  {id:"pt1",name:"Mouse Gaming RGB",price:250000,emoji:"🖱️"},{id:"pt2",name:"Keyboard Mechanical",price:520000,emoji:"⌨️"},
  {id:"pt3",name:"Headset 7.1",price:430000,emoji:"🎧"},{id:"pt4",name:"Gamepad Mobile",price:180000,emoji:"🎮"},
  {id:"pt5",name:"Mousepad XL",price:95000,emoji:"🟥"},{id:"pt6",name:"Cooling Fan HP",price:75000,emoji:"🌀"},
];
export const pays = [["QRIS","📱"],["BCA Virtual Account","🏦"],["GoPay","🟢"],["DANA","🔵"]];
export const payouts = [["Rekening BCA","🏦"],["GoPay","🟢"],["DANA","🔵"]];
export const stepsFor = (kind) => kind === "jual" ? ["Diajukan","Verifikasi Akun","Dana Dikirim"] : kind === "reward" ? ["Diklaim","Proses","Hadiah Terkirim"] : ["Menunggu Pembayaran","Proses","Transaksi Berhasil"];
export const rp = (n) => "Rp " + Number(n).toLocaleString("id-ID");

// ===== Poin & Reward =====
export const INITIAL_POINTS = 100; // saldo awal demo, ubah jadi 0 untuk produksi
// Dasar: 1 poin tiap Rp1.000. Semakin besar top up, semakin besar bonusnya.
export const pointsFor = (price) => Math.floor((price / 1000) * (price >= 300000 ? 1.5 : price >= 100000 ? 1.2 : 1));
export const pointRules = [["Di bawah Rp100.000","1 poin / Rp1.000"],["Mulai Rp100.000","bonus 20%"],["Mulai Rp300.000","bonus 50%"]];
// Hadiah per game: 4 paket terkecil, harga poin = harga paket / 100 (angka contoh)
export const rewardsFor = (id) => packs(id).slice(0, 4).map(([amt, price]) => ({ amt, cost: Math.max(10, Math.round(price / 100)) }));