// Programacao.jsx — clickable schedule with modal detail view

const programData = {
  morning: [
    {
      t: "08:00", lbl: "Credenciamento & recepção tecnológica", sub: "Acolhimento musical e recepção dos participantes",
      long: "O dia começa com o credenciamento dos participantes e acolhimento musical para esquentar a galera. Momento perfeito pra encontrar professores, rever alunos e ajustar os últimos detalhes dos projetos da mostra.",
      tags: ["Abertura", "Recepção", "250 alunos"]
    },
    {
      t: "08:30", lbl: "Cerimônia de abertura oficial", sub: "Pronunciamentos institucionais",
      long: "Abertura oficial do Arduino Day CEITEC 2026 com presença de autoridades municipais, parceiros institucionais e a coordenação do evento. Fala de boas-vindas, apresentação dos patrocinadores e visão geral do dia.",
      tags: ["Institucional", "Autoridades"]
    },
    {
      t: "09:00", lbl: "Mostra Maker CEITEC", sub: "Robôs, semáforos inteligentes, carrinhos programáveis e projetos inovadores",
      long: "Exposição dos projetos inovadores desenvolvidos pelos alunos ao longo do ano: robôs baseados em microcontroladores, semáforos inteligentes com sensores, carrinhos programáveis e muito mais. Visitação aberta ao público — venha conversar com os makers.",
      tags: ["Exposição", "Projetos", "Hands-on"]
    },
    {
      t: "10:00", lbl: "Oficinas práticas", sub: "Uma oficina por sala — escolhe a tua e participa",
      long: "Oficinas práticas acontecendo em salas distintas, cada uma com foco em um nível. Os participantes escolhem a oficina no credenciamento. Todos os materiais são fornecidos e ao final cada um leva um mini-projeto funcionando.",
      tags: ["Oficina", "Mão na massa"]
    },
    {
      t: "11:30", lbl: "Demonstração tecnológica especial", sub: "Apresentação destaque do CEITEC",
      long: "Demonstração de um projeto destaque do ano, desenvolvido pelos alunos e professores do CEITEC. Surpresa — mas podemos adiantar que envolve muitos LEDs, sensores e um pouco de teatro.",
      tags: ["Destaque", "Show"]
    },
  ],
  afternoon: [
    {
      t: "13:00", lbl: "Arena Desafio Arduino", sub: "Corrida de carrinhos robóticos + quiz maker + desafio lógico",
      long: "A arena mais disputada do evento! Três competições rolando em paralelo: corrida de carrinhos robóticos (quem chega primeiro e passa nos obstáculos), quiz maker (perguntas de eletrônica e programação) e desafio lógico (resolve o puzzle com o microcontrolador). Premiação no final.",
      tags: ["Competição", "Prêmios"]
    },
    {
      t: "14:30", lbl: "Palestra interativa", sub: "Tema: Arduino e o Futuro da Educação Tecnológica",
      long: "Conversa aberta sobre o papel da robótica educacional na formação dos alunos do século 21, pensamento computacional na escola pública e como o CEITEC vira referência regional. Com perguntas do público e demonstrações ao vivo.",
      tags: ["Palestra", "Futuro"]
    },
    {
      t: "15:30", lbl: "Apresentação dos projetos inovadores", sub: "Três categorias sobem ao palco: Robótica · Cultura Maker · Desenho Artístico sobre Tecnologia",
      long: "Os melhores projetos de cada uma das três categorias — Robótica, Cultura Maker e Desenho Artístico sobre Tecnologia — sobem ao palco principal para apresentação formal. Cada equipe tem tempo para explicar a ideia, o processo e demonstrar o trabalho.",
      tags: ["Pitch", "3 categorias"]
    },
    {
      t: "16:30", lbl: "Premiação · medalhas e troféu", sub: "Equipe vencedora leva troféu · medalhas por categoria",
      long: "Entrega das medalhas para os destaques em Robótica, Cultura Maker e Desenho Artístico sobre Tecnologia, e do troféu para a equipe vencedora geral. Foto oficial da turma.",
      tags: ["Premiação", "Medalhas", "Troféu"]
    },
    {
      t: "17:00", lbl: "Encerramento oficial", sub: "Palavras finais + agradecimentos + próximos passos",
      long: "Encerramento oficial com agradecimentos, próximos passos do CEITEC e convite para 2027. Um até-logo que é, na verdade, o primeiro commit do próximo Arduino Day.",
      tags: ["Encerramento"]
    },
  ]
};

const ProgItem = ({ item, onClick }) => (
  <button className="prog-item" onClick={() => onClick(item)}>
    <div className="t">{item.t}</div>
    <div>
      <div className="lbl">{item.lbl}</div>
      <div className="sub">{item.sub}</div>
    </div>
    <div className="arrow">→</div>
  </button>
);

const Modal = ({ item, onClose }) => {
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Fechar">×</button>
        <div className="time">▸ {item.t} · 30 abril 2026</div>
        <h3>{item.lbl}</h3>
        <div className="sub">{item.sub}</div>
        <div className="body">{item.long}</div>
        <div className="tag-row">
          {item.tags.map((t, i) => <span key={i} className="tag">#{t}</span>)}
        </div>
      </div>
    </div>
  );
};

const SectionProgramacao = () => {
  const [open, setOpen] = React.useState(null);
  return (
    <section className="s" id="programacao">
      <div className="s-eyebrow">// 02 · Programação oficial</div>
      <h2 className="s-title">
        Clica em cada bloco<br/>pra ver o que rola.
      </h2>
      <p className="s-lede">Um dia inteiro dividido em duas rodadas. Manhã pra exposição e aprendizado; tarde pra competir, assistir e ser reconhecido.</p>

      <div className="prog">
        <div className="prog-col">
          <h3>☀ Manhã</h3>
          {programData.morning.map((it, i) => (
            <ProgItem key={i} item={it} onClick={setOpen} />
          ))}
        </div>
        <div className="prog-col">
          <h3>🌙 Tarde</h3>
          {programData.afternoon.map((it, i) => (
            <ProgItem key={i} item={it} onClick={setOpen} />
          ))}
        </div>
      </div>

      {open && <Modal item={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

window.SectionProgramacao = SectionProgramacao;
