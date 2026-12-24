(()=>{var et=Object.create;var Te=Object.defineProperty;var tt=Object.getOwnPropertyDescriptor;var nt=Object.getOwnPropertyNames;var it=Object.getPrototypeOf,at=Object.prototype.hasOwnProperty;var rt=(c,x)=>()=>{try{return x||c((x={exports:{}}).exports,x),x.exports}catch(m){throw x=0,m}};var ot=(c,x,m,k)=>{if(x&&typeof x=="object"||typeof x=="function")for(let z of nt(x))!at.call(c,z)&&z!==m&&Te(c,z,{get:()=>x[z],enumerable:!(k=tt(x,z))||k.enumerable});return c};var dt=(c,x,m)=>(m=c!=null?et(it(c)):{},ot(x||!c||!c.__esModule?Te(m,"default",{value:c,enumerable:!0}):m,c));var De=rt((Le,U)=>{(function(c){"use strict";var x="mgd-slider-shopware",m="mgd-kit-"+x,k="/_action/mgd-kit/"+x,z=m+"-style",Oe=["https://theme.michael-gahn.de/","https://github.com/MichaelGahnDESIGN/"],Ie=["system.plugin_maintain","system.plugin_upload"],Fe=/^[a-f0-9]{32}\.webp$/,Pe=/^data:image\/webp;base64,[A-Za-z0-9+\/]+={0,2}$/,Ke=/^#[0-9a-fA-F]{6}$/,j=`/* Farben ueber MGD-Tokens (Kit 1.21) mit alter Farbe als Ersatz > hell/dunkel in .mgd-ui */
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

/* Tag-Pillen auf Theme-Karten (Template, Theme) */
.mgd-kit-catalog__pills{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px;padding:0;list-style:none}
.mgd-kit-catalog__pills li{margin:0;padding:2px 10px;border:1px solid currentColor;border-radius:999px;font-size:12px;line-height:1.5;opacity:.85}
`,Q=`/* AUTOMATISCH ERZEUGT aus design/tokens.json (php bin/build-tokens.php). Nicht von Hand \xE4ndern. */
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
.mgd-ui-mode button { appearance: none; border: 0; margin: 0; cursor: pointer; padding: 6px 14px; min-height: 44px; border-radius: var(--mgd-ui-radius-pill); background: transparent; color: #f5f5f5; font: 600 var(--mgd-ui-text-xs)/1 var(--mgd-ui-font-sans); } /* Text-Kn\xF6pfe aus alten Kits (gemischte St\xE4nde) bleiben lesbar */
.mgd-ui-mode button:has(svg) { padding: 0; width: 44px; height: 44px; display: inline-grid; place-items: center; } /* nur Icons, 44px Klickfl\xE4che */
.mgd-ui-mode button svg { width: 20px; height: 20px; display: block; pointer-events: none; }
.mgd-ui-mode button[aria-pressed="true"] { background: var(--mgd-ui-brand-light); color: var(--mgd-ui-brand-on-light); box-shadow: 0 0 0 2px #ff6b6e; } /* aktiv = weisser Kreis + roter Ring (Kit 1.31), Kopf ist immer dunkel, darum festes Rot */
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
.mgd-ui a.mgd-ui-btn.mgd-ui-btn.mgd-ui-btn { display: inline-flex; text-decoration: none; } /* Shopware machte daraus einen Textlink */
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
`,ee={finishMissing:"Die neuen Dateien sind eingespielt. Bitte klicke unter Erweiterungen bei diesem Plugin auf Aktualisieren."},Be=[".mgd-kit-sw p{margin:0 0 10px;line-height:1.5}",".mgd-kit-sw .mgd-kit-note{padding:12px;border:1px solid var(--mgd-ui-warning-border,#ffd21f);border-radius:10px;background:var(--mgd-ui-warning-bg,#fff3b0);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw .mgd-kit-error{padding:12px;border:1px solid var(--mgd-ui-danger,#b91c1c);border-radius:10px;background:var(--mgd-ui-danger-bg,#fef2f2);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw .mgd-kit-ok{padding:12px;border:1px solid var(--mgd-ui-success,#15803d);border-radius:10px;background:var(--mgd-ui-success-bg,#f0fdf4);color:var(--mgd-ui-text,#2b2b2b)}",".mgd-kit-sw ol{margin:0 0 10px 20px}",".mgd-kit-sw .mgd-kit-small{font-size:13px;color:#555555}",".mgd-kit-sw label{display:block;margin:0 0 6px;font-weight:600}",".mgd-kit-sw input[type=password]{width:100%;max-width:420px;min-height:44px;padding:8px;border:1px solid #8a8a8a;border-radius:4px}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon{display:block;width:94px;height:94px;overflow:hidden}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon>*{display:block;width:100%;height:100%}",".mgd-kit-sw .mgd-kit-facts{display:grid;grid-template-columns:max-content 1fr;gap:8px 16px;margin:0 0 10px}.mgd-kit-sw .mgd-kit-facts dt{font-weight:600}.mgd-kit-sw .mgd-kit-facts dd{margin:0;min-width:0;word-break:break-word}",".mgd-kit-sw .mgd-kit-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(7rem,1fr));gap:16px 24px;margin:0 0 24px}.mgd-kit-sw .mgd-kit-tiles dt{font-size:14px;font-weight:600;color:#555555;margin:0 0 4px}.mgd-kit-sw .mgd-kit-tiles dd{margin:0;font-size:22px;font-weight:650;line-height:1.3;word-break:break-word}.mgd-kit-sw .mgd-kit-tiles--small{padding-top:16px;border-top:1px solid #d4d4d4}.mgd-kit-sw .mgd-kit-tiles--small dd{font-size:16px;font-weight:400}",".mgd-kit-sw details.mgd-kit-fold>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:600}",".mgd-kit-sw .mgd-kit-keyval{display:block;margin:0 0 8px;font-family:ui-monospace,Menlo,monospace;word-break:break-all}","@media (max-width:640px){.mgd-kit-sw .mgd-kit-facts{grid-template-columns:1fr}}",".mgd-kit-sw a:focus-visible,.mgd-kit-sw input:focus-visible,.mgd-kit-sw button:focus-visible{outline:3px solid var(--mgd-ui-focus,#2b2b2b);outline-offset:2px}",".mgd-kit-acc-modal{display:flex;gap:14px;align-items:flex-start}.mgd-kit-acc-modal p{margin:0}",".mgd-kit-acc-modal__mark{flex:0 0 40px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#ce1517;color:#fff}",".mgd-kit-acc-modal__mark--ok{background:var(--mgd-ui-success,#15803d)}"].join("");(function(){var e="mgd-mode";function t(){try{var s=localStorage.getItem(e);return s==="light"||s==="dark"?s:"auto"}catch{return"auto"}}function n(s){for(var g=document.querySelectorAll(".mgd-ui"),u=0;u<g.length;u++)s==="auto"?g[u].removeAttribute("data-mgd-theme"):g[u].setAttribute("data-mgd-theme",s);for(var f=document.querySelectorAll("[data-mgd-mode]"),v=0;v<f.length;v++)f[v].setAttribute("aria-pressed",f[v].getAttribute("data-mgd-mode")===s?"true":"false")}function a(s){try{s==="auto"?localStorage.removeItem(e):localStorage.setItem(e,s)}catch{}n(s)}document.addEventListener("click",function(s){var g=s.target&&s.target.closest?s.target.closest("[data-mgd-mode]"):null;g&&(s.preventDefault(),a(g.getAttribute("data-mgd-mode")))}),window.mgdMode={apply:function(){n(t())},set:a,get:t},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){n(t())}):n(t())})();var $e=['<sw-page class="mgd-kit-sw">',"  <template #smart-bar-header><h2>{{ title }}</h2></template>","  <template #content>","    <sw-card-view>",'      <p v-if="isLoading" role="status">Wird geladen \u2026</p>','      <p v-else-if="loadError" class="mgd-kit-error" role="alert">Die Seite konnte gerade nicht geladen werden. Bitte lade sie neu.</p>',"      <template v-else>",'        <div class="mgd-ui mgd-kit-sw-ui">','          <header class="mgd-tools-head mgd-ui-head"><svg class="mgd-tools-mark mgd-ui-mark" width="44" height="44" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="7" fill="#ce1517"/><path d="M7 23V9h3l6 7.5L22 9h3v14h-3v-9l-6 7.4L10 14v9z" fill="#ffffff"/></svg>','            <div class="mgd-ui-head__text"><h1>{{ title }}</h1><p>Updates, Konto und Einstellungen<template v-if="updates.installed">. Version {{ updates.installed }}</template></p></div>','            <div class="mgd-ui-head__actions"><div class="mgd-ui-mode" role="group" aria-label="Darstellung"><button type="button" data-mgd-mode="auto" aria-pressed="true" aria-label="Automatisch" title="Automatisch (wie dein System)"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg></button><button type="button" data-mgd-mode="light" aria-pressed="false" aria-label="Hell" title="Hell"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg></button><button type="button" data-mgd-mode="dark" aria-pressed="false" aria-label="Dunkel" title="Dunkel"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button></div>','              <button type="button" class="mgd-ui-btn mgd-ui-btn--light" :disabled="isChecking" @click="checkNow">Jetzt pr\xFCfen</button></div>',"          </header>",`          <section v-if="account" :class="['mgd-ui-card', 'mgd-ui-acc', 'mgd-ui-acc--' + accState]" aria-labelledby="mgd-kit-sw-acc">`,'            <div class="mgd-ui-acc__icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg></div>','            <div class="mgd-ui-acc__body">','              <div class="mgd-ui-acc__top"><h2 id="mgd-kit-sw-acc">{{ accountTexts.title || "Konto" }}</h2><span :class="pillClass">{{ pillText }}</span></div>',`              <template v-if="accState === 'connected'">`,'                <p class="mgd-ui-acc__lead">{{ accountTexts.connected }} <strong>{{ account.name }}</strong></p>','                <p class="mgd-ui-acc__sub">{{ accountTexts.leadConnected }}</p>',`                <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountLinks.open" target="_blank" rel="noopener noreferrer">{{ accountTexts.open }}</a><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="accountDo('disconnect')">{{ accountTexts.disconnect }}</button></div>`,"              </template>",`              <template v-else-if="accState === 'open'">`,'                <div v-if="accountUrl" class="mgd-ui-step" role="status">','                  <p class="mgd-ui-step__title">{{ accountTexts.step2 }}</p>','                  <p class="mgd-ui-step__hint">{{ accountTexts.step2Hint }}</p>','                  <div class="mgd-ui-actions"><a class="mgd-ui-btn mgd-ui-btn--primary" :href="accountUrl" target="_blank" rel="noopener noreferrer" @click.prevent="accountOpened">{{ accountTexts.confirm }}</a></div>',"                </div>","                <template v-else>",'                  <p class="mgd-ui-acc__lead">{{ accountTexts.openText }}</p>','                  <div class="mgd-ui-actions">',`                    <button type="button" class="mgd-ui-btn mgd-ui-btn--primary" :disabled="isSaving" @click="accountDo('connect')">{{ accountTexts.connect }}</button>`,'                    <a class="mgd-ui-btn" :href="accountLinks.register" target="_blank" rel="noopener noreferrer">{{ accountTexts.register }}</a>',"                  </div>",'                  <p class="mgd-ui-hint">{{ accountTexts.hint }}</p>',"                </template>","              </template>",`              <p v-else-if="accState === 'off'" class="mgd-ui-acc__lead">{{ accountTexts.offline }}</p>`,`              <p v-else-if="accState === 'wait'" class="mgd-ui-acc__lead">{{ accountTexts.needKey }}</p>`,'              <p v-else class="mgd-ui-acc__lead">{{ accountTexts.needReport }}</p>','              <p v-if="accountMessage && !accountUrl" class="mgd-ui-wait" role="status">{{ accountMessage }}</p>',"            </div>","          </section>",'        <sw-card title="Info">',"          <p>Plugin: {{ status.name }}</p>",'          <p>Version: {{ updates.installed || "unbekannt" }}</p>',"        </sw-card>",'        <sw-card title="Updates">','          <p v-if="!updates.available">Die Update-Pr\xFCfung hat gerade nicht geklappt. Versuche es sp\xE4ter noch einmal.</p>','          <p v-else-if="!updates.newer">Du hast die aktuelle Version.</p>',"          <template v-else>","            <p>Version {{ updates.newest }} ist verf\xFCgbar.</p>",'            <p v-if="updates.changelog" class="mgd-kit-small">{{ updates.changelog }}</p>','            <sw-button v-if="status.canUpdate && !fallback" variant="primary" :disabled="isUpdating" :isLoading="isUpdating" @click="runUpdate">Jetzt aktualisieren</sw-button>','            <p v-if="!status.canUpdate && !fallback" class="mgd-kit-small">Den Knopf \u201EJetzt aktualisieren\u201C sehen nur Admins mit dem Recht, Erweiterungen hochzuladen und zu verwalten.</p>',"          </template>",'          <p v-if="updates.notice" class="mgd-kit-note">{{ updates.notice.text }} <a v-if="isLink(updates.notice.url)" :href="updates.notice.url" target="_blank" rel="noopener noreferrer">Zur aktuellen Version</a></p>',`          <p v-if="message" :class="messageKey === 'finishMissing' ? 'mgd-kit-note' : (messageOk ? 'mgd-kit-ok' : 'mgd-kit-error')" role="status">{{ message }}</p>`,'          <template v-if="fallback || (updates.newer && !status.canUpdate)">',"            <p>So aktualisierst du von Hand:</p>",'            <ol><li v-for="(step, i) in steps" :key="i">{{ step }}</li></ol>','            <p v-if="isLink(downloadLink)"><a :href="downloadLink" target="_blank" rel="noopener noreferrer">ZIP-Datei herunterladen</a></p>',"          </template>","        </sw-card>",'        <sw-card title="Weitere Plugins">','          <div class="mgd-kit-catalog">','            <header class="mgd-kit-catalog__flat"><p><strong>{{ recommendations.length }} Erweiterungen</strong> von Michael Gahn DESIGN, passend zu Shopware. Installation nur von Hand.</p></header>','            <p v-if="recStale" class="mgd-kit-catalog__stale">Die Liste konnte gerade nicht aktualisiert werden. Du siehst den letzten bekannten Stand.</p>','            <section class="mgd-kit-catalog__browser" aria-label="Plugins entdecken">','              <div v-if="recommendations.length" class="mgd-kit-catalog__toolbar">',`                <div class="mgd-kit-catalog__search"><label :for="uid + '-search'"><span aria-hidden="true">\u2315</span><span class="mgd-kit-catalog__sr">Plugins durchsuchen</span></label><input :id="uid + '-search'" v-model="search" type="search" placeholder="Was m\xF6chtest du verbessern?" autocomplete="off"></div>`,'                <label class="mgd-kit-catalog__select">Preis<select v-model="price"><option value="all">Alle Preise</option><option value="free">Kostenlos</option><option value="paid">Kostenpflichtig</option></select></label>',"              </div>",'              <div class="mgd-kit-catalog__browse-heading">',`                <div v-if="recommendations.length" class="mgd-kit-catalog__categories" role="group" aria-label="Kategorie filtern"><button type="button" :aria-pressed="String(category === 'all')" @click="category = 'all'">Alle entdecken</button><button v-for="c in categories" :key="c" type="button" :aria-pressed="String(category === c)" @click="category = c">{{ c }}</button></div>`,'                <div v-if="allTags.length" class="mgd-kit-catalog__tags" role="group" aria-label="Nach Tag filtern"><span class="mgd-kit-catalog__tags-title">Tags</span><button v-for="t in allTags" :key="t" type="button" :aria-pressed="String(pickedTags.indexOf(t) >= 0)" @click="toggleTag(t)">{{ t }}</button><button v-if="pickedTags.length" type="button" class="mgd-kit-catalog__tags-reset" @click="pickedTags = []">Alle Tags zur\xFCcksetzen</button></div>','                <p class="mgd-kit-catalog__count" aria-live="polite" aria-atomic="true">{{ countLabel }}</p>',"              </div>",'              <div class="mgd-kit-catalog__grid">','                <article v-for="item in filtered" :key="item.slug" class="mgd-kit-catalog__card" :style="accentStyle(item)">','                  <div class="mgd-kit-catalog__card-art">',`                    <img v-if="mediaSrc(item.image)" class="mgd-kit-catalog__card-background" :src="mediaSrc(item.image)" width="1080" height="360" :alt="item.imageAlt || ''" :aria-hidden="item.imageAlt ? null : 'true'">`,'                    <span class="mgd-kit-catalog__category">{{ item.category }}</span>','                    <img v-if="mediaSrc(item.icon)" class="mgd-kit-catalog__card-icon" :src="mediaSrc(item.icon)" width="78" height="78" alt=""><svg v-else class="mgd-kit-catalog__card-icon" viewBox="0 0 128 128" width="78" height="78" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#2b2a2d"/><g fill="none" stroke="#ff6b6e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#f0f0f0" stroke-width="5" stroke-linecap="round"/></svg>','                    <span v-if="item.version" class="mgd-kit-catalog__version">v{{ item.version }}</span>',"                  </div>",'                  <div class="mgd-kit-catalog__card-body">','                    <div class="mgd-kit-catalog__card-heading"><h4>{{ item.name }}</h4><span class="mgd-kit-catalog__price">{{ priceLabel(item) }}</span></div>','                    <p class="mgd-kit-catalog__description">{{ item.description }}</p>','                    <ul v-if="features(item).length" class="mgd-kit-catalog__features"><li v-for="(f, j) in features(item)" :key="j">{{ f }}</li></ul>',`                    <div class="mgd-kit-catalog__card-status"><span :class="'mgd-kit-catalog__status mgd-kit-catalog__status--' + stateOf(item)">{{ statusLabel(item) }}</span></div>`,'                    <ul v-if="isTheme(item) && tagsOf(item).length" class="mgd-kit-catalog__pills" aria-label="Tags"><li v-for="(t, j) in tagsOf(item).slice(0, 2)" :key="j">{{ t }}</li></ul>','                    <div class="mgd-kit-catalog__actions">',`                      <a class="mgd-kit-catalog__details" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" :aria-label="'Details zu ' + item.name" @click="openDetails(item, $event)">Details <span aria-hidden="true">\u2197</span></a>`,`                      <a class="mgd-kit-catalog__button" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" :aria-label="item.name + ' ansehen (neuer Tab)'">Ansehen</a>`,"                    </div>","                  </div>","                </article>","              </div>",'              <div v-if="filtered.length === 0" class="mgd-kit-catalog__empty"><span aria-hidden="true">\u2315</span>','                <h4>{{ recommendations.length ? "Noch nicht das Richtige dabei?" : "Hier ist gerade nichts gelistet." }}</h4>','                <p>{{ recommendations.length ? "Versuche einen anderen Suchbegriff oder setze die Filter zur\xFCck." : "Bitte schau sp\xE4ter noch einmal vorbei." }}</p>','                <button v-if="recommendations.length" class="mgd-kit-catalog__button" type="button" @click="resetFilters">Filter zur\xFCcksetzen</button>',"              </div>","            </section>",'            <footer class="mgd-kit-catalog__footer"><p><strong>Michael Gahn DESIGN</strong><span>Werkzeuge mit einem klaren Zweck.</span></p>','              <p>{{ recCentral ? "Katalog von theme.michael-gahn.de" : "Ersatzkatalog aktiv, der zentrale Katalog ist gerade nicht erreichbar" }}<template v-if="recChecked"><br><span>Gepr\xFCft: {{ recChecked }}, Zwischenspeicherung bis zu 15 Minuten</span></template></p></footer>',`            <dialog ref="dialog" class="mgd-kit-catalog__dialog" :aria-labelledby="uid + '-dialog-title'" @close="onDialogClose" @click="onDialogClick">`,'              <div class="mgd-kit-catalog__dialog-header"><p>MGD Plugin-Kollektion</p><button ref="dialogClose" type="button" aria-label="Details schlie\xDFen" @click="closeDetails">\xD7</button></div>',`              <h2 :id="uid + '-dialog-title'">{{ dialogItem ? dialogItem.name : "Plugin-Details" }}</h2>`,'              <div v-if="dialogItem">',"                <p>{{ dialogItem.description }}</p>",'                <ul v-if="features(dialogItem).length"><li v-for="(f, j) in features(dialogItem)" :key="j">{{ f }}</li></ul>','                <p>{{ isTheme(dialogItem) ? "Theme f\xFCr deinen Shop. Mehr dazu auf der Detailseite." : (dialogItem.tier === "free" ? "Kostenlos erh\xE4ltlich." : "Kostenpflichtige Erweiterung. Informationen und Konditionen findest du beim Anbieter.") }}</p>','                <a class="mgd-kit-catalog__button" :href="detailsUrl(dialogItem)" target="_blank" rel="noopener noreferrer">Mehr erfahren <span class="mgd-kit-catalog__sr">(neuer Tab)</span></a>',"              </div>","            </dialog>","          </div>","        </sw-card>",'        <sw-card v-if="config" :title="config.texts.title">','          <p class="mgd-kit-small">{{ config.texts.intro }} {{ config.texts.global }}</p>',"          <h3>{{ config.texts.export }}</h3><p>{{ config.texts.exportHint }}</p>",'          <sw-button :disabled="configBusy" @click="configExport">{{ config.texts.export }}</sw-button>','          <template v-if="config.canWrite">',"            <h3>{{ config.texts.import }}</h3><p>{{ config.texts.importHint }}</p>",'            <label :for="configFileId">{{ config.texts.file }}</label>','            <input :id="configFileId" type="file" accept=".json,application/json" :disabled="configBusy" @change="configPick">','            <template v-if="configPreview">',"              <h3>{{ config.texts.preview }}</h3>",'              <p v-if="configPreview.sameSchema === false" class="mgd-kit-note">{{ config.texts.otherSchema }}</p>','              <p v-if="configPreview.locked.length" class="mgd-kit-note">{{ config.texts.locked }}{{ configPreview.locked.join(", ") }}</p>','              <p v-if="!configPreview.changes.length">{{ config.texts.noChanges }}</p>','              <table v-else class="mgd-ui-table">','                <thead><tr><th scope="col">{{ config.texts.colOption }}</th><th scope="col">{{ config.texts.colOld }}</th><th scope="col">{{ config.texts.colNew }}</th><th scope="col">{{ config.texts.colTake }}</th></tr></thead>','                <tbody><tr v-for="c in configPreview.changes" :key="c.id"><th scope="row">{{ c.id }}</th><td>{{ configShow(c.old) }}</td><td>{{ configShow(c.new) }}</td>',`                  <td><input type="checkbox" v-model="configFields" :value="c.id" :aria-label="config.texts.colTake + ': ' + c.id"></td></tr></tbody>`,"              </table>",'              <sw-button v-if="configPreview.changes.length" variant="primary" :disabled="configBusy || !configFields.length" @click="configApply">{{ config.texts.apply }}</sw-button>','              <sw-button :disabled="configBusy" @click="configCancel">{{ config.texts.cancel }}</sw-button>',"            </template>","            <h3>{{ config.texts.snapshots }}</h3><p>{{ config.texts.snapshotsHint }}</p>",'            <p v-if="!config.snapshots.length">{{ config.texts.snapshotsNone }}</p>','            <ul v-else><li v-for="s in config.snapshots" :key="s.id">','              <sw-button size="small" :disabled="configBusy" @click="configRestore(s.id)">{{ config.texts.restore }}</sw-button> {{ s.at }} ({{ s.why }}, {{ s.count }})',"            </li></ul>","          </template>",'          <p v-if="configMessage" role="status" aria-live="polite">{{ configMessage }}</p>',"        </sw-card>",'        <sw-card v-if="status.install" title="Installation melden">','          <sw-switch-field :label="status.install.label" :value="status.install.enabled" :disabled="isSaving" @update:value="setInstall" @change="setInstall"></sw-switch-field>','          <p class="mgd-kit-small">{{ status.install.hint }}</p>','          <p class="mgd-kit-small" role="status">{{ status.install.status }}</p>',"        </sw-card>",'        <sw-card v-if="status.free" :title="status.free.texts.title">','          <p class="mgd-kit-small">{{ status.free.texts.intro }}</p>','          <details class="mgd-kit-fold"><summary>{{ status.free.texts.fold }}</summary>','          <dl class="mgd-kit-facts">','            <dt>{{ status.free.texts.domain }}</dt><dd>{{ status.free.row.domain || "\u2013" }}</dd>','            <dt>{{ status.free.texts.colId }}</dt><dd>{{ status.free.row.installId || "\u2013" }}</dd>',"            <dt>{{ status.free.texts.colLast }}</dt><dd>{{ freeLast }}</dd>","            <dt>{{ status.free.texts.colKey }}</dt>","            <dd>",`              <p v-if="status.free.row.state === 'off'">{{ status.free.texts.off }}</p>`,`              <p v-else-if="status.free.row.state !== 'ready'">{{ status.free.texts.wait }}</p>`,"              <template v-else>",'                <span class="mgd-kit-keyval">{{ freeShown || status.free.row.mask }}</span>','                <div class="mgd-ui-actions">','                  <button type="button" class="mgd-ui-btn" :aria-pressed="String(!!freeShown)" :disabled="isSaving" @click="freeToggle">{{ freeShown ? status.free.texts.hide : status.free.texts.show }}</button>',`                  <button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="copyKey('/free-key', 'freeMessage', status.free.texts)">{{ status.free.texts.copy }}</button>`,"                </div>",'                <p v-if="freeMessage" class="mgd-kit-small" role="status" aria-live="polite">{{ freeMessage }}</p>',"              </template>","            </dd>","          </dl>","          </details>",'          <p v-if="status.free.noPro" class="mgd-kit-small">{{ status.free.noPro }}</p>',"        </sw-card>",'        <sw-card v-if="status.license" title="Dein Stand">','          <template v-if="status.license.card">','            <dl class="mgd-kit-tiles">','              <div><dt>{{ status.license.cardTexts.status }}</dt><dd><span :class="licensePill">{{ status.license.card.status }}</span></dd></div>',"              <div><dt>{{ status.license.cardTexts.package }}</dt><dd>{{ status.license.card.package }}</dd></div>","              <div><dt>{{ status.license.cardTexts.until }}</dt><dd>{{ status.license.card.until }}</dd></div>","              <div><dt>{{ status.license.cardTexts.domain }}</dt><dd>{{ status.license.card.domain }}</dd></div>","            </dl>",'            <dl class="mgd-kit-tiles mgd-kit-tiles--small">',"              <div><dt>{{ status.license.cardTexts.art }}</dt><dd>{{ status.license.card.art }}</dd></div>","              <div><dt>{{ status.license.cardTexts.lastCheck }}</dt><dd>{{ status.license.card.checked }}</dd></div>","            </dl>","          </template>",'          <p v-if="status.license.card && status.license.card.packageNote" class="mgd-ui-hint">{{ status.license.card.packageNote }}</p>','          <p v-if="status.license.card && status.license.card.next" class="mgd-ui-hint" role="status"><strong>{{ status.license.cardTexts.next }}:</strong> {{ status.license.card.next }}</p>',`          <div v-if="status.license.hasToken && status.license.cardTexts" class="mgd-ui-actions"><button type="button" class="mgd-ui-btn" :disabled="isSaving" @click="copyKey('/license-key', 'proMessage', status.license.cardTexts)">{{ status.license.cardTexts.keyCopy }}</button></div>`,'          <p v-if="proMessage" class="mgd-kit-small" role="status" aria-live="polite">{{ proMessage }}</p>','          <label :for="licenseId">Lizenzschl\xFCssel</label>','          <input :id="licenseId" v-model="licenseToken" type="password" autocomplete="off" spellcheck="false">','          <p v-if="status.license.hasToken" class="mgd-kit-small">Eingetragen ist ein Schl\xFCssel, der auf {{ status.license.hint }} endet.</p>','          <p role="status">{{ status.license.status }}</p>','          <p v-if="licenseMessage" role="status">{{ licenseMessage }}</p>',`          <sw-button variant="primary" :disabled="isSaving" @click="saveLicense('save')">Speichern</sw-button>`,`          <sw-button v-if="status.license.hasToken" :disabled="isSaving" @click="saveLicense('remove')">Entfernen</sw-button>`,'          <p class="mgd-kit-small">Zur Pr\xFCfung gehen nur der Lizenzschl\xFCssel und die Domain deines Shops an theme.michael-gahn.de.</p>',"        </sw-card>","        </div>","      </template>","    </sw-card-view>",'    <sw-modal v-if="accOk" title="Erfolgreich verbunden" variant="small" @modal-close="accOk = false">','      <div class="mgd-kit-sw mgd-kit-acc-modal"><span class="mgd-kit-acc-modal__mark mgd-kit-acc-modal__mark--ok" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>','        <p>Dieser Shop ist jetzt mit deinem Konto<template v-if="account && account.name"> <strong>{{ account.name }}</strong></template> verbunden. Updates und deine Lizenzen laufen ab sofort dar\xFCber.</p></div>','      <template #modal-footer><sw-button variant="primary" size="small" @click="accOk = false">Alles klar</sw-button></template>',"    </sw-modal>",'    <sw-modal v-if="accFail" title="Nicht verbunden" variant="small" @modal-close="accFail = false">','      <div class="mgd-kit-sw mgd-kit-acc-modal" role="alert"><span class="mgd-kit-acc-modal__mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" focusable="false"><path d="M12 7v6M12 17h.01"/></svg></span>',"        <p>Upsi, da ist was schief gelaufen, versuche es noch einmal.</p></div>",'      <template #modal-footer><sw-button size="small" @click="accFail = false">Schlie\xDFen</sw-button><sw-button variant="primary" size="small" @click="accRetry">Noch einmal verbinden</sw-button></template>',"    </sw-modal>","  </template>","</sw-page>"].join(`
`);function te(e){return typeof e=="string"&&e.length<500&&!/[\s"'<>\\]/.test(e)&&Oe.some(function(t){return e.indexOf(t)===0})}function N(e){return String(e||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss")}function ne(e){var t=new Date(e*1e3),n=function(a){return(a<10?"0":"")+a};return n(t.getUTCDate())+"."+n(t.getUTCMonth()+1)+"."+t.getUTCFullYear()+", "+n(t.getUTCHours())+":"+n(t.getUTCMinutes())}function K(e){return!!e&&e.kind==="theme"}function ie(e){var t=e&&typeof e.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)?e.slug:"";return"https://theme.michael-gahn.de/"+(K(e)?"downloads/":"plugins/")+t}function ae(e){return K(e)?e.tier==="free"?"Kostenlos":"Free + Pro":e&&e.tier==="free"?"Kostenlos":"Kostenpflichtig"}function H(e){return typeof e=="string"&&Fe.test(e)?e:""}function G(e){return typeof e=="string"&&e.length<1e6&&Pe.test(e)}function re(e){if(!(!e||e.getElementById(z))){var t=e.createElement("style");t.id=z,t.textContent=(Q.indexOf("{{")===0?"":Q)+Be+(j.indexOf("{{")===0?"":j)+".mgd-kit-sw-ui{margin:0 0 24px;padding:16px;border-radius:18px;background:var(--mgd-ui-surface);color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mgd-ui-head{margin-top:0}.mgd-kit-sw-ui :is(.sw-card,.mt-card.mt-card){background:var(--mgd-ui-bg);border-color:var(--mgd-ui-border);color:var(--mgd-ui-text);box-shadow:var(--mgd-ui-shadow-sm)}.mgd-kit-sw-ui .mt-card.mt-card .mt-card__toolbar{background:var(--mgd-ui-bg)}.mgd-kit-sw-ui .sw-card__title,.mgd-kit-sw-ui :is(.sw-card,.mt-card) h3,.mgd-kit-sw-ui :is(.sw-card,.mt-card) h4{color:var(--mgd-ui-heading)}.mgd-kit-sw-ui :is(.sw-card,.mt-card) p,.mgd-kit-sw-ui :is(.sw-card,.mt-card) li,.mgd-kit-sw-ui :is(.sw-card,.mt-card) label,.mgd-kit-sw-ui .sw-field__label label{color:var(--mgd-ui-text)}.mgd-kit-sw-ui :is(.sw-card,.mt-card) .mgd-kit-small{color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui :is(.sw-card,.mt-card) input[type=password]{background:var(--mgd-ui-bg);color:var(--mgd-ui-text);border-color:var(--mgd-ui-border-strong)}.mgd-kit-sw-ui :is(.sw-card,.mt-card) a:not(.mgd-ui-btn):not(.mgd-kit-catalog__button){color:var(--mgd-ui-accent-text)}.mgd-kit-sw-ui .mt-card .mt-card__title{color:var(--mgd-ui-heading)!important}.mgd-kit-sw-ui .mt-card .mt-card__header{border-color:var(--mgd-ui-border)}.mgd-kit-sw-ui .mt-card input[type=file]{color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mt-card .mt-card__content,.mgd-kit-sw-ui .mt-card :is(dt,dd,summary){color:var(--mgd-ui-text)}.mgd-kit-sw-ui .mt-card.mt-card dt{color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui .mt-card input[type=checkbox]{appearance:auto;width:18px;height:18px;margin:0 8px 0 0;background:none;accent-color:var(--mgd-ui-accent)}.mgd-kit-sw-ui .mgd-kit-catalog__flat{margin:0 0 12px}.mgd-kit-sw-ui .mgd-kit-catalog__flat p{margin:0;color:var(--mgd-ui-text-muted)}.mgd-kit-sw-ui .mgd-kit-catalog__flat strong{color:var(--mgd-ui-heading)}.mgd-kit-sw-ui :is(.sw-card,.mt-card):has(.mgd-kit-catalog){background:transparent;border:0;box-shadow:none}",e.head.appendChild(t)}}var oe={template:$e,inject:["loginService","acl"],data:function(){return{isLoading:!0,loadError:!1,isUpdating:!1,isSaving:!1,isChecking:!1,status:{},recommendations:[],recStale:!1,recCentral:!0,recChecked:"",media:{},search:"",price:"all",category:"all",pickedTags:[],dialogItem:null,trigger:null,message:"",messageKey:"",messageOk:!1,fallback:null,licenseToken:"",licenseMessage:"",freeShown:"",freeMessage:"",proMessage:"",config:null,configBusy:!1,configFile:"",configPreview:null,configFields:[],configMessage:"",account:null,accountTexts:{},accountLinks:{},accountUrl:"",accountMessage:"",accOk:!1,accFail:!1,accWin:null,accTimer:null,accStart:0,accLast:!1}},computed:{title:function(){return"MGD Slider"},updates:function(){return this.status.updates||{}},steps:function(){var e=this.fallback&&Array.isArray(this.fallback.steps)?this.fallback.steps:this.status.fallbackSteps;return Array.isArray(e)?e:[]},downloadLink:function(){return this.fallback&&this.fallback.url?this.fallback.url:this.updates.downloadUrl},accState:function(){var e=this.account&&this.account.state;return e==="connected"||e==="open"||e==="off"||e==="wait"?e:"none"},pillText:function(){var e=this.accountTexts||{};return{connected:e.pillConnected,open:e.pillOpen,off:e.pillOff,wait:e.pillWait,none:e.pillNone}[this.accState]||""},pillClass:function(){var e={connected:"ok",open:"accent",off:"warn",wait:"",none:""}[this.accState];return e?["mgd-ui-pill","mgd-ui-pill--"+e]:["mgd-ui-pill"]},configFileId:function(){return m+"-config-file"},licenseId:function(){return m+"-license"},freeLast:function(){var e=this.status.free&&this.status.free.row;return e&&e.lastPing>0?ne(e.lastPing):"\u2013"},licensePill:function(){var e=this.status.license&&this.status.license.card,t={green:"ok",orange:"warn",red:"danger"}[e&&e.tone];return t?["mgd-ui-pill","mgd-ui-pill--"+t]:["mgd-ui-pill"]},uid:function(){return m+"-cat"},heroItems:function(){return this.recommendations.slice(0,3)},allTags:function(){var e=[];return(this.recommendations||[]).forEach(function(t){(Array.isArray(t.tags)?t.tags:[]).forEach(function(n){typeof n=="string"&&n&&e.indexOf(n)<0&&e.push(n)})}),e},categories:function(){var e=[];return this.recommendations.forEach(function(t){typeof t.category=="string"&&t.category&&e.indexOf(t.category)<0&&e.push(t.category)}),e},filtered:function(){var e=this,t=N(e.search).trim().split(/\s+/).filter(Boolean);return e.recommendations.filter(function(n){var a=Array.isArray(n.tags)?n.tags:[],s=N([n.name,n.description,n.category].concat(e.features(n),a).join(" ")),g=e.pickedTags.every(function(u){return a.indexOf(u)>=0});return g&&(e.category==="all"||n.category===e.category)&&(e.price==="all"||n.tier===e.price)&&t.every(function(u){return s.indexOf(u)>=0})})},countLabel:function(){var e=this.filtered.length;return e+" "+(e===1?"Plugin":"Plugins")}},beforeDestroy:function(){clearInterval(this.accTimer)},beforeUnmount:function(){clearInterval(this.accTimer)},created:function(){re(c.document),this.load()},methods:{isLink:te,detailsUrl:ie,isTheme:K,priceLabel:ae,setRecommendations:function(e){var t=Array.isArray(e.items)?e.items:[];this.recommendations=t.filter(function(n){return n&&typeof n.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n.slug)&&typeof n.name=="string"}),this.recStale=e.source==="stale"||e.source==="fallback",this.recCentral=e.source==="fresh"||e.source==="cache"||e.source==="stale",this.recChecked=typeof e.checkedAt=="number"&&e.checkedAt>0?ne(e.checkedAt):""},loadMedia:function(){var e=this,t=[];return e.recommendations.forEach(function(n){[n.icon,n.image].forEach(function(a){H(a)&&t.indexOf(a)<0&&t.push(a)})}),t.reduce(function(n,a){return n.then(function(){return e.http().get(k+"/media/"+a,e.opts()).then(function(s){var g=s&&s.data?s.data.data:"";if(G(g)){var u=Object.assign({},e.media);u[a]=g,e.media=u}}).catch(function(){})})},Promise.resolve())},mediaSrc:function(e){var t=H(e);return t&&G(this.media[t])?this.media[t]:""},features:function(e){return e&&Array.isArray(e.features)?e.features.filter(function(t){return typeof t=="string"}).slice(0,3):[]},accentStyle:function(e){return e&&typeof e.accent=="string"&&Ke.test(e.accent)?{"--mgd-kit-cat-accent":e.accent}:{}},stateOf:function(e){return e&&(e.state==="installed"||e.state==="update")?e.state:"available"},tagsOf:function(e){return e&&Array.isArray(e.tags)?e.tags.filter(function(t){return typeof t=="string"}):[]},statusLabel:function(e){return e&&e.active===!0?"Aktiv":e&&e.installed===!0?"Installiert, inaktiv":"F\xFCr deinen Shop"},resetFilters:function(){this.search="",this.price="all",this.category="all",this.pickedTags=[]},toggleTag:function(e){var t=this.pickedTags.indexOf(e);this.pickedTags=t>=0?this.pickedTags.filter(function(n){return n!==e}):this.pickedTags.concat([e])},openDetails:function(e,t){var n=this.$refs?this.$refs.dialog:null;!n||typeof n.showModal!="function"||(t&&(t.preventDefault(),this.trigger=t.currentTarget||null),this.dialogItem=e,n.showModal(),this.$refs.dialogClose&&this.$refs.dialogClose.focus())},closeDetails:function(){this.$refs&&this.$refs.dialog&&this.$refs.dialog.close()},onDialogClick:function(e){e&&this.$refs&&e.target===this.$refs.dialog&&this.closeDetails()},onDialogClose:function(){this.trigger&&typeof this.trigger.focus=="function"&&this.trigger.focus()},http:function(){return Shopware.Application.getContainer("init").httpClient},opts:function(){return{headers:{Authorization:"Bearer "+this.loginService.getToken(),"Content-Type":"application/json"}}},load:function(){var e=this;return e.isLoading=!0,e.http().get(k+"/status",e.opts()).then(function(t){return e.status=t&&t.data?t.data:{},e.loadError=!1,e.loadAccount(),e.loadConfig(),e.http().get(k+"/recommendations",e.opts()).then(function(n){return e.setRecommendations(n&&n.data?n.data:{}),e.loadMedia()}).catch(function(){e.recommendations=[],e.recStale=!0,e.recCentral=!1})}).catch(function(){e.loadError=!0}).then(function(){e.isLoading=!1})},checkNow:function(){var e=this;return e.isChecking?null:(e.isChecking=!0,e.http().get(k+"/status?fresh=1",e.opts()).then(function(t){e.status=t&&t.data?t.data:{},e.loadError=!1,e.loadAccount(!0)}).catch(function(){e.loadError=!0}).then(function(){e.isChecking=!1}))},runUpdate:function(){var e=this;return e.isUpdating||!Ie.every(function(t){return e.acl.can(t)})?null:(e.isUpdating=!0,e.message="",e.fallback=null,e.http().post(k+"/update",{},e.opts()).then(function(t){var n=t&&t.data?t.data:{};return n.ok===!0&&n.step==="uploaded"?(e.show(n),e.http().post(k+"/update/finish",{},e.opts()).then(function(a){e.show(a&&a.data?a.data:{})}).catch(function(a){if(a&&a.response&&a.response.status===404)return e.showKey("finishMissing"),null;throw a})):(e.show(n),null)}).catch(function(t){e.show(t&&t.response&&t.response.data?t.response.data:{})}).then(function(){e.isUpdating=!1}))},showKey:function(e){this.messageKey=e,this.messageOk=!1,this.message=ee[e]||"",this.fallback=null},show:function(e){this.messageKey="",this.messageOk=e.ok===!0,this.message=typeof e.message=="string"?e.message:"Das Update hat nicht geklappt.",this.fallback=e.ok===!0?null:e.fallback||{url:this.updates.downloadUrl,steps:this.status.fallbackSteps}},setInstall:function(e){var t=this;return typeof e!="boolean"||!t.status.install||e===t.status.install.enabled||t.isSaving?null:(t.isSaving=!0,t.http().post(k+"/install-report",{enabled:e},t.opts()).then(function(n){n&&n.data&&n.data.install&&(t.status.install=n.data.install)}).catch(function(){t.status.install=Object.assign({},t.status.install,{status:"Das Speichern hat nicht geklappt."})}).then(function(){t.isSaving=!1}))},loadAccount:function(e){var t=this;return t.http().get(k+"/account"+(e===!0?"?fresh=1":""),t.opts()).then(function(n){var a=n&&n.data?n.data:{};t.accountTexts=a.texts||{},t.accountLinks=a.links||{},t.account=a.account||null,t.$nextTick(function(){c.mgdMode&&c.mgdMode.apply()})}).catch(function(){t.account=null})},accountDo:function(e){var t=this;return t.isSaving?null:(t.isSaving=!0,t.accountMessage="",t.http().post(k+"/account",{do:e},t.opts()).then(function(n){var a=n&&n.data?n.data:{};t.accountMessage=a.message||"",t.accountUrl=typeof a.url=="string"&&a.url.indexOf("https://theme.michael-gahn.de/")===0?a.url:"",a.account&&(t.account=a.account)}).catch(function(){t.accountMessage="Das hat nicht geklappt."}).then(function(){t.isSaving=!1}))},accountOpened:function(){var e=this,t=e.accountUrl,n=null;try{n=window.open(t,"mgd_acc_tab"),n&&(n.opener=null)}catch{n=null}n||window.open(t,"_blank","noopener"),e.accWin=n,setTimeout(function(){e.accountUrl="",e.accountMessage=""},500),e.accStart=Date.now(),e.accLast=!1,clearInterval(e.accTimer),e.accTimer=setInterval(function(){e.accLast||e.accTick()},4e3),window.addEventListener("focus",function a(){window.removeEventListener("focus",a),e.accTick()})},accTick:function(){var e=this;return e.accTimer?e.loadAccount(!0).then(function(){return e.accState==="connected"?e.accDone(!0):e.accLast||Date.now()-e.accStart>6e5?e.accDone(!1):(e.accWin&&e.accWin.closed&&(e.accLast=!0,setTimeout(function(){e.accTick()},1500)),null)}):null},accDone:function(e){clearInterval(this.accTimer),this.accTimer=null,this.accWin=null,this.accOk=e===!0,this.accFail=e!==!0},accRetry:function(){this.accFail=!1,this.accountDo("connect")},freeToggle:function(){var e=this;return e.freeMessage="",e.freeShown?(e.freeHide(),null):e.fetchKey("/free-key").then(function(t){e.freeShown=t,e.freeMessage=e.status.free.texts.autoHide,clearTimeout(e.freeTimer),e.freeTimer=setTimeout(function(){e.freeHide()},(e.status.free.texts.secs||30)*1e3)}).catch(function(){e.freeMessage=e.status.free.texts.retry})},freeHide:function(){clearTimeout(this.freeTimer),this.freeShown=""},fetchKey:function(e){var t=this;return t.http().post(k+e,{},t.opts()).then(function(n){var a=n&&n.data?n.data.key:"";if(typeof a!="string"||!/^[A-Za-z0-9_.-]{20,5000}$/.test(a))throw new Error("key");return a})},copyKey:function(e,t,n){var a=this;a[t]="";var s=a.fetchKey(e),g=function(){a[t]=n.copied||n.keyCopied},u=function(v){e==="/free-key"&&typeof v=="string"?(a.freeShown=v,a.freeMessage=n.copyFail):a[t]=n.retry||"Das hat nicht geklappt."},f=c.navigator;return c.isSecureContext&&c.ClipboardItem&&f&&f.clipboard&&f.clipboard.write?f.clipboard.write([new c.ClipboardItem({"text/plain":s.then(function(v){return new c.Blob([v],{type:"text/plain"})})})]).then(g,function(){return s.then(u,function(){u(null)})}):s.then(function(v){var y=c.document.createElement("textarea");y.value=v,y.style.position="fixed",y.style.opacity="0",c.document.body.appendChild(y),y.select();var M=!1;try{M=c.document.execCommand("copy")}catch{}y.value="",y.remove(),M?g():u(v)},function(){u(null)})},loadConfig:function(){var e=this;return e.http().get(k+"/config",e.opts()).then(function(t){var n=t&&t.data?t.data:{};e.config=n.enabled===!0&&n.texts?n:null}).catch(function(){e.config=null})},configExport:function(){var e=this;return e.configMessage="",e.http().get(k+"/config/export",e.opts()).then(function(t){var n=t&&t.data?t.data:{},a=c.document.createElement("a");a.href=c.URL.createObjectURL(new c.Blob([n.file],{type:"application/json"})),a.download=/^mgd-config-[a-z0-9-]+\.json$/.test(n.name)?n.name:"mgd-config.json",c.document.body.appendChild(a),a.click(),a.remove(),c.URL.revokeObjectURL(a.href),e.configMessage=n.note||""}).catch(function(t){e.configError(t)})},configPick:function(e){var t=this,n=e&&e.target&&e.target.files?e.target.files[0]:null;return t.configCancel(),n?n.size>262144?(t.configMessage="Fehler: Die Datei ist zu gro\xDF.",null):n.text().then(function(a){return t.configCheck(a)}):null},configCheck:function(e){var t=this;return t.configBusy=!0,t.http().post(k+"/config/preview",{file:e},t.opts()).then(function(n){var a=n&&n.data?n.data:{};t.configMessage=a.message||"",a.ok===!0&&(t.configFile=e,t.configPreview=a,t.configFields=a.changes.map(function(s){return s.id}))}).catch(function(n){t.configError(n)}).then(function(){t.configBusy=!1})},configApply:function(){return this.configPost("/config/apply",{file:this.configFile,revision:this.configPreview.revision,fields:this.configFields})},configRestore:function(e){return this.configPost("/config/rollback",{snapshot:e})},configPost:function(e,t){var n=this;return n.configBusy?null:(n.configBusy=!0,n.http().post(k+e,t,n.opts()).then(function(a){var s=a&&a.data?a.data:{};n.configCancel(),n.configMessage=s.message||"",Array.isArray(s.snapshots)&&(n.config=Object.assign({},n.config,{snapshots:s.snapshots}))}).catch(function(a){n.configError(a)}).then(function(){n.configBusy=!1}))},configCancel:function(){this.configFile="",this.configPreview=null,this.configFields=[],this.configMessage=""},configError:function(e){var t=e&&e.response&&e.response.data?e.response.data:{};this.configMessage=t.message||"Das hat nicht geklappt."},configShow:function(e){var t=this.config.texts;if(typeof e=="boolean")return e?t.on:t.off;var n=Array.isArray(e)?e.join(", "):String(e);return n===""?t.empty:n.slice(0,120)},saveLicense:function(e){var t=this;return t.isSaving=!0,t.http().post(k+"/license",{action:e,token:e==="save"?t.licenseToken:""},t.opts()).then(function(n){var a=n&&n.data?n.data:{};t.licenseMessage=a.message||"",a.license&&(t.status.license=a.license)}).catch(function(n){var a=n&&n.response&&n.response.data?n.response.data:{};t.licenseMessage=a.message||"Das hat nicht geklappt."}).then(function(){t.licenseToken="",t.isSaving=!1})}}};(function(){"use strict";if(window.MGDColor)return;let e={pick:"Farbe w\xE4hlen",dialog:"Farbw\xE4hler",area:"S\xE4ttigung und Helligkeit",areaValue:"S\xE4ttigung %s %, Helligkeit %v %",hue:"Farbton",hex:"HEX",copy:"Kopieren",copied:"Kopiert",copyFail:"Kopieren hat nicht geklappt. Das Feld ist markiert, bitte mit Strg+C (Mac: Cmd+C) kopieren.",quick:"Schnellfarben",recent:"Zuletzt benutzt",mine:"Meine Farben",save:"Farbe speichern",remove:"%c entfernen",empty:"Noch keine Farben gespeichert.",done:"Fertig",cancel:"Abbrechen",clear:"Leeren",invalid:"Bitte eine Farbe wie #CE1517 eingeben.",none:"keine"},t=["#000000","#FFFFFF","#CE1517","#25262A","#555555","#B73843","#8A8A8A","#F0F0F1"],n=24,a=8,s=/^#[0-9A-F]{6}$/,g=i=>{let r=String(i||"").trim().toUpperCase();return r.startsWith("#")||(r="#"+r),/^#[0-9A-F]{3}$/.test(r)&&(r="#"+r[1]+r[1]+r[2]+r[2]+r[3]+r[3]),s.test(r)?r:null},u=i=>[1,3,5].map(r=>parseInt(i.slice(r,r+2),16)),f=(i,r,d)=>"#"+[i,r,d].map(l=>Math.round(l).toString(16).padStart(2,"0")).join("").toUpperCase(),v=i=>{let[r,d,l]=u(i).map(Qe=>Qe/255),p=Math.max(r,d,l),E=Math.min(r,d,l),C=p-E,Se=0;return C&&(Se=p===r?(d-l)/C%6:p===d?(l-r)/C+2:(r-d)/C+4),{h:(Se*60+360)%360,s:p?C/p:0,v:p}},y=({h:i,s:r,v:d})=>{let l=p=>{let E=(p+i/60)%6;return(d-d*r*Math.max(0,Math.min(E,4-E,1)))*255};return f(l(5),l(3),l(1))},M=(i,r,d)=>Math.min(d,Math.max(r,i)),A=(i,r)=>Object.keys(r).reduce((d,l)=>d.split("%"+l).join(r[l]),i),h=(i,r,d)=>{let l=document.createElement(i);return r&&(l.className=r),Object.entries(d||{}).forEach(([p,E])=>l.setAttribute(p,E)),l},T=(i,r)=>(Array.isArray(i)?i:[]).map(g).filter((d,l,p)=>d&&p.indexOf(d)===l).slice(0,r),L={load:async()=>{try{return JSON.parse(localStorage.getItem("mgd-color")||"{}")}catch{return{}}},save:async i=>{try{localStorage.setItem("mgd-color",JSON.stringify(i))}catch{}}},w=null,R=async()=>{if(w)return w;let i={};try{i=await L.load()||{}}catch{i={}}return w={mine:T(i.mine,n),recent:T(i.recent,a)},w},O=()=>{try{L.save({mine:w.mine,recent:w.recent})}catch{}},b=null,o={},S=null,_={h:0,s:0,v:0},I="",be=null,Je=()=>{b=h("div","mgd-color",{role:"dialog","aria-label":e.dialog,hidden:""}),o.area=h("div","mgd-color__area",{role:"slider",tabindex:"0","aria-label":e.area,"aria-valuemin":"0","aria-valuemax":"100"}),o.thumb=h("span","mgd-color__thumb",{"aria-hidden":"true"}),o.area.append(o.thumb),o.hue=h("input","mgd-color__hue",{type:"range",min:"0",max:"360",step:"1","aria-label":e.hue});let i=h("div","mgd-color__row");o.preview=h("span","mgd-color__preview",{"aria-hidden":"true"});let r="mgd-color-hex-"+Math.random().toString(36).slice(2,8),d=h("label","mgd-color__label",{for:r});d.textContent=e.hex,o.hex=h("input","mgd-color__hex",{id:r,type:"text",maxlength:"7",spellcheck:"false",autocomplete:"off",inputmode:"text"}),o.copy=h("button","mgd-color__btn",{type:"button"}),o.copy.textContent=e.copy,i.append(o.preview,d,o.hex,o.copy),o.msg=h("p","mgd-color__msg",{role:"status","aria-live":"polite"}),o.quick=J(e.quick),o.recent=J(e.recent),o.mine=J(e.mine),o.save=h("button","mgd-color__btn mgd-color__save",{type:"button"}),o.save.textContent=e.save,o.mine.box.after(o.save);let l=h("div","mgd-color__foot");o.clear=h("button","mgd-color__btn mgd-color__clear",{type:"button"}),o.clear.textContent=e.clear,o.cancel=h("button","mgd-color__btn",{type:"button"}),o.cancel.textContent=e.cancel,o.done=h("button","mgd-color__btn mgd-color__btn--primary",{type:"button"}),o.done.textContent=e.done,l.append(o.clear,o.cancel,o.done),b.append(o.area,o.hue,i,o.msg,o.quick.wrap,o.recent.wrap,o.mine.wrap,l),document.body.append(b),Ze()};function J(i){let r=h("div","mgd-color__group"),d=h("p","mgd-color__title");d.textContent=i;let l=h("div","mgd-color__swatches",{role:"list"});return r.append(d,l),{wrap:r,box:l}}let F=(i,r,d)=>{if(i.box.replaceChildren(),!r.length&&d){let l=h("p","mgd-color__empty");l.textContent=e.empty,i.box.append(l)}r.forEach(l=>{let p=h("span","mgd-color__item",{role:"listitem"}),E=h("button","mgd-color__chip",{type:"button","aria-label":l,title:l,"data-c":l});if(E.style.background=l,p.append(E),d){let C=h("button","mgd-color__del",{type:"button","aria-label":A(e.remove,{c:l}),"data-del":l});C.textContent="\xD7",p.append(C)}i.box.append(p)}),!d&&!r.length?i.wrap.hidden=!0:i.wrap.hidden=!1},P=(i,r)=>{let d=y(_);o.area.style.setProperty("--mgd-hue","hsl("+_.h+" 100% 50%)"),o.thumb.style.left=_.s*100+"%",o.thumb.style.top=(1-_.v)*100+"%",o.thumb.style.background=d,o.area.setAttribute("aria-valuenow",String(Math.round(_.s*100))),o.area.setAttribute("aria-valuetext",A(e.areaValue,{s:Math.round(_.s*100),v:Math.round(_.v*100)})),i!=="hue"&&(o.hue.value=String(Math.round(_.h))),i!=="hex"&&(o.hex.value=d),o.preview.style.background=d,r||X(d)};function Z(i,r){i.classList.toggle("mgd-color__swatch--empty",!r),i.style.background=r||"",i.setAttribute("aria-label",e.pick+": "+(r||e.none))}let X=i=>{S&&(S.input.value=i,Z(S.btn,i),S.input.dispatchEvent(new Event("input",{bubbles:!0})))},ve=(i,r)=>{let d=g(i);if(!d)return!1;let l=_.h;return _=v(d),_.s===0&&(_.h=l),P(r),!0},xe=i=>{let r=o.area.getBoundingClientRect();_.s=M((i.clientX-r.left)/r.width,0,1),_.v=1-M((i.clientY-r.top)/r.height,0,1),P()};function Ze(){o.area.addEventListener("pointerdown",i=>{o.area.setPointerCapture(i.pointerId),xe(i),o.area.focus()}),o.area.addEventListener("pointermove",i=>{o.area.hasPointerCapture(i.pointerId)&&xe(i)}),o.area.addEventListener("keydown",i=>{let r=i.shiftKey?.1:.01,d={ArrowLeft:["s",-r],ArrowRight:["s",r],ArrowUp:["v",r],ArrowDown:["v",-r]}[i.key];d&&(i.preventDefault(),_[d[0]]=M(_[d[0]]+d[1],0,1),P())}),o.hue.addEventListener("input",()=>{_.h=Number(o.hue.value),P("hue")}),o.hex.addEventListener("input",()=>{let i=g(o.hex.value);o.msg.textContent=i||o.hex.value.length<4?"":e.invalid,i&&ve(i,"hex")}),o.copy.addEventListener("click",()=>{let i=y(_),r=()=>{o.msg.textContent=e.copied+": "+i},d=()=>{o.hex.value=i,o.hex.focus(),o.hex.select();let l=!1;try{l=document.execCommand&&document.execCommand("copy")}catch{l=!1}o.msg.textContent=l?e.copied+": "+i:e.copyFail};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(i).then(r,d):d()}),b.addEventListener("click",i=>{let r=i.target.closest("[data-del]");if(r){w.mine=w.mine.filter(l=>l!==r.dataset.del),O(),F(o.mine,w.mine,!0),o.save.focus();return}let d=i.target.closest("[data-c]");d&&ve(d.dataset.c)}),o.save.addEventListener("click",()=>{let i=y(_);w.mine=T([i,...w.mine],n),O(),F(o.mine,w.mine,!0)}),o.clear.addEventListener("click",()=>{X(""),I="",D(!0)}),o.cancel.addEventListener("click",()=>D(!1)),o.done.addEventListener("click",()=>D(!0)),b.addEventListener("keydown",i=>{i.key==="Escape"&&(i.preventDefault(),D(!1)),i.key==="Tab"&&Xe(i)}),document.addEventListener("pointerdown",i=>{!b.hidden&&!b.contains(i.target)&&(!S||i.target!==S.btn)&&D(!0)}),window.addEventListener("resize",()=>{b.hidden||ke()})}function Xe(i){let r=[...b.querySelectorAll("button, input, [tabindex='0']")].filter(p=>!p.closest("[hidden]"));if(!r.length)return;let d=r[0],l=r[r.length-1];i.shiftKey&&document.activeElement===d?(i.preventDefault(),l.focus()):!i.shiftKey&&document.activeElement===l&&(i.preventDefault(),d.focus())}let ke=()=>{if(b.classList.toggle("mgd-color--sheet",window.innerWidth<600),window.innerWidth<600){b.style.left=b.style.top="";return}let i=S.btn.getBoundingClientRect(),r=b.offsetWidth,d=b.offsetHeight,l=i.left+window.scrollX,p=i.bottom+window.scrollY+6;l+r>window.scrollX+document.documentElement.clientWidth-8&&(l=window.scrollX+document.documentElement.clientWidth-r-8),i.bottom+d+6>window.innerHeight&&i.top-d-6>0?p=i.top+window.scrollY-d-6:i.bottom+d+6>window.innerHeight&&(p=window.scrollY+Math.max(8,window.innerHeight-d-8)),b.style.left=Math.max(8,l)+"px",b.style.top=Math.max(8,p)+"px"},we=async i=>{b||Je(),await R(),S=i,be=i.btn,I=g(i.input.value)||"",_=v(I||"#000000"),o.msg.textContent="",F(o.quick,t,!1),F(o.recent,w.recent,!1),F(o.mine,w.mine,!0),b.hidden=!1,i.btn.setAttribute("aria-expanded","true"),P(void 0,!0),ke(),o.area.focus()},D=i=>{if(!S||b.hidden)return;if(!i)X(I);else{let d=g(S.input.value);d&&d!==I&&(w.recent=T([d,...w.recent],a),O())}S.input.dispatchEvent(new Event("change",{bubbles:!0})),S.btn.setAttribute("aria-expanded","false"),b.hidden=!0;let r=be;S=null,r&&r.focus()},_e=i=>{if(!i||i.dataset.mgdColorReady)return;i.dataset.mgdColorReady="1";let r=i.type==="color"?i.getAttribute("value")||"":i.value,d=g(r)||"";i.type==="color"&&(i.type="text"),i.value=d,i.classList.add("mgd-color__input"),i.setAttribute("maxlength","7"),i.setAttribute("spellcheck","false");let l=h("span","mgd-color__field");i.before(l);let p=h("button","mgd-color__swatch",{type:"button","aria-haspopup":"dialog","aria-expanded":"false"});Z(p,d),l.append(p,i);let E={input:i,btn:p};p.addEventListener("click",()=>S===E&&!b.hidden?D(!0):we(E)),i.addEventListener("input",()=>{let C=g(i.value);(C||i.value==="")&&Z(p,C||"")}),i.addEventListener("blur",()=>{let C=g(i.value);C&&(i.value=C)})},Ye=(i,r)=>{if(!i||!r||r.dataset.mgdColorReady)return;r.dataset.mgdColorReady="1",r.setAttribute("aria-haspopup","dialog");let d={input:i,btn:r};r.addEventListener("click",l=>{l.preventDefault(),l.stopImmediatePropagation(),S===d&&b&&!b.hidden?D(!0):we(d)},!0)},ye="input[type=color], input.wp-color-picker, input[data-mgd-color]",Y=i=>(i||document).querySelectorAll(ye).forEach(_e);window.MGDColor={texts:e,attach:_e,bind:Ye,init:Y,addSelector:i=>{typeof i=="string"&&i.trim()!==""&&(ye+=", "+i)},norm:g,setStore:i=>{i&&typeof i.load=="function"&&typeof i.save=="function"&&(L=i,w=null)},setTexts:i=>Object.assign(e,i||{})},Y(),document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>Y())})();var de=`/* MGD Farbw\xE4hler - Hell/Dunkel per prefers-color-scheme, ohne externe Schriften */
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
`,Re="MgdSlider",Ue=!1;function je(){var e=function(){return Shopware.Application.getContainer("init").httpClient},t=function(){return{headers:{Authorization:"Bearer "+Shopware.Service("loginService").getToken(),"Content-Type":"application/json"}}},n=function(){try{return JSON.parse(c.localStorage.getItem("mgd-color-recent")||"[]")}catch{return[]}};return{load:function(){return e().get(k+"/colors",t()).then(function(a){return{mine:a&&a.data&&a.data.mine||[],recent:n()}}).catch(function(){return{mine:[],recent:n()}})},save:function(a){try{c.localStorage.setItem("mgd-color-recent",JSON.stringify(a.recent||[]))}catch{}return e().post(k+"/colors",{mine:a.mine||[]},t()).catch(function(){})}}}function se(e){try{var t=c.MGDColor;if(!t||!e||!e.$el||!e.$el.querySelector)return;var n=String(e.$attrs&&e.$attrs.name||e.name||""),a=Ue&&!!(e.$el.closest&&e.$el.closest(".sw-theme-manager-detail"));if(n.indexOf(Re+".config.")!==0&&!a)return;if(!document.getElementById("mgd-color-style")&&de.indexOf("{{")!==0){var s=document.createElement("style");s.id="mgd-color-style",s.textContent=de,document.head.appendChild(s)}t.setStore(je());var g=e.$el.querySelector("input"),u=e.$el.querySelector(".sw-colorpicker__previewWrapper, .sw-colorpicker__preview-wrapper, .sw-colorpicker__preview");g&&u&&t.bind(g,u)}catch{}}function Ne(){Shopware.Component.override&&Shopware.Component.override("sw-colorpicker",{mounted:function(){var e=this;e.$nextTick(function(){se(e)})}})}var B="mgd-tools",He="1.30.1",le="mgd-tools",W={MichaThemeV5:{product:"michatheme-v5-shopware",icon:"theme",page:"michatheme.v5.settings"},MgdInfobanner:{product:"mgd-infobanner-shopware",icon:"info"},MgdDatenschutzPro:{product:"mgd-datenschutz-shopware-pro",icon:"ds"},MgdBarrierefrei:{product:"mgd-barrierefrei-shopware",icon:"bf"},MgdSlider:{product:"mgd-slider-shopware",icon:"slider"},MgdSoldOut:{product:"mgd-ausverkauft-shopware",icon:"soldout"},MgdEuLabel:{product:"mgd-eu-label-shopware",icon:"eu"},MGDAIImageLabels:{product:"mgd-ai-kennzeichnung-shopware",icon:"ki"},MichaThemeV5NotificationCenter:{product:"",icon:"glocke"}},ce={theme:'<path d="M4 4h16v16H4z"/><path d="M4 9h16M9 9v11"/>',info:'<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',ds:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',bf:'<circle cx="12" cy="4.5" r="1.8"/><path d="M5 8l7 1.5L19 8M12 9.5V15l-3 6M12 15l3 6"/>',slider:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',soldout:'<path d="M3 12l9-9h8v8l-9 9z"/><circle cx="15.5" cy="8.5" r="1.3"/><path d="M8 13l3 3"/>',eu:'<circle cx="12" cy="12" r="8.5"/><path d="M9 9.5h4M9 12h3.5M9 14.5h4M9 9.5v5"/>',ki:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/><path d="M15 8.5h3"/>',glocke:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',mgd:'<path d="M6 18V7l6 7 6-7v11"/>'};function $(e,t){return Object.prototype.hasOwnProperty.call(W,e)?W[e]:/michael gahn/i.test(String(t||""))?{product:"",icon:"mgd"}:null}var V=[["iVBOR","image/png"],["/9j/","image/jpeg"],["R0lG","image/gif"],["UklG","image/webp"],["PHN2","image/svg+xml"],["PD94","image/svg+xml"],["PCEt","image/svg+xml"]];function ge(e,t){var n=String(e||"").replace(/\s+/g,"");if(n&&/^[A-Za-z0-9+\/]+={0,2}$/.test(n)){for(var a=0;a<V.length;a++)if(n.indexOf(V[a][0])===0)return"data:"+V[a][1]+";base64,"+n}return q(t)}function q(e){var t=ce[e]||ce.mgd,n='<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24"><rect width="24" height="24" rx="5.5" fill="#1f1f1f"/><g transform="translate(4.2 4.2) scale(.65)" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+t+"</g></svg>";return"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n)}function ue(e,t,n,a){var s=String(a||"").trim().toLowerCase(),g=0;return!e||!e.querySelectorAll?0:(Array.prototype.forEach.call(e.querySelectorAll(t),function(u){var f=!s||(u.textContent||"").toLowerCase().indexOf(s)>=0;u.style.display=f?"":"none",u.classList&&u.classList.toggle("mgd-tools-hit",!!s&&f),f&&g++}),Array.prototype.forEach.call(e.querySelectorAll(n),function(u){var f=u.querySelectorAll(t),v=!f.length||Array.prototype.some.call(f,function(y){return y.style.display!=="none"});u.style.display=v?"":"none"}),g)}var Ge=".mgd-tools-search{position:relative;max-width:460px;margin:0 0 16px}.mgd-tools-search svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);width:18px;height:18px;fill:none;stroke:#6b6b6b;stroke-width:1.8;stroke-linecap:round}.mgd-tools-search input{box-sizing:border-box;width:100%;min-height:42px;padding:0 96px 0 38px;border:1px solid #d1d1d1;border-radius:8px;background:#fff;color:#1f1f1f;font:inherit}.mgd-tools-search input:focus{outline:2px solid #1f1f1f;outline-offset:2px;border-color:#1f1f1f}.mgd-tools-search span{position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:12px;color:#6b6b6b}.mgd-tools-hit{background:#fde8e8;border-radius:6px}.mgd-tools-empty{padding:24px;text-align:center;color:#6b6b6b}.mgd-tools-list{margin:0;padding:0;list-style:none}.mgd-tools-list li{display:flex;align-items:center;gap:14px;padding:14px 4px;border-top:1px solid var(--mgd-ui-border,#e3e3e3)}.mgd-tools-list li:first-child{border-top:0}.mgd-tools-list img{width:40px;height:40px;border-radius:10px;flex:none}.mgd-tools-list .mgd-tools-name{font-weight:600;color:var(--mgd-ui-heading,#1f1f1f)}.mgd-tools-list .mgd-tools-meta{font-size:12px;color:var(--mgd-ui-text-muted,#6b6b6b)}.mgd-tools-list .mgd-tools-act{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}";function me(e){if(!(!e||e.getElementById("mgd-tools-style"))){var t=e.createElement("style");t.id="mgd-tools-style",t.textContent=Ge,e.head.appendChild(t)}}function pe(e,t,n,a,s,g){var u=e.$el&&e.$el.ownerDocument;if(!(!u||e.$el.querySelector&&e.$el.querySelector(".mgd-tools-search"))){var f=e.$el.querySelector(t);if(!(!f||!f.parentNode)){me(u);var v=u.createElement("div");v.className="mgd-tools-search",v.setAttribute("role","search");var y="http://www.w3.org/2000/svg",M=u.createElementNS(y,"svg");M.setAttribute("viewBox","0 0 24 24"),M.setAttribute("aria-hidden","true");var A=u.createElementNS(y,"circle");A.setAttribute("cx","11"),A.setAttribute("cy","11"),A.setAttribute("r","7");var h=u.createElementNS(y,"path");h.setAttribute("d","M20 20l-4-4"),M.appendChild(A),M.appendChild(h);var T=u.createElement("input");T.type="search",T.setAttribute("autocomplete","off");var L=u.createElement("span");L.setAttribute("aria-live","polite"),v.appendChild(M),v.appendChild(T),v.appendChild(L),T.setAttribute("placeholder",g),T.setAttribute("aria-label",g),f.parentNode.insertBefore(v,f);var w=function(){var b=e.$el.querySelector(n)||e.$el,o=ue(b,a,s,T.value);L.textContent=T.value.trim()?o===1?"1 Treffer":o+" Treffer":""};if(T.addEventListener("input",w),typeof MutationObserver<"u"){var R=null,O=new MutationObserver(function(){T.value.trim()&&(clearTimeout(R),R=setTimeout(w,120))});O.observe(e.$el,{childList:!0,subtree:!0}),e.mgdToolsObserver=O}}}}function fe(e,t,n){var a=0,s=function(){e.$el&&e.$el.querySelector&&e.$el.querySelector(t)?n():a++<40&&setTimeout(s,250)};s()}var We={template:['<sw-page class="mgd-kit-sw mgd-tools-page">',"  <template #smart-bar-header><h2>MGD Tools</h2></template>",'  <template #content><sw-card-view><div class="mgd-ui mgd-kit-sw-ui">','    <sw-card title="Deine MGD-Plugins">','      <p v-if="loading">L\xE4dt \u2026</p>','      <p v-else-if="!plugins.length">Keine MGD-Plugins gefunden.</p>','      <ul v-else class="mgd-tools-list">','        <li v-for="p in plugins" :key="p.id">','          <img :src="p.img" alt="" width="40" height="40">','          <div><div class="mgd-tools-name">{{ p.label }}</div><div class="mgd-tools-meta">Version {{ p.version }}, {{ p.active ? "Aktiv" : (p.installed ? "Inaktiv" : "Nicht installiert") }}</div></div>','          <div class="mgd-tools-act">','            <router-link v-if="p.page" class="mgd-ui-btn" :to="{ name: p.page }">Einstellungen</router-link>',`            <router-link v-if="p.installed" class="mgd-ui-btn" :to="{ name: 'sw.extension.config', params: { namespace: p.name } }">Konfigurieren</router-link>`,"          </div>","        </li>","      </ul>","    </sw-card>","  </div></sw-card-view></template>","</sw-page>"].join(""),inject:["repositoryFactory"],data:function(){return{loading:!0,plugins:[]}},created:function(){var e=this;re(typeof document<"u"?document:null),me(typeof document<"u"?document:null);var t=Shopware.Data.Criteria,n=new t(1,100);n.addFilter(t.contains("author","Michael Gahn")),n.addSorting(t.sort("label","ASC")),e.repositoryFactory.create("plugin").search(n,Shopware.Context.api).then(function(a){var s=e.$router;e.plugins=(a||[]).map(function(g){var u=$(g.name,g.author)||{product:"",icon:"mgd"},f=u.page||(u.product?"mgd.kit."+u.product.replace(/-/g,".")+".index":"");return f&&s&&s.hasRoute&&!s.hasRoute(f)&&(f=""),{id:g.id,name:g.name,label:g.label||g.name,version:g.version,active:!!g.active,installed:!!g.installedAt,page:f,img:ge(g.icon,u.icon)}})}).catch(function(){e.plugins=[]}).finally(function(){e.loading=!1})}};function Ve(e){var t=e||{};if(!(t.__mgdToolsKit||!Shopware.Module||!Shopware.Component)){t.__mgdToolsKit=He;try{Shopware.Component.register("mgd-tools-page",We),Shopware.Module.register(le,{type:"plugin",name:le,title:"MGD Tools",description:"Alle Plugins von Michael Gahn DESIGN",color:"#1f1f1f",icon:"regular-plug",routes:{index:{component:"mgd-tools-page",path:"index",meta:{privilege:"system_config:read"}}},navigation:[{id:B,parent:"sw-extension",label:"MGD Tools",privilege:"system_config:read",position:50},{id:B+"-overview",parent:B,label:"\xDCbersicht",path:"mgd.tools.index",privilege:"system_config:read",position:1}]})}catch{}if(Shopware.Component.override){var n={computed:{image:function(){var a=this.extension||{};if(!a.icon&&!a.iconRaw){var s=$(a.name,a.producerName);if(s)return q(s.icon)}return this.$super("image")}}};try{Shopware.Component.override("sw-extension-card-base",n),Shopware.Component.override("sw-extension-config",{computed:n.computed,mounted:function(){var a=this;$(a.namespace,a.extension&&a.extension.producerName)&&fe(a,".sw-system-config",function(){pe(a,".sw-system-config",".sw-system-config",'[class*="sw-system-config--field-"]','[class*="sw-system-config__card--"]',"Einstellung suchen")})},beforeUnmount:function(){this.mgdToolsObserver&&this.mgdToolsObserver.disconnect()}}),Shopware.Component.override("sw-theme-manager-detail",{watch:{theme:function(a){var s=this,g=a?String(a.technicalName||"")+" "+String(a.name||"")+" "+String(a.author||""):"";/MichaThemeV5|Michael Gahn/i.test(g)&&fe(s,".sw-theme-manager-detail__tabs",function(){pe(s,".sw-theme-manager-detail__tabs",".sw-theme-manager-detail__content",".sw-theme-manager-detail__content-section-field",".sw-card, .mt-card","Theme-Einstellung suchen")})}},beforeUnmount:function(){this.mgdToolsObserver&&this.mgdToolsObserver.disconnect()}})}catch{}}}}var qe={PRODUCT:x,TOOLS:W,toolsIcon:q,toolsImgSrc:ge,toolsFilter:ue,toolsInfo:$,colorBind:se,MODULE:m,TEXTS:ee,CATALOG_CSS:j,isLink:te,detailsUrl:ie,isTheme:K,priceLabel:ae,mediaName:H,isDataUri:G,normalize:N,component:oe};if(typeof U<"u"&&U.exports&&(U.exports=qe),!(typeof Shopware>"u")){Shopware.Component.register(m+"-page",oe),Ne(),Ve(c);var he=!0;Shopware.Module.register(m,{type:"plugin",name:m,title:"MGD Slider",description:"Updates, weitere Plugins und Einstellungen",color:"#2b2b2b",icon:"regular-cog",routes:{index:{component:m+"-page",path:"index",meta:{parentPath:"sw.settings.index.plugins",privilege:"system_config:read"}}},navigation:he?[{id:m+"-nav",parent:B,label:"MGD Slider",path:m.replace(/-/g,".")+".index",privilege:"system_config:read",position:20}]:[],settingsItem:he?[{name:m,to:m.replace(/-/g,".")+".index",label:"MGD Slider",group:"plugins",icon:"regular-cog",privilege:"system_config:read"}]:[]})}})(typeof window<"u"?window:Le)});var Ce=`{% block sw_cms_element_mgd_slider %}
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
`;Shopware.Component.register("sw-cms-el-mgd-slider",{template:Ce,mixins:[Shopware.Mixin.getByName("cms-element")],computed:{sliderId(){return this.element?.config?.sliderId?.value||""}},created(){this.initElementConfig("mgd-slider")}});var Me=`{% block sw_cms_element_mgd_slider_config %}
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
`;var{Mixin:ct}=Shopware,Ee=()=>({image:"",alt:"",title:"",text:"",buttonLabel:"",buttonUrl:""});Shopware.Component.register("sw-cms-el-config-mgd-slider",{template:Me,inject:["loginService"],mixins:[ct.getByName("cms-element")],data(){return{sliders:[],max:5,loadFailed:!1,creating:!1,createError:"",createdOk:!1,form:{name:"",mode:"classic",autoplay:!1,source:"random",count:5,slides:[Ee()]}}},computed:{httpClient(){return Shopware.Application.getContainer("init").httpClient},authHeaders(){return{Authorization:`Bearer ${this.loginService.getToken()}`}},counterText(){return`${this.$tc("sw-cms.elements.mgd-slider.counter")} ${this.sliders.length} / ${this.max}`},modeOptions(){return[{value:"classic",label:this.$tc("sw-cms.elements.mgd-slider.modeClassic")},{value:"prime",label:this.$tc("sw-cms.elements.mgd-slider.modePrime")}]},sourceOptions(){return[{value:"random",label:this.$tc("sw-cms.elements.mgd-slider.sourceRandom")},{value:"bestseller",label:this.$tc("sw-cms.elements.mgd-slider.sourceBestseller")}]}},created(){this.initElementConfig("mgd-slider"),this.loadSliders()},methods:{async loadSliders(){try{let c=await this.httpClient.get("/_action/mgd-slider/list",{headers:this.authHeaders});this.sliders=c?.data?.data??[],this.max=c?.data?.max??5,this.loadFailed=!1}catch{this.sliders=[],this.loadFailed=!0}},onSliderChange(c){this.element.config.sliderId.value=c,this.$emit("element-update",this.element)},addSlide(){this.form.slides.push(Ee())},removeSlide(c){this.form.slides.splice(c,1)},async createSlider(){this.creating=!0,this.createError="",this.createdOk=!1;let c=this.form,x={mode:c.mode,autoplay:c.autoplay};c.mode==="prime"?x.prime={source:c.source,count:c.count}:x.slides=c.slides.filter(m=>m.image||m.title||m.text);try{let m=await this.httpClient.post("/_action/mgd-slider/create",{name:c.name||"Slider",config:x},{headers:this.authHeaders});await this.loadSliders(),this.onSliderChange(m.data.id),this.createdOk=!0}catch(m){this.createError=m?.response?.data?.errors?.[0]?.detail??this.$tc("sw-cms.elements.mgd-slider.createError")}finally{this.creating=!1}}}});Shopware.Service("cmsService").registerCmsElement({name:"mgd-slider",label:"sw-cms.elements.mgd-slider.label",component:"sw-cms-el-mgd-slider",configComponent:"sw-cms-el-config-mgd-slider",defaultConfig:{sliderId:{source:"static",value:""}}});var ze={"sw-cms":{elements:{"mgd-slider":{label:"MGD Super-Slider",preAlpha:"Pre-Release: Slider anlegen geht hier, bearbeiten noch nicht.",sliderLabel:"Slider",sliderPlaceholder:"Slider ausw\xE4hlen ...",noSliders:"Es gibt noch keine Slider. Lege unten den ersten an.",loadError:"Die Slider konnten nicht geladen werden.",managementHint:"Slider bearbeiten oder l\xF6schen: sp\xE4ter (0.2.0), bis dahin per Konsole (mgd:slider:list / mgd:slider:delete).",previewEmpty:"Kein Slider gew\xE4hlt",counter:"Angelegt (kostenlose Version):",newTitle:"Neuen Slider anlegen",newName:"Name",newMode:"Art",modeClassic:"Klassisch (eigene Slides)",modePrime:"Prime (Slides automatisch aus Shop-Artikeln)",primeSource:"Artikel-Quelle",sourceRandom:"Zuf\xE4llig",sourceBestseller:"Meistverkauft",primeCount:"Anzahl Slides (1 bis 12)",autoplay:"Automatisch wechseln (mit Pausenknopf)",slideImage:"Bild-Adresse (URL)",slideAlt:"Bildbeschreibung (Alt-Text)",slideTitle:"\xDCberschrift",slideText:"Text",slideButtonLabel:"Button-Text",slideButtonUrl:"Button-Link",slideRemove:"Slide entfernen",slideAdd:"Slide hinzuf\xFCgen",create:"Slider anlegen",created:"Slider angelegt und ausgew\xE4hlt.",createError:"Anlegen hat nicht geklappt."}}}};var Ae={"sw-cms":{elements:{"mgd-slider":{label:"MGD Super Slider",preAlpha:"Pre-release: you can create sliders here, editing is not available yet.",sliderLabel:"Slider",sliderPlaceholder:"Select slider ...",noSliders:"There are no sliders yet. Create the first one below.",loadError:"The sliders could not be loaded.",managementHint:"Edit or delete sliders: later (0.2.0), until then via console (mgd:slider:list / mgd:slider:delete).",previewEmpty:"No slider selected",counter:"Created (free version):",newTitle:"Create new slider",newName:"Name",newMode:"Type",modeClassic:"Classic (own slides)",modePrime:"Prime (slides created automatically from shop products)",primeSource:"Product source",sourceRandom:"Random",sourceBestseller:"Best sellers",primeCount:"Number of slides (1 to 12)",autoplay:"Change automatically (with pause button)",slideImage:"Image address (URL)",slideAlt:"Image description (alt text)",slideTitle:"Headline",slideText:"Text",slideButtonLabel:"Button text",slideButtonUrl:"Button link",slideRemove:"Remove slide",slideAdd:"Add slide",create:"Create slider",created:"Slider created and selected.",createError:"Could not create the slider."}}}};var Tt=dt(De());Shopware.Locale.extend("de-DE",ze);Shopware.Locale.extend("en-GB",Ae);})();
