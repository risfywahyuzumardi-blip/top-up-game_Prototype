import { useState } from "react";
import { pays, payouts, rp } from "../data.js";
export default function Confirm({ draft, onBuy, onClose }) {
  const sell = draft.kind === "jual";
  const list = sell ? payouts : pays;
  const [m, setM] = useState(list[0][0]);
  return (
    <div className="modal"><div className="sheet">
      <b style={{ fontSize: 18 }}>{sell ? "Konfirmasi Penjualan" : "Konfirmasi Pesanan"}</b>
      <div style={{ marginTop: 8 }}>
        {draft.rows.map(([a, b]) => <div className="row" key={a}><span>{a}</span><b>{b}</b></div>)}
        <div className="row"><span>{sell ? "Estimasi Dana" : "Total"}</span><b className="total">{rp(draft.price)}</b></div>
      </div>
      <p className="mut" style={{ margin: "12px 0 6px" }}>{sell ? "Pencairan Dana ke" : "Metode Pembayaran"}</p>
      {list.map((p) => <div key={p[0]} className={"pay " + (m === p[0] ? "on" : "")} onClick={() => setM(p[0])}><span>{p[1]}</span>{p[0]}</div>)}
      <button className="btn" onClick={() => onBuy(m)}>{sell ? "Ajukan Penjualan" : "Beli Sekarang"}</button>
      <button className="btn alt" onClick={onClose}>Batalkan</button>
    </div></div>
  );
}
