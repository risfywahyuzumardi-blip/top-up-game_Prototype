import { games } from "../data.js";
import { Cover, Head } from "../components/Bits.jsx";
const T = { topup:["Top Up","Pilih game yang ingin di-top up"], akun:["Beli Akun","Pilih game untuk melihat akun yang dijual"], joki:["Joki","Pilih game untuk jasa joki"], jual:["Jual Akun","Pilih game akun yang ingin Anda jual"] };
export default function GamePicker({ service, onPick, onBack }) {
  return (<>
    <Head title={T[service][0]} sub={T[service][1]} onBack={onBack} back="← Kembali ke Beranda" />
    <div className="ggrid">{games.map((g) => (
      <div className="gcard" key={g.id} onClick={() => onPick(g)}>
        <Cover src={`${import.meta.env.BASE_URL}images/games/${g.id}.jpg`} name={g.name} color={g.color} />
        <div className="nm">{g.name}</div>
      </div>))}
    </div>
  </>);
}