import { figures, parts, rp } from "../data.js";
import { Cover, Head } from "../components/Bits.jsx";
export default function Shop({ cat, onBack, onOrder }) {
  const list = cat === "figure" ? figures : parts;
  const title = cat === "figure" ? "Artikel Figure" : "Gaming Parts";
  return (<>
    <Head title={title} onBack={onBack} back="← Kembali ke Beranda" />
    <div className="ggrid sq">{list.map((p) => (
      <div className="gcard" key={p.id}>
        <Cover src={`${import.meta.env.BASE_URL}images/products/${p.id}.jpg`} name={p.name} emoji={p.emoji} color="#555" />
        <div className="nm">{p.name}</div><div className="total" style={{ fontSize: 16 }}>{rp(p.price)}</div>
        <button className="btn" onClick={() => onOrder({ kind: "shop", title: p.name, price: p.price, rows: [["Kategori", title], ["Produk", p.name], ["Jumlah", "1"]] })}>Beli</button>
      </div>))}
    </div>
  </>);
}