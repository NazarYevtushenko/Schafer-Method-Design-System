/* Schafer Method — UI-kit primitives (browser-runnable, no imports).
   Cosmetic recreations of the design-system components, exported to window
   so the landing-page screens can compose them via in-browser Babel. */

const SVG_ICONS = {
  "arrow-outward": { vb: "0 0 12.394 12.394", w: 12.394, d: "M 1.044 12.394 L 0 11.35 L 9.84 1.5 L 0.894 1.5 L 0.894 0 L 12.394 0 L 12.394 11.5 L 10.894 11.5 L 10.894 2.554 L 1.044 12.394 Z" },
  "arrow-forward": { vb: "0 0 15 15", w: 15, d: "M 12.127 8.25 L 0 8.25 L 0 6.75 L 12.127 6.75 L 6.431 1.054 L 7.5 0 L 15 7.5 L 7.5 15 L 6.431 13.946 L 12.127 8.25 Z" },
  close: { vb: "0 0 13.308 13.308", w: 13.308, d: "M 1.054 13.308 L 0 12.254 L 5.6 6.654 L 0 1.054 L 1.054 0 L 6.654 5.6 L 12.254 0 L 13.308 1.054 L 7.708 6.654 L 13.308 12.254 L 12.254 13.308 L 6.654 7.708 L 1.054 13.308 Z" },
  add: { vb: "0 0 13 13", w: 13, d: "M 5.75 13 L 5.75 7.25 L 0 7.25 L 0 5.75 L 5.75 5.75 L 5.75 0 L 7.25 0 L 7.25 5.75 L 13 5.75 L 13 7.25 L 7.25 7.25 L 7.25 13 Z" },
  remove: { vb: "0 0 13 1.5", w: 13, d: "M 0 0 L 13 0 L 13 1.5 L 0 1.5 Z" },
};
const ROT = { up: 180, right: -90, down: 0, left: 90 };

function KIcon({ name = "arrow-outward", size = 24, direction, color = "currentColor" }) {
  const p = SVG_ICONS[name];
  if (!p) return null;
  const r = direction != null ? (ROT[direction] || 0) : 0;
  const h = (p.vb.split(" ")[3]) * (size / 24);
  return (
    <span style={{ display: "inline-flex", width: size, height: size, alignItems: "center", justifyContent: "center", color }}>
      <svg width={p.w * (size / 24)} height={h} viewBox={p.vb} fill={color} style={{ transform: r ? `rotate(${r}deg)` : undefined }}>
        <path d={p.d} fillRule="nonzero" />
      </svg>
    </span>
  );
}

const BTN = {
  accent: { bg: "var(--ball)", fg: "var(--navy)", chip: "var(--navy)", chipFg: "var(--ball)", bd: "none" },
  light: { bg: "var(--white)", fg: "var(--navy)", chip: "var(--navy)", chipFg: "var(--white)", bd: "none" },
  navy: { bg: "var(--navy)", fg: "var(--white)", chip: "var(--ball)", chipFg: "var(--navy)", bd: "none" },
  glass: { bg: "var(--white-16)", fg: "var(--white)", chip: "var(--white-16)", chipFg: "var(--white)", bd: "1px solid var(--white-40)" },
};

function KButton({ children, variant = "accent", size = "sm", arrow, price, fullWidth, onClick, style = {} }) {
  const v = BTN[variant];
  const h = size === "md" ? 44 : 36;
  const padX = size === "md" ? 20 : 16;
  const glass = variant === "glass";
  return (
    <button onClick={onClick} className="kbtn" style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "none", border: "none", padding: 0, cursor: "pointer", width: fullWidth ? "100%" : undefined, ...style }}>
      <span className="kbtn-pill" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, height: h, padding: price ? `0 6px 0 ${padX}px` : `0 ${padX}px`, borderRadius: 100, background: v.bg, color: v.fg, border: v.bd, backdropFilter: glass ? "blur(20px)" : undefined, fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, letterSpacing: ".04em", lineHeight: 1, whiteSpace: "nowrap", width: fullWidth ? "100%" : undefined, boxSizing: "border-box" }}>
        {children}
        {price != null && <span style={{ display: "inline-flex", alignItems: "center", height: h - 8, padding: "0 12px", borderRadius: 100, background: v.chip, color: v.chipFg, fontWeight: 500, fontSize: 12 }}>{price}</span>}
      </span>
      {arrow && <span className="kbtn-circle" style={{ width: h, height: h, display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: 100, background: v.bg, color: v.fg, border: v.bd, backdropFilter: glass ? "blur(20px)" : undefined, flex: "none" }}><KIcon name="arrow-outward" size={size === "md" ? 20 : 18} color={v.fg} /></span>}
    </button>
  );
}

const ICB = {
  ghost: { bg: "transparent", bd: "1px solid var(--white-40)", fg: "var(--white)" },
  glass: { bg: "var(--white-16)", bd: "1px solid var(--white-40)", fg: "var(--white)" },
  solid: { bg: "var(--white-40)", bd: "none", fg: "var(--white)" },
  accent: { bg: "var(--ball)", bd: "none", fg: "var(--navy)" },
  light: { bg: "var(--white)", bd: "none", fg: "var(--navy)" },
};
function KIconButton({ name = "arrow-forward", direction, variant = "ghost", size = 48, onClick, style = {} }) {
  const v = ICB[variant];
  return (
    <button onClick={onClick} className="kicb" style={{ width: size, height: size, display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: 100, background: v.bg, border: v.bd, color: v.fg, cursor: "pointer", ...style }}>
      <KIcon name={name} direction={direction} size={Math.round(size * 0.42)} color={v.fg} />
    </button>
  );
}

function KMenuItem({ children, active, onClick }) {
  return (
    <button className="kmenu" data-active={active ? "true" : "false"} onClick={onClick} style={{ position: "relative", display: "inline-flex", flexDirection: "column", gap: 8, alignItems: "flex-start", background: "none", border: "none", padding: 0, cursor: "pointer", fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, letterSpacing: ".04em", color: "var(--white)" }}>
      <span>{children}</span>
      <span className="kmenu-rule" />
    </button>
  );
}

const TAGV = {
  dark: { bg: "var(--navy)", fg: "var(--ball)", bd: "none" },
  accent: { bg: "var(--ball)", fg: "var(--navy)", bd: "none" },
  glass: { bg: "var(--white-16)", fg: "var(--white)", bd: "none" },
  light: { bg: "var(--white)", fg: "var(--navy)", bd: "none" },
  outline: { bg: "transparent", fg: "var(--white)", bd: "1px solid var(--white-40)" },
};
function KTag({ children, variant = "dark", style = {} }) {
  const v = TAGV[variant];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 6, height: 28, padding: "0 12px", borderRadius: 100, background: v.bg, color: v.fg, border: v.bd, fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, letterSpacing: ".04em", lineHeight: 1, whiteSpace: "nowrap", ...style }}>{children}</span>;
}

function KLogo({ size = 28, color = "var(--white)", sub = "METHOD", word = "SCHAFER" }) {
  const height = size * 1.35;
  return (
    <img
      src="../../assets/logo/GERMAN SCHAFER_logo horizontal 2-26 white.png"
      alt="Schafer Method"
      style={{ display: "block", height, width: "auto", maxWidth: "100%", objectFit: "contain", flex: "none", color }}
    />
  );
}

Object.assign(window, { KIcon, KButton, KIconButton, KMenuItem, KTag, KLogo });
