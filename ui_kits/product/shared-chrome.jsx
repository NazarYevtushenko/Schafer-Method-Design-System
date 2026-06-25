/* Schafer Method — shared page chrome: cart store, top nav, footer, cart drawer, stars.
   Cart persists in localStorage so it carries across pages. */

const CART_KEY = "sm_cart_v1";
function readCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { return {}; }
}
function writeCart(c) { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {} }

function useCart() {
  const [cart, setCart] = React.useState(readCart);
  React.useEffect(() => { writeCart(cart); }, [cart]);
  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id) => setCart((c) => { const n = (c[id] || 0) - 1; const x = { ...c }; if (n <= 0) delete x[id]; else x[id] = n; return x; });
  const clear = () => setCart({});
  const count = Object.values(cart).reduce((s, n) => s + n, 0);
  const distinct = Object.keys(cart).length;
  return { cart, add, remove, clear, count, distinct };
}

const TIERS = [
  { count: 2, code: "2TEST", off: 14 },
  { count: 4, code: "4TEST", off: 20 },
  { count: 5, code: "5TEST", off: 25 },
];
function activeTier(n) { let t = null; for (const x of TIERS) if (n >= x.count) t = x; return t; }
function nextTier(n) { for (const x of TIERS) if (n < x.count) return x; return null; }

function Stars({ n = 5, size = 13, color = "var(--ball)" }) {
  return (
    <span style={{ display: "inline-flex", gap: 2 }} aria-label={n + " stars"}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i < n ? color : "rgba(255,255,255,.2)"}>
          <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7z" />
        </svg>
      ))}
    </span>
  );
}

function TopNav({ active, cartCount, onCart }) {
  const links = [["Store", "../store/index.html"], ["Catalog", "category.html"], ["My Library", "library.html"], ["Account", "#"]];
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 30, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 56px", background: "rgba(19,29,42,.78)", backdropFilter: "blur(16px)", borderBottom: "1px solid var(--white-16)" }}>
      <a href="category.html" style={{ textDecoration: "none" }}><KLogo size={23} sub="ONLINE" /></a>
      <div style={{ display: "flex", gap: 34 }}>
        {links.map(([l, href]) => (
          <a key={l} href={href} style={{ textDecoration: "none" }}><KMenuItem active={active === l}>{l}</KMenuItem></a>
        ))}
      </div>
      <button onClick={onCart} className="kbtn" style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 40, padding: "0 8px 0 18px", borderRadius: 100, background: "var(--white-16)", border: "1px solid var(--white-40)", color: "#fff", cursor: "pointer", fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 12, letterSpacing: ".04em" }}>
        Cart
        <span style={{ minWidth: 24, height: 24, padding: "0 7px", borderRadius: 100, background: cartCount ? "var(--ball)" : "var(--white-40)", color: "var(--navy)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12 }}>{cartCount}</span>
      </button>
    </div>
  );
}

function SiteFooter() {
  const cols = [["Course", ["Catalog", "Pricing", "Meet Your Coach"]], ["Account", ["My Library", "Orders", "Settings"]], ["Support", ["FAQ", "Contact", "Guarantee"]]];
  return (
    <footer style={{ background: "var(--navy-deep)", padding: "56px 56px 36px", display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr repeat(3,1fr)", gap: 40 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 300 }}>
          <KLogo size={24} sub="ONLINE" />
          <span style={{ fontSize: 13, lineHeight: 1.5, color: "rgba(255,255,255,.55)" }}>Professional padel coaching, on demand. The exact method used to take players from gifted amateurs to national champions.</span>
        </div>
        {cols.map(([h, items]) => (
          <div key={h} style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".3em", color: "var(--ball)" }}>{h.toUpperCase()}</span>
            {items.map((it) => <a key={it} href="#" style={{ fontSize: 13, color: "rgba(255,255,255,.7)", textDecoration: "none" }}>{it}</a>)}
          </div>
        ))}
      </div>
      <div style={{ paddingTop: 22, borderTop: "1px solid var(--white-16)", fontSize: 12, color: "rgba(255,255,255,.45)", letterSpacing: ".04em" }}>© 2026 The Schafer Method. All rights reserved.</div>
    </footer>
  );
}

function CartDrawer({ open, onClose, cart, add, remove }) {
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const count = items.reduce((s, p) => s + cart[p.id], 0);
  const distinct = items.length;
  const subtotal = items.reduce((s, p) => s + p.price * cart[p.id], 0);
  const tier = activeTier(distinct);
  const next = nextTier(distinct);
  const discount = tier ? subtotal * (tier.off / 100) : 0;
  return (
    <React.Fragment>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(3,3,4,.5)", opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none", transition: "opacity .3s", zIndex: 40 }} />
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: 420, maxWidth: "100%", background: "var(--navy)", borderLeft: "1px solid var(--white-16)", transform: open ? "translateX(0)" : "translateX(100%)", transition: "transform .34s cubic-bezier(.4,0,.1,1)", zIndex: 41, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 26px", borderBottom: "1px solid var(--white-16)" }}>
          <span style={{ fontSize: 20, fontWeight: 500, color: "#fff" }}>Your Cart</span>
          <button onClick={onClose} className="kicb" style={{ width: 38, height: 38, borderRadius: 100, background: "var(--white-16)", border: "1px solid var(--white-40)", color: "#fff", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><KIcon name="close" size={13} color="#fff" /></button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
          {items.length === 0 && <span style={{ fontSize: 14, color: "rgba(255,255,255,.5)", marginTop: 20 }}>Your cart is empty.</span>}
          {items.map((p) => (
            <div key={p.id} style={{ display: "flex", gap: 13, alignItems: "center" }}>
              <img src={p.img} alt="" style={{ width: 52, height: 52, borderRadius: 9, objectFit: "cover", flex: "none" }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: "#fff", lineHeight: 1.2 }}>{p.name}</span>
                <span style={{ fontSize: 13, color: "var(--ball)", fontWeight: 700 }}>{fmt(p.price * cart[p.id])}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <button onClick={() => remove(p.id)} className="kicb" style={{ width: 28, height: 28, borderRadius: 100, background: "var(--white-16)", border: "none", color: "#fff", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><KIcon name="remove" size={11} color="#fff" /></button>
                <span style={{ minWidth: 14, textAlign: "center", fontSize: 13, fontWeight: 700, color: "#fff" }}>{cart[p.id]}</span>
                <button onClick={() => add(p.id)} className="kicb" style={{ width: 28, height: 28, borderRadius: 100, background: "var(--ball)", border: "none", color: "var(--navy)", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><KIcon name="add" size={11} color="var(--navy)" /></button>
              </div>
            </div>
          ))}
        </div>
        {next && distinct > 0 && (
          <div style={{ padding: "13px 26px", background: "var(--white-16)" }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,.8)" }}>Add {next.count - distinct} more to unlock <b style={{ color: "var(--ball)" }}>{next.off}% off</b></span>
          </div>
        )}
        <div style={{ padding: "20px 26px", borderTop: "1px solid var(--white-16)", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "rgba(255,255,255,.7)" }}><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
          {tier && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--ball)" }}><span>Bundle · {tier.code}</span><span>−{fmt(discount)}</span></div>}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 7, borderTop: "1px solid var(--white-16)" }}>
            <span style={{ fontSize: 14, color: "#fff" }}>Total</span>
            <span style={{ fontSize: 24, fontWeight: 900, fontStyle: "italic", color: "#fff" }}>{fmt(subtotal - discount)}</span>
          </div>
          <a href="checkout.html" style={{ textDecoration: "none" }}><KButton variant="accent" arrow fullWidth>Checkout{count ? ` · ${count}` : ""}</KButton></a>
        </div>
      </div>
    </React.Fragment>
  );
}

Object.assign(window, { useCart, TopNav, SiteFooter, CartDrawer, Stars, TIERS, activeTier, nextTier });
