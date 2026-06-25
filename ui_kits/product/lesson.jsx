/* Lesson player */

function LessonPage() {
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get("id") || "3", 10);
  const p = byId(id) || PRODUCTS[0];
  const [active, setActive] = React.useState(0);
  const [done, setDone] = React.useState({});
  const [playing, setPlaying] = React.useState(false);
  const total = p.curriculum.length;
  const completedCount = Object.values(done).filter(Boolean).length;
  const pct = Math.round((completedCount / total) * 100);
  const [title, len] = p.curriculum[active];

  const complete = () => {
    setDone((d) => ({ ...d, [active]: true }));
    if (active < total - 1) { setActive(active + 1); setPlaying(false); }
  };

  return (
    <div style={{ background: "var(--navy)", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Slim player top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: "1px solid var(--white-16)", background: "var(--navy-deep)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <a href="library.html" className="kicb" style={{ width: 40, height: 40, borderRadius: 100, background: "var(--white-16)", border: "1px solid var(--white-40)", display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}><KIcon name="arrow-forward" direction="left" size={16} color="#fff" /></a>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span style={{ fontSize: 11, letterSpacing: ".3em", color: "var(--ball)", fontWeight: 700 }}>{p.category.toUpperCase()}</span>
            <span style={{ fontSize: 15, fontWeight: 500, color: "#fff" }}>{p.name}</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 160, height: 5, background: "var(--white-16)", borderRadius: 6, overflow: "hidden" }}>
            <div style={{ height: "100%", width: pct + "%", background: "var(--ball)", borderRadius: 6, transition: "width .3s ease" }} />
          </div>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,.7)" }}>{pct}%</span>
          <KLogo size={20} sub="ONLINE" />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", flex: 1, minHeight: 0 }}>
        {/* Player */}
        <div data-screen-label="Lesson" style={{ padding: "32px 40px", display: "flex", flexDirection: "column", gap: 24, overflowY: "auto" }}>
          <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", aspectRatio: "16/9", background: "#000" }}>
            <img src={p.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: .55 }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(3,3,4,.2), rgba(3,3,4,.5))" }} />
            <button onClick={() => setPlaying((x) => !x)} className="kicb" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 88, height: 88, borderRadius: 100, background: "var(--ball)", border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              {playing
                ? <span style={{ display: "flex", gap: 7 }}><span style={{ width: 8, height: 28, background: "var(--navy)", borderRadius: 2 }} /><span style={{ width: 8, height: 28, background: "var(--navy)", borderRadius: 2 }} /></span>
                : <span style={{ width: 0, height: 0, borderTop: "16px solid transparent", borderBottom: "16px solid transparent", borderLeft: "26px solid var(--navy)", marginLeft: 6 }} />}
            </button>
            {/* scrubber */}
            <div style={{ position: "absolute", left: 20, right: 20, bottom: 18, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,.3)", borderRadius: 6, overflow: "hidden" }}>
                <div style={{ height: "100%", width: playing ? "38%" : "8%", background: "var(--ball)", borderRadius: 6, transition: "width .4s ease" }} />
              </div>
              <span style={{ fontSize: 12, color: "#fff", letterSpacing: ".04em" }}>{len}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontSize: 12, letterSpacing: ".04em", color: "rgba(255,255,255,.5)" }}>Lesson {active + 1} of {total}</span>
            <h1 style={{ margin: 0, fontWeight: 900, fontStyle: "italic", fontSize: 34, letterSpacing: ".01em", color: "#fff" }}>{title}</h1>
            <p style={{ margin: "6px 0 0", maxWidth: 680, fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,.72)", textWrap: "pretty" }}>{p.long}</p>
          </div>

          <div style={{ display: "flex", gap: 14, alignItems: "center", paddingTop: 8 }}>
            <KButton variant="accent" arrow onClick={complete}>{done[active] ? "Completed" : "Mark complete"}{active < total - 1 ? " & continue" : ""}</KButton>
            {active > 0 && <button className="chip" onClick={() => { setActive(active - 1); setPlaying(false); }}>Previous</button>}
          </div>
        </div>

        {/* Curriculum sidebar */}
        <div style={{ borderLeft: "1px solid var(--white-16)", background: "var(--navy-deep)", display: "flex", flexDirection: "column", overflowY: "auto" }}>
          <div style={{ padding: "22px 24px", borderBottom: "1px solid var(--white-16)" }}>
            <span style={{ fontSize: 16, fontWeight: 500, color: "#fff" }}>Module content</span>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,.5)", marginTop: 4 }}>{completedCount} of {total} lessons · {p.duration}</div>
          </div>
          {p.curriculum.map(([t, l], i) => {
            const isActive = i === active;
            const isDone = done[i];
            return (
              <button key={i} onClick={() => { setActive(i); setPlaying(false); }} style={{ appearance: "none", textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, padding: "16px 24px", border: "none", borderBottom: "1px solid var(--white-16)", background: isActive ? "var(--white-16)" : "transparent", borderLeft: isActive ? "3px solid var(--ball)" : "3px solid transparent" }}>
                <span style={{ width: 28, height: 28, flex: "none", borderRadius: 100, background: isDone ? "var(--ball)" : "var(--white-16)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: isDone ? "var(--navy)" : "rgba(255,255,255,.7)" }}>
                  {isDone ? <KIcon name="arrow-forward" size={12} color="var(--navy)" /> : i + 1}
                </span>
                <span style={{ flex: 1, fontSize: 13, lineHeight: 1.3, color: isActive ? "#fff" : "rgba(255,255,255,.78)" }}>{t}</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,.45)" }}>{l}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<LessonPage />);
