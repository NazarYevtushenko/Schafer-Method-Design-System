<script>
/* Schafer Method catalog skin for Kajabi's Custom Code field.
   Paste this file's contents into Kajabi Page Settings > Custom Code. */
(function () {
  "use strict";

  var STYLE_ID = "schafer-method-catalog-skin";
  function installCatalogSkin() {
    if (document.getElementById(STYLE_ID)) return;

    var font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap";
    document.head.appendChild(font);

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.type = "text/css";
    style.textContent = String.raw`:root {
  --sm-navy: #131d2a;
  --sm-deep: #0f1722;
  --sm-ball: #dfff29;
  --sm-line: rgba(255, 255, 255, .16);
  --sm-muted: rgba(255, 255, 255, .62);
  --sm-font: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

html { padding-block-start: 0 !important; }
html, body#encore-theme {
  margin: 0;
  background: var(--sm-navy) !important;
  color: #fff;
  font-family: var(--sm-font) !important;
  -webkit-font-smoothing: antialiased;
}
body#encore-theme h1, body#encore-theme h2, body#encore-theme h3,
body#encore-theme h4, body#encore-theme p, body#encore-theme a,
body#encore-theme .btn { font-family: var(--sm-font) !important; }
#admin_bar_iframe { display: none !important; }

/* Header */
#section-header { position: sticky; top: 0; z-index: 100; }
#section-header .header {
  position: relative !important;
  border-bottom: 1px solid var(--sm-line);
  background: rgba(19, 29, 42, .82) !important;
  backdrop-filter: blur(16px);
}
#section-header .header__content--desktop { padding: 0 !important; background: transparent !important; }
#section-header .header__container {
  box-sizing: border-box; width: 100%; max-width: 1440px;
  height: 84px; min-height: 84px; padding: 0 60px;
}
#section-header .logo__image { width: 210px !important; max-height: 44px; object-fit: contain; }
#section-header .link-list { gap: 36px; }
#section-header .link-list__link {
  position: relative; margin: 0 !important; padding: 10px 0 !important;
  color: #fff !important; font-size: 12px; font-weight: 500; letter-spacing: .04em;
}
#section-header .link-list__link::after {
  position: absolute; right: 0; bottom: 3px; left: 0; height: 2px;
  border-radius: 2px; background: var(--sm-ball); content: "";
  transform: scaleX(0); transform-origin: left; transition: transform .2s ease;
}
#section-header .link-list__link:hover::after,
#section-header .header__block--menu .link-list__link:last-child::after { transform: scaleX(1); }

/* Section shells */
#section-1784820844031 .section__overlay,
#section-1784820923292 .section__overlay,
#section-1784821978351 .section__overlay,
#section-1784822467171 .section__overlay { background: var(--sm-navy) !important; }

#section-1784820844031 .container,
#section-1784820923292 .container,
#section-1784821978351 .container,
#section-1784822467171 .container,
#section-1784822722464 .container {
  max-width: 1320px !important; padding-right: 30px !important; padding-left: 30px !important;
}

/* Page intro */
#section-1784820844031 .sizer { padding-top: 78px !important; padding-bottom: 42px !important; }
#section-1784820844031 .row {
  align-items: flex-end;
  justify-content: space-between !important;
}
#section-1784820844031 #block-1784820844031_0 {
  flex: 0 0 66.666667%;
  max-width: 66.666667%;
}
#section-1784820844031 #block-1784820901484 {
  flex: 0 0 33.333333%;
  max-width: 33.333333%;
}
#section-1784820844031 #block-1784820844031_0 p {
  margin: 0 !important; color: #fff !important; font-size: clamp(42px, 4.2vw, 64px);
  font-weight: 900; font-style: italic; letter-spacing: -.03em;
  line-height: .95; text-transform: uppercase;
}
#section-1784820844031 #block-1784820901484 p {
  margin: 0 0 4px !important; color: var(--sm-muted) !important;
  font-size: 13px; letter-spacing: .04em; text-align: right;
}

/* Tier banners */
#section-1784820923292 .sizer,
#section-1784821978351 .sizer,
#section-1784822467171 .sizer { padding-top: 24px !important; padding-bottom: 40px !important; }

#section-1784820923292 .row,
#section-1784821978351 .row,
#section-1784822467171 .row {
  position: relative;
  align-items: stretch;
  justify-content: flex-start !important;
}

@media (min-width: 992px) {
  #section-1784820923292 .row::before,
  #section-1784821978351 .row::before,
  #section-1784822467171 .row::before {
    position: absolute;
    z-index: 0;
    top: 0;
    right: 0;
    left: 0;
    height: 214px;
    border: 1px solid var(--sm-line);
    border-radius: 20px;
    background-color: var(--sm-deep);
    background-position: center;
    background-size: cover;
    content: "";
  }
  #section-1784820923292 .row::before {
    background-image:
      linear-gradient(90deg, rgba(15, 23, 34, .99) 0%, rgba(15, 23, 34, .96) 48%, rgba(15, 23, 34, .54) 100%),
      url("https://dev.schafermethod.online/wp-content/uploads/2026/06/cta_bg1.webp");
  }
  #section-1784821978351 .row::before {
    background-image:
      linear-gradient(90deg, rgba(15, 23, 34, .99) 0%, rgba(15, 23, 34, .94) 46%, rgba(15, 23, 34, .52) 100%),
      url("https://dev.schafermethod.online/wp-content/uploads/2026/06/premium_bg.webp");
  }
  #section-1784822467171 .row::before {
    background-image:
      linear-gradient(90deg, rgba(15, 23, 34, .98) 0%, rgba(15, 23, 34, .88) 44%, rgba(15, 23, 34, .42) 100%),
      url("https://dev.schafermethod.online/wp-content/uploads/2026/06/faq_bg.webp");
  }
  #section-1784820923292 .row > *,
  #section-1784821978351 .row > *,
  #section-1784822467171 .row > * {
    position: relative;
    z-index: 1;
  }
}

#section-1784820923292 .block-type--text,
#section-1784821978351 .block-type--text,
#section-1784822467171 .block-type--text {
  box-sizing: border-box; flex: 0 0 66.666667%; max-width: 66.666667%;
  margin-bottom: 28px !important; padding: 24px 16px 40px 24px;
  min-height: 214px;
  border: 0; border-radius: 20px 0 0 20px;
  background: transparent;
}
#section-1784820923292 .block-type--text .block,
#section-1784821978351 .block-type--text .block,
#section-1784822467171 .block-type--text .block { padding: 0 !important; }

#section-1784820923292 .block-type--text p:first-of-type,
#section-1784821978351 .block-type--text p:first-of-type,
#section-1784822467171 .block-type--text p:first-of-type {
  box-sizing: border-box; display: inline-block; width: min(420px, 100%);
  min-height: 29px; margin: 0 0 16px; padding: 7px 12px;
  border: 0; border-radius: 999px; background: rgba(255, 255, 255, .18);
  color: #fff; font-size: 12px; font-weight: 700;
  letter-spacing: .02em; line-height: 1;
}

#section-1784820923292 .block-type--text :is(h2, h3, h4),
#section-1784821978351 .block-type--text :is(h2, h3, h4),
#section-1784822467171 .block-type--text :is(h2, h3, h4) {
  margin: 0 0 11px !important; color: #fff !important; font-size: 32px;
  font-weight: 900; font-style: italic; letter-spacing: -.025em; line-height: 1;
}
#section-1784820923292 .block-type--text p:last-child,
#section-1784821978351 .block-type--text p:last-child,
#section-1784822467171 .block-type--text p:last-child {
  max-width: 420px; margin: 0; color: var(--sm-muted); font-size: 14px; line-height: 1.5;
}

/* Package blocks */
#block-1784821121889, #block-1784821978351_1, #block-1784822467171_1 {
  box-sizing: border-box; flex: 0 0 33.333333%; max-width: 33.333333%;
  margin-bottom: 28px !important; padding: 28px 32px 24px 0;
  min-height: 214px;
  border: 0; border-radius: 0 20px 20px 0;
  background: transparent;
}
#block-1784821121889 > .block,
#block-1784821978351_1 > .block,
#block-1784822467171_1 > .block {
  height: 100%; padding: 0 !important; border: 1px solid var(--sm-line) !important;
  border-radius: 14px !important; background: rgba(255, 255, 255, .05) !important;
  box-shadow: none !important;
}
#block-1784821121889 .pricing,
#block-1784821978351_1 .pricing,
#block-1784822467171_1 .pricing { height: 100%; }
#block-1784821121889 .pricing__body,
#block-1784821978351_1 .pricing__body,
#block-1784822467171_1 .pricing__body {
  display: grid; grid-template-columns: minmax(100px, 1fr) auto 44px;
  grid-template-areas: "name button arrow" "price button arrow" "heading button arrow" "saving button arrow";
  align-content: center; align-items: center; column-gap: 8px;
  padding: 18px 20px; text-align: left;
}
#block-1784821121889 .pricing__body::after,
#block-1784821978351_1 .pricing__body::after,
#block-1784822467171_1 .pricing__body::after {
  display: grid;
  grid-area: arrow;
  width: 44px;
  height: 44px;
  place-items: center;
  border-radius: 50%;
  background: var(--sm-ball);
  color: var(--sm-deep);
  content: "â†—";
  font-size: 20px;
  line-height: 1;
}
#block-1784821121889 .pricing__name,
#block-1784821978351_1 .pricing__name,
#block-1784822467171_1 .pricing__name {
  grid-area: name; margin: 0 0 4px; color: var(--sm-ball) !important;
  font-size: 10px; font-weight: 700; letter-spacing: .2em;
}
#block-1784821121889 .pricing__info,
#block-1784821978351_1 .pricing__info,
#block-1784822467171_1 .pricing__info { grid-area: price; }
#block-1784821121889 .pricing__price,
#block-1784821978351_1 .pricing__price,
#block-1784822467171_1 .pricing__price {
  margin: 0; color: #fff !important; font-size: 38px;
  font-weight: 900; font-style: italic; line-height: 1;
}
#block-1784821121889 .pricing__heading,
#block-1784821978351_1 .pricing__heading,
#block-1784822467171_1 .pricing__heading {
  grid-area: heading; margin: 4px 0 0; color: rgba(255, 255, 255, .46);
  font-size: 11px; text-decoration: line-through;
}
#block-1784821121889 .pricing__content,
#block-1784821978351_1 .pricing__content,
#block-1784822467171_1 .pricing__content { grid-area: saving; margin: 3px 0 0; }
#block-1784821121889 .pricing__content p,
#block-1784821978351_1 .pricing__content p,
#block-1784822467171_1 .pricing__content p { margin: 0; }
#block-1784821121889 .pricing__content code,
#block-1784821978351_1 .pricing__content code,
#block-1784822467171_1 .pricing__content code {
  padding: 0; background: transparent; color: var(--sm-ball);
  font-family: var(--sm-font); font-size: 11px; font-weight: 700; letter-spacing: .08em;
}
#block-1784821121889 .pricing__body > .btn,
#block-1784821978351_1 .pricing__body > .btn,
#block-1784822467171_1 .pricing__body > .btn {
  grid-area: button; min-width: 146px; min-height: 44px; margin: 0 !important;
  padding: 13px 18px !important; border: 0 !important; border-radius: 999px !important;
  background: var(--sm-ball) !important; color: var(--sm-deep) !important;
  font-size: 11px; font-weight: 700; white-space: nowrap;
}

/* Individual module cards */
#section-1784820923292 .block-type--pricing:not(#block-1784821121889),
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1),
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) {
  box-sizing: border-box; display: flex; flex: 0 0 calc(50% - 3px);
  max-width: calc(50% - 3px); margin: 0 3px 6px 0 !important; padding: 0;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) > .block,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) > .block,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) > .block {
  width: 100%; padding: 0 !important; overflow: hidden; border: 0 !important;
  border-left: 2px solid rgba(223, 255, 41, .25) !important;
  border-radius: 10px !important; background: var(--sm-deep) !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .12) !important;
}

#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing {
  display: grid; grid-template-columns: 81px minmax(0, 1fr);
  min-height: 78px; align-items: center;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__image,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__image,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__image {
  width: 68px !important; height: 52px !important; margin-left: 13px;
  border-radius: 10px; object-fit: cover; opacity: .82;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__body,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__body,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__body {
  display: grid; grid-template-columns: minmax(0, 1fr) 36px 32px 32px;
  align-items: center; gap: 8px; min-width: 0; padding: 13px 16px 13px 12px; text-align: left;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__name,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__name,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__name {
  min-width: 0; margin: 0; color: rgba(255, 255, 255, .92) !important;
  font-size: 15px; font-weight: 600; line-height: 1.22;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__info,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__info,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__info { margin: 0; }
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__price,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__price,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__price {
  margin: 0; color: rgba(255, 255, 255, .48) !important; font-size: 15px;
  font-weight: 700; font-style: italic; line-height: 1; text-align: right;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .btn,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .btn,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .btn {
  position: relative; display: grid; width: 32px !important; min-width: 32px !important;
  height: 32px !important; min-height: 32px !important; margin: 0 !important;
  padding: 0 !important; place-items: center; overflow: hidden;
  border: 1px solid rgba(255, 255, 255, .34) !important; border-radius: 50% !important;
  background: transparent !important; color: transparent !important;
  font-size: 0 !important; line-height: 0;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__body > .btn:not(.secondary)::after,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__body > .btn:not(.secondary)::after,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__body > .btn:not(.secondary)::after {
  position: absolute;
  top: 50%;
  left: 50%;
  display: block;
  width: 11px;
  height: 10px;
  margin: 0;
  background: rgba(255, 255, 255, .68);
  clip-path: polygon(
    0 43%,
    68% 43%,
    68% 15%,
    100% 50%,
    68% 85%,
    68% 57%,
    0 57%
  );
  content: "";
  transform: translate(-50%, -50%);
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .btn.secondary,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .btn.secondary,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .btn.secondary {
  border-color: var(--sm-ball) !important; background: var(--sm-ball) !important;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .btn.secondary::after,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .btn.secondary::after,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .btn.secondary::after {
  position: absolute;
  top: 50%;
  left: 50%;
  display: block;
  width: 12px;
  height: 12px;
  margin: 0;
  background:
    linear-gradient(var(--sm-deep), var(--sm-deep)) center / 12px 2px no-repeat,
    linear-gradient(var(--sm-deep), var(--sm-deep)) center / 2px 12px no-repeat;
  content: "";
  transform: translate(-50%, -50%);
}

/* Free training preview */
#section-1784822722464 .section__overlay {
  background: linear-gradient(90deg, rgba(15, 23, 34, .97), rgba(15, 23, 34, .72)),
    url("https://dev.schafermethod.online/wp-content/uploads/2026/06/faq_bg.webp") center/cover no-repeat !important;
}
#section-1784822722464 .sizer { padding-top: 82px !important; padding-bottom: 82px !important; }
#section-1784822722464 .row {
  align-items: center;
  justify-content: flex-start !important;
}
#block-1784822943008 p:first-of-type {
  display: flex;
  margin: 0 0 22px;
  align-items: center;
  gap: 9px;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .2em;
}
#block-1784822943008 p:first-of-type::before {
  width: 7px;
  height: 7px;
  flex: 0 0 7px;
  border-radius: 50%;
  background: var(--sm-ball);
  content: "";
}
#block-1784822943008 h2 {
  max-width: 540px; margin: 0 0 18px; color: #fff;
  font-size: clamp(42px, 4.5vw, 64px); font-weight: 900; font-style: italic;
  letter-spacing: -.035em; line-height: .98;
}
#block-1784822943008 p:last-child, #block-1784823009158 li {
  color: rgba(255, 255, 255, .7); font-size: 14px; line-height: 1.55;
}
#block-1784822943008 {
  align-self: center;
}
#block-1784823009158 {
  padding-left: 32px;
}
#block-1784823009158 > .block {
  padding: 28px !important;
  border: 1px solid rgba(255, 255, 255, .4) !important;
  border-radius: 5px !important;
  background: rgba(255, 255, 255, .16) !important;
  backdrop-filter: blur(14px);
  box-shadow: none !important;
}
#block-1784823009158 p:first-of-type {
  display: flex;
  margin: 0 0 22px;
  gap: 10px;
  font-size: 0;
}
#block-1784823009158 p:first-of-type::before,
#block-1784823009158 p:first-of-type::after {
  display: inline-flex;
  min-height: 28px;
  padding: 0 12px;
  align-items: center;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .08em;
  line-height: 1;
}
#block-1784823009158 p:first-of-type::before {
  background: var(--sm-ball);
  color: var(--sm-deep);
  content: "FREE ACCESS";
}
#block-1784823009158 p:first-of-type::after {
  border: 1px solid rgba(255, 255, 255, .4);
  color: #fff;
  content: "NO COMMITMENT";
}
#block-1784823009158 h3 {
  margin: 0;
  color: #fff;
  font-size: 26px;
  font-weight: 500;
  line-height: 1.12;
}
#block-1784823009158 ul { margin: 18px 0 0; padding: 0; list-style: none; }
#block-1784823009158 li { position: relative; margin-bottom: 12px; padding-left: 28px; }
#block-1784823009158 li::before {
  position: absolute;
  top: .12em;
  left: 0;
  display: grid;
  width: 18px;
  height: 18px;
  place-items: center;
  border-radius: 50%;
  background: var(--sm-ball);
  color: var(--sm-deep);
  content: "â†’";
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}
#block-1784822722464_0 {
  flex: 0 0 50%;
  max-width: 50%;
  margin-top: 26px !important;
  text-align: left !important;
}
#block-1784822722464_0 .btn {
  min-height: 48px; padding: 14px 26px !important; border: 0 !important;
  border-radius: 999px !important; background: var(--sm-ball) !important;
  color: var(--sm-deep) !important; font-size: 12px; font-weight: 700;
}

/* Footer */
#section-footer { display: block !important; width: 100% !important; }
#section-footer .footer {
  width: 100% !important; border-top: 1px solid var(--sm-line); background: var(--sm-navy) !important;
}
#section-footer .footer__content { width: 100% !important; }
#section-footer .footer__container {
  box-sizing: border-box; width: 100%; margin: 0 auto !important;
}
#section-footer .footer__block { margin: 0 !important; }
#section-footer .logo__image { width: 176px !important; }
#section-footer .link-list__links, #section-footer .social-icons__icons { display: flex; gap: 18px; }
#section-footer .link-list__link, #section-footer .copyright { font-size: 12px; }
#section-footer .social-icons__icon {
  display: grid; width: 40px; height: 40px; margin: 0 !important;
  place-items: center; border: 1px solid rgba(255, 255, 255, .38);
  border-radius: 50%; color: #fff !important;
}

@media (max-width: 991px) {
  #section-1784820844031 .container, #section-1784820923292 .container,
  #section-1784821978351 .container, #section-1784822467171 .container,
  #section-1784822722464 .container { padding-right: 20px !important; padding-left: 20px !important; }

  #section-1784820923292 .block-type--text,
  #section-1784821978351 .block-ty…4199 tokens truncated…% - (var(--sm-card-gap) * 2)) / 3);
  max-width: calc((100% - (var(--sm-card-gap) * 2)) / 3);
  margin: 0 !important;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) > .block,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) > .block,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) > .block {
  overflow: hidden;
  border: 0 !important;
  border-radius: var(--sm-card-radius) !important;
  background: var(--sm-deep) !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .16) !important;
  transition: transform .2s ease, box-shadow .2s ease;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) > .block:hover,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) > .block:hover,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) > .block:hover {
  transform: translateY(-4px);
  box-shadow: inset 0 0 0 1px rgba(223, 255, 41, .62), 0 18px 40px rgba(3, 3, 4, .22) !important;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing {
  display: flex;
  min-height: 100%;
  flex-direction: column;
  align-items: stretch;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__image,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__image,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__image {
  width: 100% !important;
  height: 200px !important;
  margin: 0;
  border-radius: 0;
  object-fit: cover;
  opacity: 1;
  filter: saturate(.9) contrast(1.04);
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__body,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__body,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: "name name" "price price" "buy cart";
  gap: 14px 12px;
  min-width: 0;
  padding: 20px 22px 22px;
  text-align: left;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__name,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__name,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__name {
  grid-area: name;
  margin: 0;
  color: #fff !important;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: .02em;
  line-height: 1.15;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__info,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__info,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__info {
  grid-area: price;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__price,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__price,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__price {
  color: var(--sm-ball) !important;
  font-size: 22px;
  font-weight: 900;
  text-align: left;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__body > .btn:not(.secondary),
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__body > .btn:not(.secondary),
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__body > .btn:not(.secondary) {
  grid-area: buy;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__body > .btn.secondary,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__body > .btn.secondary,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__body > .btn.secondary {
  grid-area: cart;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .btn,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .btn,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .btn {
  display: inline-flex;
  width: auto !important;
  min-width: 0 !important;
  height: 40px !important;
  min-height: 40px !important;
  margin: 0 !important;
  padding: 0 17px !important;
  align-items: center;
  justify-content: center;
  overflow: visible;
  border-radius: 999px !important;
  color: #fff !important;
  font-size: 11px !important;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__body > .btn:not(.secondary),
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__body > .btn:not(.secondary),
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__body > .btn:not(.secondary) {
  border-color: rgba(255, 255, 255, .4) !important;
  background: transparent !important;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .btn.secondary,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .btn.secondary,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .btn.secondary {
  border-color: var(--sm-ball) !important;
  background: var(--sm-ball) !important;
  color: var(--sm-deep) !important;
}
#section-1784820923292 .block-type--pricing:not(#block-1784821121889) .btn::after,
#section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .btn::after,
#section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .btn::after {
  display: none !important;
}

@media (max-width: 991px) {
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889),
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1),
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) {
    flex-basis: calc((100% - var(--sm-card-gap)) / 2);
    max-width: calc((100% - var(--sm-card-gap)) / 2);
  }
}

@media (max-width: 767px) {
  #section-1784820844031 .sizer {
    padding-top: 52px !important;
    padding-bottom: 48px !important;
  }
  #section-1784820844031 #block-1784820844031_0 p {
    font-size: 42px !important;
    font-style: italic;
    line-height: .96;
  }
  #section-1784820844031 #block-1784820901484 p { margin-left: 0 !important; }

  #section-1784820923292 .block-type--pricing:not(#block-1784821121889),
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1),
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) {
    flex-basis: 100%;
    max-width: 100%;
  }
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__image,
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__image,
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__image {
    width: 100% !important;
    height: 190px !important;
    margin: 0;
  }
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__body,
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__body,
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__body {
    grid-template-columns: 1fr 1fr;
    grid-template-areas: "name name" "price price" "buy cart";
    padding: 18px;
  }
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889) .btn,
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .btn,
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .btn {
    width: 100% !important;
    padding-right: 12px !important;
    padding-left: 12px !important;
  }
}

/* Native Kajabi Manage Cart */
.cart.sage-scoped,
.cart.sage-modal {
  --pine-color-background: var(--sm-navy);
  --pine-color-background-app: var(--sm-navy);
  --pine-color-background-container: var(--sm-deep);
  --pine-color-background-container-hover: rgba(255, 255, 255, .08);
  --pine-color-text: rgba(255, 255, 255, .72);
  --pine-color-text-strong: #fff;
  --pine-color-text-subtle: rgba(255, 255, 255, .62);
  --pine-color-text-tertiary: rgba(255, 255, 255, .5);
  --pine-color-border: rgba(255, 255, 255, .16);
  --pine-color-border-subtle: rgba(255, 255, 255, .12);
  --pine-color-border-hover: rgba(255, 255, 255, .32);
  position: fixed !important;
  z-index: 10000 !important;
  inset: 0 !important;
  width: 100% !important;
  min-height: 100vh !important;
  min-height: 100dvh !important;
  overflow-y: auto !important;
  background: var(--sm-navy) !important;
  color: #fff !important;
  font-family: var(--sm-font) !important;
}
.cart .sage-modal__container {
  box-sizing: border-box;
  width: 100% !important;
  min-height: 100vh !important;
  min-height: 100dvh !important;
  padding: 0 !important;
  background: var(--sm-navy) !important;
}
.cart .sage-modal__header {
  position: relative !important;
  box-sizing: border-box;
  display: flex !important;
  width: 100% !important;
  max-width: 1440px !important;
  min-height: 84px;
  margin: 0 auto !important;
  padding: 0 60px !important;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, .16);
  background: var(--sm-navy) !important;
}
.cart .sage-modal__header-text {
  display: flex;
  min-width: 0;
  align-items: center;
}
.cart .sage-modal__header-image {
  width: 176px !important;
  min-width: 176px !important;
  max-width: 176px !important;
  flex: 0 0 176px !important;
}
.cart .sage-modal__header img,
.cart .sage-modal__header .logo__image {
  display: block !important;
  width: 176px !important;
  min-width: 176px !important;
  max-width: 176px !important;
  height: auto !important;
  max-height: 44px !important;
  padding: 0 !important;
  object-fit: contain;
  opacity: 1 !important;
  filter: brightness(0) invert(1) !important;
}
.cart .sage-modal__header-actions,
.cart .sage-modal__header-aside {
  margin-left: auto;
}
.cart .sage-modal__header-actions .sage-btn,
.cart .sage-modal__header-aside .sage-btn,
.cart .sage-modal__header > .sage-btn,
.cart .sage-modal__header button {
  position: absolute !important;
  top: 50% !important;
  right: 60px !important;
  width: 40px !important;
  min-width: 40px !important;
  height: 40px !important;
  min-height: 40px !important;
  padding: 0 !important;
  border: 1px solid rgba(255, 255, 255, .34) !important;
  border-radius: 50% !important;
  background: transparent !important;
  color: #fff !important;
  transform: translateY(-50%) !important;
}
.cart .sage-modal__content {
  box-sizing: border-box;
  width: 100% !important;
  flex: 1 0 auto;
  padding: 48px 0 64px !important;
  background: var(--sm-navy) !important;
}
.cart .cart-title {
  margin-top: 0;
  border-color: rgba(255, 255, 255, .16);
  color: #fff !important;
  font-family: var(--sm-font) !important;
  font-size: 36px;
  font-weight: 900;
}
.cart .cart-content .manage-cart {
  box-sizing: border-box;
  width: 100%;
  max-width: 1100px;
  padding-right: 30px;
  padding-left: 30px;
}
.cart .cart-item,
.cart .manage-cart-summary,
.cart .checkout-cart-summary {
  border-color: rgba(255, 255, 255, .16) !important;
  border-radius: 12px !important;
  background: var(--sm-deep) !important;
  color: #fff !important;
  box-shadow: none !important;
}
.cart .cart-primary-btn,
.cart .sage-btn--primary {
  border-color: var(--sm-ball) !important;
  border-radius: 999px !important;
  background: var(--sm-ball) !important;
  color: var(--sm-deep) !important;
  font-family: var(--sm-font) !important;
  font-weight: 700 !important;
}

@media (max-width: 767px) {
  .cart .sage-modal__header {
    min-height: 72px;
    padding: 0 20px !important;
  }
  .cart .sage-modal__header-image,
  .cart .sage-modal__header img,
  .cart .sage-modal__header .logo__image {
    width: 150px !important;
    min-width: 150px !important;
    max-width: 150px !important;
  }
  .cart .sage-modal__header button,
  .cart .sage-modal__header-actions .sage-btn,
  .cart .sage-modal__header-aside .sage-btn {
    right: 20px !important;
  }
  .cart .sage-modal__content {
    padding: 30px 0 44px !important;
  }
  .cart .cart-title {
    font-size: 28px;
  }
  .cart .cart-content .manage-cart {
    padding-right: 16px;
    padding-left: 16px;
  }
}

/* Footer: shared 1:1 with Store */
#section-footer {
  display: block !important;
  width: 100% !important;
  flex: 0 0 auto !important;
}
#section-footer .footer {
  width: 100% !important;
  min-width: 0;
  flex: 0 0 100% !important;
  border-top: 1px solid rgba(255, 255, 255, .16);
  background: #131d2a !important;
}
#section-footer .footer__content { width: 100% !important; }
#section-footer .footer__container {
  box-sizing: border-box;
  width: 100%;
  margin: 0 auto !important;
}
#section-footer .footer__block { margin: 0 !important; }
#section-footer .logo__image { width: 176px !important; }
#section-footer .link-list__links { display: flex; gap: 22px; }
#section-footer .link-list__link,
#section-footer .copyright { font-size: 12px; }
#section-footer .social-icons__icons { display: flex; gap: 10px; }
#section-footer .social-icons__icon {
  display: grid;
  width: 40px;
  height: 40px;
  margin: 0 !important;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, .38);
  border-radius: 50%;
  color: #fff !important;
  transition: border-color .15s ease;
}
#section-footer .social-icons__icon:hover { border-color: var(--sm-ball); }
#section-footer .social-icons__icon i { display: none !important; }
#section-footer .social-icons__icon::before {
  width: 15px;
  height: 15px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  content: "";
}
#section-footer .social-icons__icon:nth-child(1)::before {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='white' d='M13.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.8 1.8-1.8H17V2.4c-.8-.1-1.7-.2-2.5-.2-2.6 0-4.4 1.6-4.4 4.6v2.7H7V13h3.1v9h3.4Z'/%3E%3C/svg%3E");
}
#section-footer .social-icons__icon:nth-child(2)::before {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='3' y='3' width='18' height='18' rx='5' fill='none' stroke='white' stroke-width='2'/%3E%3Ccircle cx='12' cy='12' r='4' fill='none' stroke='white' stroke-width='2'/%3E%3Ccircle cx='17.5' cy='6.5' r='1.2' fill='white'/%3E%3C/svg%3E");
}
#section-footer .social-icons__icon:nth-child(3)::before {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='white' d='M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z'/%3E%3C/svg%3E");
}

@media (max-width: 767px) {
  #section-footer .footer__container {
    display: flex !important;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    padding: 32px 20px 18px !important;
    text-align: center;
  }
  #section-footer #block-1784737146887 {
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  #section-footer #block-1784737146887 .logo__image { width: 206px !important; }
  #section-footer #block-1784737146887::after {
    display: block;
    max-width: 300px;
    color: rgba(255, 255, 255, .62);
    content: "Professional padel coaching, on demand. The exact method used to take players from gifted amateurs to national champions.";
    font-size: 12px;
    line-height: 1.45;
  }
  #section-footer #block-1784737240449,
  #section-footer #block-1602193175296,
  #section-footer #block-1555988525205 { width: 100%; }
  #section-footer #block-1784737240449 { order: 2; }
  #section-footer #block-1602193175296 {
    order: 3;
    text-align: center !important;
  }
  #section-footer #block-1602193175296 .link-list__links {
    justify-content: center !important;
    gap: 18px;
  }
  #section-footer #block-1784737240449 .social-icons__icons {
    justify-content: center !important;
  }
  #section-footer #block-1784737240449 .social-icons__icon {
    width: 38px;
    height: 38px;
  }
  #section-footer #block-1555988525205 {
    order: 4;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, .16);
    text-align: center;
  }
}

@media (min-width: 768px) {
  #section-footer .footer__container {
    display: grid !important;
    grid-template-columns: auto minmax(0, 1fr) auto auto;
    grid-template-rows: auto auto;
    gap: 16px 28px;
    max-width: 1440px !important;
    min-height: 0;
    padding: 28px 60px 15px;
  }
  #section-footer #block-1784737146887 {
    display: flex;
    grid-column: 1 / 3;
    grid-row: 1;
    align-items: center;
    gap: 18px;
  }
  #section-footer #block-1784737146887::after {
    max-width: 820px;
    color: rgba(255, 255, 255, .6);
    content: "Professional padel coaching, on demand. The exact method used to take players from gifted amateurs to national champions.";
    font-size: 13px;
    line-height: 1.35;
  }
  #section-footer #block-1784737240449 {
    grid-column: 3;
    grid-row: 1;
  }
  #section-footer #block-1602193175296 {
    grid-column: 4;
    grid-row: 1;
  }
  #section-footer #block-1602193175296 .block { padding: 0 !important; }
  #section-footer #block-1555988525205 {
    position: relative;
    grid-column: 1 / -1;
    grid-row: 2;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, .16);
  }
  #section-footer #block-1555988525205::after {
    position: absolute;
    top: 14px;
    right: 0;
    color: rgba(255, 255, 255, .5);
    content: "Terms    Privacy";
    font-size: 12px;
  }
}

/* Keep the catalog-card layout authoritative after Kajabi's legacy mobile fixes. */
@media (max-width: 767px) {
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889),
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1),
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) {
    display: flex; flex: 0 0 100%; max-width: 100%; margin: 0 !important;
  }
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing,
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing,
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing {
    display: flex; min-height: 100%; flex-direction: column; align-items: stretch;
  }
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__image,
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__image,
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__image {
    width: 100% !important; height: 190px !important; margin: 0; border-radius: 0;
  }
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889) .pricing__body,
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .pricing__body,
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .pricing__body {
    display: grid; grid-template-columns: 1fr 1fr;
    grid-template-areas: "name name" "price price" "buy cart";
    gap: 14px 12px; padding: 18px; text-align: left;
  }
  #section-1784820923292 .block-type--pricing:not(#block-1784821121889) .btn,
  #section-1784821978351 .block-type--pricing:not(#block-1784821978351_1) .btn,
  #section-1784822467171 .block-type--pricing:not(#block-1784822467171_1) .btn {
    display: inline-flex; width: 100% !important; min-width: 0 !important;
    height: 40px !important; min-height: 40px !important; padding: 0 12px !important;
    align-items: center; justify-content: center; border-radius: 999px !important;
    font-size: 11px !important; line-height: 1;
  }
}

`;
    document.head.appendChild(style);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installCatalogSkin, { once: true });
  } else {
    installCatalogSkin();
  }
}());
</script>
