/* ================================================================
   DONNÉES — MATIÈRES
   ================================================================ */
const SUB = {
  algo:     { s: "Algo",       c: "#FF4757", e: "🧠" },
  proba:    { s: "Proba",      c: "#FF6B35", e: "📊" },
  acs:      { s: "ACS",        c: "#A855F7", e: "🔷" },
  bdr:      { s: "BD Rel.",    c: "#3B82F6", e: "🗄️" },
  reseaux:  { s: "Réseaux",    c: "#10B981", e: "🌐" },
  analyse:  { s: "Analyse",    c: "#06B6D4", e: "📈" },
  se:       { s: "Syst. Exp.", c: "#F59E0B", e: "💻" },
  web:      { s: "Web Back",   c: "#84CC16", e: "⚙️" },
  francais: { s: "Français",   c: "#EC4899", e: "✍️" },
  anglais:  { s: "Anglais",    c: "#8B5CF6", e: "🇬🇧" },
};

/* ================================================================
   DONNÉES — CONFIG TYPES
   ================================================================ */
const TCFG = {
  cours:    { e: "📚", badge: "Cours",    bc: "#4B5563", bb: "rgba(75,85,99,0.2)"       },
  revision: { e: "✏️", badge: "Révision", bc: "#2DD4A0", bb: "rgba(45,212,160,0.15)"    },
  priere:   { e: "🤲", badge: "Prière",   bc: "#818CF8", bb: "rgba(129,140,248,0.2)"    },
  pause:    { e: "☕", badge: "Pause",    bc: "#4B5563", bb: "rgba(75,85,99,0.15)"      },
  repos:    { e: "😮‍💨",badge: "Repos",  bc: "#4B9FE1", bb: "rgba(75,159,225,0.15)"    },
};

/* ================================================================
   DONNÉES — PLANNING HEBDOMADAIRE
   ================================================================ */
const PLAN = {
  lundi: [
    { s: "05:45", e: "06:00", t: "priere",   l: "Fajr" },
    { s: "06:00", e: "07:30", t: "repos",    l: "Préparation · Petit-déjeuner 🍳" },
    { s: "08:00", e: "12:00", t: "cours",    sub: "se",      l: "Cours matin — SE · Analyse · BD Rel." },
    { s: "12:00", e: "12:30", t: "repos",    l: "Pause repos — décompresse 😮‍💨" },
    { s: "13:30", e: "13:50", t: "priere",   l: "Dhuhr" },
    { s: "14:00", e: "14:45", t: "revision", sub: "se",      n: "Révision SE — relis tes notes à chaud" },
    { s: "14:45", e: "15:30", t: "revision", sub: "analyse", n: "Résume les notions clés Analyse" },
    { s: "15:30", e: "16:20", t: "pause",    l: "Mini pause ☕" },
    { s: "16:30", e: "16:50", t: "priere",   l: "Asr" },
    { s: "17:00", e: "18:00", t: "revision", sub: "bdr",     n: "Exercice SQL — révision BD du matin" },
    { s: "18:30", e: "19:10", t: "repos",    l: "Pause dîner 🍽️" },
    { s: "19:15", e: "19:35", t: "priere",   l: "Maghrib" },
    { s: "19:45", e: "20:45", t: "revision", sub: "algo",    n: "🔥 SESSION ALGO — soirée intensive" },
    { s: "21:00", e: "21:20", t: "priere",   l: "Isha" },
    { s: "21:30", e: "22:00", t: "revision", sub: "proba",   n: "30min révision formules probabilité" },
  ],
  mardi: [
    { s: "05:45", e: "06:00", t: "priere",   l: "Fajr" },
    { s: "06:00", e: "07:30", t: "repos",    l: "Repos · Préparation mentale 🧘" },
    { s: "08:00", e: "12:30", t: "cours",    sub: "web",     l: "Cours matin — Web · Français · Analyse" },
    { s: "12:30", e: "13:00", t: "repos",    l: "Pause repos 😮‍💨" },
    { s: "13:30", e: "13:50", t: "priere",   l: "Dhuhr" },
    { s: "14:00", e: "14:45", t: "revision", sub: "web",     n: "Code Back-end — continue le cours" },
    { s: "14:45", e: "15:30", t: "revision", sub: "analyse", n: "Exercices analyse de données" },
    { s: "15:30", e: "16:20", t: "pause",    l: "Pause ☕" },
    { s: "16:30", e: "16:50", t: "priere",   l: "Asr" },
    { s: "17:00", e: "18:30", t: "cours",    sub: "acs",     l: "Cours ACS (soir)" },
    { s: "18:30", e: "19:10", t: "repos",    l: "Pause repos 😮‍💨 après cours du soir" },
    { s: "19:15", e: "19:35", t: "priere",   l: "Maghrib" },
    { s: "19:45", e: "20:45", t: "revision", sub: "acs",     n: "🔥 Révision ACS à chaud — diagrammes UML" },
    { s: "21:00", e: "21:20", t: "priere",   l: "Isha" },
    { s: "21:30", e: "22:00", t: "revision", sub: "algo",    n: "30min algo — 1 exercice rapide" },
  ],
  mercredi: [
    { s: "05:45", e: "06:00", t: "priere",   l: "Fajr" },
    { s: "06:00", e: "07:30", t: "repos",    l: "Repos · Petit-déjeuner 🍳" },
    { s: "08:00", e: "13:00", t: "cours",    sub: "acs",     l: "Cours matin — ACS · BD Rel. · Proba" },
    { s: "13:00", e: "13:30", t: "repos",    l: "Pause repos 😮‍💨" },
    { s: "13:30", e: "13:50", t: "priere",   l: "Dhuhr" },
    { s: "14:00", e: "14:45", t: "revision", sub: "bdr",     n: "Exercices MCD/MLD — révision immédiate" },
    { s: "14:45", e: "15:45", t: "revision", sub: "proba",   n: "🔥 Série d'exercices proba" },
    { s: "15:45", e: "16:20", t: "pause",    l: "Pause ☕" },
    { s: "16:30", e: "16:50", t: "priere",   l: "Asr" },
    { s: "17:00", e: "18:30", t: "cours",    sub: "algo",    l: "Cours Algorithmique (soir)" },
    { s: "18:30", e: "19:10", t: "repos",    l: "Pause repos 😮‍💨" },
    { s: "19:15", e: "19:35", t: "priere",   l: "Maghrib" },
    { s: "19:45", e: "20:45", t: "revision", sub: "algo",    n: "🔥 Révision ALGO à chaud — note tout !" },
    { s: "21:00", e: "21:20", t: "priere",   l: "Isha" },
    { s: "21:30", e: "22:00", t: "revision", sub: "acs",     n: "Relecture rapide ACS du matin" },
  ],
  jeudi: [
    { s: "05:45", e: "06:00", t: "priere",   l: "Fajr" },
    { s: "06:00", e: "07:30", t: "repos",    l: "Repos · Petit-déjeuner 🍳" },
    { s: "08:00", e: "12:00", t: "cours",    sub: "proba",   l: "Cours matin — Proba · Algo" },
    { s: "12:00", e: "12:30", t: "repos",    l: "Pause repos 😮‍💨" },
    { s: "13:30", e: "13:50", t: "priere",   l: "Dhuhr" },
    { s: "14:00", e: "14:45", t: "revision", sub: "proba",   n: "Révision exercices proba du matin" },
    { s: "14:45", e: "15:00", t: "pause",    l: "Mini pause" },
    { s: "15:00", e: "16:30", t: "cours",    sub: "anglais", l: "Cours Anglais" },
    { s: "16:30", e: "16:50", t: "priere",   l: "Asr" },
    { s: "17:00", e: "19:00", t: "cours",    sub: "reseaux", l: "Cours Réseaux + Web Back" },
    { s: "19:00", e: "19:15", t: "repos",    l: "Pause repos courte 😮‍💨" },
    { s: "19:15", e: "19:35", t: "priere",   l: "Maghrib" },
    { s: "19:45", e: "20:45", t: "revision", sub: "algo",    n: "🔥 Exercice algo — soirée dédiée !" },
    { s: "21:00", e: "21:20", t: "priere",   l: "Isha" },
    { s: "21:30", e: "22:00", t: "revision", sub: "reseaux", n: "Révision Réseaux — schémas OSI" },
  ],
  vendredi: [
    { s: "05:45", e: "06:00", t: "priere",   l: "Fajr" },
    { s: "06:30", e: "07:30", t: "revision", sub: "algo",    n: "🔥 Session algo matinale — cerveau frais après Fajr !" },
    { s: "10:00", e: "13:00", t: "cours",    sub: "se",      l: "Cours — SE · Réseaux" },
    { s: "13:00", e: "13:20", t: "repos",    l: "Pause repos 😮‍💨" },
    { s: "13:30", e: "14:15", t: "priere",   l: "Salat al-Jumu'ah 🕌", special: true },
    { s: "14:30", e: "15:15", t: "revision", sub: "se",      n: "Révision Systèmes d'Exploitation" },
    { s: "15:15", e: "16:00", t: "revision", sub: "reseaux", n: "Exercices Réseaux" },
    { s: "16:30", e: "16:50", t: "priere",   l: "Asr" },
    { s: "17:00", e: "18:30", t: "cours",    sub: "algo",    l: "Cours Algorithmique" },
    { s: "18:30", e: "19:10", t: "repos",    l: "Pause repos 😮‍💨 + dîner" },
    { s: "19:15", e: "19:35", t: "priere",   l: "Maghrib" },
    { s: "19:45", e: "20:45", t: "revision", sub: "bdr",     n: "Pratique SQL avancée" },
    { s: "21:00", e: "21:20", t: "priere",   l: "Isha" },
    { s: "21:30", e: "22:00", t: "revision", sub: "proba",   n: "Révision formules probabilité" },
  ],
  samedi: [
    { s: "05:45", e: "06:00", t: "priere",   l: "Fajr" },
    { s: "08:00", e: "12:30", t: "cours",    sub: "bdr",     l: "Cours matin — BD Rel. · Réseaux · Web · SE" },
    { s: "12:30", e: "13:00", t: "repos",    l: "Pause repos 😮‍💨" },
    { s: "13:30", e: "13:50", t: "priere",   l: "Dhuhr" },
    { s: "14:00", e: "14:45", t: "revision", sub: "web",     n: "Projet Web Back-end (code pratique)" },
    { s: "14:45", e: "15:30", t: "revision", sub: "bdr",     n: "Exercice SQL récap semaine" },
    { s: "15:30", e: "16:20", t: "pause",    l: "Pause bien méritée ☕" },
    { s: "16:30", e: "16:50", t: "priere",   l: "Asr" },
    { s: "17:00", e: "18:00", t: "revision", sub: "algo",    n: "🔥 Session algo samedi" },
    { s: "18:30", e: "19:10", t: "repos",    l: "Pause dîner 🍽️" },
    { s: "19:15", e: "19:35", t: "priere",   l: "Maghrib" },
    { s: "19:45", e: "20:30", t: "revision", sub: "acs",     n: "Révision ACS — diagrammes UML" },
    { s: "21:00", e: "21:20", t: "priere",   l: "Isha" },
    { s: "21:30", e: "22:00", t: "revision", sub: "se",      n: "Révision légère SE avant dodo" },
  ],
  dimanche: [
    { s: "05:45", e: "06:00", t: "priere",   l: "Fajr" },
    { s: "06:00", e: "08:00", t: "repos",    l: "Repos du matin 😴 — grasse matinée méritée" },
    { s: "09:00", e: "09:45", t: "revision", sub: "proba",   n: "Révision hebdo Probabilité" },
    { s: "09:45", e: "10:30", t: "revision", sub: "algo",    n: "Exercice algo récap semaine" },
    { s: "10:30", e: "11:15", t: "revision", sub: "bdr",     n: "Quiz SQL mental — sans ouvrir le cours !" },
    { s: "11:15", e: "11:45", t: "revision", sub: "anglais", n: "Podcast tech anglais + vocab" },
    { s: "13:30", e: "13:50", t: "priere",   l: "Dhuhr" },
    { s: "14:00", e: "15:30", t: "repos",    l: "🎮 Temps libre · Famille — Recharge mentale !" },
    { s: "16:30", e: "16:50", t: "priere",   l: "Asr" },
    { s: "17:00", e: "17:45", t: "revision", sub: "reseaux", n: "Révision Réseaux — schémas OSI" },
    { s: "17:45", e: "18:30", t: "revision", sub: "acs",     n: "Révision ACS — cas UML" },
    { s: "19:00", e: "19:15", t: "repos",    l: "Pause dîner 🍽️" },
    { s: "19:15", e: "19:35", t: "priere",   l: "Maghrib" },
    { s: "19:45", e: "20:30", t: "revision", sub: "francais", n: "Rédaction + expression écrite" },
    { s: "21:00", e: "21:20", t: "priere",   l: "Isha" },
    { s: "21:30", e: "22:00", t: "repos",    l: "🌙 Prépare la semaine. Bonne nuit !" },
  ],
};

/* ================================================================
   DONNÉES — CONSTANTES UI
   ================================================================ */
const JOURS   = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
const JLABELS = { lundi:"Lundi", mardi:"Mardi", mercredi:"Mercredi", jeudi:"Jeudi", vendredi:"Vendredi", samedi:"Samedi", dimanche:"Dimanche" };

const TAGS = {
  vendredi: { l: "Jumu'ah 🕌",  c: "#2DD4A0", bg: "rgba(45,212,160,0.1)",  bd: "rgba(45,212,160,0.25)" },
  dimanche: { l: "Récap hebdo", c: "#D4A840", bg: "rgba(212,168,64,0.1)",  bd: "rgba(212,168,64,0.25)" },
};

const RULES = [
  { e: "🌙", n: "Après Fajr",        d: "30–45min algo le matin. Cerveau frais, maison silencieuse — ton avantage secret." },
  { e: "😮‍💨",n: "Repos 30min",       d: "Obligatoire après chaque fin de cours. Le cerveau doit décompresser avant d'absorber." },
  { e: "🌅", n: "Après Maghrib",      d: "1h de révision intensive. C'est le meilleur créneau de soirée — profites-en." },
  { e: "🕌", n: "Vendredi protégé",   d: "Jumu'ah = journée spirituelle. Le planning est allégé l'après-midi." },
  { e: "📖", n: "Active Recall",      d: "Ferme tes notes, récite. Ne relis jamais passivement — c'est du temps perdu." },
  { e: "😴", n: "Couche-toi à 22h",  d: "Le sommeil consolide tout ce que tu as appris. Pas négociable." },
];

/* ================================================================
   HELPERS
   ================================================================ */
function toMins(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function fmtMins(m) {
  const h = Math.floor(m / 60), mn = m % 60;
  return h > 0 ? `${h}h${mn > 0 ? mn + "m" : ""}` : `${mn}min`;
}

function nowMins() {
  const n = new Date();
  return n.getHours() * 60 + n.getMinutes();
}

/* ================================================================
   BUILDERS
   ================================================================ */
let activeDay = "lundi";

function buildDays() {
  const el = document.getElementById("dayStrip");
  el.innerHTML = "";
  JOURS.forEach(j => {
    const b = document.createElement("button");
    b.className = "day-pill" + (j === "vendredi" ? " special" : "") + (j === activeDay ? " active" : "");
    b.textContent = JLABELS[j].slice(0, 3).toUpperCase();
    b.onclick = () => { activeDay = j; render(); };
    el.appendChild(b);
  });
}

function buildStats() {
  const plan = PLAN[activeDay];
  const revM  = plan.filter(i => i.t === "revision").reduce((a, i) => a + toMins(i.e) - toMins(i.s), 0);
  const prier = plan.filter(i => i.t === "priere").length;
  const soir  = plan.filter(i => i.t === "revision" && toMins(i.s) >= 19 * 60).length;

  const stats = [
    { e: "✏️", v: fmtMins(revM), l: "Révision"      },
    { e: "🌙",  v: `${prier}`,   l: "Prières"       },
    { e: "🌃",  v: `${soir}`,    l: "Sessions soir" },
  ];

  document.getElementById("statsBar").innerHTML = stats.map(s => `
    <div class="stat-box">
      <div class="s-icon">${s.e}</div>
      <div class="s-val">${s.v}</div>
      <div class="s-label">${s.l}</div>
    </div>
  `).join("");
}

function buildHeader() {
  document.getElementById("tlTitle").textContent = JLABELS[activeDay];
  const tag = TAGS[activeDay];
  document.getElementById("tlBadge").innerHTML = tag
    ? `<span class="day-badge" style="color:${tag.c};background:${tag.bg};border:1px solid ${tag.bd}">${tag.l}</span>`
    : "";
}

function buildProgress() {
  const now      = nowMins();
  const dayStart = 5 * 60 + 45;
  const dayEnd   = 22 * 60;
  const pct      = Math.min(100, Math.max(0, (now - dayStart) / (dayEnd - dayStart) * 100));

  document.getElementById("progressFill").style.width = pct + "%";

  const h = Math.floor(now / 60), m = now % 60;
  document.getElementById("progressNow").textContent =
    `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function buildTimeline() {
  const plan = PLAN[activeDay];
  const tl   = document.getElementById("timeline");
  tl.innerHTML = "";

  plan.forEach(item => {
    const sub = item.sub ? SUB[item.sub] : null;
    const tc  = TCFG[item.t];
    const dur = toMins(item.e) - toMins(item.s);

    // Couleur d'accent
    let accentColor = "#4B5563";
    if (item.t === "priere")              accentColor = item.special ? "#2DD4A0" : "#6366F1";
    if (item.t === "repos")               accentColor = "#4B9FE1";
    if (item.t === "revision" && sub)     accentColor = sub.c;
    if (item.t === "cours"    && sub)     accentColor = sub.c;

    const cardClass = "s-card" + (sub ? " has-subject" : "");
    const cardStyle = sub ? `border-left-color:${sub.c};` : "";
    const isJumua   = !!item.special;

    let icon = tc.e;
    if (sub && item.t === "revision") icon = sub.e;
    if (item.t === "priere" && isJumua) icon = "🕌";

    const title     = item.l || (sub ? sub.s : "");
    const chipStyle = `color:${tc.bc};background:${tc.bb};`;
    const jumuaStyle = isJumua ? `background:rgba(45,212,160,0.08);border-color:rgba(45,212,160,0.25);` : "";

    const wrap = document.createElement("div");
    wrap.className = `session type-${item.t}`;
    wrap.innerHTML = `
      <div class="${cardClass}" style="${cardStyle}${jumuaStyle}">
        <div class="s-emoji">${icon}</div>
        <div class="s-content">
          <div class="s-top">
            <span class="s-time" style="color:${accentColor}">${item.s}–${item.e}</span>
            <span class="s-dur">${dur}min</span>
            <span class="s-chip" style="${chipStyle}">${isJumua ? "Jumu'ah" : tc.badge}</span>
          </div>
          <div class="s-title">${title}</div>
          ${item.n ? `<div class="s-note">${item.n}</div>` : ""}
        </div>
      </div>
    `;
    tl.appendChild(wrap);
  });
}

function buildRules() {
  document.getElementById("rules").innerHTML = RULES.map(r => `
    <div class="rule-card">
      <div class="rule-icon">${r.e}</div>
      <div class="rule-text">
        <div class="rule-name">${r.n}</div>
        <div class="rule-desc">${r.d}</div>
      </div>
    </div>
  `).join("");
}

/* ================================================================
   RENDER PRINCIPAL
   ================================================================ */
function render() {
  buildDays();
  buildHeader();
  buildStats();
  buildProgress();
  buildTimeline();
}

/* ================================================================
   INITIALISATION
   ================================================================ */
buildRules();
render();
setInterval(buildProgress, 60000); // mise à jour heure toutes les minutes
