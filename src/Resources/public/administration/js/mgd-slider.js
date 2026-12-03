(()=>{var Oe=Object.create;var re=Object.defineProperty;var Ue=Object.getOwnPropertyDescriptor;var Be=Object.getOwnPropertyNames;var Fe=Object.getPrototypeOf,Pe=Object.prototype.hasOwnProperty;var Re=(c,u)=>()=>{try{return u||c((u={exports:{}}).exports,u),u.exports}catch(g){throw u=0,g}};var je=(c,u,g,x)=>{if(u&&typeof u=="object"||typeof u=="function")for(let S of Be(u))!Pe.call(c,S)&&S!==g&&re(c,S,{get:()=>u[S],enumerable:!(x=Ue(u,S))||x.enumerable});return c};var Ke=(c,u,g)=>(g=c!=null?Oe(Fe(c)):{},je(u||!c||!c.__esModule?re(g,"default",{value:c,enumerable:!0}):g,c));var me=Re((pe,L)=>{(function(c){"use strict";var u="mgd-slider-shopware",g="mgd-kit-"+u,x="/_action/mgd-kit/"+u,S=g+"-style",ue=["https://theme.michael-gahn.de/","https://github.com/MichaelGahnDESIGN/"],fe=["system.plugin_maintain","system.plugin_upload"],he=/^[a-f0-9]{32}\.webp$/,be=/^data:image\/webp;base64,[A-Za-z0-9+\/]+={0,2}$/,ke=/^#[0-9a-fA-F]{6}$/,M=`/* Weitere Plugins JTL + Shopware - Kopie aus Platform/WordPress/assets/kit-catalog.css, gleiche Klassen  */
/* hell, keine fremden Schriften/Bilder. Shopware kriegt die Datei beim Bauen in mgd-kit.js reinkopiert */
.mgd-kit-catalog {
  --ink: #172d2a;
  --muted: #4d5d59;
  --line: #d9e1dc;
  --paper: #f5f6f2;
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
  outline: 3px solid var(--focus) !important;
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
  background: #172d2a;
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
  letter-spacing: 0.16em;
  font-size: 11px;
  font-weight: 700;
  color: #d6e4db;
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
  color: #e5c58e;
}
.mgd-kit-catalog .mgd-kit-catalog__hero-copy > p:last-child {
  color: #d3ded7;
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
  color: #c7d4cb;
  font-size: 9px;
  letter-spacing: 0.16em;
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
  border-left: 4px solid var(--accent);
  background: #fff;
  padding: 14px 18px;
  border-radius: 4px;
  color: var(--ink);
}
/* Suche + Filter */
.mgd-kit-catalog__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  background: #fff;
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
  color: #566a62;
}
.mgd-kit-catalog .mgd-kit-catalog__search input {
  width: 100%;
  max-width: none;
  height: 46px;
  min-height: 46px;
  border: 1px solid #8a9a93;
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
  border: 1px solid #8a9a93;
  border-radius: 7px;
  height: 46px;
  min-height: 46px;
  max-width: 190px;
  padding-left: 12px;
  font-size: 12px;
  color: var(--ink);
  background-color: #fff;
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
  color: #fff;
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
  --mgd-kit-cat-accent: #7c9a88;
  --wash: color-mix(in srgb, var(--mgd-kit-cat-accent) 22%, #fff);
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: #fff;
  border: 1px solid #dce2dc;
  border-radius: 13px;
  overflow: hidden;
  box-shadow: 0 3px 9px #192c2410;
  transition: box-shadow 0.18s, border-color 0.18s;
}
.mgd-kit-catalog__card:hover {
  box-shadow: 0 10px 24px #192c2415;
  border-color: #a3b3a7;
}
/* ohne Bild nur Farbfl\xE4che aus accent */
.mgd-kit-catalog__card-art {
  position: relative;
  background: #e4ece5;
  background: linear-gradient(135deg, var(--wash), color-mix(in srgb, var(--mgd-kit-cat-accent) 45%, #fff));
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
  box-shadow: 0 0 0 4px #ffffffb3, 0 10px 24px #14251e40;
}
/* deckende Schilder, Text bleibt auf jedem Bild lesbar */
.mgd-kit-catalog__category,
.mgd-kit-catalog__version {
  z-index: 2;
  background: #fff;
  border: 1px solid #e5e8e3;
  border-radius: 5px;
  padding: 4px 7px;
  line-height: 1.4;
  color: var(--ink);
}
.mgd-kit-catalog__category {
  position: absolute;
  top: 13px;
  left: 17px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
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
  color: #2c5a45;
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
  color: #3f5446;
  background: #eef2ee;
  padding: 4px 8px;
  border-radius: 4px;
}
.mgd-kit-catalog__status--installed { background: #e7f1e8; color: #24543a; }
.mgd-kit-catalog__status--update { background: #fff1cb; color: #5e4200; }
.mgd-kit-catalog__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid #e5e9e4;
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
  color: #fff !important;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
  max-width: 100%;
  text-align: center;
}
.mgd-kit-catalog .mgd-kit-catalog__button:hover {
  background: #29473d;
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet {
  color: var(--ink) !important;
  background: #f5f7f3;
  border-color: #b9c6b9;
}
.mgd-kit-catalog .mgd-kit-catalog__button--quiet:hover {
  background: #e7ede7;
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
  background: #fff;
  border: 1px dashed #a7b7a8;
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
  background: #fff;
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
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--muted);
}
.mgd-kit-catalog .mgd-kit-catalog__dialog-header button {
  width: 44px;
  height: 44px;
  justify-content: center;
  background: #eef2ed;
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
  .mgd-kit-catalog .mgd-kit-catalog__eyebrow { font-size: 10px; letter-spacing: 0.08em; }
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
.mgd-kit-catalog__tags-title{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;opacity:.75;margin-right:4px}
.mgd-kit-catalog__tags button{min-height:30px;padding:0 12px;border:1px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer;opacity:.85}
.mgd-kit-catalog__tags button[aria-pressed="true"]{background:var(--mgd-kit-cat-accent,#1e2c2c);border-color:var(--mgd-kit-cat-accent,#1e2c2c);color:#fff;opacity:1}
.mgd-kit-catalog__tags button:focus-visible{outline:3px solid #2271b1;outline-offset:2px}
.mgd-kit-catalog__tags .mgd-kit-catalog__tags-reset{border-style:dashed}
`,N={finishMissing:"Die neuen Dateien sind eingespielt. Bitte klicke unter Erweiterungen bei diesem Plugin auf Aktualisieren."},xe=[".mgd-kit-sw p{margin:0 0 10px;line-height:1.5}",".mgd-kit-sw .mgd-kit-note{padding:12px;border-left:4px solid #b45309;background:#fffbeb;color:#1f2d3d}",".mgd-kit-sw .mgd-kit-error{padding:12px;border-left:4px solid #b91c1c;background:#fef2f2;color:#1f2d3d}",".mgd-kit-sw .mgd-kit-ok{padding:12px;border-left:4px solid #15803d;background:#f0fdf4;color:#1f2d3d}",".mgd-kit-sw ol{margin:0 0 10px 20px}",".mgd-kit-sw .mgd-kit-small{font-size:13px;color:#3d4c5c}",".mgd-kit-sw label{display:block;margin:0 0 6px;font-weight:600}",".mgd-kit-sw input[type=password]{width:100%;max-width:420px;min-height:44px;padding:8px;border:1px solid #6b7c8d;border-radius:4px}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon{display:block;width:94px;height:94px;overflow:hidden}",".mgd-kit-sw span.mgd-kit-catalog__hero-icon>*{display:block;width:100%;height:100%}",".mgd-kit-sw a:focus-visible,.mgd-kit-sw input:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}"].join(""),_e=['<sw-page class="mgd-kit-sw">',"  <template #smart-bar-header><h2>{{ title }}</h2></template>","  <template #content>","    <sw-card-view>",'      <p v-if="isLoading" role="status">Wird geladen \u2026</p>','      <p v-else-if="loadError" class="mgd-kit-error" role="alert">Die Seite konnte gerade nicht geladen werden. Bitte lade sie neu.</p>',"      <template v-else>",'        <sw-card title="Info">',"          <p>Plugin: {{ status.name }}</p>",'          <p>Version: {{ updates.installed || "unbekannt" }}</p>',"        </sw-card>",'        <sw-card title="Updates">','          <p v-if="!updates.available">Die Update-Pr\xFCfung hat gerade nicht geklappt. Versuche es sp\xE4ter noch einmal.</p>','          <p v-else-if="!updates.newer">Du hast die aktuelle Version.</p>',"          <template v-else>","            <p>Version {{ updates.newest }} ist verf\xFCgbar.</p>",'            <p v-if="updates.changelog" class="mgd-kit-small">{{ updates.changelog }}</p>','            <sw-button v-if="status.canUpdate && !fallback" variant="primary" :disabled="isUpdating" :isLoading="isUpdating" @click="runUpdate">Jetzt aktualisieren</sw-button>','            <p v-if="!status.canUpdate && !fallback" class="mgd-kit-small">Den Knopf \u201EJetzt aktualisieren\u201C sehen nur Admins mit dem Recht, Erweiterungen hochzuladen und zu verwalten.</p>',"          </template>",'          <p v-if="updates.notice" class="mgd-kit-note">{{ updates.notice.text }} <a v-if="isLink(updates.notice.url)" :href="updates.notice.url" target="_blank" rel="noopener noreferrer">Zur aktuellen Version</a></p>',`          <p v-if="message" :class="messageKey === 'finishMissing' ? 'mgd-kit-note' : (messageOk ? 'mgd-kit-ok' : 'mgd-kit-error')" role="status">{{ message }}</p>`,'          <template v-if="fallback || (updates.newer && !status.canUpdate)">',"            <p>So aktualisierst du von Hand:</p>",'            <ol><li v-for="(step, i) in steps" :key="i">{{ step }}</li></ol>','            <p v-if="isLink(downloadLink)"><a :href="downloadLink" target="_blank" rel="noopener noreferrer">ZIP-Datei herunterladen</a></p>',"          </template>","        </sw-card>",'        <sw-card title="Weitere Plugins">','          <div class="mgd-kit-catalog">','            <header class="mgd-kit-catalog__hero"><div class="mgd-kit-catalog__hero-copy"><p class="mgd-kit-catalog__eyebrow"><span class="mgd-kit-catalog__brand">MGD</span> SHOPWARE \xB7 PLUGIN-KOLLEKTION</p>',"              <h3>Mehr aus deinem<br><em>Shop machen.</em></h3><p>Durchdachte Erweiterungen von Michael Gahn DESIGN.<br>Entdecke die passenden Werkzeuge f\xFCr dein Shopware.</p></div>",'              <div class="mgd-kit-catalog__hero-art" aria-hidden="true"><span class="mgd-kit-catalog__orbit"></span>',`                <span v-for="(item, i) in heroItems" :key="item.slug" :class="'mgd-kit-catalog__hero-icon mgd-kit-catalog__hero-icon--' + i"><img v-if="mediaSrc(item.icon)" :src="mediaSrc(item.icon)" width="94" height="94" alt=""><svg v-else viewBox="0 0 128 128" width="94" height="94" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#263b37"/><g fill="none" stroke="#e5c58e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#e6eee7" stroke-width="5" stroke-linecap="round"/></svg></span>`,'                <span class="mgd-kit-catalog__art-caption">GEMACHT F\xDCR DEIN SHOPWARE</span></div></header>','            <div class="mgd-kit-catalog__collection-bar"><p><strong>{{ recommendations.length }} Erweiterungen</strong><span>Installation nur von Hand</span></p></div>','            <p v-if="recStale" class="mgd-kit-catalog__stale">Die Liste konnte gerade nicht aktualisiert werden. Du siehst den letzten bekannten Stand.</p>','            <section class="mgd-kit-catalog__browser" aria-label="Plugins entdecken">','              <div v-if="recommendations.length" class="mgd-kit-catalog__toolbar">',`                <div class="mgd-kit-catalog__search"><label :for="uid + '-search'"><span aria-hidden="true">\u2315</span><span class="mgd-kit-catalog__sr">Plugins durchsuchen</span></label><input :id="uid + '-search'" v-model="search" type="search" placeholder="Was m\xF6chtest du verbessern?" autocomplete="off"></div>`,'                <label class="mgd-kit-catalog__select">Preis<select v-model="price"><option value="all">Alle Preise</option><option value="free">Kostenlos</option><option value="paid">Kostenpflichtig</option></select></label>',"              </div>",'              <div class="mgd-kit-catalog__browse-heading">',`                <div v-if="recommendations.length" class="mgd-kit-catalog__categories" role="group" aria-label="Kategorie filtern"><button type="button" :aria-pressed="String(category === 'all')" @click="category = 'all'">Alle entdecken</button><button v-for="c in categories" :key="c" type="button" :aria-pressed="String(category === c)" @click="category = c">{{ c }}</button></div>`,'                <div v-if="allTags.length" class="mgd-kit-catalog__tags" role="group" aria-label="Nach Tag filtern"><span class="mgd-kit-catalog__tags-title">Tags</span><button v-for="t in allTags" :key="t" type="button" :aria-pressed="String(pickedTags.indexOf(t) >= 0)" @click="toggleTag(t)">{{ t }}</button><button v-if="pickedTags.length" type="button" class="mgd-kit-catalog__tags-reset" @click="pickedTags = []">Alle Tags zur\xFCcksetzen</button></div>','                <p class="mgd-kit-catalog__count" aria-live="polite" aria-atomic="true">{{ countLabel }}</p>',"              </div>",'              <div class="mgd-kit-catalog__grid">','                <article v-for="item in filtered" :key="item.slug" class="mgd-kit-catalog__card" :style="accentStyle(item)">','                  <div class="mgd-kit-catalog__card-art">',`                    <img v-if="mediaSrc(item.image)" class="mgd-kit-catalog__card-background" :src="mediaSrc(item.image)" width="1080" height="360" :alt="item.imageAlt || ''" :aria-hidden="item.imageAlt ? null : 'true'">`,'                    <span class="mgd-kit-catalog__category">{{ item.category }}</span>','                    <img v-if="mediaSrc(item.icon)" class="mgd-kit-catalog__card-icon" :src="mediaSrc(item.icon)" width="78" height="78" alt=""><svg v-else class="mgd-kit-catalog__card-icon" viewBox="0 0 128 128" width="78" height="78" aria-hidden="true" focusable="false"><rect width="128" height="128" rx="27" fill="#263b37"/><g fill="none" stroke="#e5c58e" stroke-width="5"><rect x="28" y="28" width="27" height="27" rx="5"/><rect x="28" y="73" width="27" height="27" rx="5"/><rect x="73" y="73" width="27" height="27" rx="5"/></g><path d="M86 27v28M72 41h28" stroke="#e6eee7" stroke-width="5" stroke-linecap="round"/></svg>','                    <span v-if="item.version" class="mgd-kit-catalog__version">v{{ item.version }}</span>',"                  </div>",'                  <div class="mgd-kit-catalog__card-body">',`                    <div class="mgd-kit-catalog__card-heading"><h4>{{ item.name }}</h4><span class="mgd-kit-catalog__price">{{ item.tier === 'free' ? 'Kostenlos' : 'Kostenpflichtig' }}</span></div>`,'                    <p class="mgd-kit-catalog__description">{{ item.description }}</p>','                    <ul v-if="features(item).length" class="mgd-kit-catalog__features"><li v-for="(f, j) in features(item)" :key="j">{{ f }}</li></ul>',`                    <div class="mgd-kit-catalog__card-status"><span :class="'mgd-kit-catalog__status mgd-kit-catalog__status--' + stateOf(item)">{{ statusLabel(item) }}</span></div>`,'                    <div class="mgd-kit-catalog__actions">',`                      <a class="mgd-kit-catalog__details" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" :aria-label="'Details zu ' + item.name" @click="openDetails(item, $event)">Details <span aria-hidden="true">\u2197</span></a>`,`                      <a class="mgd-kit-catalog__button" :href="detailsUrl(item)" target="_blank" rel="noopener noreferrer" :aria-label="item.name + ' ansehen (neuer Tab)'">Ansehen</a>`,"                    </div>","                  </div>","                </article>","              </div>",'              <div v-if="filtered.length === 0" class="mgd-kit-catalog__empty"><span aria-hidden="true">\u2315</span>','                <h4>{{ recommendations.length ? "Noch nicht das Richtige dabei?" : "Hier ist gerade nichts gelistet." }}</h4>','                <p>{{ recommendations.length ? "Versuche einen anderen Suchbegriff oder setze die Filter zur\xFCck." : "Bitte schau sp\xE4ter noch einmal vorbei." }}</p>','                <button v-if="recommendations.length" class="mgd-kit-catalog__button" type="button" @click="resetFilters">Filter zur\xFCcksetzen</button>',"              </div>","            </section>",'            <footer class="mgd-kit-catalog__footer"><p><strong>Michael Gahn DESIGN</strong><span>Werkzeuge mit einem klaren Zweck.</span></p>','              <p>{{ recCentral ? "Katalog von theme.michael-gahn.de" : "Ersatzkatalog aktiv \xB7 Zentraler Feed derzeit nicht erreichbar" }}<template v-if="recChecked"><br><span>Gepr\xFCft: {{ recChecked }} \xB7 Zwischenspeicherung bis zu 15 Minuten</span></template></p></footer>',`            <dialog ref="dialog" class="mgd-kit-catalog__dialog" :aria-labelledby="uid + '-dialog-title'" @close="onDialogClose" @click="onDialogClick">`,'              <div class="mgd-kit-catalog__dialog-header"><p>MGD PLUGIN-KOLLEKTION</p><button ref="dialogClose" type="button" aria-label="Details schlie\xDFen" @click="closeDetails">\xD7</button></div>',`              <h2 :id="uid + '-dialog-title'">{{ dialogItem ? dialogItem.name : "Plugin-Details" }}</h2>`,'              <div v-if="dialogItem">',"                <p>{{ dialogItem.description }}</p>",'                <ul v-if="features(dialogItem).length"><li v-for="(f, j) in features(dialogItem)" :key="j">{{ f }}</li></ul>','                <p>{{ dialogItem.tier === "free" ? "Kostenlos erh\xE4ltlich." : "Kostenpflichtige Erweiterung. Informationen und Konditionen findest du beim Anbieter." }}</p>','                <a class="mgd-kit-catalog__button" :href="detailsUrl(dialogItem)" target="_blank" rel="noopener noreferrer">Mehr erfahren <span class="mgd-kit-catalog__sr">(neuer Tab)</span></a>',"              </div>","            </dialog>","          </div>","        </sw-card>",'        <sw-card v-if="status.install" title="Installation melden">','          <sw-switch-field :label="status.install.label" :value="status.install.enabled" :disabled="isSaving" @update:value="setInstall" @change="setInstall"></sw-switch-field>','          <p class="mgd-kit-small">{{ status.install.hint }}</p>','          <p class="mgd-kit-small" role="status">{{ status.install.status }}</p>',"        </sw-card>",`        <sw-card v-if="account" :title="accountTexts.title || 'Konto'">`,`          <template v-if="account.state === 'connected'">`,"            <p>{{ accountTexts.connected }} <strong>{{ account.name }}</strong></p>",'            <a class="sw-button" :href="accountLinks.open" target="_blank" rel="noopener noreferrer">{{ accountTexts.open }}</a>',`            <sw-button :disabled="isSaving" @click="accountDo('disconnect')">{{ accountTexts.disconnect }}</sw-button>`,"          </template>",`          <template v-else-if="account.state === 'open'">`,"            <p>{{ accountTexts.openText }}</p>",'            <a v-if="accountUrl" class="sw-button sw-button--primary" :href="accountUrl" target="_blank" rel="noopener noreferrer" @click="accountOpened">{{ accountTexts.confirm }}</a>',`            <sw-button v-else variant="primary" :disabled="isSaving" @click="accountDo('connect')">{{ accountTexts.connect }}</sw-button>`,'            <a class="sw-button" :href="accountLinks.register" target="_blank" rel="noopener noreferrer">{{ accountTexts.register }}</a>',"          </template>",`          <p v-else-if="account.state === 'off'">{{ accountTexts.offline }}</p>`,"          <p v-else>{{ accountTexts.needReport }}</p>",'          <p v-if="accountMessage" class="mgd-kit-small" role="status">{{ accountMessage }}</p>',"        </sw-card>",'        <sw-card v-if="status.license" title="Lizenz">','          <label :for="licenseId">Lizenzschl\xFCssel</label>','          <input :id="licenseId" v-model="licenseToken" type="password" autocomplete="off" spellcheck="false">','          <p v-if="status.license.hasToken" class="mgd-kit-small">Eingetragen ist ein Schl\xFCssel, der auf {{ status.license.hint }} endet.</p>','          <p role="status">{{ status.license.status }}</p>','          <p v-if="licenseMessage" role="status">{{ licenseMessage }}</p>',`          <sw-button variant="primary" :disabled="isSaving" @click="saveLicense('save')">Speichern</sw-button>`,`          <sw-button v-if="status.license.hasToken" :disabled="isSaving" @click="saveLicense('remove')">Entfernen</sw-button>`,'          <p class="mgd-kit-small">Zur Pr\xFCfung gehen nur der Lizenzschl\xFCssel und die Domain deines Shops an theme.michael-gahn.de.</p>',"        </sw-card>","      </template>","    </sw-card-view>","  </template>","</sw-page>"].join(`
`);function H(e){return typeof e=="string"&&e.length<500&&!/[\s"'<>\\]/.test(e)&&ue.some(function(n){return e.indexOf(n)===0})}function D(e){return String(e||"").toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss")}function ve(e){var n=new Date(e*1e3),o=function(s){return(s<10?"0":"")+s};return o(n.getUTCDate())+"."+o(n.getUTCMonth()+1)+"."+n.getUTCFullYear()+" \xB7 "+o(n.getUTCHours())+":"+o(n.getUTCMinutes())}function G(e){var n=e&&typeof e.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)?e.slug:"";return"https://theme.michael-gahn.de/plugins/"+n}function I(e){return typeof e=="string"&&he.test(e)?e:""}function $(e){return typeof e=="string"&&e.length<1e6&&be.test(e)}function we(e){if(!(!e||e.getElementById(S))){var n=e.createElement("style");n.id=S,n.textContent=xe+(M.indexOf("{{")===0?"":M),e.head.appendChild(n)}}var W={template:_e,inject:["loginService","acl"],data:function(){return{isLoading:!0,loadError:!1,isUpdating:!1,isSaving:!1,status:{},recommendations:[],recStale:!1,recCentral:!0,recChecked:"",media:{},search:"",price:"all",category:"all",pickedTags:[],dialogItem:null,trigger:null,message:"",messageKey:"",messageOk:!1,fallback:null,licenseToken:"",licenseMessage:"",account:null,accountTexts:{},accountLinks:{},accountUrl:"",accountMessage:""}},computed:{title:function(){return"MGD Slider"},updates:function(){return this.status.updates||{}},steps:function(){var e=this.fallback&&Array.isArray(this.fallback.steps)?this.fallback.steps:this.status.fallbackSteps;return Array.isArray(e)?e:[]},downloadLink:function(){return this.fallback&&this.fallback.url?this.fallback.url:this.updates.downloadUrl},licenseId:function(){return g+"-license"},uid:function(){return g+"-cat"},heroItems:function(){return this.recommendations.slice(0,3)},allTags:function(){var e=[];return(this.recommendations||[]).forEach(function(n){(Array.isArray(n.tags)?n.tags:[]).forEach(function(o){typeof o=="string"&&o&&e.indexOf(o)<0&&e.push(o)})}),e},categories:function(){var e=[];return this.recommendations.forEach(function(n){typeof n.category=="string"&&n.category&&e.indexOf(n.category)<0&&e.push(n.category)}),e},filtered:function(){var e=this,n=D(e.search).trim().split(/\s+/).filter(Boolean);return e.recommendations.filter(function(o){var s=Array.isArray(o.tags)?o.tags:[],v=D([o.name,o.description,o.category].concat(e.features(o),s).join(" ")),h=e.pickedTags.every(function(y){return s.indexOf(y)>=0});return h&&(e.category==="all"||o.category===e.category)&&(e.price==="all"||o.tier===e.price)&&n.every(function(y){return v.indexOf(y)>=0})})},countLabel:function(){var e=this.filtered.length;return e+" "+(e===1?"Plugin":"Plugins")}},created:function(){we(c.document),this.load()},methods:{isLink:H,detailsUrl:G,setRecommendations:function(e){var n=Array.isArray(e.items)?e.items:[];this.recommendations=n.filter(function(o){return o&&typeof o.slug=="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(o.slug)&&typeof o.name=="string"}),this.recStale=e.source==="stale"||e.source==="fallback",this.recCentral=e.source==="fresh"||e.source==="cache"||e.source==="stale",this.recChecked=typeof e.checkedAt=="number"&&e.checkedAt>0?ve(e.checkedAt):""},loadMedia:function(){var e=this,n=[];return e.recommendations.forEach(function(o){[o.icon,o.image].forEach(function(s){I(s)&&n.indexOf(s)<0&&n.push(s)})}),n.reduce(function(o,s){return o.then(function(){return e.http().get(x+"/media/"+s,e.opts()).then(function(v){var h=v&&v.data?v.data.data:"";if($(h)){var y=Object.assign({},e.media);y[s]=h,e.media=y}}).catch(function(){})})},Promise.resolve())},mediaSrc:function(e){var n=I(e);return n&&$(this.media[n])?this.media[n]:""},features:function(e){return e&&Array.isArray(e.features)?e.features.filter(function(n){return typeof n=="string"}).slice(0,3):[]},accentStyle:function(e){return e&&typeof e.accent=="string"&&ke.test(e.accent)?{"--mgd-kit-cat-accent":e.accent}:{}},stateOf:function(e){return e&&(e.state==="installed"||e.state==="update")?e.state:"available"},statusLabel:function(e){return e&&e.active===!0?"Aktiv":e&&e.installed===!0?"Installiert \xB7 inaktiv":"F\xFCr deinen Shop"},resetFilters:function(){this.search="",this.price="all",this.category="all",this.pickedTags=[]},toggleTag:function(e){var n=this.pickedTags.indexOf(e);this.pickedTags=n>=0?this.pickedTags.filter(function(o){return o!==e}):this.pickedTags.concat([e])},openDetails:function(e,n){var o=this.$refs?this.$refs.dialog:null;!o||typeof o.showModal!="function"||(n&&(n.preventDefault(),this.trigger=n.currentTarget||null),this.dialogItem=e,o.showModal(),this.$refs.dialogClose&&this.$refs.dialogClose.focus())},closeDetails:function(){this.$refs&&this.$refs.dialog&&this.$refs.dialog.close()},onDialogClick:function(e){e&&this.$refs&&e.target===this.$refs.dialog&&this.closeDetails()},onDialogClose:function(){this.trigger&&typeof this.trigger.focus=="function"&&this.trigger.focus()},http:function(){return Shopware.Application.getContainer("init").httpClient},opts:function(){return{headers:{Authorization:"Bearer "+this.loginService.getToken(),"Content-Type":"application/json"}}},load:function(){var e=this;return e.isLoading=!0,e.http().get(x+"/status",e.opts()).then(function(n){return e.status=n&&n.data?n.data:{},e.loadError=!1,e.loadAccount(),e.http().get(x+"/recommendations",e.opts()).then(function(o){return e.setRecommendations(o&&o.data?o.data:{}),e.loadMedia()}).catch(function(){e.recommendations=[],e.recStale=!0,e.recCentral=!1})}).catch(function(){e.loadError=!0}).then(function(){e.isLoading=!1})},runUpdate:function(){var e=this;return e.isUpdating||!fe.every(function(n){return e.acl.can(n)})?null:(e.isUpdating=!0,e.message="",e.fallback=null,e.http().post(x+"/update",{},e.opts()).then(function(n){var o=n&&n.data?n.data:{};return o.ok===!0&&o.step==="uploaded"?(e.show(o),e.http().post(x+"/update/finish",{},e.opts()).then(function(s){e.show(s&&s.data?s.data:{})}).catch(function(s){if(s&&s.response&&s.response.status===404)return e.showKey("finishMissing"),null;throw s})):(e.show(o),null)}).catch(function(n){e.show(n&&n.response&&n.response.data?n.response.data:{})}).then(function(){e.isUpdating=!1}))},showKey:function(e){this.messageKey=e,this.messageOk=!1,this.message=N[e]||"",this.fallback=null},show:function(e){this.messageKey="",this.messageOk=e.ok===!0,this.message=typeof e.message=="string"?e.message:"Das Update hat nicht geklappt.",this.fallback=e.ok===!0?null:e.fallback||{url:this.updates.downloadUrl,steps:this.status.fallbackSteps}},setInstall:function(e){var n=this;return typeof e!="boolean"||!n.status.install||e===n.status.install.enabled||n.isSaving?null:(n.isSaving=!0,n.http().post(x+"/install-report",{enabled:e},n.opts()).then(function(o){o&&o.data&&o.data.install&&(n.status.install=o.data.install)}).catch(function(){n.status.install=Object.assign({},n.status.install,{status:"Das Speichern hat nicht geklappt."})}).then(function(){n.isSaving=!1}))},loadAccount:function(e){var n=this;return n.http().get(x+"/account"+(e===!0?"?fresh=1":""),n.opts()).then(function(o){var s=o&&o.data?o.data:{};n.accountTexts=s.texts||{},n.accountLinks=s.links||{},n.account=s.account||null}).catch(function(){n.account=null})},accountDo:function(e){var n=this;return n.isSaving?null:(n.isSaving=!0,n.accountMessage="",n.http().post(x+"/account",{do:e},n.opts()).then(function(o){var s=o&&o.data?o.data:{};n.accountMessage=s.message||"",n.accountUrl=typeof s.url=="string"&&s.url.indexOf("https://theme.michael-gahn.de/")===0?s.url:"",s.account&&(n.account=s.account)}).catch(function(){n.accountMessage="Das hat nicht geklappt."}).then(function(){n.isSaving=!1}))},accountOpened:function(){var e=this;setTimeout(function(){e.accountUrl="",e.accountMessage=""},500),window.addEventListener("focus",function n(){window.removeEventListener("focus",n),e.loadAccount(!0)})},saveLicense:function(e){var n=this;return n.isSaving=!0,n.http().post(x+"/license",{action:e,token:e==="save"?n.licenseToken:""},n.opts()).then(function(o){var s=o&&o.data?o.data:{};n.licenseMessage=s.message||"",s.license&&(n.status.license=s.license)}).catch(function(o){var s=o&&o.response&&o.response.data?o.response.data:{};n.licenseMessage=s.message||"Das hat nicht geklappt."}).then(function(){n.licenseToken="",n.isSaving=!1})}}};(function(){"use strict";if(window.MGDColor)return;let e={pick:"Farbe w\xE4hlen",dialog:"Farbw\xE4hler",area:"S\xE4ttigung und Helligkeit",areaValue:"S\xE4ttigung %s %, Helligkeit %v %",hue:"Farbton",hex:"HEX",copy:"Kopieren",copied:"Kopiert",copyFail:"Kopieren hat nicht geklappt. Das Feld ist markiert, bitte mit Strg+C (Mac: Cmd+C) kopieren.",quick:"Schnellfarben",recent:"Zuletzt benutzt",mine:"Meine Farben",save:"Farbe speichern",remove:"%c entfernen",empty:"Noch keine Farben gespeichert.",done:"Fertig",cancel:"Abbrechen",clear:"Leeren",invalid:"Bitte eine Farbe wie #1A2B3C eingeben.",none:"keine"},n=["#000000","#FFFFFF","#1E2C2C","#D6C49A","#B73843","#2271B1","#00A32A","#DBA617","#8C5BD6","#F0F0F1"],o=24,s=8,v=/^#[0-9A-F]{6}$/,h=t=>{let a=String(t||"").trim().toUpperCase();return a.startsWith("#")||(a="#"+a),/^#[0-9A-F]{3}$/.test(a)&&(a="#"+a[1]+a[1]+a[2]+a[2]+a[3]+a[3]),v.test(a)?a:null},y=t=>[1,3,5].map(a=>parseInt(t.slice(a,a+2),16)),V=(t,a,r)=>"#"+[t,a,r].map(l=>Math.round(l).toString(16).padStart(2,"0")).join("").toUpperCase(),Z=t=>{let[a,r,l]=y(t).map($e=>$e/255),d=Math.max(a,r,l),w=Math.min(a,r,l),_=d-w,oe=0;return _&&(oe=d===a?(r-l)/_%6:d===r?(l-a)/_+2:(a-r)/_+4),{h:(oe*60+360)%360,s:d?_/d:0,v:d}},O=({h:t,s:a,v:r})=>{let l=d=>{let w=(d+t/60)%6;return(r-r*a*Math.max(0,Math.min(w,4-w,1)))*255};return V(l(5),l(3),l(1))},U=(t,a,r)=>Math.min(r,Math.max(a,t)),J=(t,a)=>Object.keys(a).reduce((r,l)=>r.split("%"+l).join(a[l]),t),p=(t,a,r)=>{let l=document.createElement(t);return a&&(l.className=a),Object.entries(r||{}).forEach(([d,w])=>l.setAttribute(d,w)),l},z=(t,a)=>(Array.isArray(t)?t:[]).map(h).filter((r,l,d)=>r&&d.indexOf(r)===l).slice(0,a),B={load:async()=>{try{return JSON.parse(localStorage.getItem("mgd-color")||"{}")}catch{return{}}},save:async t=>{try{localStorage.setItem("mgd-color",JSON.stringify(t))}catch{}}},b=null,ze=async()=>{if(b)return b;let t={};try{t=await B.load()||{}}catch{t={}}return b={mine:z(t.mine,o),recent:z(t.recent,s)},b},F=()=>{try{B.save({mine:b.mine,recent:b.recent})}catch{}},m=null,i={},k=null,f={h:0,s:0,v:0},E="",Y=null,Le=()=>{m=p("div","mgd-color",{role:"dialog","aria-label":e.dialog,hidden:""}),i.area=p("div","mgd-color__area",{role:"slider",tabindex:"0","aria-label":e.area,"aria-valuemin":"0","aria-valuemax":"100"}),i.thumb=p("span","mgd-color__thumb",{"aria-hidden":"true"}),i.area.append(i.thumb),i.hue=p("input","mgd-color__hue",{type:"range",min:"0",max:"360",step:"1","aria-label":e.hue});let t=p("div","mgd-color__row");i.preview=p("span","mgd-color__preview",{"aria-hidden":"true"});let a="mgd-color-hex-"+Math.random().toString(36).slice(2,8),r=p("label","mgd-color__label",{for:a});r.textContent=e.hex,i.hex=p("input","mgd-color__hex",{id:a,type:"text",maxlength:"7",spellcheck:"false",autocomplete:"off",inputmode:"text"}),i.copy=p("button","mgd-color__btn",{type:"button"}),i.copy.textContent=e.copy,t.append(i.preview,r,i.hex,i.copy),i.msg=p("p","mgd-color__msg",{role:"status","aria-live":"polite"}),i.quick=P(e.quick),i.recent=P(e.recent),i.mine=P(e.mine),i.save=p("button","mgd-color__btn mgd-color__save",{type:"button"}),i.save.textContent=e.save,i.mine.box.after(i.save);let l=p("div","mgd-color__foot");i.clear=p("button","mgd-color__btn mgd-color__clear",{type:"button"}),i.clear.textContent=e.clear,i.cancel=p("button","mgd-color__btn",{type:"button"}),i.cancel.textContent=e.cancel,i.done=p("button","mgd-color__btn mgd-color__btn--primary",{type:"button"}),i.done.textContent=e.done,l.append(i.clear,i.cancel,i.done),m.append(i.area,i.hue,t,i.msg,i.quick.wrap,i.recent.wrap,i.mine.wrap,l),document.body.append(m),Me()};function P(t){let a=p("div","mgd-color__group"),r=p("p","mgd-color__title");r.textContent=t;let l=p("div","mgd-color__swatches",{role:"list"});return a.append(r,l),{wrap:a,box:l}}let T=(t,a,r)=>{if(t.box.replaceChildren(),!a.length&&r){let l=p("p","mgd-color__empty");l.textContent=e.empty,t.box.append(l)}a.forEach(l=>{let d=p("span","mgd-color__item",{role:"listitem"}),w=p("button","mgd-color__chip",{type:"button","aria-label":l,title:l,"data-c":l});if(w.style.background=l,d.append(w),r){let _=p("button","mgd-color__del",{type:"button","aria-label":J(e.remove,{c:l}),"data-del":l});_.textContent="\xD7",d.append(_)}t.box.append(d)}),!r&&!a.length?t.wrap.hidden=!0:t.wrap.hidden=!1},A=(t,a)=>{let r=O(f);i.area.style.setProperty("--mgd-hue","hsl("+f.h+" 100% 50%)"),i.thumb.style.left=f.s*100+"%",i.thumb.style.top=(1-f.v)*100+"%",i.thumb.style.background=r,i.area.setAttribute("aria-valuenow",String(Math.round(f.s*100))),i.area.setAttribute("aria-valuetext",J(e.areaValue,{s:Math.round(f.s*100),v:Math.round(f.v*100)})),t!=="hue"&&(i.hue.value=String(Math.round(f.h))),t!=="hex"&&(i.hex.value=r),i.preview.style.background=r,a||j(r)};function R(t,a){t.classList.toggle("mgd-color__swatch--empty",!a),t.style.background=a||"",t.setAttribute("aria-label",e.pick+": "+(a||e.none))}let j=t=>{k&&(k.input.value=t,R(k.btn,t),k.input.dispatchEvent(new Event("input",{bubbles:!0})))},Q=(t,a)=>{let r=h(t);if(!r)return!1;let l=f.h;return f=Z(r),f.s===0&&(f.h=l),A(a),!0},ee=t=>{let a=i.area.getBoundingClientRect();f.s=U((t.clientX-a.left)/a.width,0,1),f.v=1-U((t.clientY-a.top)/a.height,0,1),A()};function Me(){i.area.addEventListener("pointerdown",t=>{i.area.setPointerCapture(t.pointerId),ee(t),i.area.focus()}),i.area.addEventListener("pointermove",t=>{i.area.hasPointerCapture(t.pointerId)&&ee(t)}),i.area.addEventListener("keydown",t=>{let a=t.shiftKey?.1:.01,r={ArrowLeft:["s",-a],ArrowRight:["s",a],ArrowUp:["v",a],ArrowDown:["v",-a]}[t.key];r&&(t.preventDefault(),f[r[0]]=U(f[r[0]]+r[1],0,1),A())}),i.hue.addEventListener("input",()=>{f.h=Number(i.hue.value),A("hue")}),i.hex.addEventListener("input",()=>{let t=h(i.hex.value);i.msg.textContent=t||i.hex.value.length<4?"":e.invalid,t&&Q(t,"hex")}),i.copy.addEventListener("click",()=>{let t=O(f),a=()=>{i.msg.textContent=e.copied+": "+t},r=()=>{i.hex.value=t,i.hex.focus(),i.hex.select();let l=!1;try{l=document.execCommand&&document.execCommand("copy")}catch{l=!1}i.msg.textContent=l?e.copied+": "+t:e.copyFail};navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).then(a,r):r()}),m.addEventListener("click",t=>{let a=t.target.closest("[data-del]");if(a){b.mine=b.mine.filter(l=>l!==a.dataset.del),F(),T(i.mine,b.mine,!0),i.save.focus();return}let r=t.target.closest("[data-c]");r&&Q(r.dataset.c)}),i.save.addEventListener("click",()=>{let t=O(f);b.mine=z([t,...b.mine],o),F(),T(i.mine,b.mine,!0)}),i.clear.addEventListener("click",()=>{j(""),E="",C(!0)}),i.cancel.addEventListener("click",()=>C(!1)),i.done.addEventListener("click",()=>C(!0)),m.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),C(!1)),t.key==="Tab"&&De(t)}),document.addEventListener("pointerdown",t=>{!m.hidden&&!m.contains(t.target)&&(!k||t.target!==k.btn)&&C(!0)}),window.addEventListener("resize",()=>{m.hidden||te()})}function De(t){let a=[...m.querySelectorAll("button, input, [tabindex='0']")].filter(d=>!d.closest("[hidden]"));if(!a.length)return;let r=a[0],l=a[a.length-1];t.shiftKey&&document.activeElement===r?(t.preventDefault(),l.focus()):!t.shiftKey&&document.activeElement===l&&(t.preventDefault(),r.focus())}let te=()=>{if(m.classList.toggle("mgd-color--sheet",window.innerWidth<600),window.innerWidth<600){m.style.left=m.style.top="";return}let t=k.btn.getBoundingClientRect(),a=m.offsetWidth,r=m.offsetHeight,l=t.left+window.scrollX,d=t.bottom+window.scrollY+6;l+a>window.scrollX+document.documentElement.clientWidth-8&&(l=window.scrollX+document.documentElement.clientWidth-a-8),t.bottom+r+6>window.innerHeight&&t.top-r-6>0?d=t.top+window.scrollY-r-6:t.bottom+r+6>window.innerHeight&&(d=window.scrollY+Math.max(8,window.innerHeight-r-8)),m.style.left=Math.max(8,l)+"px",m.style.top=Math.max(8,d)+"px"},ne=async t=>{m||Le(),await ze(),k=t,Y=t.btn,E=h(t.input.value)||"",f=Z(E||"#000000"),i.msg.textContent="",T(i.quick,n,!1),T(i.recent,b.recent,!1),T(i.mine,b.mine,!0),m.hidden=!1,t.btn.setAttribute("aria-expanded","true"),A(void 0,!0),te(),i.area.focus()},C=t=>{if(!k||m.hidden)return;if(!t)j(E);else{let r=h(k.input.value);r&&r!==E&&(b.recent=z([r,...b.recent],s),F())}k.input.dispatchEvent(new Event("change",{bubbles:!0})),k.btn.setAttribute("aria-expanded","false"),m.hidden=!0;let a=Y;k=null,a&&a.focus()},ae=t=>{if(!t||t.dataset.mgdColorReady)return;t.dataset.mgdColorReady="1";let a=t.type==="color"?t.getAttribute("value")||"":t.value,r=h(a)||"";t.type==="color"&&(t.type="text"),t.value=r,t.classList.add("mgd-color__input"),t.setAttribute("maxlength","7"),t.setAttribute("spellcheck","false");let l=p("span","mgd-color__field");t.before(l);let d=p("button","mgd-color__swatch",{type:"button","aria-haspopup":"dialog","aria-expanded":"false"});R(d,r),l.append(d,t);let w={input:t,btn:d};d.addEventListener("click",()=>k===w&&!m.hidden?C(!0):ne(w)),t.addEventListener("input",()=>{let _=h(t.value);(_||t.value==="")&&R(d,_||"")}),t.addEventListener("blur",()=>{let _=h(t.value);_&&(t.value=_)})},Ie=(t,a)=>{if(!t||!a||a.dataset.mgdColorReady)return;a.dataset.mgdColorReady="1",a.setAttribute("aria-haspopup","dialog");let r={input:t,btn:a};a.addEventListener("click",l=>{l.preventDefault(),l.stopImmediatePropagation(),k===r&&m&&!m.hidden?C(!0):ne(r)},!0)},ie="input[type=color], input.wp-color-picker, input[data-mgd-color]",K=t=>(t||document).querySelectorAll(ie).forEach(ae);window.MGDColor={texts:e,attach:ae,bind:Ie,init:K,addSelector:t=>{typeof t=="string"&&t.trim()!==""&&(ie+=", "+t)},norm:h,setStore:t=>{t&&typeof t.load=="function"&&typeof t.save=="function"&&(B=t,b=null)},setTexts:t=>Object.assign(e,t||{})},K(),document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>K())})();var q=`/* MGD Farbw\xE4hler - Hell/Dunkel per prefers-color-scheme, ohne externe Schriften */
.mgd-color {
  --mgd-c-bg: #ffffff;
  --mgd-c-fg: #1d2327;
  --mgd-c-muted: #50575e;
  --mgd-c-line: #dcdcde;
  --mgd-c-soft: #f6f7f7;
  --mgd-c-accent: #1e2c2c;
  --mgd-c-accent-fg: #ffffff;
  --mgd-c-focus: #2271b1;
  position: absolute;
  z-index: 100100;
  width: 296px;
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
    --mgd-c-accent: #d6c49a;
    --mgd-c-accent-fg: #1e2c2c;
    --mgd-c-focus: #72aee6;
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
.mgd-color__swatches { display: flex; flex-wrap: wrap; gap: 6px; }
.mgd-color__item { position: relative; display: inline-flex; }
.mgd-color__chip {
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .18);
  cursor: pointer;
}
.mgd-color__del {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 1px solid var(--mgd-c-line);
  border-radius: 50%;
  background: var(--mgd-c-bg);
  color: var(--mgd-c-fg);
  font-size: 12px;
  line-height: 14px;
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
.mgd-color--sheet .mgd-color__chip { width: 36px; height: 36px; }
.mgd-color--sheet .mgd-color__btn { min-height: 44px; }

/* Feld im Formular */
.mgd-color__field { display: inline-flex; align-items: center; gap: 6px; vertical-align: middle; }
.mgd-color__swatch {
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, .25);
  border-radius: 8px;
  box-shadow: inset 0 0 0 2px #fff;
  cursor: pointer;
}
.mgd-color__swatch--empty { background: repeating-conic-gradient(#c3c4c7 0 25%, #fff 0 50%) 0 0 / 10px 10px !important; }
.mgd-color__input { width: 7.5em; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; text-transform: uppercase; }
@media (prefers-reduced-motion: no-preference) { .mgd-color { transition: opacity .12s ease; } }
`,ye="MgdSlider",Se=!1;function Ce(){var e=function(){return Shopware.Application.getContainer("init").httpClient},n=function(){return{headers:{Authorization:"Bearer "+Shopware.Service("loginService").getToken(),"Content-Type":"application/json"}}},o=function(){try{return JSON.parse(c.localStorage.getItem("mgd-color-recent")||"[]")}catch{return[]}};return{load:function(){return e().get(x+"/colors",n()).then(function(s){return{mine:s&&s.data&&s.data.mine||[],recent:o()}}).catch(function(){return{mine:[],recent:o()}})},save:function(s){try{c.localStorage.setItem("mgd-color-recent",JSON.stringify(s.recent||[]))}catch{}return e().post(x+"/colors",{mine:s.mine||[]},n()).catch(function(){})}}}function X(e){try{var n=c.MGDColor;if(!n||!e||!e.$el||!e.$el.querySelector)return;var o=String(e.$attrs&&e.$attrs.name||e.name||""),s=Se&&!!(e.$el.closest&&e.$el.closest(".sw-theme-manager-detail"));if(o.indexOf(ye+".config.")!==0&&!s)return;if(!document.getElementById("mgd-color-style")&&q.indexOf("{{")!==0){var v=document.createElement("style");v.id="mgd-color-style",v.textContent=q,document.head.appendChild(v)}n.setStore(Ce());var h=e.$el.querySelector("input"),y=e.$el.querySelector(".sw-colorpicker__previewWrapper, .sw-colorpicker__preview-wrapper, .sw-colorpicker__preview");h&&y&&n.bind(h,y)}catch{}}function Ee(){Shopware.Component.override&&Shopware.Component.override("sw-colorpicker",{mounted:function(){var e=this;e.$nextTick(function(){X(e)})}})}var Te={PRODUCT:u,colorBind:X,MODULE:g,TEXTS:N,CATALOG_CSS:M,isLink:H,detailsUrl:G,mediaName:I,isDataUri:$,normalize:D,component:W};if(typeof L<"u"&&L.exports&&(L.exports=Te),!(typeof Shopware>"u")){Shopware.Component.register(g+"-page",W),Ee();var Ae=!0;Shopware.Module.register(g,{type:"plugin",name:g,title:"MGD Slider",description:"Updates, weitere Plugins und Einstellungen",color:"#1f2d3d",icon:"regular-cog",routes:{index:{component:g+"-page",path:"index",meta:{parentPath:"sw.settings.index.plugins",privilege:"system_config:read"}}},settingsItem:Ae?[{name:g,to:g.replace(/-/g,".")+".index",label:"MGD Slider",group:"plugins",icon:"regular-cog",privilege:"system_config:read"}]:[]})}})(typeof window<"u"?window:pe)});var le=`{% block sw_cms_element_mgd_slider %}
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
`;Shopware.Component.register("sw-cms-el-mgd-slider",{template:le,mixins:[Shopware.Mixin.getByName("cms-element")],computed:{sliderId(){return this.element?.config?.sliderId?.value||""}},created(){this.initElementConfig("mgd-slider")}});var se=`{% block sw_cms_element_mgd_slider_config %}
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
`;var{Mixin:Ge}=Shopware,ce=()=>({image:"",alt:"",title:"",text:"",buttonLabel:"",buttonUrl:""});Shopware.Component.register("sw-cms-el-config-mgd-slider",{template:se,inject:["loginService"],mixins:[Ge.getByName("cms-element")],data(){return{sliders:[],max:5,loadFailed:!1,creating:!1,createError:"",createdOk:!1,form:{name:"",mode:"classic",autoplay:!1,source:"random",count:5,slides:[ce()]}}},computed:{httpClient(){return Shopware.Application.getContainer("init").httpClient},authHeaders(){return{Authorization:`Bearer ${this.loginService.getToken()}`}},counterText(){return`${this.$tc("sw-cms.elements.mgd-slider.counter")} ${this.sliders.length} / ${this.max}`},modeOptions(){return[{value:"classic",label:this.$tc("sw-cms.elements.mgd-slider.modeClassic")},{value:"prime",label:this.$tc("sw-cms.elements.mgd-slider.modePrime")}]},sourceOptions(){return[{value:"random",label:this.$tc("sw-cms.elements.mgd-slider.sourceRandom")},{value:"bestseller",label:this.$tc("sw-cms.elements.mgd-slider.sourceBestseller")}]}},created(){this.initElementConfig("mgd-slider"),this.loadSliders()},methods:{async loadSliders(){try{let c=await this.httpClient.get("/_action/mgd-slider/list",{headers:this.authHeaders});this.sliders=c?.data?.data??[],this.max=c?.data?.max??5,this.loadFailed=!1}catch{this.sliders=[],this.loadFailed=!0}},onSliderChange(c){this.element.config.sliderId.value=c,this.$emit("element-update",this.element)},addSlide(){this.form.slides.push(ce())},removeSlide(c){this.form.slides.splice(c,1)},async createSlider(){this.creating=!0,this.createError="",this.createdOk=!1;let c=this.form,u={mode:c.mode,autoplay:c.autoplay};c.mode==="prime"?u.prime={source:c.source,count:c.count}:u.slides=c.slides.filter(g=>g.image||g.title||g.text);try{let g=await this.httpClient.post("/_action/mgd-slider/create",{name:c.name||"Slider",config:u},{headers:this.authHeaders});await this.loadSliders(),this.onSliderChange(g.data.id),this.createdOk=!0}catch(g){this.createError=g?.response?.data?.errors?.[0]?.detail??this.$tc("sw-cms.elements.mgd-slider.createError")}finally{this.creating=!1}}}});Shopware.Service("cmsService").registerCmsElement({name:"mgd-slider",label:"sw-cms.elements.mgd-slider.label",component:"sw-cms-el-mgd-slider",configComponent:"sw-cms-el-config-mgd-slider",defaultConfig:{sliderId:{source:"static",value:""}}});var de={"sw-cms":{elements:{"mgd-slider":{label:"MGD Super-Slider",preAlpha:"Pre-Release: Slider anlegen geht hier, bearbeiten noch nicht.",sliderLabel:"Slider",sliderPlaceholder:"Slider ausw\xE4hlen ...",noSliders:"Es gibt noch keine Slider. Lege unten den ersten an.",loadError:"Die Slider konnten nicht geladen werden.",managementHint:"Slider bearbeiten oder l\xF6schen: sp\xE4ter (0.2.0), bis dahin per Konsole (mgd:slider:list / mgd:slider:delete).",previewEmpty:"Kein Slider gew\xE4hlt",counter:"Angelegt (kostenlose Version):",newTitle:"Neuen Slider anlegen",newName:"Name",newMode:"Art",modeClassic:"Klassisch (eigene Slides)",modePrime:"Prime (Slides automatisch aus Shop-Artikeln)",primeSource:"Artikel-Quelle",sourceRandom:"Zuf\xE4llig",sourceBestseller:"Meistverkauft",primeCount:"Anzahl Slides (1 bis 12)",autoplay:"Automatisch wechseln (mit Pausenknopf)",slideImage:"Bild-Adresse (URL)",slideAlt:"Bildbeschreibung (Alt-Text)",slideTitle:"\xDCberschrift",slideText:"Text",slideButtonLabel:"Button-Text",slideButtonUrl:"Button-Link",slideRemove:"Slide entfernen",slideAdd:"Slide hinzuf\xFCgen",create:"Slider anlegen",created:"Slider angelegt und ausgew\xE4hlt.",createError:"Anlegen hat nicht geklappt."}}}};var ge={"sw-cms":{elements:{"mgd-slider":{label:"MGD Super Slider",preAlpha:"Pre-release: you can create sliders here, editing is not available yet.",sliderLabel:"Slider",sliderPlaceholder:"Select slider ...",noSliders:"There are no sliders yet. Create the first one below.",loadError:"The sliders could not be loaded.",managementHint:"Edit or delete sliders: later (0.2.0), until then via console (mgd:slider:list / mgd:slider:delete).",previewEmpty:"No slider selected",counter:"Created (free version):",newTitle:"Create new slider",newName:"Name",newMode:"Type",modeClassic:"Classic (own slides)",modePrime:"Prime (slides created automatically from shop products)",primeSource:"Product source",sourceRandom:"Random",sourceBestseller:"Best sellers",primeCount:"Number of slides (1 to 12)",autoplay:"Change automatically (with pause button)",slideImage:"Image address (URL)",slideAlt:"Image description (alt text)",slideTitle:"Headline",slideText:"Text",slideButtonLabel:"Button text",slideButtonUrl:"Button link",slideRemove:"Remove slide",slideAdd:"Add slide",create:"Create slider",created:"Slider created and selected.",createError:"Could not create the slider."}}}};var rt=Ke(me());Shopware.Locale.extend("de-DE",de);Shopware.Locale.extend("en-GB",ge);})();
