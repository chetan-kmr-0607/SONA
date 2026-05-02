/* ============================================================
   Sona Printing Solutions — v2 components
   Bold + simple. Pure B&W + single accent.
   ============================================================ */

const { useState, useEffect, useRef } = React;

// -------------------------------------------------------------
// Constants
// -------------------------------------------------------------
const SECTIONS = [
  { id: "home",      label: "Home" },
  { id: "services",  label: "Services" },
  { id: "machines",  label: "Machines" },
  { id: "partners",  label: "Partners" },
  { id: "stories",   label: "Stories" },
  { id: "contact",   label: "Contact" },
];

const CONTACT = {
  addr1: "27, 9th cross Road",
  addr2: "Mahalakshmi Layout, Bengaluru",
  addr3: "Karnataka 560086, India",
  phone: "+91 00000 00000",
  email: "hello@sonaprinting.in",
  hours: "Mon — Sat · 09:30 — 19:00",
  waLink: "https://wa.me/910000000000",
  mapsLink: "https://share.google/W6TEhW5oKjEvou4Hj",
  mapEmbed: "https://www.google.com/maps?q=Mahalakshmi+Layout,+Bengaluru,+Karnataka+560086&output=embed",
};

const SERVICES = [
  { title: "Offset Printing",       desc: "High-volume sheetfed offset for catalogues, books, brochures and stationery." },
  { title: "Digital Printing",      desc: "Short-run, on-demand colour for proofs, variable data and quick turnarounds." },
  { title: "Foil & Spot UV",        desc: "Hot foil, cold foil and raised UV finishes that bring premium covers and packaging to life." },
  { title: "Screen Printing",       desc: "Apparel, signage and substrate-agnostic screen jobs for large-area solid colour." },
  { title: "Large Format",          desc: "Posters, hoardings, banners and flex up to wide-format rolls — indoor and outdoor." },
  { title: "Signage & Displays",    desc: "Acrylic, ACP, vinyl and lit signage for retail, offices and exhibitions." },
  { title: "Binding & Finishing",   desc: "Perfect, saddle, wire-o, case binding plus laminate, emboss, deboss and die-cut." },
  { title: "Packaging",             desc: "Mono-cartons, rigid boxes, corrugated and luxe packaging engineered to ship." },
  { title: "Branding & Interiors",  desc: "Wall graphics, frosting, wayfinding and brand environments for offices and stores." },
  { title: "Exhibition Stalls",     desc: "Modular and custom-built stall design, fabrication and on-ground execution." },
  { title: "Promotional Items",     desc: "Branded merch, gifting, t-shirts, mugs, totes — sourced and printed in-house." },
  { title: "Cards & Stationery",    desc: "Business cards, letterheads, envelopes, invites — the daily essentials, done well." },
];

const MACHINES = [
  { name: "Heidelberg Speedmaster CD 102",       cat: "Sheetfed Offset" },
  { name: "Heidelberg GTO 52",                   cat: "Compact Offset" },
  { name: "Polar 115 Cutting Line",              cat: "Cutting" },
  { name: "Bobst Die-Cutting & Creasing",        cat: "Die / Crease" },
  { name: "Stahl Folder",                        cat: "Folding" },
  { name: "HP Latex 365",                        cat: "Large Format" },
  { name: "Casing-In Line",                      cat: "Hardcover Binding" },
  { name: "Foiling & Embossing Press",           cat: "Special Finishes" },
  { name: "Konica Minolta C12000",               cat: "Digital Press" },
];

const SUPPLIERS = [
  { name: "Sappi",                meta: "Coated Stocks" },
  { name: "ITC Paperboards",      meta: "Boards" },
  { name: "Mondi",                meta: "Specialty Paper" },
  { name: "Sun Chemical",         meta: "Inks" },
  { name: "DIC Inks",             meta: "Process Inks" },
  { name: "Kurz",                 meta: "Foils" },
  { name: "Heidelberg",           meta: "Press OEM" },
  { name: "Bobst",                meta: "Finishing OEM" },
  { name: "Konica Minolta",       meta: "Digital Press" },
  { name: "HP Indigo / Latex",    meta: "Digital + LF" },
];

const CLIENTS = [
  { name: "Marigold Foods",         meta: "FMCG" },
  { name: "North Star Apparel",     meta: "Fashion" },
  { name: "Indus Coffee Co.",       meta: "F&B" },
  { name: "Aravali Press",          meta: "Publishing" },
  { name: "Lumen Hotels",           meta: "Hospitality" },
  { name: "Sapphire Realty",        meta: "Real Estate" },
  { name: "Vivid Pharma",           meta: "Pharma" },
  { name: "Blue Lotus Schools",     meta: "Education" },
  { name: "Nilgiri Tea Estates",    meta: "F&B" },
  { name: "Karnataka Tourism",      meta: "Government" },
];

const STORIES = [
  {
    metric: "12,000",
    metricLabel: "units in 9 days",
    quote: "Sona delivered our entire packaging launch — colour-matched, die-cut, shipped — in nine days flat. They quietly saved our Q4.",
    name: "Anika Rao",
    role: "Brand Lead, Marigold Foods",
  },
  {
    metric: "3 yrs",
    metricLabel: "zero reprints",
    quote: "We've moved every annual report, every coffee-table book and every prospectus to Sona. Three years in, not a single reprint.",
    name: "Vikram Shah",
    role: "Publisher, Aravali Press",
  },
  {
    metric: "48 hrs",
    metricLabel: "from brief to delivery",
    quote: "The Konica + their finishing line means we go from approved artwork to 5,000 boxes in two days. Nothing else in Bengaluru comes close.",
    name: "Priya Menon",
    role: "Founder, Indus Coffee Co.",
  },
  {
    metric: "ΔE < 2",
    metricLabel: "across 14 SKUs",
    quote: "Spot colours hold across cartons, labels and POS. They run a tight colour-managed shop — that's rarer than it should be.",
    name: "Rahul Iyer",
    role: "Creative Director, Lumen Hotels",
  },
];

// -------------------------------------------------------------
// Reveal-on-scroll hook
// -------------------------------------------------------------
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// -------------------------------------------------------------
// Active section tracker
// -------------------------------------------------------------
function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 120;
      let cur = "home";
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= y) cur = s.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

// -------------------------------------------------------------
// Arrow icon
// -------------------------------------------------------------
const Arrow = ({ size = 14 }) => (
  <svg className="arrow" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
);

const WaIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.413c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
  </svg>
);

// -------------------------------------------------------------
// Nav
// -------------------------------------------------------------
function Nav({ onMenu }) {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="nav-inner">
        <a href="#home" className="brand" aria-label="Sona Printing Solutions">
          <span className="brand-mark"><img src="assets/sona-logo.jpg" alt="Sona Printing Solutions" /></span>
          <span className="brand-text">
            <span className="brand-name">Sona Printing Solutions</span>
            <span className="brand-tag">Bengaluru · Est. 1995</span>
          </span>
        </a>
        <div className="nav-links">
          {SECTIONS.filter((s) => s.id !== "home").map((s) => (
            <a key={s.id} href={"#" + s.id} className={"nav-link" + (active === s.id ? " active" : "")}>
              {s.label}
            </a>
          ))}
        </div>
        <div style={{display: "flex", alignItems: "center", gap: 12}}>
          <a href={CONTACT.waLink} target="_blank" rel="noreferrer" className="nav-cta">
            Get a quote <Arrow />
          </a>
          <button className="menu-btn" onClick={onMenu} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

function MobileMenu({ open, onClose }) {
  return (
    <div className={"mobile-menu" + (open ? " open" : "")}>
      <div className="mobile-menu-head">
        <span className="brand">
          <span className="brand-mark"><img src="assets/sona-logo.jpg" alt="Sona Printing Solutions" /></span>
          <span className="brand-text">
            <span className="brand-name">Sona Printing Solutions</span>
            <span className="brand-tag">Bengaluru · Est. 1995</span>
          </span>
        </span>
        <button className="mobile-menu-close" onClick={onClose} aria-label="Close">×</button>
      </div>
      <ul className="mobile-menu-list">
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <a href={"#" + s.id} onClick={onClose}>
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <a href={CONTACT.waLink} target="_blank" rel="noreferrer" className="btn btn-wa" style={{marginTop: 16}}>
        <WaIcon /> WhatsApp us <Arrow />
      </a>
    </div>
  );
}

// -------------------------------------------------------------
// Hero
// -------------------------------------------------------------
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-mark">
          <span>Bengaluru · Est. 1995</span>
          <span>Offset · Digital · Packaging</span>
          <span>ISO 9001 · FSC</span>
        </div>

        <h1 className="hero-display">
          <span className="line">Print,</span>
          <span className="line indent rainbow rainbow-line">crafted</span>
          <span className="line">with precision.</span>
        </h1>

        <div className="hero-meta">
          <div>
            <span className="label">— What we do</span>
            <p>End-to-end commercial printing — offset, digital, packaging, large format and finishing under one roof.</p>
          </div>
          <div>
            <span className="label">— Who we do it for</span>
            <p>Brands, publishers, agencies and institutions who care about colour, paper and timing.</p>
          </div>
          <div>
            <span className="label">— Get in touch</span>
            <p>Send a brief, ask for a quote, or drop by the press in Mahalakshmi Layout.</p>
            <div className="hero-cta-row">
              <a href="#contact" className="btn">Send a brief <Arrow /></a>
              <a href={CONTACT.waLink} target="_blank" rel="noreferrer" className="btn btn-wa"><WaIcon /> WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// -------------------------------------------------------------
// Marquee
// -------------------------------------------------------------
function Marquee() {
  const items = [
    "Offset Printing", "Digital Printing", "Foil & Spot UV", "Screen Printing",
    "Large Format", "Signage", "Binding", "Packaging", "Branding", "Stationery",
    "Promotional", "Exhibition Stalls",
  ];
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((t, i) => (
          <span key={i} className="marquee-item">{t}</span>
        ))}
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Services
// -------------------------------------------------------------
function Services() {
  return (
    <section id="services" className="reveal">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Services</span>
            <h2 className="section-title">Twelve disciplines, <span className="accent">one press.</span></h2>
          </div>
          <p className="section-lede">
            Whatever the substrate, run length or finish — it's printed, cut and bound under one roof. No outsourcing the colour-critical work.
          </p>
        </div>

        <ul className="services-list">
          {SERVICES.map((s) => (
            <li key={s.title} className="svc-row">
              <h3 className="title">{s.title}</h3>
              <p className="desc">{s.desc}</p>
              <span className="arrow-cell">→</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// -------------------------------------------------------------
// Machines
// -------------------------------------------------------------
function Machines() {
  return (
    <section id="machines" className="reveal">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Machines</span>
            <h2 className="section-title">The floor, <span className="accent">working.</span></h2>
          </div>
          <p className="section-lede">
            A working press, not a showroom. Every machine on the floor pulls weight on real jobs, every week.
          </p>
        </div>

        <ul className="machines-list">
          {MACHINES.map((m) => (
            <li key={m.name} className="machine-row">
              <span className="name">{m.name}</span>
              <span className="cat">{m.cat}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// -------------------------------------------------------------
// Partners (Suppliers + Clients toggle)
// -------------------------------------------------------------
function Partners() {
  const [tab, setTab] = useState("suppliers");
  const data = tab === "suppliers" ? SUPPLIERS : CLIENTS;

  return (
    <section id="partners" className="reveal">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Partners</span>
            <h2 className="section-title">The names <span className="accent">we work with.</span></h2>
          </div>
          <p className="section-lede">
            Upstream and downstream — from paper mills and ink houses to brands, publishers and agencies who keep coming back.
          </p>
        </div>

        <div className="partners-tabs" role="tablist">
          <button
            role="tab"
            className={"partners-tab" + (tab === "suppliers" ? " active" : "")}
            onClick={() => setTab("suppliers")}
          >Suppliers</button>
          <button
            role="tab"
            className={"partners-tab" + (tab === "clients" ? " active" : "")}
            onClick={() => setTab("clients")}
          >Clients</button>
        </div>

        <div className="partners-grid">
          {data.map((p) => (
            <div key={p.name} className="partner">
              <span className="name">{p.name}</span>
              <span className="meta">{p.meta}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// -------------------------------------------------------------
// Stories
// -------------------------------------------------------------
function Stories() {
  return (
    <section id="stories" className="reveal">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Stories</span>
            <h2 className="section-title">The work, <span className="accent">held to the light.</span></h2>
          </div>
          <p className="section-lede">
            What it looks like when colour, paper and timing land together. A few notes from the people we print for.
          </p>
        </div>

        <div className="stories-grid">
          {STORIES.map((s) => (
            <article key={s.name} className="story-card">
              <div className="story-metric">
                <span className="metric-num">{s.metric}</span>
                <span className="metric-lbl">{s.metricLabel}</span>
              </div>
              <p className="story-quote">"{s.quote}"</p>
              <div className="story-author">
                <span className="story-name">{s.name}</span>
                <span className="story-role">{s.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// -------------------------------------------------------------
// Contact
// -------------------------------------------------------------
function Contact() {
  return (
    <section id="contact" className="reveal">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="section-title">Send a brief. <span className="accent">Or just WhatsApp us.</span></h2>
          </div>
          <p className="section-lede">
            Reach us by phone, email or WhatsApp — or drop in to the press. We're easy to find and easy to talk to.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-block">
              <div className="label">— Address</div>
              <div className="val">
                {CONTACT.addr1}<br />
                {CONTACT.addr2}<br />
                {CONTACT.addr3}
              </div>
            </div>
            <div className="contact-block">
              <div className="label">— Phone</div>
              <a href={"tel:" + CONTACT.phone.replace(/\s/g, "")} className="val">{CONTACT.phone}</a>
            </div>
            <div className="contact-block">
              <div className="label">— Email</div>
              <a href={"mailto:" + CONTACT.email} className="val">{CONTACT.email}</a>
            </div>
            <div className="contact-block">
              <div className="label">— Hours</div>
              <div className="val">{CONTACT.hours}</div>
            </div>

            <div className="contact-cta-row">
              <a href={CONTACT.waLink} target="_blank" rel="noreferrer" className="btn btn-wa">
                <WaIcon /> Chat on WhatsApp <Arrow />
              </a>
              <a href={"mailto:" + CONTACT.email} className="btn btn-ghost">
                Send a brief <Arrow />
              </a>
            </div>
          </div>

          <div className="map-card">
            <iframe
              src={CONTACT.mapEmbed}
              title="Sona Printing Solutions — Mahalakshmi Layout, Bengaluru"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="map-overlay">
              <div>
                <strong>Mahalakshmi Layout</strong>
                <span>Bengaluru · 560086</span>
              </div>
              <a href={CONTACT.mapsLink} target="_blank" rel="noreferrer" className="btn">
                Directions <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// -------------------------------------------------------------
// Footer
// -------------------------------------------------------------
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <h2 className="footer-mega">
          Let's <span className="rainbow">print.</span>
        </h2>
        <div className="footer-row">
          <div>
            <strong>Sona Printing</strong>
            <span>Bengaluru · Est. 1995</span>
          </div>
          <div>
            <strong>Visit</strong>
            <a href={CONTACT.mapsLink} target="_blank" rel="noreferrer">Mahalakshmi Layout →</a>
          </div>
          <div>
            <strong>Talk</strong>
            <a href={"tel:" + CONTACT.phone.replace(/\s/g, "")}>{CONTACT.phone}</a>
            <a href={"mailto:" + CONTACT.email}>{CONTACT.email}</a>
            <a href={CONTACT.waLink} target="_blank" rel="noreferrer">WhatsApp →</a>
          </div>
          <div>
            <strong>© 2025</strong>
            <span>All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// -------------------------------------------------------------
// WhatsApp FAB
// -------------------------------------------------------------
function WaFab() {
  return (
    <a href={CONTACT.waLink} target="_blank" rel="noreferrer" className="wa-fab" aria-label="Chat on WhatsApp">
      <WaIcon size={26} />
    </a>
  );
}

// -------------------------------------------------------------
// App
// -------------------------------------------------------------
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();
  return (
    <React.Fragment>
      <Nav onMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Machines />
        <Partners />
        <Stories />
        <Contact />
      </main>
      <Footer />
      <WaFab />
    </React.Fragment>
  );
}

Object.assign(window, { App });
