(()=>{var Pe=Object.create;var se=Object.defineProperty;var $e=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var Ue=Object.getPrototypeOf,Oe=Object.prototype.hasOwnProperty;var Re=(l,h)=>()=>{try{return h||l((h={exports:{}}).exports,h),h.exports}catch(u){throw h=0,u}};var He=(l,h,u,k)=>{if(h&&typeof h=="object"||typeof h=="function")for(let E of Be(h))!Oe.call(l,E)&&E!==u&&se(l,E,{get:()=>h[E],enumerable:!(k=$e(h,E))||k.enumerable});return l};var Ne=(l,h,u)=>(u=l!=null?Pe(Ue(l)):{},He(h||!l||!l.__esModule?se(u,"default",{value:l,enumerable:!0}):u,l));var fe=Re((pe,I)=>{(function(l){"use strict";var h="mgd-slider-shopware",u="mgd-kit-"+h,k="/_action/mgd-kit/"+h,E=u+"-style",he=["https://theme.michael-gahn.de/","https://github.com/MichaelGahnDESIGN/"],be=["system.plugin_maintain","system.plugin_upload"],ve=/^[a-f0-9]{32}\.webp$/,xe=/^data:image\/webp;base64,[A-Za-z0-9+\/]+={0,2}$/,ke=/^#[0-9a-fA-F]{6}$/,F=`/* Farben ueber MGD-Tokens (Kit 1.21) mit alter Farbe als Ersatz > hell/dunkel in .mgd-ui */
/* Weitere Plugins JTL + Shopware - Kopie aus Platform/WordPress/assets/kit-catalog.css, gleiche Klassen  */
/* hell, keine fremden Schriften/Bilder. Shopware kriegt die Datei beim Bauen in mgd-kit.js reinkopiert */
.mgd-kit-catalog {
  --ink: var(--mgd-ui-heading, #25262a);
  --muted: var(--mgd-ui-text-muted, #555555);
  --line: var(--mgd-ui-border, #dbdbdb);
  --paper: var(--mgd-ui-surface, #f5f5f5);
  --accent: #b51f2a;
  --focus: #a51d29;
  container-type: inline-size;
  color: var(--ink);
  max-width: 1500px;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.mgd-kit-catalog *,
.mgd-kit-catalog *::before,
.mgd-kit-catalog *::after {
  box-sizing: border-box;
}
.mgd-kit-catalog [hidden] {
  display: none !important;
}
/* nur f\xFCr Screenreader, gibts in JTL/Shopware nicht wie in WP */
.mgd-kit-catalog .mgd-kit-catalog__sr {
  position: absolute !important;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__stale {
  color: var(--muted);
  font-size: 13px;
}
.mgd-kit-catalog a,
.mgd-kit-catalog button {
  text-decoration: none !important;
}
/* Reset gegen kit-jtl.css (.mgd-kit-jtl button / label / h3) */
.mgd-kit-catalog button,
.mgd-kit-catalog .mgd-kit-catalog__button {
  margin: 0;
  font-family: inherit;
}
.mgd-kit-catalog label {
  min-height: 0;
}
.mgd-kit-catalog h2,
.mgd-kit-catalog h3,
.mgd-kit-catalog h4 {
  font-family: inherit;
}
.mgd-kit-catalog p {
  font-size: inherit;
}
/* Fokus immer sichtbar */
.mgd-kit-catalog a:focus-visible,
.mgd-kit-catalog button:focus-visible,
.mgd-kit-catalog input:focus-visible,
.mgd-kit-catalog select:focus-visible {
  outline: 3px solid var(--mgd-ui-focus, var(--focus)) !important; /* Fokusrahmen aus Tokens, dunkelrot war im Dunkeln 2,5:1 */
  outline-offset: 3px;
  box-shadow: none !important;
}
/*Hero Kopfbereich */
.mgd-kit-catalog .mgd-kit-catalog__hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  /* Hero wie Kopf: Anthrazit zu r\xF6tlich, nix gr\xFCnes mehr */
  background: var(--mgd-ui-brand-ink, #25262a);
  background: linear-gradient(135deg, var(--mgd-ui-brand-ink, #25262a) 0%, var(--mgd-ui-brand-ink-2, #2b2a2d) 60%, var(--mgd-ui-brand-ink-3, #3a1b1f) 100%);
  color: #fff;
  border-radius: 20px;
  padding: 32px 40px;
  min-height: 260px;
}
.mgd-kit-catalog__hero-copy {
  position: relative;
  z-index: 1;
  min-width: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  font-weight: 600;
  color: #e3e3e3;
  margin: 0 0 16px;
}
.mgd-kit-catalog__brand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #c3202d;
  color: #fff;
  border-radius: 5px;
  width: 44px;
  height: 32px;
  letter-spacing: -1px;
  font-size: 16px;
}
.mgd-kit-catalog .mgd-kit-catalog__hero h3 {
  font-size: 38px;
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -1.3px;
  color: #fff;
  margin: 0 0 17px;
  padding: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__hero h3 em {
  font-style: normal;
  color: #ff6b6e;
}
.mgd-kit-catalog .mgd-kit-catalog__hero-copy > p:last-child {
  color: #d9d9d9;
  margin: 0;
  line-height: 1.6;
  font-size: 14px;
}
.mgd-kit-catalog__hero-art {
  position: relative;
  flex: 0 0 34%;
  height: 215px;
  margin-left: 20px;
}
.mgd-kit-catalog__orbit {
  position: absolute;
  width: 270px;
  height: 270px;
  border: 1px solid #ffffff24;
  border-radius: 50%;
  top: -35px;
  left: 50%;
  transform: translateX(-50%);
}
.mgd-kit-catalog__orbit::after {
  content: "";
  position: absolute;
  inset: 28px;
  border: 1px solid #ffffff15;
  border-radius: 50%;
}
.mgd-kit-catalog__hero-icon {
  position: absolute;
  border-radius: 21px;
  box-shadow: 0 18px 32px #0004;
}
.mgd-kit-catalog__hero-icon--0 { left: 4%; top: 55px; transform: rotate(-13deg); }
.mgd-kit-catalog__hero-icon--1 { left: 37%; top: 20px; transform: rotate(8deg); z-index: 1; }
.mgd-kit-catalog__hero-icon--2 { left: 67%; top: 76px; transform: rotate(17deg); }
.mgd-kit-catalog__art-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  text-align: center;
  color: #d8d8d8;
  font-size: 11px;
  font-weight: 600;
}
/* Leiste mit Anzahl */
.mgd-kit-catalog__collection-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 19px 2px 25px;
  gap: 16px;
}
.mgd-kit-catalog .mgd-kit-catalog__collection-bar p {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.mgd-kit-catalog__collection-bar strong {
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__notice {
  border: 1px solid var(--mgd-ui-border-strong, #a4a4a4); /* kein farbiger Streifen links */
  background: var(--mgd-ui-bg, #fff);
  padding: 14px 18px;
  border-radius: 10px;
  color: var(--ink);
}
/* Suche + Filter */
.mgd-kit-catalog__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  background: var(--mgd-ui-bg, #fff);
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 12px;
}
.mgd-kit-catalog__search {
  flex: 1 1 260px;
  position: relative;
  min-width: 0;
}
.mgd-kit-catalog__search label {
  position: absolute;
  left: 15px;
  top: 7px;
  font-size: 25px;
  line-height: 1.3;
  color: var(--mgd-ui-text-muted, #5b5b5b); /* Lupe, im Dunkeln war 2,8:1 */
}
.mgd-kit-catalog .mgd-kit-catalog__search input {
  width: 100%;
  max-width: none;
  height: 46px;
  min-height: 46px;
  border: 1px solid #949494;
  border-radius: 7px;
  background: var(--paper);
  padding: 0 14px 0 44px;
  font-size: 14px;
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__select {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 46px;
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
}
.mgd-kit-catalog .mgd-kit-catalog__select select {
  border: 1px solid #949494;
  border-radius: 7px;
  height: 46px;
  min-height: 46px;
  max-width: 190px;
  padding-left: 12px;
  font-size: 12px;
  color: var(--ink);
  background-color: var(--mgd-ui-bg, #fff);
}
.mgd-kit-catalog__browse-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 22px 0 18px;
}
.mgd-kit-catalog__categories {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.mgd-kit-catalog .mgd-kit-catalog__categories button {
  display: inline-flex;
  align-items: center;
  background: none;
  border: 1px solid transparent;
  border-radius: 6px;
  font-size: 12px;
  min-height: 44px;
  min-width: 44px;
  padding: 8px 12px;
  cursor: pointer;
  color: var(--muted);
  font-weight: 600;
}
.mgd-kit-catalog .mgd-kit-catalog__categories button[aria-pressed="true"] {
  background: var(--ink);
  color: var(--mgd-ui-bg, #fff);
}
.mgd-kit-catalog .mgd-kit-catalog__categories button:hover {
  border-color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__count {
  white-space: nowrap;
  font-size: 12px;
  color: var(--muted);
  margin: 0;
}
/* Karten Grid - passt sich der Breite an, 390px ohne Querscrollen */
.mgd-kit-catalog__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 20px;
}
.mgd-kit-catalog__card {
  --mgd-kit-cat-accent: #868686; /* neutral statt gr\xFCn, Plugins bringen eigene Farbe */
  --wash: color-mix(in srgb, var(--mgd-kit-cat-accent) 22%, var(--mgd-ui-bg, #fff)); /* Bildfl\xE4che aus Token > im Dunkeln dunkel */
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--mgd-ui-bg, #fff);
  border: 1px solid var(--mgd-ui-border, #dbdbdb);
  border-radius: 13px;
  overflow: hidden;
  box-shadow: 0 3px 9px #1f1a1b10;
  transition: box-shadow 0.18s, border-color 0.18s;
}
.mgd-kit-catalog__card:hover {
  box-shadow: 0 10px 24px #1f1a1b15;
  border-color: var(--mgd-ui-border-strong, #a4a4a4);
}
/* ohne Bild nur Farbfl\xE4che aus accent */
.mgd-kit-catalog__card-art {
  position: relative;
  background: var(--mgd-ui-surface-2, #e8e8e8);
  background: linear-gradient(135deg, var(--wash), color-mix(in srgb, var(--mgd-kit-cat-accent) 45%, var(--mgd-ui-bg, #fff)));
  height: 149px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.mgd-kit-catalog__card-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
.mgd-kit-catalog__card-icon {
  position: relative;
  z-index: 1;
  border-radius: 17px;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--mgd-ui-bg, #fff) 70%, transparent), 0 10px 24px #1f1a1b40;
}
/* deckende Schilder, Text bleibt auf jedem Bild lesbar */
.mgd-kit-catalog__category,
.mgd-kit-catalog__version {
  z-index: 2;
  background: var(--mgd-ui-bg, #fff);
  border: 1px solid var(--mgd-ui-border, #e8e5e4);
  border-radius: 5px;
  padding: 4px 7px;
  line-height: 1.4;
  color: var(--ink);
}
.mgd-kit-catalog__category {
  position: absolute;
  top: 13px;
  left: 17px;
  font-size: 12px;
  font-weight: 600;
}
.mgd-kit-catalog__version {
  position: absolute;
  bottom: 9px;
  right: 13px;
  font-size: 10px;
}
.mgd-kit-catalog__card-body {
  padding: 21px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.mgd-kit-catalog__card-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
}
.mgd-kit-catalog .mgd-kit-catalog__card h4 {
  font-size: 20px;
  letter-spacing: -0.45px;
  line-height: 1.25;
  color: var(--ink);
  margin: 0;
}
.mgd-kit-catalog__price {
  color: var(--muted);
  font-size: 11px;
}
.mgd-kit-catalog .mgd-kit-catalog__description {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.65;
  margin: 13px 0 16px;
  min-height: 64px;
}
/* H\xE4kchen Punkte */
.mgd-kit-catalog__features {
  margin: 0 0 20px;
  padding: 0;
  list-style: none;
  font-size: 12px;
}
.mgd-kit-catalog__features li {
  padding-left: 19px;
  position: relative;
  margin: 5px 0;
  line-height: 1.5;
}
.mgd-kit-catalog__features li::before {
  content: "\u2713";
  position: absolute;
  left: 0;
  font-weight: bold;
  color: var(--mgd-ui-success, #2c5a45);
}
.mgd-kit-catalog__card-status {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: var(--muted);
  margin-top: auto;
  margin-bottom: 16px;
}
.mgd-kit-catalog__status {
  font-size: 11px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--mgd-ui-text-muted, #4a4a4a);
  background: var(--mgd-ui-surface-2, #efedec);
  padding: 4px 8px;
  border-radius: 4px;
}
.mgd-kit-catalog__status--installed { background: var(--mgd-ui-success-bg, #e7f1e8); color: var(--mgd-ui-success, #24543a); }
.mgd-kit-catalog__status--update { background: var(--mgd-ui-warning-bg, #fff3b0); color: var(--mgd-ui-warning, #2b2b2b); }
.mgd-kit-catalog__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid var(--mgd-ui-border, #e8e5e4);
  padding-top: 15px;
}
.mgd-kit-catalog__actions form {
  margin: 0;
}
.mgd-kit-catalog .mgd-kit-catalog__details {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
  min-height: 44px;
}
.mgd-kit-catalog .mgd-kit-catalog__details:hover {
  color: var(--accent);
}
/* Basic_BTN Ansehen / Mehr erfahren */
.mgd-kit-catalog .mgd-kit-catalog__button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  min-height: 44px;
  min-width: 44px;
  padding: 9px 15px;
  border: 1px solid var(--ink);
  border-radius: 6px;
  background: var(--ink);
  color: var(--mgd-ui-bg, #fff) !important;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  max-width: 100%;
  text-align: center;
}
.mgd-kit-catalog .mgd-kit-catalog__button:hover {
  background: var(--mgd-ui-text, #2b2a2d);
  border-color: var(--mgd-ui-text, #2b2a2d);
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet {
  color: var(--ink) !important;
  background: var(--mgd-ui-surface, #f5f5f5);
  border-color: #b9b9b9;
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet:hover {
  background: var(--mgd-ui-surface-2, #ebe8e7);
}
.mgd-kit-catalog .mgd-kit-catalog__button:disabled {
  opacity: 0.65;
  cursor: wait;
}
.mgd-kit-catalog__unavailable {
  font-size: 12px;
  color: var(--muted);
}
/* Leerzustand */
.mgd-kit-catalog__empty {
  text-align: center;
  padding: 60px 20px;
  background: var(--mgd-ui-bg, #fff);
  border: 1px dashed #aaaaaa;
  border-radius: 12px;
}
.mgd-kit-catalog__empty > span {
  font-size: 40px;
}
.mgd-kit-catalog .mgd-kit-catalog__empty h4 {
  font-size: 22px;
  color: var(--ink);
  margin: 8px 0;
}
.mgd-kit-catalog .mgd-kit-catalog__empty p {
  color: var(--muted);
}
.mgd-kit-catalog__footer {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  border-top: 1px solid var(--line);
  margin-top: 30px;
  padding: 18px 2px 4px;
  font-size: 12px;
  color: var(--muted);
}
.mgd-kit-catalog .mgd-kit-catalog__footer p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}
.mgd-kit-catalog .mgd-kit-catalog__footer p:first-child {
  display: flex;
  flex-direction: column;
}
.mgd-kit-catalog__footer strong {
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__footer p:last-child {
  text-align: right;
}
/* WTF Modal Effekt - Details Dialog */
.mgd-kit-catalog__dialog {
  border: 0;
  border-radius: 16px;
  padding: 30px;
  width: min(560px, calc(100vw - 32px));
  max-height: 85vh;
  overflow: auto;
  color: var(--ink);
  background: var(--mgd-ui-bg, #fff);
  box-shadow: 0 30px 100px #0004;
}
.mgd-kit-catalog__dialog::backdrop {
  background: #0d1e23a8;
}
.mgd-kit-catalog__dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.mgd-kit-catalog .mgd-kit-catalog__dialog-header p {
  font-size: 13px;
  color: var(--muted);
}
.mgd-kit-catalog .mgd-kit-catalog__dialog-header button {
  width: 44px;
  height: 44px;
  justify-content: center;
  background: var(--mgd-ui-surface-2, #efedec);
  border: 0;
  border-radius: 50%;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  color: var(--ink);
}
.mgd-kit-catalog .mgd-kit-catalog__dialog h2 {
  font-size: 28px;
  line-height: 1.2;
  margin: 15px 0;
  color: var(--ink);
}
.mgd-kit-catalog__dialog li {
  margin-bottom: 9px;
}
.mgd-kit-catalog__dialog ul {
  padding-left: 20px;
  list-style: disc;
}
.mgd-kit-catalog__dialog .mgd-kit-catalog__button {
  margin-top: 12px;
}
/* schmal (Container, nicht Fenster - steckt ja im Dashboard) */
@container (max-width: 900px) {
  .mgd-kit-catalog .mgd-kit-catalog__hero { padding: 28px; }
  .mgd-kit-catalog__hero-icon { width: 78px; height: 78px; }
  .mgd-kit-catalog__search { flex-basis: 100%; }
  .mgd-kit-catalog .mgd-kit-catalog__select { flex: 1 1 160px; }
  .mgd-kit-catalog .mgd-kit-catalog__select select { max-width: none; width: 100%; }
}
@container (max-width: 650px) {
  .mgd-kit-catalog .mgd-kit-catalog__hero { padding: 22px; min-height: 0; border-radius: 13px; }
  .mgd-kit-catalog .mgd-kit-catalog__hero h3 { font-size: 28px; letter-spacing: -0.8px; }
  .mgd-kit-catalog__hero-art { display: none; }
  .mgd-kit-catalog .mgd-kit-catalog__eyebrow { font-size: 12px; }
  .mgd-kit-catalog__collection-bar { align-items: flex-start; flex-direction: column; padding-bottom: 16px; gap: 3px; }
  .mgd-kit-catalog .mgd-kit-catalog__collection-bar p { gap: 10px; }
  .mgd-kit-catalog .mgd-kit-catalog__select { min-width: 100%; }
  .mgd-kit-catalog .mgd-kit-catalog__select select { flex: 1; }
  .mgd-kit-catalog__browse-heading { align-items: flex-start; flex-direction: column; }
  .mgd-kit-catalog__categories { gap: 3px; }
  .mgd-kit-catalog .mgd-kit-catalog__categories button { padding: 8px; }
  .mgd-kit-catalog__card-body { padding: 16px; }
  .mgd-kit-catalog__footer { flex-direction: column; gap: 12px; }
  .mgd-kit-catalog .mgd-kit-catalog__footer p:last-child { text-align: left; }
  .mgd-kit-catalog .mgd-kit-catalog__description { min-height: 0; }
  .mgd-kit-catalog__dialog { padding: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .mgd-kit-catalog__card { transition: none; }
}
/* Kontrast-Modus Windows */
@media (forced-colors: active) {
  .mgd-kit-catalog__card-background { display: none; }
  .mgd-kit-catalog .mgd-kit-catalog__button,
  .mgd-kit-catalog .mgd-kit-catalog__categories button { border: 1px solid ButtonText; }
  .mgd-kit-catalog .mgd-kit-catalog__categories button[aria-pressed="true"] { border: 3px solid Highlight; }
  .mgd-kit-catalog .mgd-kit-catalog__hero,
  .mgd-kit-catalog__card-art,
  .mgd-kit-catalog__card { border: 1px solid CanvasText; }
  .mgd-kit-catalog a:focus-visible,
  .mgd-kit-catalog button:focus-visible,
  .mgd-kit-catalog input:focus-visible,
  .mgd-kit-catalog select:focus-visible { outline-color: Highlight !important; }
}

/* Tag-Chips (mehrere w\xE4hlbar) */
.mgd-kit-catalog__tags{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 14px}
.mgd-kit-catalog__tags-title{font-size:12px;font-weight:700;opacity:.8;margin-right:4px}
.mgd-kit-catalog__tags button{min-height:30px;padding:0 12px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer;opacity:.85}
.mgd-kit-catalog__tags button[aria-pressed="true"]{background:var(--mgd-kit-cat-accent,#25262a);border-color:var(--mgd-kit-cat-accent,#25262a);color:#fff;opacity:1}
.mgd-kit-catalog__tags button:focus-visible{outline:3px solid var(--mgd-ui-focus, #2b2b2b);outline-offset:2px}
.mgd-kit-catalog__tags .mgd-kit-catalog__tags-reset{border-style:dashed}
`,W=`/* AUTOMATISCH ERZEUGT aus design/tokens.json (php bin/build-tokens.php). Nicht von Hand \xE4ndern. */
/* MGD Design-Tokens f\xFCr Plugins + Themes, siehe docs/DESIGN-KONZEPT.md */
.mgd-ui {
  --mgd-ui-font-sans: Roboto, system-ui, Helvetica, Arial, sans-serif;
  --mgd-ui-text-xs: 0.75rem;
  --mgd-ui-text-sm: 0.875rem;
  --mgd-ui-text-md: 1rem;
  --mgd-ui-text-lg: 1.125rem;
  --mgd-ui-text-xl: 1.375rem;
  --mgd-ui-text-2xl: 1.75rem;
  --mgd-ui-text-3xl: 2.25rem;
  --mgd-ui-text-4xl: 3rem;
  --mgd-ui-space-1: 0.25rem;
  --mgd-ui-space-2: 0.5rem;
  --mgd-ui-space-3: 0.75rem;
  --mgd-ui-space-4: 1rem;
  --mgd-ui-space-5: 1.5rem;
  --mgd-ui-space-6: 2rem;
  --mgd-ui-space-7: 3rem;
  --mgd-ui-space-8: 4.5rem;
  --mgd-ui-radius-sm: 6px;
  --mgd-ui-radius-md: 10px;
  --mgd-ui-radius-lg: 14px;
  --mgd-ui-radius-pill: 999px;
  --mgd-ui-brand-ink: #25262a;
  --mgd-ui-brand-ink-2: #2b2a2d;
  --mgd-ui-brand-ink-3: #3a1b1f;
  --mgd-ui-brand-light: #ffffff;
  --mgd-ui-brand-light-hover: #e6e6e6;
  --mgd-ui-brand-on-light: #25262a;
}

.mgd-ui,
.mgd-ui[data-mgd-theme="light"] {
  color-scheme: light;
  --mgd-ui-bg: #ffffff;
  --mgd-ui-surface: #f7f7f7;
  --mgd-ui-surface-2: #f3f3f3;
  --mgd-ui-border: #e3e3e3;
  --mgd-ui-border-strong: #8a8a8a;
  --mgd-ui-text: #4e4d4d;
  --mgd-ui-text-muted: #5c5c5c;
  --mgd-ui-text-subtle: #6b6b6b;
  --mgd-ui-heading: #2b2b2b;
  --mgd-ui-focus: #2b2b2b;
  --mgd-ui-focus-ring: #ce1517;
  --mgd-ui-success: #1b6b3a;
  --mgd-ui-success-bg: #e4f4e9;
  --mgd-ui-success-border: #9fd3b0;
  --mgd-ui-warning: #2b2b2b;
  --mgd-ui-warning-bg: #fff3b0;
  --mgd-ui-warning-border: #ffd21f;
  --mgd-ui-danger: #b42318;
  --mgd-ui-danger-bg: #fde8e6;
  --mgd-ui-danger-border: #f0a9a2;
  --mgd-ui-info: #1d4f91;
  --mgd-ui-info-bg: #e5eefb;
  --mgd-ui-info-border: #a7c3ec;
  --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.1);
  --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.12);
  --mgd-ui-accent: #ce1517;
  --mgd-ui-accent-hover: #e2003c;
  --mgd-ui-on-accent: #ffffff;
  --mgd-ui-accent-subtle: #fdeaea;
  --mgd-ui-accent-text: #ce1517;
}

@media (prefers-color-scheme: dark) {
  .mgd-ui:not([data-mgd-theme="light"]) {
    color-scheme: dark;
    --mgd-ui-bg: #111214;
    --mgd-ui-surface: #1a1b1e;
    --mgd-ui-surface-2: #232428;
    --mgd-ui-border: #32343a;
    --mgd-ui-border-strong: #7d8088;
    --mgd-ui-text: #e6e6e6;
    --mgd-ui-text-muted: #b0b0b6;
    --mgd-ui-text-subtle: #9a9aa0;
    --mgd-ui-heading: #f5f5f5;
    --mgd-ui-focus: #ffffff;
    --mgd-ui-focus-ring: #ff6b6e;
    --mgd-ui-success: #6fd391;
    --mgd-ui-success-bg: #10261a;
    --mgd-ui-success-border: #235c3a;
    --mgd-ui-warning: #ffd84d;
    --mgd-ui-warning-bg: #262626;
    --mgd-ui-warning-border: #ffd84d;
    --mgd-ui-danger: #ff8a7f;
    --mgd-ui-danger-bg: #2d1210;
    --mgd-ui-danger-border: #7a2a24;
    --mgd-ui-info: #8db8f5;
    --mgd-ui-info-bg: #0f1d33;
    --mgd-ui-info-border: #2a4a7a;
    --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.4);
    --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.5);
    --mgd-ui-accent: #ff6b6e;
    --mgd-ui-accent-hover: #ff8588;
    --mgd-ui-on-accent: #1a0508;
    --mgd-ui-accent-subtle: #2e1416;
    --mgd-ui-accent-text: #ff8a8d;
  }
}

.mgd-ui[data-mgd-theme="dark"] {
  color-scheme: dark;
  --mgd-ui-bg: #111214;
  --mgd-ui-surface: #1a1b1e;
  --mgd-ui-surface-2: #232428;
  --mgd-ui-border: #32343a;
  --mgd-ui-border-strong: #7d8088;
  --mgd-ui-text: #e6e6e6;
  --mgd-ui-text-muted: #b0b0b6;
  --mgd-ui-text-subtle: #9a9aa0;
  --mgd-ui-heading: #f5f5f5;
  --mgd-ui-focus: #ffffff;
  --mgd-ui-focus-ring: #ff6b6e;
  --mgd-ui-success: #6fd391;
  --mgd-ui-success-bg: #10261a;
  --mgd-ui-success-border: #235c3a;
  --mgd-ui-warning: #ffd84d;
  --mgd-ui-warning-bg: #262626;
  --mgd-ui-warning-border: #ffd84d;
  --mgd-ui-danger: #ff8a7f;
  --mgd-ui-danger-bg: #2d1210;
  --mgd-ui-danger-border: #7a2a24;
  --mgd-ui-info: #8db8f5;
  --mgd-ui-info-bg: #0f1d33;
  --mgd-ui-info-border: #2a4a7a;
  --mgd-ui-shadow-sm: 0 2px 5px rgba(0,0,0,.4);
  --mgd-ui-shadow-md: 0 2px 8px rgba(0,0,0,.5);
  --mgd-ui-accent: #ff6b6e;
  --mgd-ui-accent-hover: #ff8588;
  --mgd-ui-on-accent: #1a0508;
  --mgd-ui-accent-subtle: #2e1416;
  --mgd-ui-accent-text: #ff8a8d;
}

/* MGD Design-Bausteine fuer alle Plugins + Themes (Kit 1.21), Werte nur aus mgd-tokens.css, Doku > docs/DESIGN-KONZEPT.md */
/* alles steckt in .mgd-ui, fremdes Admin-CSS bleibt in Ruhe */
.mgd-ui {
  font-family: var(--mgd-ui-font-sans);
  color: var(--mgd-ui-text);
}
.mgd-ui *, .mgd-ui *::before, .mgd-ui *::after { box-sizing: border-box; }
.mgd-ui h1, .mgd-ui h2, .mgd-ui h3 { color: var(--mgd-ui-heading); }
.mgd-ui a:not([class*="btn"]):not(.button) { color: var(--mgd-tools-link, var(--mgd-ui-accent-text)); } /* Links rot wie auf theme.michael-gahn.de */
.mgd-ui :focus-visible { outline: 2px solid var(--mgd-ui-focus); outline-offset: 2px; box-shadow: 0 0 0 4px var(--mgd-ui-focus-ring); }
/* Checkbox + Radio in Kit-Farbe statt Browser-Blau, nativ damit der Haken selbst hell/dunkel waehlt (WP-Haken-SVG aus) */
.mgd-ui input[type="checkbox"], .mgd-ui input[type="radio"] { -webkit-appearance: auto; appearance: auto; accent-color: var(--mgd-ui-accent); }
.mgd-ui input[type="checkbox"]::before, .mgd-ui input[type="radio"]::before { content: none !important; }

/* alte Kit-Variablen (kit-admin.css WP, kit-jtl.css JTL) zeigen in .mgd-ui auf die neuen Tokens > alte Regeln koennen hell+dunkel */
.mgd-ui.mgd-kit-dash, .mgd-ui .mgd-kit-dash, .mgd-ui.mgd-kit-jtl, .mgd-ui .mgd-kit-jtl {
  --mgd-bg: var(--mgd-ui-surface);
  --mgd-card: var(--mgd-ui-bg);
  --mgd-text: var(--mgd-ui-text);
  --mgd-muted: var(--mgd-ui-text-muted);
  --mgd-line: var(--mgd-ui-border);
  --mgd-accent: var(--mgd-ui-accent);
  --mgd-accent-text: var(--mgd-ui-on-accent);
  --mgd-on-accent: var(--mgd-ui-on-accent); /* Speichern mit Fokus im Dunkeln (Befund H3) */
  --mgd-accent-hover: var(--mgd-ui-accent-hover); /* eigene Primaerfarbe auch unter der Maus (N1) */
  --mgd-accent-line: var(--mgd-tools-link, var(--mgd-ui-accent)); /* zweiter Knopf, eigene Farbe im Dunkeln war 3:1 */
  --mgd-on-accent-hover: var(--mgd-ui-on-accent);
  --mgd-focus: var(--mgd-ui-focus);
  --mgd-warn-bg: var(--mgd-ui-warning-bg);
}
.mgd-ui.mgd-kit-dash, .mgd-ui.mgd-kit-jtl { border-radius: 18px; }
.mgd-ui .mgd-ui-acc__sub, .mgd-ui .mgd-ui-hint { color: var(--mgd-ui-text-muted); }
.mgd-ui .mgd-ui-wait { color: var(--mgd-ui-warning); }

/* Links im Dunkeln aus Token bzw. eigener Linkfarbe fuer dunkel (Accent.php rechnet --mgd-accent-text nur fuer weissen Grund, Befund D7) */
.mgd-ui[data-mgd-theme="dark"] a:not(.button):not(.mgd-kit-catalog__button):not(.mgd-ui-btn) { color: var(--mgd-tools-link, var(--mgd-ui-accent-text)); }
@media (prefers-color-scheme: dark) {
  .mgd-ui:not([data-mgd-theme="light"]) a:not(.button):not(.mgd-kit-catalog__button):not(.mgd-ui-btn) { color: var(--mgd-tools-link, var(--mgd-ui-accent-text)); }
}

/* Glass-Effekt Kopf, Anthrazit zu dunkelrot, egal ob hell oder dunkel  (kein Gold/Beige mehr, Farbregel 03.12.) */
.mgd-ui-head {
  display: flex; align-items: center; gap: var(--mgd-ui-space-4); flex-wrap: wrap;
  margin: var(--mgd-ui-space-4) 0 var(--mgd-ui-space-5); padding: var(--mgd-ui-space-5) var(--mgd-ui-space-5);
  background: linear-gradient(135deg, var(--mgd-ui-brand-ink) 0%, var(--mgd-ui-brand-ink-2) 60%, var(--mgd-ui-brand-ink-3) 100%);
  border-radius: 16px; color: #f5f5f5; box-shadow: var(--mgd-ui-shadow-md);
}
.mgd-ui-head h1 { margin: 0; padding: 0; font-size: var(--mgd-ui-text-xl); line-height: 1.25; font-weight: 650; color: #fff; }
.mgd-ui-head__text { flex: 1; min-width: 12rem; }
.mgd-ui-head__text p { margin: var(--mgd-ui-space-1) 0 0; color: #d9d9d9; font-size: var(--mgd-ui-text-sm); }
.mgd-ui-head__actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--mgd-ui-space-3); }
.mgd-ui-head__actions form { margin: 0; }
.mgd-ui-head :focus-visible { outline-color: #fff; } /* Fokus im dunklen Kopf weiss, roter Ring bleibt */
.mgd-ui-head .mgd-ui-mark { flex: 0 0 auto; display: block; } /* Logo-Kachel, gleich in WP/JTL/Shopware */

/* weisser Kopfknopf bleibt weiss bei Fokus, WP-Core .wp-core-ui .button:focus machte ihn blau (doppelte Klasse noetig) */
.mgd-ui .mgd-ui-btn.mgd-ui-btn--light:focus, .mgd-ui .mgd-ui-btn.mgd-ui-btn--gold:focus { background: var(--mgd-ui-brand-light); border-color: var(--mgd-ui-brand-light); color: var(--mgd-ui-brand-on-light); box-shadow: none; } /* auch nach Mausklick kein blauer Rand */

/* Fokus auf Wei\xDF: weisse Kn\xF6pfe + aktiver Umschalter kriegen 2 Ringe dunkel+weiss (WCAG C40), hell + dunkel >= 3:1 */
.mgd-ui .mgd-ui-btn.mgd-ui-btn--light:focus-visible, .mgd-ui .mgd-ui-btn.mgd-ui-btn--gold:focus-visible,
.mgd-ui .mgd-ui-btn--light:focus-visible, .mgd-ui .mgd-ui-btn--gold:focus-visible, .mgd-ui .mgd-ui-mode button:focus-visible {
  outline: 3px solid var(--mgd-ui-brand-ink); outline-offset: 0; box-shadow: 0 0 0 6px var(--mgd-ui-brand-light);
}
.mgd-ui .mgd-ui-btn.mgd-ui-btn--light:hover, .mgd-ui .mgd-ui-btn.mgd-ui-btn--gold:hover { background: var(--mgd-ui-brand-light-hover); border-color: var(--mgd-ui-brand-light-hover); color: var(--mgd-ui-brand-on-light); }

/* Umschalter Automatisch / Hell / Dunkel */
.mgd-ui-mode { display: inline-flex; padding: 3px; gap: 2px; border-radius: var(--mgd-ui-radius-pill); background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.18); }
.mgd-ui-mode button { appearance: none; border: 0; margin: 0; cursor: pointer; padding: 6px 14px; min-height: 44px; border-radius: var(--mgd-ui-radius-pill); background: transparent; color: #f5f5f5; font: 600 var(--mgd-ui-text-xs)/1 var(--mgd-ui-font-sans); }
.mgd-ui-mode button[aria-pressed="true"] { background: var(--mgd-ui-brand-light); color: var(--mgd-ui-brand-on-light); } /* aktiv = weiss statt gold */
.mgd-ui-mode button:hover { background: rgba(255,255,255,.08); color: #fff; } /* heller Hover war nur 4,3:1 */
.mgd-ui-mode button[aria-pressed="true"]:hover { background: var(--mgd-ui-brand-light-hover); color: var(--mgd-ui-brand-on-light); } /* aktiver Knopf unter der Maus dunkle Schrift */

/* Karte */
.mgd-ui-card {
  background: var(--mgd-ui-bg); color: var(--mgd-ui-text);
  border: 1px solid var(--mgd-ui-border); border-radius: 16px;
  padding: var(--mgd-ui-space-5); margin: 0 0 var(--mgd-ui-space-5); box-shadow: var(--mgd-ui-shadow-sm);
}
.mgd-ui-card > h2:first-child, .mgd-ui-card__title { margin: 0 0 var(--mgd-ui-space-3); font-size: var(--mgd-ui-text-lg); }

/* Schritt 2 Konto verbinden, auff\xE4lliger Hinweis + gro\xDFer Knopf */
.mgd-ui .mgd-ui-step { margin: var(--mgd-ui-space-3) 0 0; padding: var(--mgd-ui-space-4); border-radius: var(--mgd-ui-radius-md); background: var(--mgd-ui-warning-bg); border: 2px solid var(--mgd-ui-warning-border); }
.mgd-ui .mgd-ui-step__title { margin: 0 0 var(--mgd-ui-space-2); font-size: var(--mgd-ui-text-lg); font-weight: 700; color: var(--mgd-ui-heading); }
.mgd-ui .mgd-ui-step__hint { margin: 0 0 var(--mgd-ui-space-3); color: var(--mgd-ui-text-muted); }
.mgd-ui .mgd-ui-step .mgd-ui-btn--primary { min-height: 52px; padding: 0 var(--mgd-ui-space-6, 32px); font-size: var(--mgd-ui-text-lg); }

/* Basic_BTN, Hauptknopf rot, zweiter Knopf ruhig, heller Knopf nur im dunklen Kopf */
.mgd-ui .mgd-ui-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--mgd-ui-space-2);
  min-height: 44px; padding: 0 var(--mgd-ui-space-5); margin: 0;
  border-radius: var(--mgd-ui-radius-md); border: 1px solid var(--mgd-ui-border-strong);
  background: var(--mgd-ui-bg); color: var(--mgd-ui-heading); text-decoration: none; cursor: pointer;
  font: 600 var(--mgd-ui-text-sm)/1.2 var(--mgd-ui-font-sans); box-shadow: none; text-shadow: none;
}
.mgd-ui .mgd-ui-btn:hover { border-color: var(--mgd-ui-heading); color: var(--mgd-ui-heading); background: var(--mgd-ui-surface); }
.mgd-ui .mgd-ui-btn--primary { background: var(--mgd-ui-accent); border-color: var(--mgd-ui-accent); color: var(--mgd-ui-on-accent); font-size: var(--mgd-ui-text-md); }
.mgd-ui .mgd-ui-btn--primary:hover { background: var(--mgd-ui-accent-hover); border-color: var(--mgd-ui-accent-hover); color: var(--mgd-ui-on-accent); }
/* --gold nur noch alter Name, sieht aus wie --light */
.mgd-ui .mgd-ui-btn--light, .mgd-ui .mgd-ui-btn--gold { background: var(--mgd-ui-brand-light); border-color: var(--mgd-ui-brand-light); color: var(--mgd-ui-brand-on-light); }
.mgd-ui .mgd-ui-btn--light:hover, .mgd-ui .mgd-ui-btn--gold:hover { background: var(--mgd-ui-brand-light-hover); border-color: var(--mgd-ui-brand-light-hover); color: var(--mgd-ui-brand-on-light); }

/* Knopf-Links gegen alte Kits (<=1.22.1) absichern, deren Link-Farbe .mgd-tools a:not(.button) war st\xE4rker  */
.mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn { color: var(--mgd-ui-heading); }
.mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--primary, .mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--primary:hover { color: var(--mgd-ui-on-accent); }
.mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--light, .mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--gold, .mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--light:hover, .mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn--gold:hover { color: var(--mgd-ui-brand-on-light); }

/* Status-Schild, ohne Punkt davor */
.mgd-ui-pill { display: inline-flex; align-items: center; gap: 6px; padding: 3px 12px; border-radius: var(--mgd-ui-radius-pill); font: 650 var(--mgd-ui-text-xs)/1.6 var(--mgd-ui-font-sans); white-space: nowrap; background: var(--mgd-ui-surface-2); color: var(--mgd-ui-text-muted); }
.mgd-ui-pill--ok { background: var(--mgd-ui-success-bg); color: var(--mgd-ui-success); }
.mgd-ui-pill--warn { background: var(--mgd-ui-warning-bg); color: var(--mgd-ui-warning); box-shadow: inset 0 0 0 1px var(--mgd-ui-warning-border); } /* gelber Rand, im Dunkeln sonst kaum gelb */
.mgd-ui-pill--danger { background: var(--mgd-ui-danger-bg); color: var(--mgd-ui-danger); }
.mgd-ui-pill--accent { background: var(--mgd-ui-accent-subtle); color: var(--mgd-ui-accent-text); }
.mgd-ui-pill--info { background: var(--mgd-ui-info-bg); color: var(--mgd-ui-info); }

/* Konto-Karte, gleich fuer WP, Shopware, JTL */
.mgd-ui-acc { display: flex; gap: var(--mgd-ui-space-5); align-items: flex-start; } /* kein farbiger Rand links, Status zeigt Icon + Schild */
.mgd-ui-acc__icon { flex: 0 0 52px; width: 52px; height: 52px; border-radius: var(--mgd-ui-radius-lg); display: grid; place-items: center; background: var(--mgd-ui-accent-subtle); color: var(--mgd-ui-accent-text); }
.mgd-ui-acc--connected .mgd-ui-acc__icon { background: var(--mgd-ui-success-bg); color: var(--mgd-ui-success); }
.mgd-ui-acc--off .mgd-ui-acc__icon, .mgd-ui-acc--none .mgd-ui-acc__icon { background: var(--mgd-ui-surface-2); color: var(--mgd-ui-text-muted); }
.mgd-ui-acc__body { flex: 1; min-width: 0; }
.mgd-ui-acc__top { display: flex; flex-wrap: wrap; align-items: center; gap: var(--mgd-ui-space-3); }
.mgd-ui-acc__top h2 { margin: 0; font-size: var(--mgd-ui-text-lg); }
.mgd-ui-acc__lead { margin: var(--mgd-ui-space-3) 0 0; font-size: var(--mgd-ui-text-md); line-height: 1.55; max-width: 70ch; }
.mgd-ui-acc__sub, .mgd-ui-hint { margin: var(--mgd-ui-space-2) 0 0; color: var(--mgd-ui-text-muted); font-size: var(--mgd-ui-text-sm); }
.mgd-ui-actions { display: flex; flex-wrap: wrap; gap: var(--mgd-ui-space-3); align-items: center; margin-top: var(--mgd-ui-space-4); }
.mgd-ui-actions form { margin: 0; display: inline; }
.mgd-ui-wait { margin: var(--mgd-ui-space-4) 0 0; padding: var(--mgd-ui-space-3) var(--mgd-ui-space-4); border-radius: var(--mgd-ui-radius-md); background: var(--mgd-ui-warning-bg); color: var(--mgd-ui-warning); border: 2px solid var(--mgd-ui-warning-border); font-size: var(--mgd-ui-text-sm); }
/* JTL Warnung wie WP: neutrale Fl\xE4che, 2px gelb, Label gelb */
.mgd-ui .alert-warning { background: var(--mgd-ui-warning-bg); border: 2px solid var(--mgd-ui-warning-border); color: var(--mgd-ui-text); }
.mgd-ui .alert-warning strong { color: var(--mgd-ui-warning); }

/* Dein Stand: Kachelreihe ohne Rahmen (keine Karte in der Karte), grosse Werte, gleich in WP + JTL */
.mgd-ui-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr)); gap: var(--mgd-ui-space-4) var(--mgd-ui-space-5); margin: 0 0 var(--mgd-ui-space-5); padding: 0; }
.mgd-ui-facts > div { min-width: 0; }
.mgd-ui-facts dt { margin: 0 0 var(--mgd-ui-space-1); font-size: var(--mgd-ui-text-sm); font-weight: 600; color: var(--mgd-ui-text-muted); }
.mgd-ui-facts dd { margin: 0; font-size: var(--mgd-ui-text-xl); font-weight: 650; line-height: 1.3; color: var(--mgd-ui-heading); overflow-wrap: anywhere; }
.mgd-ui-facts--small { padding-top: var(--mgd-ui-space-4); border-top: 1px solid var(--mgd-ui-border); }
.mgd-ui-facts--small dd { font-size: var(--mgd-ui-text-md); font-weight: 400; color: var(--mgd-ui-text); }
.mgd-ui-facts .mgd-ui-pill, .mgd-ui-facts .mgd-tools-badge { font-size: var(--mgd-ui-text-md); padding: 3px 14px; }

/* Tabelle, Handy = Karten (data-label) */
.mgd-ui-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: var(--mgd-ui-text-sm); color: var(--mgd-ui-text); }
.mgd-ui-table th, .mgd-ui-table td { padding: 13px 12px; text-align: left; vertical-align: middle; border-top: 1px solid var(--mgd-ui-border); }
.mgd-ui-table thead th { border-top: 0; color: var(--mgd-ui-text-muted); font-weight: 600; font-size: var(--mgd-ui-text-sm); white-space: nowrap; background: var(--mgd-ui-surface); }
.mgd-ui-table thead th:first-child { border-radius: var(--mgd-ui-radius-md) 0 0 var(--mgd-ui-radius-md); }
.mgd-ui-table thead th:last-child { border-radius: 0 var(--mgd-ui-radius-md) var(--mgd-ui-radius-md) 0; }
.mgd-ui-table tbody tr:hover { background: var(--mgd-ui-surface); }

@media (max-width: 782px) {
  .mgd-ui-head { padding: var(--mgd-ui-space-4); }
  .mgd-ui-head__actions { width: 100%; }
  .mgd-ui-acc { flex-direction: column; gap: var(--mgd-ui-space-3); }
  .mgd-ui-actions { flex-direction: column; align-items: stretch; }
  .mgd-ui-actions .mgd-ui-btn, .mgd-ui-actions form .mgd-ui-btn { width: 100%; }
  .mgd-ui-table thead { display: none; }
  .mgd-ui-table, .mgd-ui-table tbody, .mgd-ui-table tr, .mgd-ui-table th, .mgd-ui-table td { display: block; width: auto; }
  .mgd-ui-table tr { padding: var(--mgd-ui-space-3) 0; border-top: 1px solid var(--mgd-ui-border); }
  .mgd-ui-table th, .mgd-ui-table td { border: 0; padding: 3px 0; }
  .mgd-ui-table td::before { content: attr(data-label) ": "; font-weight: 600; color: var(--mgd-ui-text-muted); }
}
@media (prefers-reduced-motion: reduce) { .mgd-ui * { transition: none !important; animation: none !important; } }
`,q={finishMissing:"Die neuen Dateien sind eingespielt. Bitte klicke unter Erweiterungen bei diesem Plugin auf Aktualisieren."},we=[".mgd-kit-sw p{margin:0 0 10px;line-height:1.5}",".mgd-kit-sw .mgd-kit-note{padding:12px;border:1px solid var(--mgd-ui-warning-border,#ffd21f);border-radius:10px;background:var(--mgd-ui-warning-bg,#fff3b0);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw .mgd-kit-error{padding:12px;border:1px solid var(--mgd-ui-danger,#b91c1c);border-radius:10px;background:var(--mgd-ui-danger-bg,#fef2f2);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw .mgd-kit-ok{padding:12px;border:1px solid var(--mgd-ui-success,#15803d);border-radius:10px;background:var(--mgd-ui-success-bg,#f0fdf4);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw ol{margin:0 0 10px 20px}",".mgd-kit-sw .mgd-kit-small{font-size:13px;color:#555555}",".mgd-kit-sw label{display:block;margin:0 0 6px;font-weight:600}",".mgd-kit-sw input[type=password]{width:100%;max-width:420px;min-height:44px;padding:8px;border:1px solid #8a8a8a;border-radius:4px}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon{display:block;width:94px;height:94px;overflow:hidden}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon>*{display:block;width:100%;height:100%}",".mgd-kit-sw .mgd-kit-facts{display:grid;grid-template-columns:max-content 1fr;gap:8px 16px;margin:0 0 10px}.mgd-kit-sw .mgd-kit-facts dt{font-weight:600}.mgd-kit-sw .mgd-kit-facts dd{margin:0;min-width:0;word-break:break-word}",".mgd-kit-sw .mgd-kit-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:16px 24px;margin:0 0 24px}.mgd-kit-sw .mgd-kit-tiles dt{font-size:14px;font-weight:600;color:#555555;margin:0 0 4px}.mgd-kit-sw .mgd-kit-tiles dd{margin:0;font-size:22px;font-weight:650;line-height:1.3;word-break:break-word}.mgd-kit-sw .mgd-kit-tiles--small{padding-top:16px;border-top:1px solid #d4d4d4}.mgd-kit-sw .mgd-kit-tiles--small dd{font-size:16px;font-weight:400}",".mgd-kit-sw details.mgd-kit-fold>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:600}",".mgd-kit-sw .mgd-kit-keyval{display:block;margin:0 0 8px;font-family:ui-monospace,Menlo,monospace;word-break:break-all}","@media (max-width:640px){.mgd-kit-sw .mgd-kit-facts{grid-template-columns:1fr}}",".mgd-kit-sw a:focus-visible,.mgd-kit-sw input:focus-visible,.mgd-kit-sw button:focus-visible{outline:3px solid var(--mgd-ui-focus,#2b2b2b);outline-offset:2px}"].join("");(function(){var e="mgd-mode";function n(){try{var c=localStorage.getItem(e);return c==="light"||c==="dark"?c:"auto"}catch{return"auto"}}function i(c){for(var g=document.querySelectorAll(".mgd-ui"),b=0;b<g.length;b++)c==="auto"?g[b].removeAttribute("data-mgd-theme"):g[b].setAttribute("data-mgd-theme",c);for(var T=document.querySelectorAll("[data-mgd-mode]"),w=0;w<T.length;w++)T[w].setAttribute("aria-pressed",T[w].getAttribute("data-mgd-mode")===c?"true":"false")}function d(c){try{c==="auto"?localStorage.removeItem(e):localStorage.setItem(e,c)}catch{}i(c)}document.addEventListener("click",function(c){var g=c.target&&c.target.closest?c.target.closest("[data-mgd-mode]"):null;g&&(c.preventDefault(),d(g.getAttribute("data-mgd-mode")))}),window.mgdMode={apply:function(){i(n())},set:d,get:n},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){i(n())}):i(n())})();var _e=['<sw-page class="mgd-kit-sw">',"  <template #smart-bar-header><h2>{{ title }}</h2></template>","  <template #content>","    <sw-card-view>",'      <p v-if="isLoading" role="status">Wird geladen \u2026</p>','      <p v-else-if="loadError" class="mgd-kit-error" role="alert">Die Seite konnte gerade nicht geladen werden. Bitte lade sie neu.</p>',"      <template v-else>",'        <div class="mgd-ui mgd-kit-sw-ui">','          <header class="mgd-tools-head mgd-ui-head"><svg class="mgd-tools-mark mgd-ui-mark" width="44" height="44" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="7" fill="#ce1517"/><path d="M7 23V9h3l6 7.5L22 9h3v14h-3v-9l-6 7.4L10 14v9z" fill="#ffffff"/></svg>','            <div class="mgd-ui-head__text"><h1>{{ title }}</h1><p>Updates, Konto und Einstellungen<template v-if="updates.installed">. Version {{ updates.installed }}</template></p></div>','            <div class="mgd-ui-head__actions"><div class="mgd-ui-mode" role="group" aria-label="Darstellung"><button type="button" data-mgd-mode="auto" aria-pressed="true">Automatisch</button><button type="button" data-mgd-mode="light" aria-pressed="false">Hell</button><button type="button" data-mgd-mode="dark" aria-pressed="false">Dunkel</button></div>','              <button type="button" class="mgd-ui-btn mgd-ui-btn--light" :disabled="isChecking" @click="checkNow">Jetzt pr\xFCfen</button></div>',"          </header>",`          <section v-if="account" :class="['mgd-ui-card', 'mgd-ui-acc', 'mgd-ui-acc--' + accState]" aria-labelledby="mgd-kit-sw-acc">`,'            <div class="mgd-ui-acc__icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg></div>','            <div class="mgd-ui-acc__body">','              <div class="mgd-ui-acc__top"><h2 id="mgd-kit-sw-acc">{{ accountTexts.title || "Konto" }}</h2><span :class="pillClass">{{ pillText }}</span></div>',`              <template v-if="accState === 'connected'">`,'                <p class="mgd-ui-acc__lead">{{ accountTexts.connected }} <strong>{{ account.name }}</strong></p>','                <p class="mgd-ui-acc__sub">{{ accountTexts.leadConnected }}</p>',`                <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountLinks.open" target="_blank" rel="noopener noreferrer">{{ accountTexts.open }}</a><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="accountDo('disconnect')">{{ accountTexts.disconnect }}</button></div>`,"              </template>",`              <template v-else-if="accState === 'open'">`,'                <div v-if="accountUrl" class="mgd-ui-step" role="status">','                  <p class="mgd-ui-step__title">{{ accountTexts.step2 }}</p>','                  <p class="mgd-ui-step__hint">{{ accountTexts.step2Hint }}</p>','                  <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountUrl" target="_blank" rel="noopener noreferrer" @click="accountOpened">{{ accountTexts.confirm }}</a></div>',"                </div>","                <template v-else>",'                  <p class="mgd-ui-acc__lead">{{ accountTexts.openText }}</p>','                  <div class="mgd-ui-actions">',`                    <button type="button" class="mgd-ui-btn mgd-ui-btn--primary" :disabled="isSaving" @click="accountDo('connect')">{{ accountTexts.connect }}</button>`,'                    <a class="mgd-ui-btn" :href="accountLinks.register" target="_blank" rel="noopener noreferrer">{{ accountTexts.register }}</a>',"                  </div>",'                  <p class="mgd-ui-hint">{{ accountTexts.hint }}</p>',"                </template>","              </template>",`              <p v-else-if="accState === 'off'" class="mgd-ui-acc__lead">{{ accountTexts.offline }}</p>`,`              <p v-else-if="accState === 'wait'" class="mgd-ui-acc__lead">{{ accountTexts.needKey }}</p>`,'              <p v-else class="mgd-ui-acc__lead">{{ accountTexts.needReport }}</p>','              <p v-if="accountMessage" class="mgd-ui-wait" role="status">{{ accountMessage }}</p>',"            </div>","          </section>",'        <sw-card title="Info">',"          <p>Plugin: {{ status.name }}</p>",'          <p>Version: {{ updates.installed || "unbekannt" }}</p>',"        </sw-card>",'        <sw-card title="Updates">','          <p v-if="!updates.available">Die Update-Pr\xFCfung hat gerade nicht geklappt. Versuche es sp\xE4ter noch einmal.</p>','          <p v-else-if="!updates.newer">Du hast die aktuelle Version.</p>',"          <template v-else>","            <p>Version {{ updates.newest }} ist verf\xFCgbar.</p>",'            <p v-if="updates.changelog" class="mgd-kit-small">{{ updates.changelog }}</p>','            <sw-button v-if="status.canUpdate && !fallback" variant="primary" :disabled="isUpdating" :isLoading="isUpdating" @click="runUpdate">Jetzt aktualisieren</sw-button>','            <p v-if="!status.canUpdate && !fallback" class="mgd-kit-small">Den Knopf \u201EJetzt aktualisieren\u201C sehen nur Admins mit dem Recht, Erweiterungen hochzuladen und zu verwalten.</p>',"          </template>",'          <p v-if="updates.notice" class="mgd-kit-note">{{ updates.notice.text }} <a v-if="isLink(updates.notice.url)" :href="updates.notice.url" target="_blank" rel="noopener noreferrer">Zur aktuellen Version</a></p>',`          <p v-if="message" :class="messageKey === 'finishMissing' ? 'mgd-kit-note' : (messageOk ? 'mgd-kit-ok' : 'mgd-kit-error')" role="status">{{ message }}</p>`,'          <template v-if="fallback || (updates.newer && !status.canUpdate)">',"            <p>So aktualisierst du von Hand:</p>",'            <ol><li v-for="(step, i) in steps" :key="i">{{ step }}</li></ol>','            <p v-if="isLink(downloadLink)"><a :href="downloadLink" target="_blank" rel="noopener noreferrer">ZIP-Datei herunterladen</a></p>',"          </template>","        </sw-card>",'        <sw-card title="Weitere Plugins">','          <div class="mgd-kit-catalog">','            <header class="mgd-kit-catalog__hero"><div class="mgd-kit-catalog__hero-copy"><p class="mgd-kit-catalog__eyebrow"><span class="mgd-kit-catalog__brand">MGD</span> Plugin-Kollektion f\xFCr Shopware</p>',"              <h3>Mehr aus deinem<br><em>Shop machen.</em></h3><p>Durchdachte Erweiterungen von Michael Gahn DESIGN.<br>Entdecke die passenden Werkzeuge f\xFCr dein Shopware.</p></div>",'              <div class="mgd-kit-catalog__hero-art" aria-hidden="true"><span class="mgd-kit-catalog__orbit"></span>',`                <span v-for="(item, i) in heroItems" :key="item.slug" :class="'mgd-kit-catalog__hero-icon mgd-kit-catalog__hero-icon--' + i"><img v-if="mediaSrc(item.icon)" :src="mediaSrc(item.icon)" width="94" height="94" alt=""><svg v-else viewBox="0 0 128 128" width="94" height="94" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#2b2a2d"/><g fill="none" stroke="#ff6b6e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#f0f0f0" stroke-width="5" stroke-linecap="round"/></svg></span>`,'                <span class="mgd-kit-catalog__art-caption">Gemacht f\xFCr dein Shopware</span></div></header>','            <div class="mgd-kit-catalog__collection-bar"><p><strong>{{ recommendations.length }} Erweiterungen</strong><span>Installation nur von Hand</span></p></div>','            <p v-if="recStale" class="mgd-kit-catalog__stale">Die Liste konnte gerade nicht aktualisiert werden. Du siehst den letzten bekannten Stand.</p>','            <section class="mgd-kit-catalog__browser" aria-label="Plugins entdecken">','              <div v-if="recommendations.length" class="mgd-kit-catalog__toolbar">',`                <div class="mgd-kit-catalog__search"><label :for="uid + '-search'"><span aria-hidden="true">\u2315</span><span class="mgd-kit-catalog__sr">Plugins durchsuchen</span></label><input :id="uid + '-search'" v-model="search" type="search" placeholder="Was m\xF6chtest du verbessern?" autocomplete="off"></div>`,'                <label class="mgd-kit-catalog__select">Preis<select v-model="price"><option value="all">Alle Preise</option><option value="free">Kostenlos</option><option value="paid">Kostenpflichtig</option></select></label>',"              </div>",'              <div class="mgd-kit-catalog__browse-heading">',`                <div v-if="recommendations.length" class="mgd-kit-catalog__categories" role="group" aria-label="Kategorie filtern"><button type="button" :aria-pressed="String(category === 'all')" @click="category = 'all'">Alle entdecken</button><button v-for="c in categories" :key="c" type="button" :aria-pressed="String(category === c)" @click="category = c">{{ c }}</button></div>`,'                <div v-if="allTags.length" class="mgd-kit-catalog__tags" role="group" aria-label="Nach Tag filtern"><span class="mgd-kit-catalog__tags-title">Tags</span><button v-for="t in allTags" :key="t" type="button" :aria-pressed="String(pickedTags.indexOf(t) >= 0)" @click="toggleTag(t)">{{ t }}</button><button v-if="pickedTags.length" type="button" class="mgd-kit-catalog__tags-reset" @click="pickedTags = []">Alle Tags zur\xFCcksetzen</button></div>','                <p class="mgd-kit-catalog__count" aria-live="polite" aria-atomic="true">{{ countLabel }}</p>',"              </div>",'              <div class="mgd-kit-catalog__grid">','                <article v-for="item in filtered" :key="item.slug" class="mgd-kit-catalog__card" :style="accentStyle(item)">','                  <div class="mgd-kit-catalog__card-art">',`                    <img v-if="mediaSrc(item.image)" class="mgd-kit-catalog__card-background" :src="mediaSrc(item.image)" width="1080" height="360" :alt="item.imageAlt || ''" :aria-hidden="item.imageAlt ? null : 'true'">`,'                    <span class="mgd-kit-catalog__category">{{ item.category }}</span>','                    <img v-if="mediaSrc(item.icon)" class="mgd-kit-catalog__card-icon" :src="mediaSrc(item.icon)" width="78" height="78" alt=""><svg v-else class="mgd-kit-catalog__card-icon" viewBox="0 0 128 128" width="78" height="78" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#2b2a2d"/><g fill="none" stroke="#ff6b6e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#f0f0f0" stroke-width="5" stroke-linecap="round"/></svg>','                    <span v-if="item.version" class="mgd-kit-catalog__version">v{{ item.version }}</span>',"                  </div>",'                  <div class="mgd-kit-catalog__card-body">',`                    <div class="mgd-kit-catalog__card-heading"><h4>{{ item.name }}</h4><span class="mgd-kit-catalog__price">{{ item.tier === 'free' ? 'Kostenlos' : 'Kostenpflichtig' }}</span></div>`,'                    <p class="mgd-kit-catalog__description">{{ item.description }}</p>','                    <ul v-if="features(item).length" class="mgd-kit-catalog__features"><li v-for="(f, j) in features(item)" :key="j">{{ f }}</li></ul>',`                    <div class="mgd-kit-catalog__card-status"><span :class="'mgd-kit-catalog__status mgd-kit-catalog__status--' + stateOf(item)">{{ statusLabel(item) }}</span></div>`,'                    <div class="mgd-kit-catalog__actions">',`                      <a class="mgd-kit-catalog__details" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" :aria-label="'Details zu ' + item.name" @click="openDetails(item, $event)">Details <span aria-hidden="true">\u2197</span></a>`,`                      <a class="mgd-kit-catalog__button" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" :aria-label="item.name + ' ansehen (neuer Tab)'">Ansehen</a>`,"                    </div>","                  </div>","                </article>","              </div>",'              <div v-if="filtered.length === 0" class="mgd-kit-catalog__empty"><span aria-hidden="true">\u2315</span>','                <h4>{{ recommendations.length ? "Noch nicht das Richtige dabei?" : "Hier ist gerade nichts gelistet." }}</h4>','                <p>{{ recommendations.length ? "Versuche einen anderen Suchbegriff oder setze die Filter zur\xFCck." : "Bitte schau sp\xE4ter noch einmal vorbei." }}</p>','                <button v-if="recommendations.length" class="mgd-kit-catalog__button" type="button" @click="resetFilters">Filter zur\xFCcksetzen</button>',"              </div>","            </section>",'            <footer class="mgd-kit-catalog__footer"><p><strong>Michael Gahn DESIGN</strong><span>Werkzeuge mit einem klaren Zweck.</span></p>','              <p>{{ recCentral ? "Katalog von theme.michael-gahn.de" : "Ersatzkatalog aktiv, der zentrale Katalog ist gerade nicht erreichbar" }}<template v-if="recChecked"><br><span>Gepr\xFCft: {{ recChecked }}, Zwischenspeicherung bis zu 15 Minuten</span></template></p></footer>',`            <dialog ref="dialog" class="mgd-kit-catalog__dialog" :aria-labelledby="uid + '-dialog-title'" @close="onDialogClose" @click="onDialogClick">`,'              <div class="mgd-kit-catalog__dialog-header"><p>MGD Plugin-Kollektion</p><button ref="dialogClose" type="button" aria-label="Details schlie\xDFen" @click="closeDetails">\xD7</button></div>',`              <h2 :id="uid + '-dialog-title'">{{ dialogItem ? dialogItem.name : "Plugin-Details" }}</h2>`,'              <div v-if="dialogItem">',"                <p>{{ dialogItem.description }}</p>",'                <ul v-if="features(dialogItem).length"><li v-for="(f, j) in features(dialogItem)" :key="j">{{ f }}</li></ul>','                <p>{{ dialogItem.tier === "free" ? "Kostenlos erh\xE4ltlich." : "Kostenpflichtige Erweiterung. Informationen und Konditionen findest du beim Anbieter." }}</p>','                <a class="mgd-kit-catalog__button" :href="detailsUrl(dialogItem)" target="_blank" rel="noopener noreferrer">Mehr erfahren <span class="mgd-kit-catalog__sr">(neuer Tab)</span></a>',"              </div>","            </dialog>","          </div>","        </sw-card>",'        <sw-card v-if="status.install" title="Installation melden">','          <sw-switch-field :label="status.install.label" :value="status.install.enabled" :disabled="isSaving" @update:value="setInstall" @change="setInstall"></sw-switch-field>','          <p class="mgd-kit-small">{{ status.install.hint }}</p>','          <p class="mgd-kit-small" role="status">{{ status.install.status }}</p>',"        </sw-card>",'        <sw-card v-if="status.free" :title="status.free.texts.title">','          <p class="mgd-kit-small">{{ status.free.texts.intro }}</p>','          <details class="mgd-kit-fold"><summary>{{ status.free.texts.fold }}</summary>','          <dl class="mgd-kit-facts">','            <dt>{{ status.free.texts.domain }}</dt><dd>{{ status.free.row.domain || "\u2013" }}</dd>','            <dt>{{ status.free.texts.colId }}</dt><dd>{{ status.free.row.installId || "\u2013" }}</dd>',"            <dt>{{ status.free.texts.colLast }}</dt><dd>{{ freeLast }}</dd>","            <dt>{{ status.free.texts.colKey }}</dt>","            <dd>",`              <p v-if="status.free.row.state === 'off'">{{ status.free.texts.off }}</p>`,`              <p v-else-if="status.free.row.state !== 'ready'">{{ status.free.texts.wait }}</p>`,"              <template v-else>",'                <span class="mgd-kit-keyval">{{ freeShown || status.free.row.mask }}</span>','                <div class="mgd-ui-actions">','                  <button type="button" class="mgd-ui-btn" :aria-pressed="String(!!freeShown)" :disabled="isSaving" @click="freeToggle">{{ freeShown ? status.free.texts.hide : status.free.texts.show }}</button>',`                  <button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="copyKey('/free-key', 'freeMessage', status.free.texts)">{{ status.free.texts.copy }}</button>`,"                </div>",'                <p v-if="freeMessage" class="mgd-kit-small" role="status" aria-live="polite">{{ freeMessage }}</p>',"              </template>","            </dd>","          </dl>","          </details>",'          <p v-if="status.free.noPro" class="mgd-kit-small">{{ status.free.noPro }}</p>',"        </sw-card>",'        <sw-card v-if="status.license" title="Dein Stand">','          <template v-if="status.license.card">','            <dl class="mgd-kit-tiles">','              <div><dt>{{ status.license.cardTexts.status }}</dt><dd><span :class="licensePill">{{ status.license.card.status }}</span></dd></div>',"              <div><dt>{{ status.license.cardTexts.package }}</dt><dd>{{ status.license.card.package }}</dd></div>","              <div><dt>{{ status.license.cardTexts.until }}</dt><dd>{{ status.license.card.until }}</dd></div>","              <div><dt>{{ status.license.cardTexts.domain }}</dt><dd>{{ status.license.card.domain }}</dd></div>","            </dl>",'            <dl class="mgd-kit-tiles mgd-kit-tiles--small">',"              <div><dt>{{ status.license.cardTexts.art }}</dt><dd>{{ status.license.card.art }}</dd></div>","              <div><dt>{{ status.license.cardTexts.lastCheck }}</dt><dd>{{ status.license.card.checked }}</dd></div>","            </dl>","          </template>",'          <p v-if="status.license.card && status.license.card.packageNote" class="mgd-ui-hint">{{ status.license.card.packageNote }}</p>','          <p v-if="status.license.card && status.license.card.next" class="mgd-ui-hint" role="status"><strong>{{ status.license.cardTexts.next }}:</strong> {{ status.license.card.next }}</p>',`          <div v-if="status.license.hasToken && status.license.cardTexts" class="mgd-ui-actions"><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="copyKey('/license-key', 'proMessage', status.license.cardTexts)">{{ status.license.cardTexts.keyCopy }}</button></div>`,'          <p v-if="proMessage" class="mgd-kit-small" role="status" aria-live="polite">{{ proMessage }}</p>','          <label :for="licenseId">Lizenzschl\xFCssel</label>','          <input :id="licenseId" v-model="licenseToken" type="password" autocomplete="off" spellcheck="false">','          <p v-if="status.license.hasToken" class="mgd-kit-small">Eingetragen ist ein Schl\xFCssel, der auf {{ status.license.hint }} endet.</p>','          <p role="status">{{ status.license.status }}</p>','          <p v-if="licenseMessage" role="status">{{ licenseMessage }}</p>',`          <sw-button variant="primary" :disabled="isSaving" @click="saveLicense('save')">Speichern</sw-button>`,`          <sw-button v-if="status.license.hasToken" :disabled="isSaving" @click="saveLicense('remove')">Entfernen</sw-button>`,'          <p class="mgd-kit-small">Zur Pr\xFCfung gehen nur der Lizenzschl\xFCssel und die Domain deines Shops an theme.michael-gahn.de.</p>',"        </sw-card>","        </div>","      </template>","    </sw-card-view>","  </template>","</sw-page>"].join(`
`);function J(e){return typeof e=="string"&&e.length<500&&!/[\s"'<>\\]/.test(e)&&he.some(function(n){return e.indexOf(n)===0})}function P(e){return String(e||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss")}function V(e){var n=new Date(e*1e3),i=function(d){return(d<10?"0":"")+d};return i(n.getUTCDate())+"."+i(n.getUTCMonth()+1)+"."+n.getUTCFullYear()+", "+i(n.getUTCHours())+":"+i(n.getUTCMinutes())}function Z(e){var n=e&&typeof e.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)?e.slug:"";return"https://theme.michael-gahn.de/plugins/"+n}function $(e){return typeof e=="string"&&ve.test(e)?e:""}function B(e){return typeof e=="string"&&e.length<1e6&&xe.test(e)}function ye(e){if(!(!e||e.getElementById(E))){var n=e.createElement("style");n.id=E,n.textContent=(W.indexOf("{{")===0?"":W)+we+(F.indexOf("{{")===0?"":F)+".mgd-kit-sw-ui{margin:0 0 24px;padding:16px;border-radius:18px;background:var(--mgd-ui-surface);color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mgd-ui-head{margin-top:0}.mgd-kit-sw-ui .sw-card{background:var(--mgd-ui-bg);border-color:var(--mgd-ui-border);color:var(--mgd-ui-text);box-shadow:var(--mgd-ui-shadow-sm)}.mgd-kit-sw-ui .sw-card__title,.mgd-kit-sw-ui .sw-card h3,.mgd-kit-sw-ui .sw-card h4{color:var(--mgd-ui-heading)}.mgd-kit-sw-ui .sw-card p,.mgd-kit-sw-ui .sw-card li,.mgd-kit-sw-ui .sw-card label,.mgd-kit-sw-ui .sw-field__label label{color:var(--mgd-ui-text)}.mgd-kit-sw-ui .sw-card .mgd-kit-small{color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui .sw-card input[type=password]{background:var(--mgd-ui-bg);color:var(--mgd-ui-text);border-color:var(--mgd-ui-border-strong)}.mgd-kit-sw-ui .sw-card a:not(.mgd-ui-btn):not(.mgd-kit-catalog__button){color:var(--mgd-ui-accent-text)}.mgd-kit-sw-ui .sw-card:has(.mgd-kit-catalog){background:transparent;border:0;box-shadow:none}",e.head.appendChild(n)}}var X={template:_e,inject:["loginService","acl"],data:function(){return{isLoading:!0,loadError:!1,isUpdating:!1,isSaving:!1,isChecking:!1,status:{},recommendations:[],recStale:!1,recCentral:!0,recChecked:"",media:{},search:"",price:"all",category:"all",pickedTags:[],dialogItem:null,trigger:null,message:"",messageKey:"",messageOk:!1,fallback:null,licenseToken:"",licenseMessage:"",freeShown:"",freeMessage:"",proMessage:"",account:null,accountTexts:{},accountLinks:{},accountUrl:"",accountMessage:""}},computed:{title:function(){return"MGD Slider"},updates:function(){return this.status.updates||{}},steps:function(){var e=this.fallback&&Array.isArray(this.fallback.steps)?this.fallback.steps:this.status.fallbackSteps;return Array.isArray(e)?e:[]},downloadLink:function(){return this.fallback&&this.fallback.url?this.fallback.url:this.updates.downloadUrl},accState:function(){var e=this.account&&this.account.state;return e==="connected"||e==="open"||e==="off"||e==="wait"?e:"none"},pillText:function(){var e=this.accountTexts||{};return{connected:e.pillConnected,open:e.pillOpen,off:e.pillOff,wait:e.pillWait,none:e.pillNone}[this.accState]||""},pillClass:function(){var e={connected:"ok",open:"accent",off:"warn",wait:"",none:""}[this.accState];return e?["mgd-ui-pill","mgd-ui-pill--"+e]:["mgd-ui-pill"]},licenseId:function(){return u+"-license"},freeLast:function(){var e=this.status.free&&this.status.free.row;return e&&e.lastPing>0?V(e.lastPing):"\u2013"},licensePill:function(){var e=this.status.license&&this.status.license.card,n={green:"ok",orange:"warn",red:"danger"}[e&&e.tone];return n?["mgd-ui-pill","mgd-ui-pill--"+n]:["mgd-ui-pill"]},uid:function(){return u+"-cat"},heroItems:function(){return this.recommendations.slice(0,3)},allTags:function(){var e=[];return(this.recommendations||[]).forEach(function(n){(Array.isArray(n.tags)?n.tags:[]).forEach(function(i){typeof i=="string"&&i&&e.indexOf(i)<0&&e.push(i)})}),e},categories:function(){var e=[];return this.recommendations.forEach(function(n){typeof n.category=="string"&&n.category&&e.indexOf(n.category)<0&&e.push(n.category)}),e},filtered:function(){var e=this,n=P(e.search).trim().split(/\s+/).filter(Boolean);return e.recommendations.filter(function(i){var d=Array.isArray(i.tags)?i.tags:[],c=P([i.name,i.description,i.category].concat(e.features(i),d).join(" ")),g=e.pickedTags.every(function(b){return d.indexOf(b)>=0});return g&&(e.category==="all"||i.category===e.category)&&(e.price==="all"||i.tier===e.price)&&n.every(function(b){return c.indexOf(b)>=0})})},countLabel:function(){var e=this.filtered.length;return e+" "+(e===1?"Plugin":"Plugins")}},created:function(){ye(l.document),this.load()},methods:{isLink:J,detailsUrl:Z,setRecommendations:function(e){var n=Array.isArray(e.items)?e.items:[];this.recommendations=n.filter(function(i){return i&&typeof i.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i.slug)&&typeof i.name=="string"}),this.recStale=e.source==="stale"||e.source==="fallback",this.recCentral=e.source==="fresh"||e.source==="cache"||e.source==="stale",this.recChecked=typeof e.checkedAt=="number"&&e.checkedAt>0?V(e.checkedAt):""},loadMedia:function(){var e=this,n=[];return e.recommendations.forEach(function(i){[i.icon,i.image].forEach(function(d){$(d)&&n.indexOf(d)<0&&n.push(d)})}),n.reduce(function(i,d){return i.then(function(){return e.http().get(k+"/media/"+d,e.opts()).then(function(c){var g=c&&c.data?c.data.data:"";if(B(g)){var b=Object.assign({},e.media);b[d]=g,e.media=b}}).catch(function(){})})},Promise.resolve())},mediaSrc:function(e){var n=$(e);return n&&B(this.media[n])?this.media[n]:""},features:function(e){return e&&Array.isArray(e.features)?e.features.filter(function(n){return typeof n=="string"}).slice(0,3):[]},accentStyle:function(e){return e&&typeof e.accent=="string"&&ke.test(e.accent)?{"--mgd-kit-cat-accent":e.accent}:{}},stateOf:function(e){return e&&(e.state==="installed"||e.state==="update")?e.state:"available"},statusLabel:function(e){return e&&e.active===!0?"Aktiv":e&&e.installed===!0?"Installiert, inaktiv":"F\xFCr deinen Shop"},resetFilters:function(){this.search="",this.price="all",this.category="all",this.pickedTags=[]},toggleTag:function(e){var n=this.pickedTags.indexOf(e);this.pickedTags=n>=0?this.pickedTags.filter(function(i){return i!==e}):this.pickedTags.concat([e])},openDetails:function(e,n){var i=this.$refs?this.$refs.dialog:null;!i||typeof i.showModal!="function"||(n&&(n.preventDefault(),this.trigger=n.currentTarget||null),this.dialogItem=e,i.showModal(),this.$refs.dialogClose&&this.$refs.dialogClose.focus())},closeDetails:function(){this.$refs&&this.$refs.dialog&&this.$refs.dialog.close()},onDialogClick:function(e){e&&this.$refs&&e.target===this.$refs.dialog&&this.closeDetails()},onDialogClose:function(){this.trigger&&typeof this.trigger.focus=="function"&&this.trigger.focus()},http:function(){return Shopware.Application.getContainer("init").httpClient},opts:function(){return{headers:{Authorization:"Bearer "+this.loginService.getToken(),"Content-Type":"application/json"}}},load:function(){var e=this;return e.isLoading=!0,e.http().get(k+"/status",e.opts()).then(function(n){return e.status=n&&n.data?n.data:{},e.loadError=!1,e.loadAccount(),e.http().get(k+"/recommendations",e.opts()).then(function(i){return e.setRecommendations(i&&i.data?i.data:{}),e.loadMedia()}).catch(function(){e.recommendations=[],e.recStale=!0,e.recCentral=!1})}).catch(function(){e.loadError=!0}).then(function(){e.isLoading=!1})},checkNow:function(){var e=this;return e.isChecking?null:(e.isChecking=!0,e.http().get(k+"/status?fresh=1",e.opts()).then(function(n){e.status=n&&n.data?n.data:{},e.loadError=!1,e.loadAccount(!0)}).catch(function(){e.loadError=!0}).then(function(){e.isChecking=!1}))},runUpdate:function(){var e=this;return e.isUpdating||!be.every(function(n){return e.acl.can(n)})?null:(e.isUpdating=!0,e.message="",e.fallback=null,e.http().post(k+"/update",{},e.opts()).then(function(n){var i=n&&n.data?n.data:{};return i.ok===!0&&i.step==="uploaded"?(e.show(i),e.http().post(k+"/update/finish",{},e.opts()).then(function(d){e.show(d&&d.data?d.data:{})}).catch(function(d){if(d&&d.response&&d.response.status===404)return e.showKey("finishMissing"),null;throw d})):(e.show(i),null)}).catch(function(n){e.show(n&&n.response&&n.response.data?n.response.data:{})}).then(function(){e.isUpdating=!1}))},showKey:function(e){this.messageKey=e,this.messageOk=!1,this.message=q[e]||"",this.fallback=null},show:function(e){this.messageKey="",this.messageOk=e.ok===!0,this.message=typeof e.message=="string"?e.message:"Das Update hat nicht geklappt.",this.fallback=e.ok===!0?null:e.fallback||{url:this.updates.downloadUrl,steps:this.status.fallbackSteps}},setInstall:function(e){var n=this;return typeof e!="boolean"||!n.status.install||e===n.status.install.enabled||n.isSaving?null:(n.isSaving=!0,n.http().post(k+"/install-report",{enabled:e},n.opts()).then(function(i){i&&i.data&&i.data.install&&(n.status.install=i.data.install)}).catch(function(){n.status.install=Object.assign({},n.status.install,{status:"Das Speichern hat nicht geklappt."})}).then(function(){n.isSaving=!1}))},loadAccount:function(e){var n=this;return n.http().get(k+"/account"+(e===!0?"?fresh=1":""),n.opts()).then(function(i){var d=i&&i.data?i.data:{};n.accountTexts=d.texts||{},n.accountLinks=d.links||{},n.account=d.account||null,n.$nextTick(function(){l.mgdMode&&l.mgdMode.apply()})}).catch(function(){n.account=null})},accountDo:function(e){var n=this;return n.isSaving?null:(n.isSaving=!0,n.accountMessage="",n.http().post(k+"/account",{do:e},n.opts()).then(function(i){var d=i&&i.data?i.data:{};n.accountMessage=d.message||"",n.accountUrl=typeof d.url=="string"&&d.url.indexOf("https://theme.michael-gahn.de/")===0?d.url:"",d.account&&(n.account=d.account)}).catch(function(){n.accountMessage="Das hat nicht geklappt."}).then(function(){n.isSaving=!1}))},accountOpened:function(){var e=this;setTimeout(function(){e.accountUrl="",e.accountMessage=""},500),window.addEventListener("focus",function n(){window.removeEventListener("focus",n),e.loadAccount(!0)})},freeToggle:function(){var e=this;return e.freeMessage="",e.freeShown?(e.freeHide(),null):e.fetchKey("/free-key").then(function(n){e.freeShown=n,e.freeMessage=e.status.free.texts.autoHide,clearTimeout(e.freeTimer),e.freeTimer=setTimeout(function(){e.freeHide()},(e.status.free.texts.secs||30)*1e3)}).catch(function(){e.freeMessage=e.status.free.texts.retry})},freeHide:function(){clearTimeout(this.freeTimer),this.freeShown=""},fetchKey:function(e){var n=this;return n.http().post(k+e,{},n.opts()).then(function(i){var d=i&&i.data?i.data.key:"";if(typeof d!="string"||!/^[A-Za-z0-9_.-]{20,5000}$/.test(d))throw new Error("key");return d})},copyKey:function(e,n,i){var d=this;d[n]="";var c=d.fetchKey(e),g=function(){d[n]=i.copied||i.keyCopied},b=function(w){e==="/free-key"&&typeof w=="string"?(d.freeShown=w,d.freeMessage=i.copyFail):d[n]=i.retry||"Das hat nicht geklappt."},T=l.navigator;return l.isSecureContext&&l.ClipboardItem&&T&&T.clipboard&&T.clipboard.write?T.clipboard.write([new l.ClipboardItem({"text/plain":c.then(function(w){return new l.Blob([w],{type:"text/plain"})})})]).then(g,function(){return c.then(b,function(){b(null)})}):c.then(function(w){var C=l.document.createElement("textarea");C.value=w,C.style.position="fixed",C.style.opacity="0",l.document.body.appendChild(C),C.select();var A=!1;try{A=l.document.execCommand("copy")}catch{}C.value="",C.remove(),A?g():b(w)},function(){b(null)})},saveLicense:function(e){var n=this;return n.isSaving=!0,n.http().post(k+"/license",{action:e,token:e==="save"?n.licenseToken:""},n.opts()).then(function(i){var d=i&&i.data?i.data:{};n.licenseMessage=d.message||"",d.license&&(n.status.license=d.license)}).catch(function(i){var d=i&&i.response&&i.response.data?i.response.data:{};n.licenseMessage=d.message||"Das hat nicht geklappt."}).then(function(){n.licenseToken="",n.isSaving=!1})}}};(function(){"use strict";if(window.MGDColor)return;let e={pick:"Farbe w\xE4hlen",dialog:"Farbw\xE4hler",area:"S\xE4ttigung und Helligkeit",areaValue:"S\xE4ttigung %s %, Helligkeit %v %",hue:"Farbton",hex:"HEX",copy:"Kopieren",copied:"Kopiert",copyFail:"Kopieren hat nicht geklappt. Das Feld ist markiert, bitte mit Strg+C (Mac: Cmd+C) kopieren.",quick:"Schnellfarben",recent:"Zuletzt benutzt",mine:"Meine Farben",save:"Farbe speichern",remove:"%c entfernen",empty:"Noch keine Farben gespeichert.",done:"Fertig",cancel:"Abbrechen",clear:"Leeren",invalid:"Bitte eine Farbe wie #CE1517 eingeben.",none:"keine"},n=["#000000","#FFFFFF","#CE1517","#25262A","#555555","#B73843","#8A8A8A","#F0F0F1"],i=24,d=8,c=/^#[0-9A-F]{6}$/,g=t=>{let a=String(t||"").trim().toUpperCase();return a.startsWith("#")||(a="#"+a),/^#[0-9A-F]{3}$/.test(a)&&(a="#"+a[1]+a[1]+a[2]+a[2]+a[3]+a[3]),c.test(a)?a:null},b=t=>[1,3,5].map(a=>parseInt(t.slice(a,a+2),16)),T=(t,a,o)=>"#"+[t,a,o].map(s=>Math.round(s).toString(16).padStart(2,"0")).join("").toUpperCase(),w=t=>{let[a,o,s]=b(t).map(Fe=>Fe/255),m=Math.max(a,o,s),S=Math.min(a,o,s),y=m-S,de=0;return y&&(de=m===a?(o-s)/y%6:m===o?(s-a)/y+2:(a-o)/y+4),{h:(de*60+360)%360,s:m?y/m:0,v:m}},C=({h:t,s:a,v:o})=>{let s=m=>{let S=(m+t/60)%6;return(o-o*a*Math.max(0,Math.min(S,4-S,1)))*255};return T(s(5),s(3),s(1))},A=(t,a,o)=>Math.min(o,Math.max(a,t)),U=(t,a)=>Object.keys(a).reduce((o,s)=>o.split("%"+s).join(a[s]),t),p=(t,a,o)=>{let s=document.createElement(t);return a&&(s.className=a),Object.entries(o||{}).forEach(([m,S])=>s.setAttribute(m,S)),s},K=(t,a)=>(Array.isArray(t)?t:[]).map(g).filter((o,s,m)=>o&&m.indexOf(o)===s).slice(0,a),O={load:async()=>{try{return JSON.parse(localStorage.getItem("mgd-color")||"{}")}catch{return{}}},save:async t=>{try{localStorage.setItem("mgd-color",JSON.stringify(t))}catch{}}},x=null,Me=async()=>{if(x)return x;let t={};try{t=await O.load()||{}}catch{t={}}return x={mine:K(t.mine,i),recent:K(t.recent,d)},x},R=()=>{try{O.save({mine:x.mine,recent:x.recent})}catch{}},f=null,r={},_=null,v={h:0,s:0,v:0},M="",ee=null,Le=()=>{f=p("div","mgd-color",{role:"dialog","aria-label":e.dialog,hidden:""}),r.area=p("div","mgd-color__area",{role:"slider",tabindex:"0","aria-label":e.area,"aria-valuemin":"0","aria-valuemax":"100"}),r.thumb=p("span","mgd-color__thumb",{"aria-hidden":"true"}),r.area.append(r.thumb),r.hue=p("input","mgd-color__hue",{type:"range",min:"0",max:"360",step:"1","aria-label":e.hue});let t=p("div","mgd-color__row");r.preview=p("span","mgd-color__preview",{"aria-hidden":"true"});let a="mgd-color-hex-"+Math.random().toString(36).slice(2,8),o=p("label","mgd-color__label",{for:a});o.textContent=e.hex,r.hex=p("input","mgd-color__hex",{id:a,type:"text",maxlength:"7",spellcheck:"false",autocomplete:"off",inputmode:"text"}),r.copy=p("button","mgd-color__btn",{type:"button"}),r.copy.textContent=e.copy,t.append(r.preview,o,r.hex,r.copy),r.msg=p("p","mgd-color__msg",{role:"status","aria-live":"polite"}),r.quick=H(e.quick),r.recent=H(e.recent),r.mine=H(e.mine),r.save=p("button","mgd-color__btn mgd-color__save",{type:"button"}),r.save.textContent=e.save,r.mine.box.after(r.save);let s=p("div","mgd-color__foot");r.clear=p("button","mgd-color__btn mgd-color__clear",{type:"button"}),r.clear.textContent=e.clear,r.cancel=p("button","mgd-color__btn",{type:"button"}),r.cancel.textContent=e.cancel,r.done=p("button","mgd-color__btn mgd-color__btn--primary",{type:"button"}),r.done.textContent=e.done,s.append(r.clear,r.cancel,r.done),f.append(r.area,r.hue,t,r.msg,r.quick.wrap,r.recent.wrap,r.mine.wrap,s),document.body.append(f),De()};function H(t){let a=p("div","mgd-color__group"),o=p("p","mgd-color__title");o.textContent=t;let s=p("div","mgd-color__swatches",{role:"list"});return a.append(o,s),{wrap:a,box:s}}let L=(t,a,o)=>{if(t.box.replaceChildren(),!a.length&&o){let s=p("p","mgd-color__empty");s.textContent=e.empty,t.box.append(s)}a.forEach(s=>{let m=p("span","mgd-color__item",{role:"listitem"}),S=p("button","mgd-color__chip",{type:"button","aria-label":s,title:s,"data-c":s});if(S.style.background=s,m.append(S),o){let y=p("button","mgd-color__del",{type:"button","aria-label":U(e.remove,{c:s}),"data-del":s});y.textContent="\xD7",m.append(y)}t.box.append(m)}),!o&&!a.length?t.wrap.hidden=!0:t.wrap.hidden=!1},D=(t,a)=>{let o=C(v);r.area.style.setProperty("--mgd-hue","hsl("+v.h+" 100% 50%)"),r.thumb.style.left=v.s*100+"%",r.thumb.style.top=(1-v.v)*100+"%",r.thumb.style.background=o,r.area.setAttribute("aria-valuenow",String(Math.round(v.s*100))),r.area.setAttribute("aria-valuetext",U(e.areaValue,{s:Math.round(v.s*100),v:Math.round(v.v*100)})),t!=="hue"&&(r.hue.value=String(Math.round(v.h))),t!=="hex"&&(r.hex.value=o),r.preview.style.background=o,a||j(o)};function N(t,a){t.classList.toggle("mgd-color__swatch--empty",!a),t.style.background=a||"",t.setAttribute("aria-label",e.pick+": "+(a||e.none))}let j=t=>{_&&(_.input.value=t,N(_.btn,t),_.input.dispatchEvent(new Event("input",{bubbles:!0})))},te=(t,a)=>{let o=g(t);if(!o)return!1;let s=v.h;return v=w(o),v.s===0&&(v.h=s),D(a),!0},ne=t=>{let a=r.area.getBoundingClientRect();v.s=A((t.clientX-a.left)/a.width,0,1),v.v=1-A((t.clientY-a.top)/a.height,0,1),D()};function De(){r.area.addEventListener("pointerdown",t=>{r.area.setPointerCapture(t.pointerId),ne(t),r.area.focus()}),r.area.addEventListener("pointermove",t=>{r.area.hasPointerCapture(t.pointerId)&&ne(t)}),r.area.addEventListener("keydown",t=>{let a=t.shiftKey?.1:.01,o={ArrowLeft:["s",-a],ArrowRight:["s",a],ArrowUp:["v",a],ArrowDown:["v",-a]}[t.key];o&&(t.preventDefault(),v[o[0]]=A(v[o[0]]+o[1],0,1),D())}),r.hue.addEventListener("input",()=>{v.h=Number(r.hue.value),D("hue")}),r.hex.addEventListener("input",()=>{let t=g(r.hex.value);r.msg.textContent=t||r.hex.value.length<4?"":e.invalid,t&&te(t,"hex")}),r.copy.addEventListener("click",()=>{let t=C(v),a=()=>{r.msg.textContent=e.copied+": "+t},o=()=>{r.hex.value=t,r.hex.focus(),r.hex.select();let s=!1;try{s=document.execCommand&&document.execCommand("copy")}catch{s=!1}r.msg.textContent=s?e.copied+": "+t:e.copyFail};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).then(a,o):o()}),f.addEventListener("click",t=>{let a=t.target.closest("[data-del]");if(a){x.mine=x.mine.filter(s=>s!==a.dataset.del),R(),L(r.mine,x.mine,!0),r.save.focus();return}let o=t.target.closest("[data-c]");o&&te(o.dataset.c)}),r.save.addEventListener("click",()=>{let t=C(v);x.mine=K([t,...x.mine],i),R(),L(r.mine,x.mine,!0)}),r.clear.addEventListener("click",()=>{j(""),M="",z(!0)}),r.cancel.addEventListener("click",()=>z(!1)),r.done.addEventListener("click",()=>z(!0)),f.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),z(!1)),t.key==="Tab"&&Ke(t)}),document.addEventListener("pointerdown",t=>{!f.hidden&&!f.contains(t.target)&&(!_||t.target!==_.btn)&&z(!0)}),window.addEventListener("resize",()=>{f.hidden||ae()})}function Ke(t){let a=[...f.querySelectorAll("button, input, [tabindex='0']")].filter(m=>!m.closest("[hidden]"));if(!a.length)return;let o=a[0],s=a[a.length-1];t.shiftKey&&document.activeElement===o?(t.preventDefault(),s.focus()):!t.shiftKey&&document.activeElement===s&&(t.preventDefault(),o.focus())}let ae=()=>{if(f.classList.toggle("mgd-color--sheet",window.innerWidth<600),window.innerWidth<600){f.style.left=f.style.top="";return}let t=_.btn.getBoundingClientRect(),a=f.offsetWidth,o=f.offsetHeight,s=t.left+window.scrollX,m=t.bottom+window.scrollY+6;s+a>window.scrollX+document.documentElement.clientWidth-8&&(s=window.scrollX+document.documentElement.clientWidth-a-8),t.bottom+o+6>window.innerHeight&&t.top-o-6>0?m=t.top+window.scrollY-o-6:t.bottom+o+6>window.innerHeight&&(m=window.scrollY+Math.max(8,window.innerHeight-o-8)),f.style.left=Math.max(8,s)+"px",f.style.top=Math.max(8,m)+"px"},ie=async t=>{f||Le(),await Me(),_=t,ee=t.btn,M=g(t.input.value)||"",v=w(M||"#000000"),r.msg.textContent="",L(r.quick,n,!1),L(r.recent,x.recent,!1),L(r.mine,x.mine,!0),f.hidden=!1,t.btn.setAttribute("aria-expanded","true"),D(void 0,!0),ae(),r.area.focus()},z=t=>{if(!_||f.hidden)return;if(!t)j(M);else{let o=g(_.input.value);o&&o!==M&&(x.recent=K([o,...x.recent],d),R())}_.input.dispatchEvent(new Event("change",{bubbles:!0})),_.btn.setAttribute("aria-expanded","false"),f.hidden=!0;let a=ee;_=null,a&&a.focus()},re=t=>{if(!t||t.dataset.mgdColorReady)return;t.dataset.mgdColorReady="1";let a=t.type==="color"?t.getAttribute("value")||"":t.value,o=g(a)||"";t.type==="color"&&(t.type="text"),t.value=o,t.classList.add("mgd-color__input"),t.setAttribute("maxlength","7"),t.setAttribute("spellcheck","false");let s=p("span","mgd-color__field");t.before(s);let m=p("button","mgd-color__swatch",{type:"button","aria-haspopup":"dialog","aria-expanded":"false"});N(m,o),s.append(m,t);let S={input:t,btn:m};m.addEventListener("click",()=>_===S&&!f.hidden?z(!0):ie(S)),t.addEventListener("input",()=>{let y=g(t.value);(y||t.value==="")&&N(m,y||"")}),t.addEventListener("blur",()=>{let y=g(t.value);y&&(t.value=y)})},Ie=(t,a)=>{if(!t||!a||a.dataset.mgdColorReady)return;a.dataset.mgdColorReady="1",a.setAttribute("aria-haspopup","dialog");let o={input:t,btn:a};a.addEventListener("click",s=>{s.preventDefault(),s.stopImmediatePropagation(),_===o&&f&&!f.hidden?z(!0):ie(o)},!0)},oe="input[type=color], input.wp-color-picker, input[data-mgd-color]",G=t=>(t||document).querySelectorAll(oe).forEach(re);window.MGDColor={texts:e,attach:re,bind:Ie,init:G,addSelector:t=>{typeof t=="string"&&t.trim()!==""&&(oe+=", "+t)},norm:g,setStore:t=>{t&&typeof t.load=="function"&&typeof t.save=="function"&&(O=t,x=null)},setTexts:t=>Object.assign(e,t||{})},G(),document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>G())})();var Y=`/* MGD Farbw\xE4hler - Hell/Dunkel per prefers-color-scheme, ohne externe Schriften */
.mgd-color {
  --mgd-c-bg: #ffffff;
  --mgd-c-fg: #1d2327;
  --mgd-c-muted: #50575e;
  --mgd-c-line: #dcdcde;
  --mgd-c-soft: #f6f7f7;
  --mgd-c-accent: #25262a;
  --mgd-c-accent-fg: #ffffff;
  --mgd-c-focus: #ce1517; /* Fokus rot statt WP-blau */
  position: absolute;
  z-index: 100100;
  width: 296px; /* 5 Farbkn\xF6pfe \xE0 44px pro Reihe */
  max-height: calc(100vh - 16px);
  overflow: auto;
  box-sizing: border-box;
  padding: 14px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 14px;
  background: var(--mgd-c-bg);
  color: var(--mgd-c-fg);
  box-shadow: 0 12px 32px rgba(0, 0, 0, .18), 0 2px 6px rgba(0, 0, 0, .08);
  font: 13px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
@media (prefers-color-scheme: dark) {
  .mgd-color {
    --mgd-c-bg: #1e2124;
    --mgd-c-fg: #f0f0f1;
    --mgd-c-muted: #a7aaad;
    --mgd-c-line: #3c434a;
    --mgd-c-soft: #2c3338;
    --mgd-c-accent: #f5f5f5; /* weiss statt gold */
    --mgd-c-accent-fg: #25262a;
    --mgd-c-focus: #ff6b6e;
  }
  .mgd-color__chip, .mgd-color__preview { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .28); }
}
.mgd-color[hidden] { display: none; }
.mgd-color *, .mgd-color *::before, .mgd-color *::after { box-sizing: border-box; }
.mgd-color :focus-visible { outline: 3px solid var(--mgd-c-focus); outline-offset: 2px; }

/* Farbfl\xE4che */
.mgd-color__area {
  position: relative;
  height: 160px;
  border-radius: 10px;
  background: linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, var(--mgd-hue, red));
  cursor: crosshair;
  touch-action: none;
}
.mgd-color__thumb {
  position: absolute;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  border: 3px solid #fff;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, .35), 0 2px 4px rgba(0, 0, 0, .3);
  pointer-events: none;
}

/* Farbton-Regler */
.mgd-color__hue {
  -webkit-appearance: none;
  appearance: none;
  display: block;
  width: 100%;
  height: 14px;
  margin: 14px 0 12px;
  border-radius: 7px;
  background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  cursor: pointer;
}
.mgd-color__hue::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border: 3px solid #fff; border-radius: 50%; background: transparent; box-shadow: 0 0 0 1px rgba(0, 0, 0, .35); }
.mgd-color__hue::-moz-range-thumb { width: 14px; height: 14px; border: 3px solid #fff; border-radius: 50%; background: transparent; box-shadow: 0 0 0 1px rgba(0, 0, 0, .35); }

.mgd-color__row { display: flex; align-items: center; gap: 8px; }
.mgd-color__preview { flex: 0 0 32px; height: 32px; border-radius: 8px; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .15); }
.mgd-color__label { font-weight: 600; color: var(--mgd-c-muted); }
.mgd-color__hex {
  flex: 1 1 auto;
  min-width: 0;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 8px;
  background: var(--mgd-c-soft);
  color: var(--mgd-c-fg);
  font: 600 13px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  text-transform: uppercase;
}
.mgd-color__btn {
  min-height: 32px;
  padding: 0 12px;
  border: 1px solid var(--mgd-c-line);
  border-radius: 8px;
  background: var(--mgd-c-soft);
  color: var(--mgd-c-fg);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.mgd-color__btn:hover { border-color: var(--mgd-c-muted); }
.mgd-color__btn--primary { border-color: var(--mgd-c-accent); background: var(--mgd-c-accent); color: var(--mgd-c-accent-fg); }
.mgd-color__msg { min-height: 1.4em; margin: 6px 0 0; color: var(--mgd-c-muted); font-size: 12px; }

.mgd-color__group { margin-top: 8px; }
.mgd-color__title { margin: 0 0 6px; color: var(--mgd-c-muted); font-size: 11px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
.mgd-color__swatches { display: flex; flex-wrap: wrap; gap: 8px; }
.mgd-color__item { position: relative; display: inline-flex; }
/* Farbknopf min. 44x44 Klickfl\xE4che (WCAG 2.5.5 / 2.5.8) */
.mgd-color__chip {
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .18);
  cursor: pointer;
}
.mgd-color__del {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 1px solid var(--mgd-c-line);
  border-radius: 50%;
  background: var(--mgd-c-bg);
  color: var(--mgd-c-fg);
  font-size: 14px;
  line-height: 20px;
  cursor: pointer;
  opacity: 0;
}
.mgd-color__item:hover .mgd-color__del, .mgd-color__del:focus-visible { opacity: 1; }
@media (hover: none) { .mgd-color__del { opacity: 1; } }
.mgd-color__empty { margin: 0; color: var(--mgd-c-muted); font-size: 12px; }
.mgd-color__save { width: 100%; margin-top: 8px; }
.mgd-color__clear { margin-right: auto; }
.mgd-color__foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--mgd-c-line); }

/* schmal: Blatt von unten, gro\xDFe Ziele */
.mgd-color--sheet {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  width: auto;
  max-height: 88vh;
  overflow: auto;
  border-radius: 16px 16px 0 0;
}
.mgd-color--sheet .mgd-color__area { height: 200px; }
.mgd-color--sheet .mgd-color__btn { min-height: 44px; }

/* Feld im Formular */
.mgd-color__field { display: inline-flex; align-items: center; gap: 6px; vertical-align: middle; }
.mgd-color__swatch {
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, .25);
  border-radius: 8px;
  box-shadow: inset 0 0 0 2px #fff;
  cursor: pointer;
}
/* Fokus auf jeder Farbe (auch Wei\xDF): 2 Ringe dunkel + weiss, einer hat immer genug Kontrast (WCAG C40) */
.mgd-color .mgd-color__chip:focus-visible,
.mgd-color__field .mgd-color__swatch:focus-visible { outline: 3px solid #25262a; outline-offset: 0; box-shadow: inset 0 0 0 2px #ffffff, 0 0 0 6px #ffffff; }
.mgd-color__swatch--empty { background: repeating-conic-gradient(#c3c4c7 0 25%, #fff 0 50%) 0 0 / 10px 10px !important; }
.mgd-color__input { width: 7.5em; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; text-transform: uppercase; }
@media (prefers-reduced-motion: no-preference) { .mgd-color { transition: opacity .12s ease; } }
`,Se="MgdSlider",Te=!1;function Ce(){var e=function(){return Shopware.Application.getContainer("init").httpClient},n=function(){return{headers:{Authorization:"Bearer "+Shopware.Service("loginService").getToken(),"Content-Type":"application/json"}}},i=function(){try{return JSON.parse(l.localStorage.getItem("mgd-color-recent")||"[]")}catch{return[]}};return{load:function(){return e().get(k+"/colors",n()).then(function(d){return{mine:d&&d.data&&d.data.mine||[],recent:i()}}).catch(function(){return{mine:[],recent:i()}})},save:function(d){try{l.localStorage.setItem("mgd-color-recent",JSON.stringify(d.recent||[]))}catch{}return e().post(k+"/colors",{mine:d.mine||[]},n()).catch(function(){})}}}function Q(e){try{var n=l.MGDColor;if(!n||!e||!e.$el||!e.$el.querySelector)return;var i=String(e.$attrs&&e.$attrs.name||e.name||""),d=Te&&!!(e.$el.closest&&e.$el.closest(".sw-theme-manager-detail"));if(i.indexOf(Se+".config.")!==0&&!d)return;if(!document.getElementById("mgd-color-style")&&Y.indexOf("{{")!==0){var c=document.createElement("style");c.id="mgd-color-style",c.textContent=Y,document.head.appendChild(c)}n.setStore(Ce());var g=e.$el.querySelector("input"),b=e.$el.querySelector(".sw-colorpicker__previewWrapper, .sw-colorpicker__preview-wrapper, .sw-colorpicker__preview");g&&b&&n.bind(g,b)}catch{}}function Ee(){Shopware.Component.override&&Shopware.Component.override("sw-colorpicker",{mounted:function(){var e=this;e.$nextTick(function(){Q(e)})}})}var ze={PRODUCT:h,colorBind:Q,MODULE:u,TEXTS:q,CATALOG_CSS:F,isLink:J,detailsUrl:Z,mediaName:$,isDataUri:B,normalize:P,component:X};if(typeof I<"u"&&I.exports&&(I.exports=ze),!(typeof Shopware>"u")){Shopware.Component.register(u+"-page",X),Ee();var Ae=!0;Shopware.Module.register(u,{type:"plugin",name:u,title:"MGD Slider",description:"Updates, weitere Plugins und Einstellungen",color:"#2b2b2b",icon:"regular-cog",routes:{index:{component:u+"-page",path:"index",meta:{parentPath:"sw.settings.index.plugins",privilege:"system_config:read"}}},settingsItem:Ae?[{name:u,to:u.replace(/-/g,".")+".index",label:"MGD Slider",group:"plugins",icon:"regular-cog",privilege:"system_config:read"}]:[]})}})(typeof window<"u"?window:pe)});var le=`{% block sw_cms_element_mgd_slider %}
    <div class="sw-cms-el-mgd-slider">
        {% block sw_cms_element_mgd_slider_label %}
            <strong>{{ $tc('sw-cms.elements.mgd-slider.label') }}</strong>
        {% endblock %}

        {% block sw_cms_element_mgd_slider_state %}
            <p v-if="sliderId">{{ sliderId }}</p>
            <p v-else>{{ $tc('sw-cms.elements.mgd-slider.previewEmpty') }}</p>
        {% endblock %}

    </div>
{% endblock %}
`;Shopware.Component.register("sw-cms-el-mgd-slider",{template:le,mixins:[Shopware.Mixin.getByName("cms-element")],computed:{sliderId(){return this.element?.config?.sliderId?.value||""}},created(){this.initElementConfig("mgd-slider")}});var ce=`{% block sw_cms_element_mgd_slider_config %}
    <div class="sw-cms-el-config-mgd-slider">
        {% block sw_cms_element_mgd_slider_config_hint %}
            <sw-alert variant="info" :closable="false">
                {{ $tc('sw-cms.elements.mgd-slider.preAlpha') }}
            </sw-alert>
        {% endblock %}

        {% block sw_cms_element_mgd_slider_config_select %}
            <sw-single-select
                :label="$tc('sw-cms.elements.mgd-slider.sliderLabel')"
                :placeholder="$tc('sw-cms.elements.mgd-slider.sliderPlaceholder')"
                :options="sliders"
                value-property="id"
                label-property="name"
                :value="element.config.sliderId.value"
                @update:value="onSliderChange">
            </sw-single-select>
        {% endblock %}

        {% block sw_cms_element_mgd_slider_config_messages %}
            <p v-if="loadFailed">{{ $tc('sw-cms.elements.mgd-slider.loadError') }}</p>
            <p v-else-if="sliders.length === 0">{{ $tc('sw-cms.elements.mgd-slider.noSliders') }}</p>
            <p v-else class="mgd-counter">{{ counterText }}</p>
        {% endblock %}

        {% block sw_cms_element_mgd_slider_config_new %}
            <h4>{{ $tc('sw-cms.elements.mgd-slider.newTitle') }}</h4>

            <sw-text-field
                v-model:value="form.name"
                :label="$tc('sw-cms.elements.mgd-slider.newName')">
            </sw-text-field>

            <sw-single-select
                v-model:value="form.mode"
                :label="$tc('sw-cms.elements.mgd-slider.newMode')"
                :options="modeOptions">
            </sw-single-select>

            <sw-switch-field
                v-model:value="form.autoplay"
                :label="$tc('sw-cms.elements.mgd-slider.autoplay')">
            </sw-switch-field>

            <template v-if="form.mode === 'prime'">
                <sw-single-select
                    v-model:value="form.source"
                    :label="$tc('sw-cms.elements.mgd-slider.primeSource')"
                    :options="sourceOptions">
                </sw-single-select>

                <sw-number-field
                    v-model:value="form.count"
                    :label="$tc('sw-cms.elements.mgd-slider.primeCount')"
                    :min="1"
                    :max="12">
                </sw-number-field>
            </template>

            <template v-else>
                <fieldset v-for="(slide, index) in form.slides" :key="index" class="mgd-slide-row">
                    <legend>Slide {{ index + 1 }}</legend>
                    <sw-text-field v-model:value="slide.image" :label="$tc('sw-cms.elements.mgd-slider.slideImage')"></sw-text-field>
                    <sw-text-field v-model:value="slide.alt" :label="$tc('sw-cms.elements.mgd-slider.slideAlt')"></sw-text-field>
                    <sw-text-field v-model:value="slide.title" :label="$tc('sw-cms.elements.mgd-slider.slideTitle')"></sw-text-field>
                    <sw-text-field v-model:value="slide.text" :label="$tc('sw-cms.elements.mgd-slider.slideText')"></sw-text-field>
                    <sw-text-field v-model:value="slide.buttonLabel" :label="$tc('sw-cms.elements.mgd-slider.slideButtonLabel')"></sw-text-field>
                    <sw-text-field v-model:value="slide.buttonUrl" :label="$tc('sw-cms.elements.mgd-slider.slideButtonUrl')"></sw-text-field>
                    <sw-button size="small" @click="removeSlide(index)">
                        {{ $tc('sw-cms.elements.mgd-slider.slideRemove') }}
                    </sw-button>
                </fieldset>
                <sw-button size="small" @click="addSlide">
                    {{ $tc('sw-cms.elements.mgd-slider.slideAdd') }}
                </sw-button>
            </template>

            <p v-if="createError" class="mgd-error" role="alert">{{ createError }}</p>
            <p v-if="createdOk" role="status">{{ $tc('sw-cms.elements.mgd-slider.created') }}</p>

            <sw-button variant="primary" :disabled="creating" @click="createSlider">
                {{ $tc('sw-cms.elements.mgd-slider.create') }}
            </sw-button>
        {% endblock %}

        {% block sw_cms_element_mgd_slider_config_todo %}
            <p><small>{{ $tc('sw-cms.elements.mgd-slider.managementHint') }}</small></p>
        {% endblock %}
    </div>
{% endblock %}
`;var{Mixin:We}=Shopware,ge=()=>({image:"",alt:"",title:"",text:"",buttonLabel:"",buttonUrl:""});Shopware.Component.register("sw-cms-el-config-mgd-slider",{template:ce,inject:["loginService"],mixins:[We.getByName("cms-element")],data(){return{sliders:[],max:5,loadFailed:!1,creating:!1,createError:"",createdOk:!1,form:{name:"",mode:"classic",autoplay:!1,source:"random",count:5,slides:[ge()]}}},computed:{httpClient(){return Shopware.Application.getContainer("init").httpClient},authHeaders(){return{Authorization:`Bearer ${this.loginService.getToken()}`}},counterText(){return`${this.$tc("sw-cms.elements.mgd-slider.counter")} ${this.sliders.length} / ${this.max}`},modeOptions(){return[{value:"classic",label:this.$tc("sw-cms.elements.mgd-slider.modeClassic")},{value:"prime",label:this.$tc("sw-cms.elements.mgd-slider.modePrime")}]},sourceOptions(){return[{value:"random",label:this.$tc("sw-cms.elements.mgd-slider.sourceRandom")},{value:"bestseller",label:this.$tc("sw-cms.elements.mgd-slider.sourceBestseller")}]}},created(){this.initElementConfig("mgd-slider"),this.loadSliders()},methods:{async loadSliders(){try{let l=await this.httpClient.get("/_action/mgd-slider/list",{headers:this.authHeaders});this.sliders=l?.data?.data??[],this.max=l?.data?.max??5,this.loadFailed=!1}catch{this.sliders=[],this.loadFailed=!0}},onSliderChange(l){this.element.config.sliderId.value=l,this.$emit("element-update",this.element)},addSlide(){this.form.slides.push(ge())},removeSlide(l){this.form.slides.splice(l,1)},async createSlider(){this.creating=!0,this.createError="",this.createdOk=!1;let l=this.form,h={mode:l.mode,autoplay:l.autoplay};l.mode==="prime"?h.prime={source:l.source,count:l.count}:h.slides=l.slides.filter(u=>u.image||u.title||u.text);try{let u=await this.httpClient.post("/_action/mgd-slider/create",{name:l.name||"Slider",config:h},{headers:this.authHeaders});await this.loadSliders(),this.onSliderChange(u.data.id),this.createdOk=!0}catch(u){this.createError=u?.response?.data?.errors?.[0]?.detail??this.$tc("sw-cms.elements.mgd-slider.createError")}finally{this.creating=!1}}}});Shopware.Service("cmsService").registerCmsElement({name:"mgd-slider",label:"sw-cms.elements.mgd-slider.label",component:"sw-cms-el-mgd-slider",configComponent:"sw-cms-el-config-mgd-slider",defaultConfig:{sliderId:{source:"static",value:""}}});var me={"sw-cms":{elements:{"mgd-slider":{label:"MGD Super-Slider",preAlpha:"Pre-Release: Slider anlegen geht hier, bearbeiten noch nicht.",sliderLabel:"Slider",sliderPlaceholder:"Slider ausw\xE4hlen ...",noSliders:"Es gibt noch keine Slider. Lege unten den ersten an.",loadError:"Die Slider konnten nicht geladen werden.",managementHint:"Slider bearbeiten oder l\xF6schen: sp\xE4ter (0.2.0), bis dahin per Konsole (mgd:slider:list / mgd:slider:delete).",previewEmpty:"Kein Slider gew\xE4hlt",counter:"Angelegt (kostenlose Version):",newTitle:"Neuen Slider anlegen",newName:"Name",newMode:"Art",modeClassic:"Klassisch (eigene Slides)",modePrime:"Prime (Slides automatisch aus Shop-Artikeln)",primeSource:"Artikel-Quelle",sourceRandom:"Zuf\xE4llig",sourceBestseller:"Meistverkauft",primeCount:"Anzahl Slides (1 bis 12)",autoplay:"Automatisch wechseln (mit Pausenknopf)",slideImage:"Bild-Adresse (URL)",slideAlt:"Bildbeschreibung (Alt-Text)",slideTitle:"\xDCberschrift",slideText:"Text",slideButtonLabel:"Button-Text",slideButtonUrl:"Button-Link",slideRemove:"Slide entfernen",slideAdd:"Slide hinzuf\xFCgen",create:"Slider anlegen",created:"Slider angelegt und ausgew\xE4hlt.",createError:"Anlegen hat nicht geklappt."}}}};var ue={"sw-cms":{elements:{"mgd-slider":{label:"MGD Super Slider",preAlpha:"Pre-release: you can create sliders here, editing is not available yet.",sliderLabel:"Slider",sliderPlaceholder:"Select slider ...",noSliders:"There are no sliders yet. Create the first one below.",loadError:"The sliders could not be loaded.",managementHint:"Edit or delete sliders: later (0.2.0), until then via console (mgd:slider:list / mgd:slider:delete).",previewEmpty:"No slider selected",counter:"Created (free version):",newTitle:"Create new slider",newName:"Name",newMode:"Type",modeClassic:"Classic (own slides)",modePrime:"Prime (slides created automatically from shop products)",primeSource:"Product source",sourceRandom:"Random",sourceBestseller:"Best sellers",primeCount:"Number of slides (1 to 12)",autoplay:"Change automatically (with pause button)",slideImage:"Image address (URL)",slideAlt:"Image description (alt text)",slideTitle:"Headline",slideText:"Text",slideButtonLabel:"Button text",slideButtonUrl:"Button link",slideRemove:"Remove slide",slideAdd:"Add slide",create:"Create slider",created:"Slider created and selected.",createError:"Could not create the slider."}}}};var dt=Ne(fe());Shopware.Locale.extend("de-DE",me);Shopware.Locale.extend("en-GB",ue);})();
