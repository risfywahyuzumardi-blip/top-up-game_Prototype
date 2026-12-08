import { useState } from "react";
import { rp } from "../data.js";
import { Head } from "../components/Bits.jsx";
export default function SellAccount({ game, onBack, onOrder }) {
  const [f, setF] = useState({ rank: "", detail: "", price: "", wa: "" });
  const price = parseInt(f.price.replace(/\D/g, "")) || 0;
  const ok = f.rank.trim() && price >= 10000 && f.wa.trim().length >= 8;
  const next = () => onOrder({ kind: "jual", title: `Jual Akun ${game.name}`, price: Math.round(price * 0.95),
    rows: [["Game", game.name], ["Rank / Level", f.rank], ["Harga Diminta", rp(price)], ["Biaya Admin (5%)", rp(Math.round(price * 0.05))]] });
  return (<>
    <Head title={`Jual Akun ${game.name}`} sub="Isi data akun, tim kami akan memverifikasi sebelum dana dikirim" onBack={onBack} back="← Pilih game lain" />
    <div className="card" style={{ maxWidth: 560 }}>
      <label>Rank / Level</label><input placeholder={`Contoh: ${game.rank}`} value={f.rank} onChange={(e) => setF({ ...f, rank: e.target.value })} />
      <label>Detail akun (hero, skin, dll)</label><textarea rows="3" value={f.detail} onChange={(e) => setF({ ...f, detail: e.target.value })} />
      <label>Harga yang diinginkan (Rp)</label><input inputMode="numeric" placeholder="Contoh: 1500000" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} />
      <label>No. WhatsApp</label><input inputMode="tel" value={f.wa} onChange={(e) => setF({ ...f, wa: e.target.value })} />
      <button className="btn" disabled={!ok} onClick={next}>Lanjutkan</button>
    </div>
  </>);
}
