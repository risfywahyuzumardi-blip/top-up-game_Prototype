import { accounts, rp } from "../data.js";
import { Head } from "../components/Bits.jsx";
export default function BuyAccount({ game, onBack, onOrder }) {
  return (<>
    <Head title={`Beli Akun ${game.name}`} sub="Semua akun sudah diverifikasi" onBack={onBack} back="← Pilih game lain" />
    {accounts(game).map(([name, info, price]) => (
      <div className="card acc" key={name}>
        <div><b>{name}</b><div className="mut">{info}</div><div className="total" style={{ fontSize: 18, marginTop: 4 }}>{rp(price)}</div></div>
        <button className="btn" onClick={() => onOrder({ kind: "akun", title: `${name} ${game.name}`, price, rows: [["Game", game.name], ["Akun", name], ["Detail", info]] })}>Beli</button>
      </div>))}
  </>);
}
