import { useState } from "react";
// Menampilkan gambar dari /public. Jika file belum ada, tampil placeholder otomatis.
export function Cover({ src, name, color = "#333", emoji }) {
  const [err, setErr] = useState(false);
  if (err) return <div className="cover ph" style={{ background: `linear-gradient(135deg,${color},#000)`, fontSize: emoji ? 48 : 18 }}>{emoji || name}</div>;
  return <img className="cover" src={src} alt={name} onError={() => setErr(true)} />;
}
export function Head({ title, sub, onBack, back = "← Kembali" }) {
  return <div className="head"><button className="link" onClick={onBack}>{back}</button><h1>{title}</h1>{sub && <div className="mut">{sub}</div>}</div>;
}
