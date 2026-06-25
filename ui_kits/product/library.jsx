/* Library — "My Courses" */

const OWNED = [
  { id: 1, progress: 100 },
  { id: 3, progress: 45 },
  { id: 4, progress: 70 },
  { id: 7, progress: 15 },
];

function LibraryPage() {
  const c = useCart();
  const [open, setOpen] = React.useState(false);
  const owned = OWNED.map((o) => ({ ...byId(o.id), progress: o.progress })).filter(Boolean);
  const current = owned.find((o) => o.progress > 0 && o.progress < 100) || owned[0];

  return (
    <div style={{ background: "var(--navy)", minHeight: "100vh" }}>
      <TopNav active="My Library" cartCount={c.count} onCart={() => setOpen(true)} />

      {/* Continue learning hero */}
      <section data-screen-label="Continue" style={{ padding: "48px 56px 0" }}>
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".4em", color: "var(--ball)" }}>CONTINUE LEARNING</span>
        <div style={{ position: "relative", marginTop: 18, borderRadius: 20, overflow: "hidden", minHeight: 320, display: "flex", alignItems: "flex-end", padding: 40 }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(110deg, rgba(15,23,34,.92) 30%, rgba(15,23,34,.4) 100%), url(" + current.img + ") center/cover no-repeat" }} />
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 18, maxWidth: 560 }}>
            <KTag variant="accent">{current.category}</KTag>
            <h1 style={{ margin: 0, fontWeight: 900, fontStyle: "italic", fontSize: 46, lineHeight: 1, letterSpacing: ".01em", color: "#fff" }}>{current.name}</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ flex: 1, maxWidth: 280, height: 6, background: "var(--white-16)", borderRadius: 6, overflow: "hidden" }}>
                <div style={{ height: "100%", width: current.progress + "%", background: "var(--ball)", borderRadius: 6 }} />
              </div>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,.8)" }}>{current.progress}% complete</span>
            </div>
            <a href={`lesson.html?id=${current.id}`} style={{ textDecoration: "none" }}><KButton variant="accent" arrow size="md">Resume module</KButton></a>
          </div>
        </div>
      </section>

      <section data-screen-label="My courses" style={{ padding: "56px 56px 80px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 28 }}>
          <h2 style={{ margin: 0, fontWeight: 900, fontSize: 36, letterSpacing: ".02em", color: "#fff" }}>My Modules</h2>
          <a href="category.html" style={{ textDecoration: "none" }}><KButton variant="glass" arrow>Browse more</KButton></a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 26 }}>
          {owned.map((o) => (
            <a key={o.id} href={`lesson.html?id=${o.id}`} className="prodcard" style={{ textDecoration: "none", borderRadius: 18, overflow: "hidden", background: "var(--navy-deep)", border: "1px solid var(--white-16)", display: "flex", flexDirection: "column" }}>
              <div style={{ position: "relative", height: 170 }}>
                <img src={o.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(3,3,4,.15), rgba(15,23,34,.7))" }} />
                <span style={{ position: "absolute", left: 14, top: 14 }}><KTag variant={o.progress === 100 ? "accent" : "glass"}>{o.progress === 100 ? "Completed" : "In progress"}</KTag></span>
                <span style={{ position: "absolute", right: 14, bottom: 14, width: 44, height: 44, borderRadius: 100, background: "var(--ball)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ width: 0, height: 0, borderTop: "8px solid transparent", borderBottom: "8px solid transparent", borderLeft: "13px solid var(--navy)", marginLeft: 3 }} />
                </span>
              </div>
              <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
                <span style={{ fontSize: 18, fontWeight: 500, color: "#fff", lineHeight: 1.2 }}>{o.name}</span>
                <span style={{ fontSize: 12, letterSpacing: ".04em", color: "rgba(255,255,255,.5)" }}>{o.lessons} lessons · {o.duration}</span>
                <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ flex: 1, height: 5, background: "var(--white-16)", borderRadius: 6, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: o.progress + "%", background: "var(--ball)", borderRadius: 6 }} />
                  </div>
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,.6)" }}>{o.progress}%</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <SiteFooter />
      <CartDrawer open={open} onClose={() => setOpen(false)} cart={c.cart} add={c.add} remove={c.remove} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<LibraryPage />);
