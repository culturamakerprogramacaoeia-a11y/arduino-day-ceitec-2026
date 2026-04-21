// CircuitHero.jsx — animated PCB hero art
// Renders a stylized circuit-board card, animated traces, LEDs, pins and components.
// Original design (not reproducing any trademarked board layout).

const CircuitHero = () => {
  return (
    <div className="hero-art" aria-hidden="true">
      {/* Animated trace SVG behind everything */}
      <svg className="traces" viewBox="0 0 500 400" preserveAspectRatio="none">
        <defs>
          <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="currentColor" opacity="0.15" />
          </pattern>
        </defs>
        {/* background dots */}
        <rect width="500" height="400" fill="url(#dots)" style={{ color: "var(--primary)" }} />

        {/* static traces */}
        <path d="M20 60 H90 L110 80 H180" />
        <path d="M20 120 H70 L90 140 H150" />
        <path d="M480 70 H420 L400 90 H340" />
        <path d="M480 130 H440 L420 150 H360" />
        <path d="M20 280 H80 L100 260 H160" />
        <path d="M480 310 H420 L400 290 H340" />
        <path d="M240 20 V60 H280 V85" />
        <path d="M260 380 V340 H220 V320" />

        {/* animated flowing trace */}
        <path className="flow" d="M10 200 H120 L140 220 H200 L220 200 H300 L320 180 H400 L420 200 H490" />
        <path className="flow" d="M10 240 H100 L120 260 H200 L220 240 H320 L340 260 H420 L440 240 H490" />

        {/* solder pads */}
        {[[20,60],[20,120],[20,280],[480,70],[480,130],[480,310],[240,20],[260,380]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="4" className="solder" />
        ))}
      </svg>

      {/* pin headers top & bottom */}
      <div className="pin-row top">
        {Array.from({ length: 14 }).map((_, i) => <div key={i} className="pin" />)}
      </div>
      <div className="pin-row bot">
        {Array.from({ length: 14 }).map((_, i) => <div key={i} className="pin" />)}
      </div>

      {/* USB + barrel jack + LEDs */}
      <div className="usb" />
      <div className="barrel" />
      <div className="led a" />
      <div className="led b" />
      <div className="led c" />
      <div className="led d" />

      {/* capacitors */}
      <div className="cap" style={{ left: "18%", bottom: "22%", width: "7%", aspectRatio: "1/1" }} />
      <div className="cap" style={{ left: "28%", bottom: "22%", width: "7%", aspectRatio: "1/1" }} />

      {/* chips */}
      <div className="chip" style={{ left: "8%", top: "42%", width: "7%", height: "14%" }} />
      <div className="chip" style={{ right: "10%", top: "42%", width: "8%", height: "10%" }} />

      {/* central "invite" card */}
      <div className="board-card">
        <div style={{ textAlign: "center" }}>
          <div className="board-tag">Convite Especial</div>
          <div className="board-title">
            ARDUINO DAY
            <span className="teal">CEITEC</span>
          </div>
        </div>

        <div className="board-rows">
          <div className="board-chip">
            <span className="k">Data</span>
            <span className="v">30 ABR 2026</span>
          </div>
          <div className="board-chip">
            <span className="k">Horário</span>
            <span className="v">08:00 → 17:00</span>
          </div>
          <div className="board-chip">
            <span className="k">Local</span>
            <span className="v">Auditório CEITEC</span>
          </div>
        </div>

        <div className="board-script">
          Conectando ideias e<br/>criando o futuro!
        </div>
      </div>
    </div>
  );
};

window.CircuitHero = CircuitHero;
