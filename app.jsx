// app.jsx — root composition, tweak wiring, persisted state

const { useState, useEffect } = React;

const Nav = ({ onToggleTweak, tweaks }) => (
  <nav className="nav" data-screen-label="Top Nav">
    <a href="#top" className="brand" style={{ textDecoration: "none", color: "inherit" }}>
      <div className="brand-mark" style={{ background: "transparent", padding: 0, overflow: "hidden", borderRadius: 8, boxShadow: "none" }}>
        <img src="assets/logo-ceitec-arduino-day.png" alt="CEITEC Arduino Day" style={{ width: 44, height: 36, objectFit: "cover", objectPosition: "center" }} />
      </div>
      <span>CEITEC <span style={{ color: "var(--muted)", fontWeight: 500 }}>· Itapipoca</span></span>
    </a>
    <div className="nav-links">
      <a href="#sobre">Sobre</a>
      <a href="#programacao">Programação</a>
      <a href="#oficinas">Oficinas</a>
      <a href="#patrocinadores">Patrocinadores</a>
    </div>
    <a href="#inscricao" className="nav-cta">COMPARTILHAR →</a>
  </nav>
);

const Hero = () => (
  <section className="hero" data-screen-label="Hero">
    <div>
      <div className="hero-eyebrow">
        <span className="dot" /> 30 · ABRIL · 2026 · ITAPIPOCA / CE
      </div>
      <h1 className="hero-title">
        Arduino Day<br />
        <span className="pop">CEITEC</span> 2026
        <span className="hero-script">tecnologia, criatividade &amp; inovação</span>
      </h1>
      <p className="hero-lede">
        Um dia inteiro de cultura maker, robótica educacional e projetos feitos por alunos
        de Itapipoca. <b>Entrada gratuita.</b> Traz a curiosidade — o resto a gente resolve na protoboard.
      </p>

      <div className="hero-meta">
        <div className="meta-card">
          <div className="lbl">Data</div>
          <div className="val">30 ABR<small>quinta-feira</small></div>
        </div>
        <div className="meta-card">
          <div className="lbl">Horário</div>
          <div className="val">08 → 17h<small>1 dia inteirinho</small></div>
        </div>
        <div className="meta-card">
          <div className="lbl">Local</div>
          <div className="val">CEITEC<small>Itapipoca · CE</small></div>
        </div>
      </div>

      <div className="hero-ctas">
        <a href="#programacao" className="btn btn-primary">
          VER PROGRAMAÇÃO →
        </a>
        <a href="#inscricao" className="btn btn-ghost">
          COMPARTILHAR EVENTO
        </a>
      </div>
    </div>
    <CircuitHero />
  </section>
);

const App = () => {
  const [tweaks, setTweaks] = useState(window.TWEAKS);
  const [tweaksVisible, setTweaksVisible] = useState(false);

  // Apply tweaks to <html> attributes
  useEffect(() => {
    document.documentElement.setAttribute("data-direction", tweaks.direction);
    document.documentElement.setAttribute("data-anim", tweaks.animationsOn ? "on" : "off");
    document.documentElement.setAttribute("data-density", tweaks.density);
  }, [tweaks]);

  // Listen for host edit-mode messages (toolbar toggle)
  useEffect(() => {
    const onMsg = (e) => {
      const d = e.data || {};
      if (d.type === "__activate_edit_mode") setTweaksVisible(true);
      if (d.type === "__deactivate_edit_mode") setTweaksVisible(false);
    };
    window.addEventListener("message", onMsg);
    // Announce availability AFTER listener is registered
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  const setTweak = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [k]: v } }, "*");
  };

  return (
    <>
      {/* subtle page-wide PCB trace grid */}
      <svg className="page-grid" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1400 2000">
        <defs>
          <pattern id="pg" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M0 30 H60 M30 0 V60" fill="none" stroke="var(--primary)" strokeWidth="0.3" />
            <circle cx="30" cy="30" r="1.2" fill="var(--primary)" opacity="0.35" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pg)" />
      </svg>

      <div id="top" />
      <Nav />
      <Hero />
      <SectionAbout />
      <SectionProgramacao />
      <SectionWorkshops />
      <SectionSponsors />
      <SectionShare />
      <Footer />

      <TweaksPanel tweaks={tweaks} setTweak={setTweak} visible={tweaksVisible} />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
