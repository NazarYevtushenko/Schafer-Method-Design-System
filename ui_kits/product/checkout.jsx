/* Checkout page */

function CheckoutPage() {
  const c = useCart();
  const [open, setOpen] = React.useState(false);
  const [code, setCode] = React.useState("");
  const [applied, setApplied] = React.useState(null);
  const [msg, setMsg] = React.useState(null);
  const [placed, setPlaced] = React.useState(false);

  const items = PRODUCTS.filter((p) => c.cart[p.id]);
  const distinct = items.length;
  const subtotal = items.reduce((s, p) => s + p.price * c.cart[p.id], 0);
  const discount = applied ? subtotal * (applied.off / 100) : 0;
  const total = subtotal - discount;
  const suggested = activeTier(distinct);

  const apply = () => {
    const match = TIERS.find((t) => t.code.toLowerCase() === code.trim().toLowerCase());
    if (!match) { setApplied(null); setMsg({ ok: false, text: "That code isn't valid." }); return; }
    if (distinct < match.count) { setApplied(null); setMsg({ ok: false, text: `Add ${match.count - distinct} more module${match.count - distinct > 1 ? "s" : ""} to use ${match.code}.` }); return; }
    setApplied(match); setMsg({ ok: true, text: `${match.off}% bundle discount applied.` });
  };

  if (placed) {
    return (
      <div style={{ background: "var(--navy)", minHeight: "100vh" }}>
        <TopNav active="" cartCount={0} onCart={() => {}} />
        <section style={{ padding: "120px 56px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24 }}>
          <span style={{ width: 84, height: 84, borderRadius: 100, background: "var(--ball)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><KIcon name="arrow-forward" size={34} color="var(--navy)" /></span>
          <h1 style={{ margin: 0, fontWeight: 900, fontStyle: "italic", fontSize: 56, letterSpacing: ".01em", color: "#fff" }}>You're in.</h1>
          <p style={{ margin: 0, maxWidth: 460, fontSize: 15, lineHeight: 1.5, color: "rgba(255,255,255,.78)" }}>Your modules are unlocked and waiting in your library. Check your inbox for the receipt.</p>
          <a href="library.html" style={{ textDecoration: "none" }}><KButton variant="accent" arrow size="md">Go to My Library</KButton></a>
        </section>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div style={{ background: "var(--navy)", minHeight: "100vh" }}>
      <TopNav active="" cartCount={c.count} onCart={() => setOpen(true)} />
      <section data-screen-label="Checkout" style={{ padding: "48px 56px 80px" }}>
        <h1 style={{ margin: "0 0 36px", fontWeight: 900, fontStyle: "italic", fontSize: 56, letterSpacing: ".01em", color: "#fff" }}>Checkout</h1>

        {items.length === 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start", padding: 48, borderRadius: 18, background: "var(--navy-deep)", border: "1px solid var(--white-16)" }}>
            <span style={{ fontSize: 18, color: "rgba(255,255,255,.7)" }}>Your cart is empty.</span>
            <a href="category.html" style={{ textDecoration: "none" }}><KButton variant="accent" arrow>Browse the catalog</KButton></a>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 48, alignItems: "start" }}>
            {/* Form */}
            <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
              <Block title="Contact">
                <Input label="Email address" placeholder="you@email.com" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <Input label="First name" placeholder="German" />
                  <Input label="Last name" placeholder="Schafer" />
                </div>
              </Block>
              <Block title="Payment">
                <Input label="Card number" placeholder="4242 4242 4242 4242" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <Input label="Expiry" placeholder="MM / YY" />
                  <Input label="CVC" placeholder="123" />
                </div>
                <Input label="Name on card" placeholder="German Schafer" />
              </Block>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "rgba(255,255,255,.5)" }}>
                <span style={{ width: 7, height: 7, borderRadius: 100, background: "var(--ball)" }} />Secure 256-bit encrypted checkout
              </div>
            </div>

            {/* Order summary */}
            <div style={{ position: "sticky", top: 96, display: "flex", flexDirection: "column", gap: 18, padding: 28, borderRadius: 18, background: "var(--navy-deep)", border: "1px solid var(--white-16)" }}>
              <span style={{ fontSize: 20, fontWeight: 500, color: "#fff" }}>Order summary</span>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {items.map((p) => (
                  <div key={p.id} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ position: "relative", flex: "none" }}>
                      <img src={p.img} alt="" style={{ width: 48, height: 48, borderRadius: 9, objectFit: "cover" }} />
                      <span style={{ position: "absolute", right: -6, top: -6, minWidth: 20, height: 20, padding: "0 5px", borderRadius: 100, background: "var(--ball)", color: "var(--navy)", fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{c.cart[p.id]}</span>
                    </div>
                    <span style={{ flex: 1, fontSize: 13, color: "#fff", lineHeight: 1.3 }}>{p.name}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{fmt(p.price * c.cart[p.id])}</span>
                  </div>
                ))}
              </div>

              {/* Promo */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 16, borderTop: "1px solid var(--white-16)" }}>
                <span style={{ fontSize: 12, letterSpacing: ".04em", color: "rgba(255,255,255,.6)" }}>PROMO CODE</span>
                <div style={{ display: "flex", gap: 10 }}>
                  <input className="field" value={code} onChange={(e) => setCode(e.target.value)} placeholder={suggested ? suggested.code : "Bundle code"} style={{ flex: 1, height: 44 }} />
                  <KButton variant="light" onClick={apply}>Apply</KButton>
                </div>
                {msg && <span style={{ fontSize: 12, color: msg.ok ? "var(--ball)" : "#ff8c8c" }}>{msg.text}</span>}
                {!applied && suggested && <span style={{ fontSize: 12, color: "rgba(255,255,255,.5)" }}>Tip: use code <b style={{ color: "var(--ball)" }}>{suggested.code}</b> for {suggested.off}% off.</span>}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 16, borderTop: "1px solid var(--white-16)" }}>
                <Row label="Subtotal" val={fmt(subtotal)} />
                {applied && <Row label={`Discount · ${applied.code}`} val={"−" + fmt(discount)} accent />}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 8, borderTop: "1px solid var(--white-16)" }}>
                  <span style={{ fontSize: 15, color: "#fff" }}>Total</span>
                  <span style={{ fontSize: 30, fontWeight: 900, fontStyle: "italic", color: "#fff" }}>{fmt(total)}</span>
                </div>
              </div>
              <KButton variant="accent" arrow fullWidth onClick={() => { c.clear(); setPlaced(true); }}>Pay {fmt(total)}</KButton>
            </div>
          </div>
        )}
      </section>
      <SiteFooter />
      <CartDrawer open={open} onClose={() => setOpen(false)} cart={c.cart} add={c.add} remove={c.remove} />
    </div>
  );
}

function Block({ title, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <span style={{ fontSize: 20, fontWeight: 500, color: "#fff" }}>{title}</span>
      {children}
    </div>
  );
}
function Input({ label, placeholder }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <span style={{ fontSize: 12, letterSpacing: ".04em", color: "rgba(255,255,255,.6)" }}>{label}</span>
      <input className="field" placeholder={placeholder} />
    </label>
  );
}
function Row({ label, val, accent }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: accent ? "var(--ball)" : "rgba(255,255,255,.7)" }}>
      <span>{label}</span><span>{val}</span>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<CheckoutPage />);
