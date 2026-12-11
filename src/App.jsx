import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Menu } from "lucide-react";

const drinks = [
  { name: "Kopi Susu Kenalan", tag: "HOUSE FAVORITE", price: "Rp 22K", note: "Espresso yang bold bertemu susu creamy dan sentuhan gula aren. Teman paling pas untuk memulai obrolan.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1800&q=90", color: "#a86d43" },
  { name: "Caramel Latte", tag: "SWEET & SMOOTH", price: "Rp 26K", note: "Perpaduan espresso, steamed milk, dan karamel lembut dengan rasa manis yang seimbang.", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=1800&q=90", color: "#b88b65" },
  { name: "Americano", tag: "BOLD & SIMPLE", price: "Rp 18K", note: "Espresso dan air, tanpa banyak basa-basi. Bersih, ringan, dan tetap berkarakter.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1800&q=90", color: "#6f4936" },
  { name: "Cappuccino", tag: "CLASSIC COMFORT", price: "Rp 24K", note: "Espresso dengan steamed milk dan foam tebal yang halus. Klasik yang selalu punya cerita.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1800&q=90", color: "#c39b79" },
  { name: "手 Brew / Manual Brew", tag: "SLOW MOMENT", price: "Rp 28K", note: "Seduhan manual dengan karakter biji pilihan. Nikmati perlahan, temukan rasa yang berbeda.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=90", color: "#8b6047" }
];

export default function App() {
  const [active, setActive] = useState(0);
  const drink = drinks[active];
  const change = (step) => setActive((active + step + drinks.length) % drinks.length);

  return <main>
    <nav className="nav">
      <a className="brand" href="#home"><span className="brand-mark">K</span><span>KOPI<br/>KENALAN</span></a>
      <div className="nav-links"><a href="#menu">MENU</a><a href="#story">CERITA KAMI</a><a href="#visit">KUNJUNGI</a></div>
      <a className="nav-cta" href="https://wa.me/?text=Halo%20Kopi%20Kenalan%2C%20saya%20ingin%20bertanya." target="_blank" rel="noreferrer">SAPA KAMI <ArrowUpRight size={15}/></a>
      <button className="mobile-menu" aria-label="Menu"><Menu/></button>
    </nav>

    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span/> GOOD COFFEE, GOOD COMPANY</p>
        <h1>KOPI ENAK,<br/><em>BIKIN</em><br/>KENALAN<span className="dot">.</span></h1>
        <div className="hero-bottom">
          <p>Setiap cangkir punya cerita.<br/>Setiap tegukan membuka percakapan.</p>
          <a href="#menu" className="round-link"><ArrowDown size={19}/></a>
        </div>
      </div>
      <div className="hero-photo">
        <img src={drink.image} alt={drink.name}/>
        <div className="photo-label"><span>01 — 05</span><span>BREWED FOR CONNECTION</span></div>
        <div className="vertical-note">A LITTLE PAUSE, A BETTER DAY</div>
      </div>
      <div className="hero-side">EST. FOR GOOD CONVERSATIONS · INDONESIA</div>
    </section>

    <section className="menu-section" id="menu">
      <div className="section-head"><div><p className="eyebrow">THE DAILY GOODNESS</p><h2>Temukan <em>favoritmu.</em></h2></div><p className="section-note">Dibuat dengan hati, disajikan<br/>untuk menemani harimu.</p></div>
      <div className="slider">
        <div className="slider-image"><img key={drink.image} src={drink.image} alt={drink.name}/><span className="image-index">0{active+1} / 0{drinks.length}</span></div>
        <div className="drink-info">
          <p className="eyebrow">{drink.tag}</p><h3>{drink.name}</h3><p className="drink-note">{drink.note}</p>
          <div className="price-row"><span>{drink.price}</span><a href="https://wa.me/?text=Halo%20Kopi%20Kenalan%2C%20saya%20ingin%20pesan." target="_blank" rel="noreferrer">PESAN SEKARANG <ArrowUpRight size={16}/></a></div>
          <div className="slider-controls"><div className="dots">{drinks.map((d,i)=><button key={d.name} aria-label={`Pilih ${d.name}`} className={i===active?"selected":""} onClick={()=>setActive(i)}/>)}</div><div className="arrows"><button onClick={()=>change(-1)} aria-label="Sebelumnya"><ArrowLeft/></button><button onClick={()=>change(1)} aria-label="Berikutnya"><ArrowRight/></button></div></div>
        </div>
      </div>
      <div className="drink-strip">{drinks.map((d,i)=><button key={d.name} className={i===active?"active":""} onClick={()=>setActive(i)}><span>0{i+1}</span>{d.name}</button>)}</div>
    </section>

    <section className="story" id="story">
      <div className="story-image"><img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85" alt="Suasana kedai kopi yang hangat"/></div>
      <div className="story-copy"><p className="eyebrow">MORE THAN A CUP</p><h2>Ruang kecil untuk<br/><em>cerita yang besar.</em></h2><p>Kami percaya kopi terasa lebih nikmat saat dinikmati bersama. Datang untuk secangkir kopi, pulang membawa cerita dan mungkin kenalan baru.</p><a href="#visit" className="text-link">KENALI KAMI <ArrowUpRight size={16}/></a></div>
    </section>

    <section className="visit" id="visit"><p className="eyebrow">YOUR NEXT COFFEE BREAK</p><h2>Yuk, <em>kenalan.</em></h2><p>Mampir sebentar. Siapa tahu jadi cerita panjang.</p><a href="https://wa.me/?text=Halo%20Kopi%20Kenalan%2C%20boleh%20minta%20info%20lokasi%20kedai%3F" target="_blank" rel="noreferrer" className="visit-button">HUBUNGI KAMI <ArrowUpRight size={17}/></a></section>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark">K</span><span>KOPI<br/>KENALAN</span></a><span>© 2026 KOPI KENALAN. BREWED WITH HEART.</span><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><span className="instagram-mark" aria-hidden="true">◎</span></a></footer>
  </main>;
}
