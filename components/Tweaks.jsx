// Tweaks.jsx — floating panel to toggle visual direction, animations, density

const TweaksPanel = ({ tweaks, setTweak, visible }) => {
  if (!visible) return null;
  return (
    <div className="tweaks-panel">
      <h4>Tweaks</h4>

      <div className="tweak-row">
        <label>Direção visual</label>
        <div className="seg">
          <button
            className={tweaks.direction === "neon" ? "on" : ""}
            onClick={() => setTweak("direction", "neon")}
          >Neon Lab</button>
          <button
            className={tweaks.direction === "pop" ? "on" : ""}
            onClick={() => setTweak("direction", "pop")}
          >Maker Pop</button>
        </div>
      </div>

      <div className="tweak-row">
        <label>Animações de circuito</label>
        <div className="seg">
          <button
            className={tweaks.animationsOn ? "on" : ""}
            onClick={() => setTweak("animationsOn", true)}
          >On</button>
          <button
            className={!tweaks.animationsOn ? "on" : ""}
            onClick={() => setTweak("animationsOn", false)}
          >Off</button>
        </div>
      </div>

      <div className="tweak-row">
        <label>Densidade</label>
        <div className="seg">
          <button
            className={tweaks.density === "compact" ? "on" : ""}
            onClick={() => setTweak("density", "compact")}
          >Compact</button>
          <button
            className={tweaks.density === "comfortable" ? "on" : ""}
            onClick={() => setTweak("density", "comfortable")}
          >Comfy</button>
        </div>
      </div>
    </div>
  );
};

window.TweaksPanel = TweaksPanel;
