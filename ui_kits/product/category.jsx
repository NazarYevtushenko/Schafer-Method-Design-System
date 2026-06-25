/* Category / catalog page */

function CatProductCard({ p, qty, onAdd }) {
  return (
    <div className="prodcard" style={{ position: "relative", borderRadius: 18, overflow: "hidden", background: "var(--navy-deep)", boxShadow: qty ? "inset 0 0 0 1.5px var(--ball)" : "inset 0 0 0 1px var(--white-16)", display: "flex", flexDirection: "column" }}>
      <a href={`product.html?id=${p.id}`} style={{ display: "block", position: "relative", height: 200, overflow: "hidden" }}>
        <img src={p.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(3,3,4,.3) 0%, rgba(3,3,4,0) 50%, rgba(15,23,34,.8) 100%)" }} />
        <span style={{ position: "absolute", left: 16, top: 16 }}><KTag variant="accent">{p.category}</KTag></span>
        {qty > 0 && <span style={{ position: "absolute", right: 16, top: 16, minWidth: 24, height: 24, padding: "0 7px", borderRadius: 100, background: "var(--ball)", color: "var(--navy)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12 }}>{qty}</span>}
      </a>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "20px 22px 22px", flex: 1 }}>
        <a href={`product.html?id=${p.id}`} style={{ textDecoration: "none" }}>
          <span style={{ fontSize: 19, fontWeight: 500, letterSpacing: ".02em", lineHeight: 1.15, color: "#fff", display: "block" }}>{p.name}</span>
        </a>
        <div style={{ display: "flex", gap: 14, fontSize: 12, letterSpacing: ".04em", color: "rgba(255,255,255,.55)" }}>
          <span>{p.level}</span><span>·</span><span>{p.lessons} lessons</span><span>·</span><span>{p.duration}</span>
        </div>
        <span style={{ fontSize: 13, lineHeight: 1.5, color: "rgba(255,255,255,.62)", flex: 1, textWrap: "pretty" }}>{p.desc}</span>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 4 }}>
          <span style={{ fontSize: 22, fontWeight: 900, fontStyle: "italic", color: "var(--ball)" }}>{fmt(p.price)}</span>
          <KButton variant="accent" arrow onClick={onAdd}>Add to cart</KButton>
        </div>
      </div>
    </div>
  );
}

function CategoryPage() {
  const c = useCart();
  const [open, setOpen] = React.useState(false);
  const [cat, setCat] = React.useState("All");
  const [sort, setSort] = React.useState("Featured");
  let list = PRODUCTS.filter((p) => cat === "All" || p.category === cat);
  if (sort === "Price ↑") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "Price ↓") list = [...list].sort((a, b) => b.price - a.price);

  return (
    <div style={{ background: "var(--navy)", minHeight: "100vh" }}>
      <TopNav active="Catalog" cartCount={c.count} onCart={() => setOpen(true)} />
      <section data-screen-label="Catalog hero" style={{ position: "relative", overflow: "hidden", padding: "84px 56px 64px" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(19,29,42,.6), rgba(19,29,42,.95)), url(" + IMG.court + ") center 28%/cover no-repeat" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 16, maxWidth: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 7, height: 7, borderRadius: 100, background: "var(--ball)" }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".4em", color: "var(--ball)" }}>THE FULL CATALOG</span>
          </div>
          <h1 style={{ margin: 0, fontWeight: 900, fontStyle: "italic", fontSize: 68, lineHeight: .94, letterSpacing: ".01em", color: "#fff" }}>All Modules</h1>
          <p style={{ margin: 0, maxWidth: 540, fontSize: 15, lineHeight: 1.5, color: "rgba(255,255,255,.82)" }}>
            The complete Schafer Method, module by module. Filter by pillar, take what you need, and bundle to save.
          </p>
        </div>
      </section>

      <section data-screen-label="Catalog" style={{ padding: "40px 56px 80px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, marginBottom: 32, flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {CATEGORIES.map((x) => <button key={x} className="chip" data-on={cat === x} onClick={() => setCat(x)}>{x}</button>)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 12, letterSpacing: ".04em", color: "rgba(255,255,255,.5)" }}>SORT</span>
            {["Featured", "Price ↑", "Price ↓"].map((s) => <button key={s} className="chip" data-on={sort === s} onClick={() => setSort(s)}>{s}</button>)}
          </div>
        </div>
        <div style={{ fontSize: 13, letterSpacing: ".04em", color: "rgba(255,255,255,.5)", marginBottom: 20 }}>{list.length} modules</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 26 }}>
          {list.map((p) => <CatProductCard key={p.id} p={p} qty={c.cart[p.id] || 0} onAdd={() => c.add(p.id)} />)}
        </div>
      </section>

      <SiteFooter />
      <CartDrawer open={open} onClose={() => setOpen(false)} cart={c.cart} add={c.add} remove={c.remove} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<CategoryPage />);
