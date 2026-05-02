// SONA Printing Solutions — Section components
// Globals: React, useState, useEffect, useRef

const { useState, useEffect, useRef } = React;

// ============== Shared ==============
const Logo = ({ src }) => (
  <a href="#home" className="brand">
    <img className="brand-mark" src={src} alt="SONA Printing Solutions" />
    <div className="brand-name">
      <b>SONA</b>
      <span>Printing Solutions</span>
    </div>
  </a>
);

const ArrowIcon = () => (
  <svg className="arrow" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 14 L14 4 M6 4 L14 4 L14 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ---------- Service / category icons (larger, illustrative — 1.4px stroke) ----------
const Icon = ({ name, size = 32 }) => {
  const s = { width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    // Services — clearer, more recognizable illustrations, viewBox 80x80
    // OFFSET — printed sheets fanned out from a press cylinder
    case "offset": return (
      <svg viewBox="0 0 80 80" {...s}>
        <circle cx="40" cy="22" r="10"/>
        <circle cx="40" cy="22" r="3"/>
        <path d="M30 50h40v6H30z"/>
        <path d="M24 56h44v6H24z"/>
        <path d="M18 62h52v6H18z"/>
        <path d="M40 32v18"/>
        <path d="M28 42l-8 4M52 42l8 4"/>
      </svg>);
    // DIGITAL — printer + paper feeding out the front
    case "digital": return (
      <svg viewBox="0 0 80 80" {...s}>
        <rect x="14" y="28" width="52" height="26" rx="2"/>
        <rect x="22" y="14" width="36" height="14" rx="1"/>
        <path d="M28 20h22M28 24h16"/>
        <circle cx="56" cy="40" r="2" fill="currentColor" stroke="none"/>
        <rect x="22" y="48" width="36" height="18" rx="1"/>
        <path d="M28 56h24M28 60h18"/>
      </svg>);
    // FOIL & SPOT UV — gold star with sparkles
    case "foil": return (
      <svg viewBox="0 0 80 80" {...s}>
        <path d="M40 16l6 14 15 1.5-11.5 10.5L53 57l-13-7-13 7 3.5-15L19 31.5 34 30z"/>
        <path d="M14 16l4 4M66 16l-4 4M10 40h6M64 40h6M14 64l4-4M66 64l-4-4"/>
      </svg>);
    // SCREEN PRINTING — squeegee dragging ink across a t-shirt
    case "screen": return (
      <svg viewBox="0 0 80 80" {...s}>
        <path d="M22 22l8-6h20l8 6 10 4-4 12-8-2v32H24V36l-8 2-4-12z"/>
        <path d="M32 18a8 6 0 0016 0"/>
        <circle cx="40" cy="44" r="6"/>
      </svg>);
    // LARGE FORMAT — big poster on stand with image inside
    case "large": return (
      <svg viewBox="0 0 80 80" {...s}>
        <rect x="10" y="12" width="60" height="44" rx="1"/>
        <path d="M16 44l10-12 8 8 8-10 12 14"/>
        <circle cx="52" cy="24" r="4"/>
        <path d="M30 56v14M50 56v14M22 70h36"/>
      </svg>);
    // SIGNAGE — illuminated shop sign with rays
    case "signage": return (
      <svg viewBox="0 0 80 80" {...s}>
        <rect x="14" y="24" width="52" height="22" rx="2"/>
        <path d="M22 32h36M22 38h24"/>
        <path d="M40 46v8M28 56h24"/>
        <path d="M40 56v6M30 62h20"/>
        <path d="M8 14l6 4M72 14l-6 4M40 8v6"/>
      </svg>);
    // BINDING — stack of bound books with spines
    case "binding": return (
      <svg viewBox="0 0 80 80" {...s}>
        <rect x="12" y="14" width="56" height="9" rx="1"/>
        <rect x="12" y="25" width="56" height="9" rx="1"/>
        <rect x="12" y="36" width="56" height="9" rx="1"/>
        <rect x="12" y="50" width="56" height="18" rx="1"/>
        <path d="M20 18h32M20 29h26M20 40h30"/>
        <path d="M20 58h36M20 62h28"/>
      </svg>);
    // PACKAGING — open shipping box with flaps + tape
    case "packaging": return (
      <svg viewBox="0 0 80 80" {...s}>
        <path d="M14 32h52v34H14z"/>
        <path d="M14 32l8-12h36l8 12"/>
        <path d="M22 20l8 12M58 20l-8 12"/>
        <path d="M14 46h52" strokeOpacity="0.5"/>
        <path d="M30 46v8h20v-8"/>
      </svg>);
    // BRANDING / INTERIORS — wall with framed brand mark + planter
    case "branding": return (
      <svg viewBox="0 0 80 80" {...s}>
        <path d="M8 64h64"/>
        <rect x="14" y="16" width="34" height="40" rx="1"/>
        <path d="M22 38l6-8 5 6 5-6 8 14"/>
        <circle cx="38" cy="26" r="3"/>
        <path d="M58 50v14M52 64h12"/>
        <path d="M58 50q4-6 4-10 0 4 4 10z"/>
      </svg>);
    // EXHIBITION STALL — booth canopy with banner & uprights
    case "stall": return (
      <svg viewBox="0 0 80 80" {...s}>
        <path d="M10 26l30-12 30 12v6H10z"/>
        <path d="M16 32v36M64 32v36M10 68h60"/>
        <rect x="22" y="40" width="36" height="18" rx="1"/>
        <path d="M28 46h24M28 50h18M28 54h22"/>
      </svg>);
    // PROMOTIONAL — tote/shopping bag with brand mark
    case "promo": return (
      <svg viewBox="0 0 80 80" {...s}>
        <path d="M18 28h44l-3 38H21z"/>
        <path d="M28 28v-6a12 12 0 0124 0v6"/>
        <circle cx="40" cy="46" r="6"/>
        <path d="M37 46h6"/>
      </svg>);
    // BUSINESS CARDS & STATIONERY — fanned business cards
    case "stationery": return (
      <svg viewBox="0 0 80 80" {...s}>
        <rect x="10" y="22" width="40" height="26" rx="2" transform="rotate(-8 30 35)"/>
        <rect x="20" y="28" width="40" height="26" rx="2"/>
        <rect x="30" y="34" width="40" height="26" rx="2" transform="rotate(8 50 47)"/>
        <path d="M38 44h22M38 48h14"/>
      </svg>);
    // Machines (larger, viewBox 80x80)
    case "press": return (
      <svg viewBox="0 0 80 80" {...s}>
        <rect x="8" y="22" width="64" height="28" rx="2"/>
        <circle cx="24" cy="36" r="6"/><circle cx="56" cy="36" r="6"/>
        <path d="M8 30h64M8 42h64M16 50v8M64 50v8M12 58h56"/>
      </svg>);
    case "cutter": return (
      <svg viewBox="0 0 80 80" {...s}><circle cx="24" cy="56" r="10"/><circle cx="56" cy="56" r="10"/><path d="M32 50L66 14M48 50L14 14"/></svg>);
    case "die": return (
      <svg viewBox="0 0 80 80" {...s}><rect x="14" y="14" width="52" height="52" rx="3"/><path d="M28 14v52M52 14v52M14 28h52M14 52h52"/></svg>);
    case "fold": return (
      <svg viewBox="0 0 80 80" {...s}><path d="M10 56l30-36 30 36"/><path d="M40 20v44M10 56h60"/></svg>);
    case "latex": return (
      <svg viewBox="0 0 80 80" {...s}><path d="M10 22h60v18H10z"/><path d="M6 16h68M14 40v26M66 40v26M14 66h52"/></svg>);
    case "casing": return (
      <svg viewBox="0 0 80 80" {...s}><path d="M10 18h60v42H10z"/><path d="M40 18v42M10 32h60M10 46h60"/></svg>);
    case "fm": return (
      <svg viewBox="0 0 80 80" {...s}><path d="M40 10l5 13 13 2-9.5 9 2.5 13L40 41l-11 6 2.5-13L22 25l13-2z"/><path d="M16 60h48M22 68h40"/></svg>);
    case "konica": return (
      <svg viewBox="0 0 80 80" {...s}><rect x="10" y="14" width="60" height="38" rx="3"/><path d="M26 60h28M40 52v8"/><circle cx="28" cy="32" r="5"/></svg>);
    // Contact (24x24)
    case "pin":   return (<svg viewBox="0 0 24 24" {...s}><path d="M12 22s8-7 8-13a8 8 0 10-16 0c0 6 8 13 8 13z"/><circle cx="12" cy="9" r="3"/></svg>);
    case "phone": return (<svg viewBox="0 0 24 24" {...s}><path d="M5 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>);
    case "mail":  return (<svg viewBox="0 0 24 24" {...s}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></svg>);
    case "clock": return (<svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>);
    case "wa":    return (<svg viewBox="0 0 24 24" {...s}><path d="M3 21l1.7-5A8.5 8.5 0 1112 20.5a8.6 8.6 0 01-4-.9z"/><path d="M9 9c0 4 2 6 6 6"/></svg>);
    // Misc
    case "ink":    return (<svg viewBox="0 0 80 80" {...s}><path d="M40 10c10 15 20 25 20 35a20 20 0 01-40 0c0-10 10-20 20-35z"/></svg>);
    case "swatch": return (<svg viewBox="0 0 80 80" {...s}><circle cx="28" cy="28" r="14"/><circle cx="52" cy="28" r="14"/><circle cx="40" cy="52" r="14"/></svg>);
    case "sheet":  return (<svg viewBox="0 0 80 80" {...s}><path d="M20 10h30l16 16v44H20z"/><path d="M50 10v16h16M30 40h30M30 48h30M30 56h22"/></svg>);
    default: return null;
  }
};

const SECTIONS = [
  { id: "home",       label: "Home",        num: "01" },
  { id: "services",   label: "Services",    num: "02" },
  { id: "machines",   label: "Machines",    num: "03" },
  { id: "stories",    label: "Stories",     num: "04" },
  { id: "contact",    label: "Contact",     num: "05" },
];

// ============== Nav ==============
function Nav({ logoSrc, active, onOpenMenu, contact }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={"nav" + (scrolled ? " scrolled" : "")}>
      <div className="container nav-row">
        <Logo src={logoSrc} />
        <nav>
          <ul className="nav-links">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={"#" + s.id} className={active === s.id ? "active" : ""}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-cta">
          <a href={contact.waLink} target="_blank" rel="noreferrer" className="btn">
            Get a Quote <ArrowIcon />
          </a>
          <button className="menu-toggle" aria-label="Open menu" onClick={onOpenMenu}>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ open, onClose, logoSrc, contact }) {
  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);
  return (
    <div className={"mobile-menu" + (open ? " open" : "")}>
      <div className="mobile-menu-head">
        <Logo src={logoSrc} />
        <button className="mobile-menu-close" onClick={onClose} aria-label="Close menu">×</button>
      </div>
      <nav>
        {SECTIONS.map((s) => (
          <a key={s.id} href={"#" + s.id} onClick={onClose}>
            <span>{s.label}</span>
            <span className="num">{s.num}</span>
          </a>
        ))}
      </nav>
      <div className="mobile-foot">
        <span>{contact.phone}</span>
        <span>{contact.email}</span>
      </div>
    </div>
  );
}

// ============== Hero ==============
function Hero({ contact }) {
  const [now, setNow] = useState("");
  const stripRef = useRef(null);

  useEffect(() => {
    const fmt = () => {
      const d = new Date();
      return d.toLocaleTimeString("en-IN", {
        hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata"
      }) + " IST";
    };
    setNow(fmt());
    const t = setInterval(() => setNow(fmt()), 30000);
    return () => clearInterval(t);
  }, []);

  // Parallax for hero strip
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const y = Math.max(-200, Math.min(200, -rect.top * 0.08));
      el.querySelectorAll(".parallax").forEach((p, i) => {
        const speed = (i % 3) === 1 ? 0.6 : (i % 3) === 2 ? 0.4 : 0.2;
        p.style.transform = `translateY(${y * speed}px)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-meta">
          <span className="eyebrow">Bengaluru, India · EST. 2008</span>
          <span className="eyebrow no-rule">{now}</span>
        </div>

        <h1 className="hero-display reveal in">
          Print that <em>thinks</em><br />
          <span>before it</span> <em className="accent-m">prints.</em>
        </h1>

        <div className="hero-bottom">
          <div>
            <p className="lede reveal in delay-1" style={{maxWidth: "560px", marginTop: "24px"}}>
              Sona Printing Solutions is a full-service press in Bengaluru — offset, digital, foil &amp; spot UV, signage and packaging — built around a quiet obsession with craft and turnaround.
            </p>
            <div className="hero-actions reveal in delay-2">
              <a href="#services" className="btn">Explore services <ArrowIcon /></a>
              <a href="#contact" className="btn ghost">Get in touch <ArrowIcon /></a>
            </div>
          </div>

          <div className="hero-stats reveal in delay-3">
            <div className="stat">
              <div className="num">17<span style={{color: "var(--m)"}}>.</span></div>
              <div className="lbl">Years in print</div>
            </div>
            <div className="stat">
              <div className="num">600<span style={{color: "var(--c)"}}>+</span></div>
              <div className="lbl">Clients served</div>
            </div>
            <div className="stat">
              <div className="num">48<span style={{color: "#d4b800"}}>h</span></div>
              <div className="lbl">Avg. turnaround</div>
            </div>
          </div>
        </div>

        {/* hero image strip removed per request */}
      </div>
    </section>
  );
}

// ============== Marquee ==============
function Marquee({ items }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((it, i) => (
          <span key={i} className="marquee-item">
            <span className="dot"></span>
            <span>{it}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// (About section removed per request)
function About() { return null; }

// ============== Services ==============
const SERVICES = [
  { num: "01", title: "Offset Printing",        body: "High-volume sheetfed offset for catalogues, books, brochures and stationery.", c: "c", icon: "offset" },
  { num: "02", title: "Digital Printing",       body: "Short-run, on-demand colour for proofs, variable data and quick turnarounds.", c: "m", icon: "digital" },
  { num: "03", title: "Foil & Spot UV",         body: "Hot foil, cold foil, blind emboss and selective spot UV for invitations and luxury packaging.", c: "y", icon: "foil" },
  { num: "04", title: "Screen Printing",        body: "Apparel, signage and substrates that offset can't reach — vivid, durable, hand-finished.", c: "k", icon: "screen" },
  { num: "05", title: "Large Format Printing",  body: "Banners, posters, backdrops and architectural prints up to 3.2m wide.", c: "m", icon: "large" },
  { num: "06", title: "Signage Works",          body: "ACP, acrylic, LED-lit and dimensional signage — fabricated and installed.", c: "c", icon: "signage" },
  { num: "07", title: "Binding Works",          body: "Perfect bind, saddle stitch, wire-O, hardcover and bespoke book finishing.", c: "k", icon: "binding" },
  { num: "08", title: "Packaging Boxes",        body: "Mono cartons, rigid boxes, mailers and custom packaging — designed to ship.", c: "y", icon: "packaging" },
  { num: "09", title: "Internal & External Branding", body: "Office wall graphics, wayfinding, glass frosting and storefront branding.", c: "c", icon: "branding" },
  { num: "10", title: "Stall Branding",         body: "End-to-end exhibition stalls — design, print, fabrication and on-site setup.", c: "m", icon: "stall" },
  { num: "11", title: "Promotional Products",   body: "Branded merchandise, kits and giveaways — sourced and printed in-house.", c: "y", icon: "promo" },
  { num: "12", title: "Business Cards & Stationery", body: "Letterheads, envelopes and cards on premium uncoated, cotton and textured stocks.", c: "k", icon: "stationery" },
];

function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">02 — What we make</span>
            <h2 className="section-title" style={{marginTop: 18}}>
              One floor. <em>Twelve</em> ways to put ink on a substrate.
            </h2>
          </div>
          <p className="lede" style={{maxWidth: 460}}>
            From a hundred business cards to a ten-thousand-piece packaging run, we keep production under one roof so quality and timelines stay ours to own.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s) => (
            <div key={s.num} className={"svc " + s.c}>
              <div className="svc-illus"><Icon name={s.icon} size={180} /></div>
              <div className="svc-meta">
                <span className="num">— {s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============== Machines ==============
const MACHINES = [
  { name: "Heidelberg Speedmaster", lbl: "Offset · 4-colour",       icon: "press" },
  { name: "Konica Minolta C14000",  lbl: "Digital · short run",     icon: "konica" },
  { name: "Bobst Die-Cutter",       lbl: "Finishing · packaging",   icon: "die" },
  { name: "HP Latex 3200",          lbl: "Large format · 3.2m",     icon: "latex" },
  { name: "Foil Master FM-650",     lbl: "Foiling · embossing",     icon: "fm" },
  { name: "Kolbus Casing-In",       lbl: "Hardcover binding",       icon: "casing" },
  { name: "Heidelberg Stahlfolder", lbl: "Folding · signature",     icon: "fold" },
  { name: "Polar Cutter 137",       lbl: "Cutting · trimming",      icon: "cutter" },
];

function Machines() {
  return (
    <section id="machines">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">03 — The floor</span>
            <h2 className="section-title" style={{marginTop: 18}}>
              The <em>machines</em> behind the work.
            </h2>
          </div>
          <p className="lede" style={{maxWidth: 460}}>
            A working press, not a showroom. Every piece on the floor pulls weight on real jobs, every week.
          </p>
        </div>

        <ul className="machines-list">
          {MACHINES.map((m, i) => (
            <li key={m.name} className="machine-row">
              <span className="machine-num">{String(i+1).padStart(2,"0")}</span>
              <span className="machine-name">{m.name}</span>
              <span className="machine-lbl">{m.lbl}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ============== Innovation ==============
function Innovation() { return null; }
function InnovationUnused_REMOVED() {
  const items = [
    { num: "i.",   title: "Soy &amp; vegetable inks",     body: "Lower-VOC inks across our offset lines, without compromise on colour fidelity." },
    { num: "ii.",  title: "FSC-certified stocks",         body: "Responsibly sourced paper as default. Recycled and tree-free options on request." },
    { num: "iii.", title: "Cold foil + LED UV",           body: "Energy-efficient finishes that hit the same luxe note as traditional hot-stamp." },
    { num: "iv.",  title: "Closed-loop wash systems",     body: "Solvent recovery and water reuse on press wash to cut waste at source." },
    { num: "v.",   title: "Web-to-press workflows",       body: "Online file intake, automated proofing and colour-managed RIP for tighter SLAs." },
  ];

  return (
    <section id="innovation" style={{background: "var(--paper-2)"}}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">04 — Innovation</span>
            <h2 className="section-title" style={{marginTop: 18}}>
              Print, but <em>quieter on the planet.</em>
            </h2>
          </div>
          <p className="lede" style={{maxWidth: 460}}>
            We don't think of sustainability as a feature. It's just where the industry has to go — so we're investing now.
          </p>
        </div>

        <div className="innov-grid">
          <div className="about-art"><Icon name="ink" size={120} /><span className="gallery-cap">Sustainable inks &amp; stocks</span></div>
          <ul className="innov-list">
            {items.map((it) => (
              <li key={it.num}>
                <span className="num">— {it.num}</span>
                <div>
                  <h4 dangerouslySetInnerHTML={{__html: it.title}} />
                  <p>{it.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ============== Stories ==============
function Stories() {
  const stories = [
    {
      quote: "Sona delivered 12,000 packaging units in nine days flat. Colour-matched, die-cut, shipped. They quietly saved our launch.",
      name: "Anika Rao",
      role: "Brand Lead, Marigold Foods"
    },
    {
      quote: "We've moved every annual report, every coffee-table book and every prospectus to Sona. Three years, zero reprints.",
      name: "Vikram Shah",
      role: "Director, Pressfield Studio"
    },
    {
      quote: "What surprised us was the proofing. They hold up press sheets to the light and tell you what's wrong before you spot it.",
      name: "Leila Mathew",
      role: "Creative Director, Studio Lune"
    },
  ];
  return (
    <section id="stories">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">04 — Success stories</span>
            <h2 className="section-title" style={{marginTop: 18}}>
              Held to the <em>light.</em>
            </h2>
          </div>
          <p className="lede" style={{maxWidth: 460}}>
            The work we're proudest of usually has someone else's logo on it. Here's what they say about working with us.
          </p>
        </div>

        <div className="stories-grid">
          {stories.map((s) => (
            <div key={s.name} className="story">
              <p className="quote">"{s.quote}"</p>
              <div className="who">
                <div className="avatar">{s.name[0]}</div>
                <div>
                  <div className="name">{s.name}</div>
                  <div className="role">{s.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============== Gallery ==============
function Gallery() { return null; }
function GalleryUnused_REMOVED() {
  const items = [
    { id: 1, label: "Mono carton — luxe",  cls: "g-1", icon: "packaging" },
    { id: 2, label: "Wedding suite",       cls: "g-2", icon: "foil" },
    { id: 3, label: "Annual report",       cls: "g-3", icon: "binding" },
    { id: 4, label: "Wayfinding signage",  cls: "g-4", icon: "signage" },
    { id: 5, label: "Stall — 18ft",         cls: "g-5", icon: "stall" },
    { id: 6, label: "Foil business cards", cls: "g-6", icon: "stationery" },
  ];
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="gallery" style={{paddingTop: 0}}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">06 — Selected work</span>
            <h2 className="section-title" style={{marginTop: 18}}>
              Things we've made <em>recently.</em>
            </h2>
          </div>
          <p className="lede" style={{maxWidth: 460}}>
            A small slice of the floor — packaging, books, signage and the occasional wild idea.
          </p>
        </div>

        <div className="gallery-grid">
          {items.map((it) => (
            <div key={it.id} className={"gallery-item " + it.cls} onClick={() => setOpen(it)}>
              <div className="gallery-art"><Icon name={it.icon} size={64} /></div>
              <span className="gallery-cap">{it.label}</span>
              <span className="label">View · {it.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={"lightbox" + (open ? " open" : "")} onClick={() => setOpen(null)}>
        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
          <button className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close">×</button>
          {open && <div className="gallery-art lightbox-art"><Icon name={open.icon} size={140} /><span className="gallery-cap">{open.label}</span></div>}
        </div>
      </div>
    </section>
  );
}

// ============== Contact ==============
function Contact({ contact }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Valid email needed";
    if (!form.message.trim()) e.message = "Tell us about the project";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    // Placeholder submit
    setSubmitted(true);
  };

  const set = (k) => (ev) => setForm({ ...form, [k]: ev.target.value });

  return (
    <section id="contact">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">05 — Visit · Brief us</span>
            <h2 className="section-title" style={{marginTop: 18}}>
              Drop in. <em>Send a brief.</em><br />Or just <em>WhatsApp</em> us.
            </h2>
            <a href={contact.waLink} target="_blank" rel="noreferrer" className="btn wa-cta" style={{marginTop: 24}}>
              <Icon name="wa" size={16} /> Chat on WhatsApp <ArrowIcon />
            </a>
          </div>
          <p className="lede" style={{maxWidth: 460}}>
            We're on the floor most days from 9:30 to 7:00. Walk-ins welcome — bring the file, bring the deadline.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-row">
              <div className="k"><Icon name="pin" size={14} /> Address</div>
              <div className="v">
                23/2-1, 1st Main, 1st Cross Rd<br />
                Mahalakshmi Layout, Bengaluru<br />
                Karnataka 560086, India
              </div>
            </div>
            <div className="contact-row">
              <div className="k"><Icon name="phone" size={14} /> Phone</div>
              <div className="v"><a href={"tel:" + contact.phone}>{contact.phone}</a></div>
            </div>
            <div className="contact-row">
              <div className="k"><Icon name="mail" size={14} /> Email</div>
              <div className="v"><a href={"mailto:" + contact.email}>{contact.email}</a></div>
            </div>
            <div className="contact-row">
              <div className="k"><Icon name="clock" size={14} /> Hours</div>
              <div className="v small">
                Monday – Saturday · 9:30 to 19:00<br />
                Sunday · By appointment
              </div>
            </div>
            <div className="contact-row">
              <div className="k"><Icon name="wa" size={14} /> WhatsApp</div>
              <div className="v small">
                <a href={contact.waLink} target="_blank" rel="noreferrer">Chat with us on WhatsApp Business →</a>
              </div>
            </div>

            <div className="map-wrap">
              <iframe
                title="SONA Printing Solutions location"
                src="https://www.google.com/maps?q=23%2F2-1,%201st%20Main,%201st%20Cross%20Rd,%20Mahalakshmi%20Layout,%20Bengaluru,%20Karnataka%20560086&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="map-overlay">
                <div className="pin"></div>
                <div className="info">
                  <strong>Sona Printing Solutions</strong>
                  <a href={contact.mapLink} target="_blank" rel="noreferrer">Get Directions →</a>
                </div>
              </div>
            </div>
          </div>

          <form className={"form" + (submitted ? " is-submitted" : "")} onSubmit={onSubmit} noValidate>
            <h3>Brief us in 30 seconds.</h3>
            <div className="form-body">
              <div className="form-row">
                <div className={"field" + (errors.name ? " error" : "")}>
                  <label>Name</label>
                  <input type="text" value={form.name} onChange={set("name")} placeholder="Your full name" />
                  <div className="err">{errors.name}</div>
                </div>
                <div className={"field" + (errors.email ? " error" : "")}>
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={set("email")} placeholder="you@studio.com" />
                  <div className="err">{errors.email}</div>
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <label>Phone</label>
                  <input type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 …" />
                </div>
                <div className="field">
                  <label>Service of interest</label>
                  <select value={form.service} onChange={set("service")}>
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => <option key={s.num} value={s.title}>{s.title}</option>)}
                    <option value="other">Something else</option>
                  </select>
                </div>
              </div>
              <div className={"field" + (errors.message ? " error" : "")}>
                <label>Tell us about the project</label>
                <textarea rows="4" value={form.message} onChange={set("message")} placeholder="Quantity, size, deadline, references — whatever you have."></textarea>
                <div className="err">{errors.message}</div>
              </div>
              <button type="submit" className="btn">Send brief <ArrowIcon /></button>
            </div>
            <div className="submitted">
              ✓ Thanks — your brief is in. We'll reply within one working day.
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ============== Footer ==============
function Footer({ logoSrc, contact }) {
  return (
    <footer className="footer">
      <div className="container">
        <h2 className="big">
          Let's put <em>something good</em><br />on paper.
        </h2>
        <div className="footer-grid">
          <div>
            <Logo src={logoSrc} />
            <p className="brand-blurb">
              A full-service press in Mahalakshmi Layout, Bengaluru. Offset, digital, foil, signage, packaging — under one roof since 2008.
            </p>
          </div>
          <div>
            <h5>Sitemap</h5>
            <ul>
              {SECTIONS.slice(0, 5).map((s) => <li key={s.id}><a href={"#" + s.id}>{s.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h5>More</h5>
            <ul>
              {SECTIONS.slice(5).map((s) => <li key={s.id}><a href={"#" + s.id}>{s.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li><a href={"tel:" + contact.phone}>{contact.phone}</a></li>
              <li><a href={"mailto:" + contact.email}>{contact.email}</a></li>
              <li><a href={contact.waLink} target="_blank" rel="noreferrer">WhatsApp Business</a></li>
              <li><a href={contact.mapLink} target="_blank" rel="noreferrer">Google Maps</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Sona Printing Solutions</span>
          <span>Bengaluru · Karnataka · India</span>
          <span>Made with ink, water &amp; care</span>
        </div>
      </div>
    </footer>
  );
}

// ============== WhatsApp FAB ==============
function WhatsAppFab({ link }) {
  return (
    <a href={link} target="_blank" rel="noreferrer" className="wa-fab" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
      </svg>
      <span className="label">WhatsApp us</span>
      <span className="pulse"></span>
    </a>
  );
}

// Expose
Object.assign(window, {
  Nav, MobileMenu, Hero, Marquee, About, Services, Machines,
  Innovation, Stories, Gallery, Contact, Footer, WhatsAppFab, SECTIONS, Icon
});
