import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowDown, ArrowRight, Award, ChevronRight, Clock3, Droplets,
  Factory, Leaf, MapPin, Menu, Milk, PackageCheck, Phone, ShieldCheck,
  ShoppingBasket, Sparkles, Truck, X,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import terroir from "@/assets/terroir.jpg";
import savoirfaire from "@/assets/savoirfaire.jpg";
import menthe from "@/assets/menthe.jpg";
import Produitslaitiers from "@/assets/Produits-laitiers.jpg";
import { Chatbot } from "@/components/Chatbot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "COMEPSA | Fromages de chèvre & produits laitiers – Settat" },
      { name: "description", content: "Découvrez COMEPSA, coopérative marocaine à Settat : fromage de chèvre, spécialité à la menthe et produits laitiers." },
      { property: "og:title", content: "COMEPSA — Le goût du lait, l'esprit du terroir" },
      { property: "og:description", content: "Fromage de chèvre et produits laitiers à Settat, Maroc." },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#f7f5ec" },
    ],
  }),
  component: Index,
});

const phone = "+212661234092";
const nav = [
  ["La coopérative", "#cooperative"],
  ["Nos produits", "#produits"],
  ["Notre savoir-faire", "#savoir-faire"],
  ["Professionnels", "#professionnels"],
  ["Contact", "#contact"],
];

function Index() {
  return (
    <div className="comepsa-site min-h-screen overflow-hidden">
      <Header />
      <main>
        <Hero />
        <IntroBand />
        <About />
        <Products />
        <Craft />
        <Story />
        <Professionals />
        <Trust />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
      <a className="back-top" href="#top" aria-label="Retour en haut"><ArrowDown size={17} /></a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header id="top" className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand" aria-label="COMEPSA accueil">
          <span className="brand-mark"><span>C</span><i /></span>
          <span className="brand-copy"><strong>COMEPSA</strong><small>LE GOÛT DU TERROIR</small></span>
        </a>
        <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label="Navigation principale">
          {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="mobile-contact" href="#formulaire" onClick={() => setOpen(false)}>Parlons de vos besoins <ArrowRight size={15} /></a>
        </nav>
        <a className="header-cta" href="#formulaire">Parlons de vos besoins <ArrowRight size={15} /></a>
        <button className="menu-toggle" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grain" />
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow-line"><span /> COOPÉRATIVE MAROCAINE · SETTAT</div>
          <h1>La simplicité<br />des bons <em>produits.</em></h1>
          <p className="hero-lead">Du lait, du savoir-faire et une touche de fraîcheur. Découvrez l'univers COMEPSA, autour du fromage de chèvre et des produits laitiers.</p>
          <div className="hero-actions">
            <a className="btn-primary" href="#produits">Explorer nos produits <ArrowRight size={17} /></a>
            <a className="text-link" href="#cooperative">Découvrir COMEPSA <ChevronRight size={16} /></a>
          </div>
          <div className="hero-note"><span className="note-icon"><Leaf size={17} /></span><span><b>Un ancrage local</b><small>Une coopérative implantée à Settat, au Maroc</small></span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame"><img src={hero} alt="Fromages frais de chèvre accompagnés de feuilles de menthe" fetchPriority="high" /></div>
          <div className="hero-image-shade" />
          <div className="floating-seal"><span>LE GOÛT</span><strong>AUTHENTIQUE</strong><small>DEPUIS 2006</small></div>
          <div className="floating-product"><span className="product-orbit"><span className="orbit-leaf">✳</span></span><div><small>À DÉCOUVRIR</small><b>Chèvre & menthe</b></div><ArrowUpRightIcon /> </div>
          <span className="hero-index">01 <i /> 04</span>
        </div>
      </div>
      <a className="scroll-cue" href="#cooperative"><span>FAITES DÉFILER</span><ArrowDown size={15} /></a>
      <div className="hero-side-label">SAVEURS · TERROIR · SAVOIR-FAIRE</div>
    </section>
  );
}
function ArrowUpRightIcon() { return <ArrowRight className="rotate-[-45deg]" size={17} />; }

function IntroBand() {
  return <section className="intro-band"><div className="intro-inner"><span>UNE COOPÉRATIVE</span><p>Le goût du lait, <em>l'esprit du terroir.</em></p><span>SETTAT · MAROC</span></div></section>;
}

function About() {
  return (
    <section id="cooperative" className="section about-section">
      <div className="section-grid about-grid">
        <div className="about-image-wrap"><img src={terroir} alt="Paysage agricole du terroir marocain" loading="lazy" /><div className="image-caption"><MapPin size={14} /> SETTAT, MAROC</div><div className="about-stamp"><span>ANCRÉE</span><b>AU<br />TERROIR</b><i>✳</i></div></div>
        <div className="about-copy">
          <div className="eyebrow-line"><span /> QUI SOMMES-NOUS ?</div>
          <h2>Une histoire de<br /><em>goût et de partage.</em></h2>
          <p className="section-lead">COMEPSA — Coopérative Meskinia pour Produits et Services Agricoles — est une structure marocaine basée dans la province de Settat.</p>
          <p>Depuis sa création en 2006, la coopérative est référencée dans le secteur des produits laitiers, avec une spécialité signalée autour du fromage de chèvre et de la menthe.</p>
          <a className="underlined-link" href="#savoir-faire">En savoir plus sur notre approche <ArrowRight size={16} /></a>
          <div className="about-facts"><div><strong>2006</strong><small>Année de création<br />référencée</small></div><div><strong>Settat</strong><small>Notre ancrage<br />au Maroc</small></div></div>
        </div>
      </div>
    </section>
  );
}

function Products() {
  const items = [
    { n: "01", img: menthe, title: "Fromage de chèvre à la menthe", category: "LA SIGNATURE", text: "La douceur du fromage de chèvre rencontre la fraîcheur aromatique de la menthe. Une association qui distingue l'univers COMEPSA.", color: "mint", icon: <Leaf size={18} /> },
    { n: "02", img: hero, title: "Fromage de chèvre", category: "LE FROMAGE", text: "Une spécialité laitière au caractère généreux, mise à l'honneur dans la présentation de la coopérative.", color: "cream", icon: <Milk size={18} /> },
    { n: "03", img: Produitslaitiers, title: "Beurre & produits laitiers", category: "LA GAMME LAITIÈRE", text: "Une présentation dédiée aux produits laitiers et au beurre, à ajuster selon les références réellement fabriquées et proposées.", color: "butter", icon: <Droplets size={18} /> },
  ];
  return (
    <section id="produits" className="section products-section">
      <div className="section-heading"><div><div className="eyebrow-line"><span /> NOS PRODUITS</div><h2>Des saveurs <em>qui ont du sens.</em></h2></div><p>Une sélection inspirée du lait et de ses déclinaisons, avec une place particulière pour le fromage de chèvre à la menthe.</p></div>
      <div className="products-grid">{items.map((p) => <article key={p.n} className={`product-card ${p.color}`}><div className={`product-photo ${p.img ? "" : "butter-photo"}`}>{p.img ? <img src={p.img} alt={p.title} loading="lazy" /> : <div className="butter-scene" aria-label="Illustration décorative de beurre"><div className="butter-block"><i>COMEPSA</i></div><span className="butter-leaf leaf-one">✳</span><span className="butter-leaf leaf-two">✳</span></div>}<span className="product-number">{p.n}</span><span className="product-icon">{p.icon}</span></div><div className="product-info"><span className="product-category">{p.category}</span><h3>{p.title}</h3><p>{p.text}</p><a href="#contact" aria-label={`Demander des informations sur ${p.title}`}>Demander des informations <ArrowRight size={15} /></a></div></article>)}</div>
      <p className="product-disclaimer">La disponibilité et les caractéristiques exactes de chaque référence sont à confirmer directement auprès de COMEPSA.</p>
    </section>
  );
}

function Craft() {
  const steps = [
    { icon: <Droplets />, title: "La matière première", text: "Le lait constitue le point de départ de la fabrication des produits laitiers." },
    { icon: <Factory />, title: "La transformation", text: "Les opérations de préparation et de transformation donnent naissance aux produits de la coopérative." },
    { icon: <PackageCheck />, title: "Le produit fini", text: "Le conditionnement et la présentation accompagnent la mise à disposition des produits." },
  ];
  return <section id="savoir-faire" className="craft-section"><div className="craft-decoration">✳</div><div className="craft-inner"><div className="craft-heading"><div className="eyebrow-line light"><span /> NOTRE SAVOIR-FAIRE</div><h2>Du lait à la table,<br /><em>le soin du détail.</em></h2><p>Une activité tournée vers la transformation laitière, au service de produits simples et gourmands.</p></div><div className="craft-steps">{steps.map((s, i) => <div className="craft-step" key={s.title}><div className="step-top"><span>0{i + 1}</span><div>{s.icon}</div></div><h3>{s.title}</h3><p>{s.text}</p></div>)}</div><div className="craft-bottom"><span>COMEPSA · SETTAT</span><span>LA QUALITÉ COMMENCE PAR L'ATTENTION</span></div></div></section>;
}

function Story() {
  return <section className="section story-section"><div className="story-image"><img src={savoirfaire} alt="Préparation artisanale de fromage" loading="lazy" /><div className="story-image-tag">LE GESTE & LA MATIÈRE</div></div><div className="story-copy"><div className="eyebrow-line"><span /> UNE IDENTITÉ LOCALE</div><h2>La richesse d'un<br /><em>savoir-faire laitier.</em></h2><p>Implantée dans la région de Settat, COMEPSA s'inscrit dans le paysage marocain de la transformation des produits laitiers.</p><p>La coopérative figure dans la liste ONSSA des établissements agréés pour le conditionnement, le traitement et la fabrication des produits laitiers. Cette référence officielle est un repère important pour mieux présenter son activité.</p><div className="official-note"><ShieldCheck size={22} /><span><b>Référence ONSSA</b><small>Agrément LPL.56.01.17 · statut maintenu dans la liste consultée au 31/03/2026</small></span></div></div></section>;
}

function Professionals() {
  const audiences = [{ icon: <ShoppingBasket />, title: "Épiceries & commerces" }, { icon: <Truck />, title: "Distributeurs" }, { icon: <Award />, title: "Hôtels & restauration" }];
  return <section id="professionnels" className="pro-section"><div className="pro-inner"><div><div className="eyebrow-line light"><span /> VOUS ÊTES UN PROFESSIONNEL ?</div><h2>Faisons grandir<br /><em>le goût ensemble.</em></h2><p>Vous souhaitez obtenir des informations sur les produits, les conditions de distribution ou un éventuel partenariat ? Échangeons directement.</p><a className="btn-light" href={`https://wa.me/${phone.replace("+", "")}`} target="_blank" rel="noreferrer">Contacter la coopérative <ArrowRight size={16} /></a></div><div className="pro-audiences">{audiences.map((a) => <div key={a.title}>{a.icon}<span>{a.title}</span><ArrowRight size={16} /></div>)}</div></div></section>;
}

function Trust() {
  return <section className="trust-strip"><div><Sparkles /><span><b>Une coopérative marocaine</b><small>Implantée à Settat</small></span></div><div><Clock3 /><span><b>Depuis 2006</b><small>Année de création référencée</small></span></div><div><ShieldCheck /><span><b>Référence ONSSA</b><small>Agrément laitier LPL.56.01.17</small></span></div></section>;
}

function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const val = (k: string) => String(data.get(k) ?? "").trim();
    const lines = [
      "Bonjour COMEPSA,",
      "",
      `Nom : ${val("nom")}`,
      `Téléphone : ${val("telephone")}`,
      val("email") ? `E-mail : ${val("email")}` : "",
      `Profil : ${val("profil")}`,
      "",
      val("message"),
    ].filter((l, i, arr) => l !== "" || arr[i - 1] !== "");
    window.open(
      `https://wa.me/${phone.replace("+", "")}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer",
    );
    form.reset();
    setSent(true);
  }

  return (
    <div id="formulaire" className="contact-form-card">
      <div className="contact-card-top"><span>FORMULAIRE DE CONTACT</span><span>COMEPSA</span></div>
      <h3>Parlons de vos besoins</h3>
      <p className="form-intro">Remplissez ce formulaire : votre message sera préparé et envoyé à l'équipe COMEPSA via WhatsApp.</p>
      <form className="contact-form" onSubmit={onSubmit} onChange={() => sent && setSent(false)}>
        <div className="form-row">
          <label><span>Nom complet *</span><input name="nom" type="text" autoComplete="name" required placeholder="Votre nom" /></label>
          <label><span>Téléphone *</span><input name="telephone" type="tel" autoComplete="tel" required placeholder="+212 6 00 00 00 00" /></label>
        </div>
        <div className="form-row">
          <label><span>E-mail</span><input name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" /></label>
          <label>
            <span>Vous êtes</span>
            <select name="profil" defaultValue="Particulier">
              <option>Particulier</option>
              <option>Épicerie / commerce</option>
              <option>Distributeur</option>
              <option>Hôtel / restauration</option>
              <option>Autre</option>
            </select>
          </label>
        </div>
        <label><span>Votre message *</span><textarea name="message" rows={5} required placeholder="Décrivez votre demande : produits, quantités, partenariat…" /></label>
        <button type="submit" className="btn-primary form-submit">Envoyer ma demande <ArrowRight size={16} /></button>
        {sent && <p className="form-success" role="status">Merci ! WhatsApp s'est ouvert avec votre message : il vous suffit de l'envoyer.</p>}
        <small className="contact-footnote">Réponse selon disponibilité de l'équipe. Vous préférez appeler ? +212 661 234 092</small>
      </form>
    </div>
  );
}

function Contact() {
  return <section id="contact" className="section contact-section"><div className="contact-copy"><div className="eyebrow-line"><span /> CONTACT</div><h2>Parlons de<br /><em>vos projets.</em></h2><p>Pour toute demande d'information sur les produits ou pour une prise de contact professionnelle, écrivez-nous via le formulaire ou appelez l'équipe COMEPSA.</p><a className="phone-link" href={`tel:${phone}`}><span><Phone size={19} /></span><div><small>APPELEZ-NOUS</small><b>+212 661 234 092</b></div><ArrowRight size={17} /></a><div className="contact-address"><MapPin size={18} /><span><b>Settat, Maroc</b><small>Boulevard Mohammed V, 26000 Settat (adresse référencée dans un annuaire professionnel)</small></span></div></div><ContactForm /></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a href="#top" className="brand brand-footer"><span className="brand-mark"><span>C</span><i /></span><span className="brand-copy"><strong>COMEPSA</strong><small>LE GOÛT DU TERROIR</small></span></a><p>Coopérative Meskinia pour Produits et Services Agricoles. Produits laitiers et fromage de chèvre à Settat, Maroc.</p></div><div><b>Navigation</b>{nav.map(([l, h]) => <a key={h} href={h}>{l}</a>)}</div><div><b>Contact</b><a href={`tel:${phone}`}>+212 661 234 092</a><span>Settat, Maroc</span><a href="#formulaire">Nous contacter <ArrowRight size={13} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} COMEPSA. Tous droits réservés.</span><span>COOPÉRATIVE MAROCAINE · SETTAT</span><a href="#top">Retour en haut ↑</a></div></footer>;
}
