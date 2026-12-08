import { useState } from "react";
import { jokiPkgs, rp } from "../data.js";
import { Head } from "../components/Bits.jsx";
export default function Joki({ game, onBack, onOrder }) {
  const [f, setF] = useState({ uid: "", srv: "", note: "", sel: null });
  const ok = f.uid.trim().length >= 3 && f.sel !== null;
  const next = () => { const p = jokiPkgs[f.sel]; onOrder({ kind: "joki", title: `Joki ${p[0]} – ${game.name}`, price: p[2],
    rows: [["Game", game.name], ["Akun", f.uid + (game.srv && f.srv ? ` (${f.srv})` : "")], ["Paket", p[0]], ["Estimasi", p[1]]] }); };
  return (<>
    <Head title={`Joki ${game.name}`} onBack={onBack} back="← Pilih game lain" />
    <div className="two">
      <div className="card"><b>1. Data akun</b><br /><br />
        <label>User ID / Username</label><input value={f.uid} onChange={(e) => setF({ ...f, uid: e.target.value })} />
        {game.srv && <><label>Server</label><input value={f.srv} onChange={(e) => setF({ ...f, srv: e.target.value })} /></>}
        <label>Catatan untuk joki (opsional)</label><textarea rows="3" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      </div>
      <div>
        <div className="card"><b>2. Pilih paket joki</b><br /><br />
          <div className="dgrid">{jokiPkgs.map((p, k) => (
            <div key={k} className={"dia " + (f.sel === k ? "on" : "")} onClick={() => setF({ ...f, sel: k })}>🎮 <b>{p[0]}</b><small>{p[1]} · {rp(p[2])}</small></div>))}
          </div>
        </div>
        <button className="btn" disabled={!ok} onClick={next}>Lanjutkan</button>
      </div>
    </div>
  </>);
}
