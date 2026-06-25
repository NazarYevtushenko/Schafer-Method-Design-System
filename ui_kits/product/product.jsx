/* Product (module) detail page */

function PlayPreview({ img }) {
  const [playing, setPlaying] = React.useState(false);
  return (
    <div style={{ position: "relative", borderRadius: 18, overflow: "hidden", aspectRatio: "16/9", background: "#000" }}>
      <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: playing ? .5 : .85 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(3,3,4,.2), rgba(3,3,4,.55))" }} />
      <button onClick={() => setPlaying((p) => !p)} className="kicb" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 84, height: 84, borderRadius: 100, background: "var(--ball)", border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
        {playing
          ? <span style={{ display: "flex", gap: 6 }}><span style={{ width: 7, height: 26, background: "var(--navy)", borderRadius: 2 }} /><span style={{ width: 7, height: 26, background: "var(--navy)", borderRadius: 2 }} /></span>
          : <span style={{ width: 0, height: 0, borderTop: "15px solid transparent", borderBottom: "15px solid transparent", borderLeft: "24px solid var(--navy)", marginLeft: 6 }} />}
      </button>
      <span style={{ position: "absolute", left: 18, bottom: 16, fontSize: 12, letterSpacing: ".04em", color: "#fff", background: "rgba(3,3,4,.5)", padding: "6px 12px", borderRadius: 100, backdropFilter: "blur(8px)" }}>Free preview · 1:24</span>
    </div>
  );
}

function ProductPage() {
  const c = useCart();
  const [open, setOpen] = React.useState(false);
  const [tab, setTab] = React.useState("Overview");
  const params = new URLSearchParams(location.search);
  const id = parseInt(params.get("id") || "3", 10);
  const p = byId(id) || PRODUCTS[0];
  const qty = c.cart[p.id] || 0;
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  const relatedFill = related.length ? related : PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3);

  return (
    <div style={{ background: "var(--navy)", minHeight: "100vh" }}>
      <TopNav active="Catalog" cartCount={c.count} onCart={() => setOpen(true)} />

      <section data-screen-label="Product" style={{ padding: "40px 56px 0" }}>
        <div style={{ display: "flex", gap: 10, fontSize: 12, letterSpacing: ".04em", color: "rgba(255,255,255,.5)", marginBottom: 28 }}>
          <a href="category.html" style={{ textDecoration: "none", color: "rgba(255,255,255,.5)" }}>Catalog</a><span>/</span>
          <a href={`category.html`} style={{ textDecoration: "none", color: "rgba(255,255,255,.5)" }}>{p.category}</a><span>/</span>
          <span style={{ color: "var(--ball)" }}>{p.name}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 48, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <PlayPreview img={p.img} />
            <div style={{ display: "flex", gap: 8, borderBottom: "1px solid var(--white-16)" }}>
              {["Overview", "Curriculum", "Reviews"].map((t) => (
                <button key={t} onClick={() => setTab(t)} style={{ appearance: "none", background: "none", border: "none", cursor: "pointer", padding: "12px 4px", marginRight: 20, fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, letterSpacing: ".02em", color: tab === t ? "#fff" : "rgba(255,255,255,.5)", borderBottom: tab === t ? "2px solid var(--ball)" : "2px solid transparent", marginBottom: -1 }}>{t}</button>
              ))}
            </div>

            {tab === "Overview" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,.82)", textWrap: "pretty" }}>{p.long}</p>
                <div>
                  <h3 style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 500, color: "#fff" }}>What you'll learn</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    {p.learn.map((l) => (
                      <div key={l} style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
                        <span style={{ width: 20, height: 20, borderRadius: 100, background: "var(--ball)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none", marginTop: 1 }}><KIcon name="arrow-forward" size={11} color="var(--navy)" /></span>
                        <span style={{ fontSize: 14, lineHeight: 1.45, color: "rgba(255,255,255,.85)" }}>{l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "Curriculum" && (
              <div style={{ display: "flex", flexDirection: "column" }}>
                {p.curriculum.map(([t, len], i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0", borderBottom: "1px solid var(--white-16)" }}>
                    <span style={{ width: 30, height: 30, borderRadius: 100, background: "var(--white-16)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "var(--ball)", flex: "none" }}>{i + 1}</span>
                    <span style={{ flex: 1, fontSize: 14, color: "#fff" }}>{t}</span>
                    {i === 0 && <KTag variant="outline">Preview</KTag>}
                    <span style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}>{len}</span>
                  </div>
                ))}
              </div>
            )}

            {tab === "Reviews" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {REVIEWS.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, padding: 20, borderRadius: 14, background: "var(--navy-deep)", border: "1px solid var(--white-16)" }}>
                    <img src={r.img} alt="" style={{ width: 48, height: 48, borderRadius: 100, objectFit: "cover", flex: "none" }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 14, fontWeight: 500, color: "#fff" }}>{r.name}</span>
                        <Stars n={r.stars} />
                      </div>
                      <span style={{ fontSize: 12, color: "rgba(255,255,255,.5)" }}>{r.role}</span>
                      <p style={{ margin: "4px 0 0", fontSize: 14, lineHeight: 1.5, color: "rgba(255,255,255,.8)" }}>{r.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sticky buy box */}
          <div style={{ position: "sticky", top: 96, display: "flex", flexDirection: "column", gap: 20, padding: 28, borderRadius: 18, background: "var(--navy-deep)", border: "1px solid var(--white-16)" }}>
            <KTag variant="accent">{p.category}</KTag>
            <h1 style={{ margin: 0, fontWeight: 900, fontStyle: "italic", fontSize: 34, lineHeight: 1.02, letterSpacing: ".01em", color: "#fff" }}>{p.name}</h1>
            <div style={{ display: "flex", gap: 14, fontSize: 12, letterSpacing: ".04em", color: "rgba(255,255,255,.6)" }}>
              <span>{p.level}</span><span>·</span><span>{p.lessons} lessons</span><span>·</span><span>{p.duration}</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, paddingTop: 4 }}>
              <span style={{ fontSize: 44, fontWeight: 900, fontStyle: "italic", color: "var(--ball)" }}>{fmt(p.price)}</span>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,.5)" }}>one-time · lifetime access</span>
            </div>
            {qty > 0 ? (
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, justifyContent: "center", height: 44, borderRadius: 100, background: "var(--white-16)", border: "1px solid var(--white-40)" }}>
                  <button onClick={() => c.remove(p.id)} className="kicb" style={{ width: 32, height: 32, borderRadius: 100, background: "transparent", border: "none", color: "#fff", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><KIcon name="remove" size={13} color="#fff" /></button>
                  <span style={{ minWidth: 20, textAlign: "center", fontSize: 15, fontWeight: 700, color: "#fff" }}>{qty}</span>
                  <button onClick={() => c.add(p.id)} className="kicb" style={{ width: 32, height: 32, borderRadius: 100, background: "transparent", border: "none", color: "#fff", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><KIcon name="add" size={13} color="#fff" /></button>
                </div>
                <a href="checkout.html" style={{ textDecoration: "none", flex: 1 }}><KButton variant="accent" arrow fullWidth>Checkout</KButton></a>
              </div>
            ) : (
              <KButton variant="accent" arrow fullWidth onClick={() => c.add(p.id)}>Add to cart</KButton>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 8, borderTop: "1px solid var(--white-16)" }}>
              {["Lifetime access on any device", "On-court demonstrations", "100% satisfaction guarantee"].map((f) => (
                <div key={f} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ width: 16, height: 16, borderRadius: 100, background: "var(--ball)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}><KIcon name="arrow-forward" size={9} color="var(--navy)" /></span>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,.75)" }}>{f}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 12, lineHeight: 1.45, color: "rgba(255,255,255,.55)", background: "var(--white-16)", borderRadius: 10, padding: 14 }}>
              Buy 2+ modules and unlock <b style={{ color: "var(--ball)" }}>up to 25% off</b> with a bundle code at checkout.
            </div>
          </div>
        </div>
      </section>

      {/* Coach + Related */}
      <section style={{ padding: "72px 56px 0" }}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", padding: 28, borderRadius: 18, background: "var(--ball)" }}>
          <img src={IMG.coach} alt="" style={{ width: 80, height: 80, borderRadius: 100, objectFit: "cover", flex: "none" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".3em", color: "rgba(3,3,4,.6)" }}>YOUR COACH</span>
            <span style={{ fontSize: 22, fontWeight: 900, fontStyle: "italic", color: "var(--navy)" }}>German Schafer</span>
            <span style={{ fontSize: 14, color: "rgba(3,3,4,.72)", maxWidth: 620, lineHeight: 1.4 }}>Former professional tour player and National Coach for Germany, Sweden and the UK.</span>
          </div>
        </div>
      </section>

      <section data-screen-label="Related" style={{ padding: "64px 56px 80px" }}>
        <h2 style={{ margin: "0 0 28px", fontWeight: 900, fontSize: 36, letterSpacing: ".02em", color: "#fff" }}>More in {p.category}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 26 }}>
          {relatedFill.map((r) => (
            <a key={r.id} href={`product.html?id=${r.id}`} className="prodcard" style={{ textDecoration: "none", borderRadius: 16, overflow: "hidden", background: "var(--navy-deep)", border: "1px solid var(--white-16)", display: "block" }}>
              <div style={{ position: "relative", height: 150 }}>
                <img src={r.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(3,3,4,.1), rgba(15,23,34,.7))" }} />
              </div>
              <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 500, color: "#fff", lineHeight: 1.2 }}>{r.name}</span>
                <span style={{ fontSize: 18, fontWeight: 900, fontStyle: "italic", color: "var(--ball)" }}>{fmt(r.price)}</span>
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

ReactDOM.createRoot(document.getElementById("root")).render(<ProductPage />);
