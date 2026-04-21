// Sections.jsx — About, Workshops, Sponsors, Share/CTA, Footer

const SectionAbout = () => (
  <section className="s" id="sobre">
    <div className="s-eyebrow">// 01 · Sobre o evento</div>
    <h2 className="s-title">
      Um dia inteiro de <span style={{ color: "var(--primary)" }}>mão na massa</span>,<br/>
      robôs rolando e ideias piscando.
    </h2>
    <p className="s-lede">
      O <b>Arduino Day CEITEC Itapipoca 2026</b> é a celebração maker do nosso polo regional:
      exposições, oficinas, desafios e apresentações de projetos feitos pelos alunos.
      Tudo em um dia — e tudo gratuito.
    </p>

    <div className="about-grid">
      <div className="stat-card">
        <div className="stat-num">250+</div>
        <div className="stat-lbl">Alunos esperados</div>
        <div className="stat-body">Da rede municipal e estadual — protagonistas construindo, programando e apresentando.</div>
      </div>
      <div className="stat-card">
        <div className="stat-num">08</div>
        <div className="stat-lbl">Horas de programação</div>
        <div className="stat-body">Credenciamento às 8h, encerramento às 17h. Oficinas, arena, palestra e premiação.</div>
      </div>
      <div className="stat-card">
        <div className="stat-num">03</div>
        <div className="stat-lbl">Categorias de premiação</div>
        <div className="stat-body">Robótica, Cultura Maker e Desenho Artístico sobre Tecnologia — medalhas e troféu pra equipe vencedora.</div>
      </div>
    </div>
  </section>
);

const workshops = [
  {
    idx: "WS_01",
    icon: "Aa",
    level: "Iniciante",
    title: "Microcontroladores para quem tá começando",
    body: "Primeiros blinks, entender o IDE, piscar LED, controlar um buzzer. Zero vira um."
  },
  {
    idx: "WS_02",
    icon: "</>",
    level: "Intermediário",
    title: "Sensores & microcontroladores",
    body: "Temperatura, luz, distância, movimento. Monta um mini-sistema que reage ao mundo."
  },
  {
    idx: "WS_03",
    icon: "⚡",
    level: "Criativo",
    title: "Robótica criativa na protoboard",
    body: "Sem solda, só criatividade. Constrói um robozinho seu com peças do kit."
  }
];

const SectionWorkshops = () => (
  <section className="s" id="oficinas">
    <div className="s-eyebrow">// 03 · Oficinas</div>
    <h2 className="s-title">Escolhe tua oficina.<br/>Leva pra casa teu projeto.</h2>
    <p className="s-lede">Uma oficina por sala, em horários distintos. Escolhe a que te chama no credenciamento — mão na massa do primeiro clique ao protótipo funcionando.</p>

    <div className="workshops">
      {workshops.map((w, i) => (
        <div key={i} className="wcard">
          <div className="wicon">{w.icon}</div>
          <div className="idx">{w.idx}</div>
          <h4>{w.title}</h4>
          <p>{w.body}</p>
          <span className="level">{w.level}</span>
        </div>
      ))}
    </div>
  </section>
);

const tiers = [
  {
    name: "Ouro",
    sub: "Cota principal",
    className: "ouro",
    items: [
      "Logo em destaque em todo material de divulgação",
      "Fala institucional na cerimônia de abertura",
      "Presença no backdrop principal e palco",
      "Menção no cerimonial durante o evento",
      "Estande prioritário no espaço de patrocinadores",
      "Divulgação em todas as redes sociais institucionais"
    ]
  },
  {
    name: "Prata",
    sub: "Apoio estratégico",
    items: [
      "Logo em banners oficiais e mídia digital",
      "Divulgação em redes sociais",
      "Estande no espaço de patrocinadores",
      "Menção no cerimonial"
    ]
  },
  {
    name: "Bronze",
    sub: "Apoio institucional",
    items: [
      "Logo no painel de parceiros",
      "Divulgação no material digital",
      "Certificado de apoiador oficial"
    ]
  }
];

const SectionSponsors = () => (
  <section className="s" id="patrocinadores">
    <div className="s-eyebrow">// 04 · Seja parceiro</div>
    <h2 className="s-title">
      Patrocine o futuro.<br/>
      <span style={{ color: "var(--primary)" }}>Literalmente.</span>
    </h2>
    <p className="s-lede">
      Conecte sua marca a um evento que transforma 250+ alunos em construtores.
      Três cotas, várias formas de apoiar a cultura maker em Itapipoca.
    </p>

    <div className="tiers">
      {tiers.map((t, i) => (
        <div key={i} className={`tier ${t.className || ""}`}>
          <div className="tier-name">Cota {t.name}</div>
          <div className="tier-sub">{t.sub}</div>
          <ul>
            {t.items.map((it, j) => <li key={j}>{it}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);
const IconWhats = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm5.4 14.3c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.1-4.4-3.8-4.5-4-.1-.1-1.1-1.4-1.1-2.7s.7-1.9 1-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.8 2c.1.2 0 .4-.1.5l-.3.3c-.1.1-.2.3-.1.5.1.2.6 1 1.2 1.6.8.7 1.5.9 1.7 1 .2.1.3.1.5-.1l.6-.8c.2-.2.4-.2.6-.1l1.9.9c.2.1.3.2.4.3 0 .2 0 .9-.1 1.1z"/></svg>
);
const IconCopy = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
);

const SectionShare = () => {
  const [copied, setCopied] = React.useState(false);
  const share = (where) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent("Bora pro Arduino Day CEITEC Itapipoca 2026! 🤖⚡ 30/04/2026");
    if (where === "wa") window.open(`https://wa.me/?text=${text}%20${url}`, "_blank");
    if (where === "tw") window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
    if (where === "ig") window.open(`https://instagram.com`, "_blank");
    if (where === "copy") {
      navigator.clipboard && navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };
  return (
    <section className="s" id="inscricao">
      <div className="share-card">
        <h2>Bora construir o futuro?</h2>
        <p>Entrada gratuita. Traga sua curiosidade. Vem prototipar, aprender e se inspirar.</p>
        <div className="share-row">
          <button className="share-btn" onClick={() => share("wa")}>
            <IconWhats /> WhatsApp
          </button>
          <button className="share-btn" onClick={() => share("ig")}>
            <IconInstagram /> Instagram
          </button>
          <button className="share-btn" onClick={() => share("tw")}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h3l-7 8 8 12h-6l-5-7-6 7H2l8-9L2 2h6l4 6 6-6z"/></svg>
            Twitter / X
          </button>
          <button className="share-btn" onClick={() => share("copy")}>
            <IconCopy /> {copied ? "Link copiado!" : "Copiar link"}
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="ft">
    <div>
      <div className="ft-mono" style={{ letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 11, color: "var(--primary)" }}>
        CEITEC · Itapipoca · CE
      </div>
      <div style={{ marginTop: 4 }}>Centro Educacional de Inovação e Tecnologia</div>
    </div>
    <div className="ft-mono" style={{ fontSize: 11, letterSpacing: "0.1em" }}>
      Coord. Prof. Genezio de Lavor · Realização: CEITEC + Clube de Robótica Criativa de Itapipoca
    </div>
  </footer>
);

Object.assign(window, { SectionAbout, SectionWorkshops, SectionSponsors, SectionShare, Footer });
