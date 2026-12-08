import { useState } from "react";
import { games, rewardsFor, pointRules } from "../data.js";
import { Head } from "../components/Bits.jsx";
export default function Rewards({ points, onClaim, onBack }) {
  const [g, setG] = useState(games[0]);
  const [sel, setSel] = useState(null);
  const [f, setF] = useState({ uid: "", srv: "" });
  const ok = f.uid.trim().length >= 5 && (!g.srv || f.srv.trim().length >= 3);
  const claim = () => { onClaim({ game: g, reward: sel, uid: f.uid + (g.srv ? ` / ${f.srv}` : "") }); setSel(null); };
  return (<>
    <Head title="Claim Reward" sub="Tukar poin dari top up dengan hadiah gratis" onBack={onBack} back="← Kembali ke Beranda" />
    <div className="card pts">
      <div><div className="mut">Poin Anda</div><div className="total" style={{ fontSize: 34 }}>⭐ {points}</div></div>
      <div><div className="mut" style={{ marginBottom: 4 }}>Cara dapat poin (setiap top up berhasil)</div>
        {pointRules.map(([a, b]) => <div key={a} style={{ fontSize: 13 }}>• {a}: <b>{b}</b></div>)}</div>
    </div>
    <p className="mut">Pilih game hadiah</p>
    <div className="chips">{games.map((x) => <button key={x.id} className={"chip " + (x.id === g.id ? "on" : "")} onClick={() => { setG(x); setSel(null); }}>{x.name}</button>)}</div>
    <div className="dgrid" style={{ marginTop: 16 }}>{rewardsFor(g.id).map((r, k) => {
      const can = points >= r.cost;
      return (<div key={k} className={"dia " + (can ? "" : "off")} style={{ cursor: "default" }}>
        🎁 <b>{r.amt} {g.unit}</b><small>{r.cost} poin</small>
        <button className="btn" disabled={!can} onClick={() => setSel(r)}>{can ? "Tukar" : "Poin kurang"}</button>
      </div>);
    })}</div>
    {sel && (
      <div className="modal"><div className="sheet">
        <b style={{ fontSize: 18 }}>Tukar Hadiah</b>
        <div style={{ margin: "8px 0 12px" }}>
          <div className="row"><span>Hadiah</span><b>{sel.amt} {g.unit} – {g.name}</b></div>
          <div className="row"><span>Harga</span><b className="total">{sel.cost} poin</b></div>
          <div className="row"><span>Sisa poin</span><b>{points - sel.cost}</b></div>
        </div>
        <label>User ID</label><input inputMode="numeric" value={f.uid} onChange={(e) => setF({ ...f, uid: e.target.value })} />
        {g.srv && <><label>Server</label><input inputMode="numeric" value={f.srv} onChange={(e) => setF({ ...f, srv: e.target.value })} /></>}
        <button className="btn" disabled={!ok} onClick={claim}>Tukar Sekarang</button>
        <button className="btn alt" onClick={() => setSel(null)}>Batalkan</button>
      </div></div>)}
  </>);
}