import { useState, useEffect } from "react";
import { menus, slides, pays, stepsFor, rp, INITIAL_POINTS } from "./data.js";
import Confirm from "./components/Confirm.jsx";
import GamePicker from "./pages/GamePicker.jsx";
import TopUp from "./pages/TopUp.jsx";
import BuyAccount from "./pages/BuyAccount.jsx";
import Joki from "./pages/Joki.jsx";
import SellAccount from "./pages/SellAccount.jsx";
import Shop from "./pages/Shop.jsx";
import Rewards from "./pages/Rewards.jsx";

function QR({ seed }) {
  const n = 25, cs = [[0,0],[n-7,0],[0,n-7]];
  let r = seed;
  const rnd = () => (r = (r * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const cells = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let on, f = false;
    for (const [cx, cy] of cs) {
      const px = x - cx, py = y - cy;
      if (px >= 0 && px < 7 && py >= 0 && py < 7) { f = true; on = px === 0 || px === 6 || py === 0 || py === 6 || (px >= 2 && px <= 4 && py >= 2 && py <= 4); }
    }
    if (!f) on = rnd() > 0.5;
    if (on) cells.push(<rect key={x + "-" + y} x={x} y={y} width="1" height="1" />);
  }
  return <svg className="qr" viewBox="0 0 25 25" shapeRendering="crispEdges" fill="#000">{cells}</svg>;
}

function Home({ onOpen }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % slides.length), 3000); return () => clearInterval(t); }, []);
  const s = slides[i];
  return (<>
    <div className="banner" style={{ background: `linear-gradient(135deg,${s[2]},#000)` }}><h2>{s[0]}</h2><p>{s[1]}</p></div>
    <div className="dots">{slides.map((_, k) => <i key={k} className={k === i ? "on" : ""} />)}</div>
    <h1>Pilih Layanan</h1>
    <div className="grid">{menus.map((m) => <div key={m[2]} className="menu" onClick={() => onOpen(m[2])}><span>{m[0]}</span>{m[1]}</div>)}</div>
  </>);
}

function Pay({ o, onPaid, onHist }) {
  const isQ = o.pay === "QRIS", isVA = o.pay.includes("Virtual");
  return (<>
    <h1>Pembayaran</h1>
    <div className="two" style={{ gridTemplateColumns: "1fr 1fr" }}>
      <div className="card"><b>Detail Pesanan</b>
        <div style={{ marginTop: 8 }}>
          <div className="row"><span>No. Transaksi</span><b>{o.id}</b></div>
          {o.rows.map(([a, b]) => <div className="row" key={a}><span>{a}</span><b>{b}</b></div>)}
          <div className="row"><span>Metode</span><b>{o.pay}</b></div>
          <div className="row"><span>Total</span><b className="total">{rp(o.price)}</b></div>
        </div>
      </div>
      <div>
        <div className="card">
          {isQ && <><p className="mut center">Scan QRIS dengan aplikasi e-wallet atau mobile banking</p><QR seed={+o.id.slice(3)} /><p className="center mut">(QR contoh, bukan QR asli)</p></>}
          {isVA && <><p className="mut center">Transfer ke Virtual Account</p><p className="center total" style={{ letterSpacing: 2 }}>80777 {o.id.slice(3)}</p></>}
          {!isQ && !isVA && <><p className="mut center">Buka aplikasi {o.pay}, lalu konfirmasi pembayaran ke nomor</p><p className="center total">0812-3456-7890</p></>}
        </div>
        <button className="btn" onClick={onPaid}>Saya Sudah Bayar (simulasi)</button>
        <button className="btn alt" onClick={onHist}>Lihat Riwayat</button>
      </div>
    </div>
  </>);
}

function History({ orders, onPay, onRate, onHome }) {
  if (!orders.length) return (<><h1>Riwayat Transaksi</h1>
    <div className="card center mut" style={{ padding: 50 }}>Belum ada transaksi.<br /><br /><button className="btn" style={{ maxWidth: 240 }} onClick={onHome}>Mulai Belanja</button></div></>);
  return (<><h1>Riwayat Transaksi</h1>
    <div className="hgrid">{orders.map((o) => { const st = stepsFor(o.kind); return (
      <div className="card" key={o.id}>
        <div className="row"><b>{o.id}</b><span className={"badge " + (o.step === 2 ? "ok" : "")}>{st[o.step]}</span></div>
        <div className="row"><span>{o.title}</span><b>{o.kind === "reward" ? `-${o.cost} Poin` : rp(o.price)}</b></div>
        <div className="row"><span>{o.kind === "jual" ? "Pencairan ke" : o.kind === "reward" ? "Metode" : "Bayar via"}</span><span>{o.pay}</span></div>
        {o.kind === "topup" && <div className="row"><span>Poin didapat</span><b>+{o.points} poin</b></div>}
        <div className="steps">{st.map((s, k) => <div key={k} className={"step " + (k <= o.step ? "done" : "")}><i>{k <= o.step ? "✓" : ""}</i>{s}</div>)}</div>
        {o.step === 0 && o.kind !== "jual" && o.kind !== "reward" && <button className="btn" onClick={() => onPay(o)}>Bayar Sekarang</button>}
        {o.step === 2 && <><p className="mut" style={{ margin: "6px 0 2px" }}>Berikan ulasan</p>
          <div className="stars">{[1,2,3,4,5].map((n) => <span key={n} className={n <= o.rate ? "on" : ""} onClick={() => onRate(o.id, n)}>★</span>)}</div></>}
      </div>); })}
    </div></>);
}

export default function App() {
  const [scr, setScr] = useState("home");      // home | games | service | shop | pay | hist
  const [service, setService] = useState(null); // topup | akun | joki | jual | figure | parts
  const [game, setGame] = useState(null);
  const [draft, setDraft] = useState(null);
  const [orders, setOrders] = useState([]);
  const [cur, setCur] = useState(null);
  const [points, setPoints] = useState(INITIAL_POINTS);

  const go = (s) => { setScr(s); setDraft(null); window.scrollTo(0, 0); };
  const patch = (id, d) => setOrders((os) => os.map((o) => (o.id === id ? { ...o, ...d } : o)));
  const open = (key) => { if (key === "reward") { go("rewards"); return; } setService(key); go(key === "figure" || key === "parts" ? "shop" : "games"); };

  const buy = (method) => {
    const o = { id: "TRX" + Date.now().toString().slice(-8), ...draft, pay: method, step: 0, rate: 0 };
    setOrders((os) => [o, ...os]); setCur(o.id);
    if (o.kind === "jual") { go("hist"); setTimeout(() => patch(o.id, { step: 1 }), 1500); setTimeout(() => patch(o.id, { step: 2 }), 3500); }
    else go("pay");
  };
  const paid = () => { const id = cur; const pts = orders.find((o) => o.id === id)?.points || 0; patch(id, { step: 1 }); go("hist"); setTimeout(() => { patch(id, { step: 2 }); if (pts) setPoints((p) => p + pts); }, 2000); };
  const claim = ({ game: g, reward, uid }) => {
    const o = { id: "RWD" + Date.now().toString().slice(-8), kind: "reward", title: `Hadiah ${reward.amt} ${g.unit} – ${g.name} (${uid})`, rows: [], price: 0, cost: reward.cost, pay: "Tukar Poin", step: 0, rate: 0 };
    setPoints((p) => p - reward.cost); setOrders((os) => [o, ...os]); go("hist");
    setTimeout(() => patch(o.id, { step: 1 }), 1500); setTimeout(() => patch(o.id, { step: 2 }), 3500);
  };
  const curOrder = orders.find((o) => o.id === cur);
  const sp = { game, onBack: () => go("games"), onOrder: setDraft };
  const inHome = ["home", "games", "service", "shop"].includes(scr);

  return (<>
    <div className="top"><div>
      <span className="logo" onClick={() => go("home")}>💎 TopUpGame</span>
      <a className={inHome ? "on" : ""} onClick={() => go("home")}>Beranda</a>
      <a className={scr === "rewards" ? "on" : ""} onClick={() => go("rewards")}>🎁 Claim Reward <span className="badge">⭐ {points}</span></a>
      <a className={scr === "hist" || scr === "pay" ? "on" : ""} onClick={() => go("hist")}>Riwayat Transaksi</a>
    </div></div>
    <main>
      {scr === "home" && <Home onOpen={open} />}
      {scr === "games" && <GamePicker service={service} onBack={() => go("home")} onPick={(g) => { setGame(g); go("service"); }} />}
      {scr === "service" && service === "topup" && <TopUp {...sp} />}
      {scr === "service" && service === "akun" && <BuyAccount {...sp} />}
      {scr === "service" && service === "joki" && <Joki {...sp} />}
      {scr === "service" && service === "jual" && <SellAccount {...sp} />}
      {scr === "shop" && <Shop cat={service} onBack={() => go("home")} onOrder={setDraft} />}
      {scr === "rewards" && <Rewards points={points} onBack={() => go("home")} onClaim={claim} />}
      {scr === "pay" && curOrder && <Pay o={curOrder} onPaid={paid} onHist={() => go("hist")} />}
      {scr === "hist" && <History orders={orders} onPay={(o) => { setCur(o.id); go("pay"); }} onRate={(id, n) => patch(id, { rate: n })} onHome={() => go("home")} />}
    </main>
    {draft && <Confirm draft={draft} onBuy={buy} onClose={() => setDraft(null)} />}
  </>);
}