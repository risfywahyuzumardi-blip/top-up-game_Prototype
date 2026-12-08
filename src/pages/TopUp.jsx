import { useState } from "react";
import { packs, rp, pointsFor } from "../data.js";
import { Head } from "../components/Bits.jsx";
export default function TopUp({ game, onBack, onOrder }) {
  const [f, setF] = useState({ uid: "", srv: "", sel: null });
  const list = packs(game.id);
  const ok = f.uid.trim().length >= 5 && (!game.srv || f.srv.trim().length >= 3) && f.sel !== null;
  const next = () => { const it = list[f.sel]; onOrder({ kind: "topup", title: `${it[0]} ${game.unit} – ${game.name}`, price: it[1], points: pointsFor(it[1]),
    rows: [["Game", game.name], ["Nama Akun", "Player_" + f.uid.trim().slice(-4)], ["ID", f.uid + (game.srv ? ` (${f.srv})` : "")], ["Produk", `${it[0]} ${game.unit}`], ["Poin Didapat", `+${pointsFor(it[1])} poin`]] }); };
  return (<>
    <Head title={`Top Up ${game.name}`} onBack={onBack} back="← Pilih game lain" />
    <div className="two">
      <div className="card"><b>1. Masukkan data akun</b><br /><br />
        <label>User ID</label><input inputMode="numeric" placeholder="Contoh: 12345678" value={f.uid} onChange={(e) => setF({ ...f, uid: e.target.value })} />
        {game.srv && <><label>Server</label><input inputMode="numeric" placeholder="Contoh: 2001" value={f.srv} onChange={(e) => setF({ ...f, srv: e.target.value })} /></>}
      </div>
      <div>
        <div className="card"><b>2. Pilih nominal {game.unit}</b><br /><br />
          <div className="dgrid">{list.map((x, k) => (
            <div key={k} className={"dia " + (f.sel === k ? "on" : "")} onClick={() => setF({ ...f, sel: k })}>💎 <b>{x[0]} {game.unit}</b><small>{rp(x[1])}</small><small className="pt">⭐ +{pointsFor(x[1])} poin</small></div>))}
          </div>
        </div>
        <button className="btn" disabled={!ok} onClick={next}>Lanjutkan</button>
      </div>
    </div>
  </>);
}