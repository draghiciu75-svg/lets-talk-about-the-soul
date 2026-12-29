(function () {
  "use strict";

  const UI = window.NYBC_UI;
  const BUILTIN_DAILY = window.NYBC_DAILY;
  const LENSES = window.NYBC_LENSES;
  const BUILTIN_PLANS = window.NYBC_BUILTIN_PLANS;
  const BUILTIN_QAS = window.NYBC_BUILTIN_QAS;
  const TRIVIA = window.NYBC_TRIVIA;
  const BUILTIN_TOPICS = window.NYBC_BUILTIN_TOPICS;
  const MOODS = window.NYBC_MOODS || [];
  const VERSES = window.NYBC_VERSES || [];
  const CHARACTERS = window.NYBC_CHARACTERS || [];

  const EXTRA_UI = {
    ro: {
      offlineNote: "Mod offline · din biblioteca locală (fără consum din limită)",
      saveToJournal: "📓 Jurnal",
      savedToJournal: "✓ Salvat",
      jTitlePh: "Titlu (opțional)",
      jSearchPh: "Caută în jurnal…",
      jCats: { all: "Toate", journal: "Jurnal", prayer: "Rugăciune", chat: "Din Chat" },
      jEdit: "Editează",
      jCancel: "Anulează",
      jUpdate: "Actualizează",
      jNoResults: "Nimic găsit pentru filtrul curent.",
      addVerseBtn: "+ Verset propriu",
      myVerseTag: "Verset propriu",
      vAll: "Toate",
      vMine: "Ale mele",
      vRefPh: "Referință (ex. Psalmul 23:1)",
      vTextPh: "Textul versetului…",
      vNotePh: "Notiță personală (opțional)…",
      vSave: "Salvează versetul",
      quizFive: "5 întrebări",
      quizAll: (n) => `Toate (${n})`,
      quizReset: "↻ Nouă rundă",
      quizStatus: (done, total, score) => `Răspunse: ${done}/${total} · Scor: ${score}`,
      quizDiffs: { all: "Toate", easy: "Ușor", medium: "Mediu", hard: "Greu" },
      subtabCharacters: "Personaje",
      charSearchPh: "Caută personaje…",
      addCharBtn: "+ Adaugă personaj",
      charEmpty: "Încă nu există personaje adăugate.",
      myCharTag: "Personal",
      cNamePh: "Nume",
      cRolePh: "Rol (opțional)",
      cSummaryPh: "Notițe de studiu (opțional)…",
      cRefPh: "Referințe biblice (opțional)",
      cSave: "Salvează",
      backupExport: "Backup (.json)",
      backupImport: "Importă backup",
      backupExported: "Backup JSON descărcat ✓",
      backupRestored: "Backup restaurat ✓",
      backupInvalid: "Fișier backup invalid."
    },
    en: {
      offlineNote: "Offline mode · local library (no quota used)",
      saveToJournal: "📓 Journal",
      savedToJournal: "✓ Saved",
      jTitlePh: "Title (optional)",
      jSearchPh: "Search your notes…",
      jCats: { all: "All", journal: "Journal", prayer: "Prayer", chat: "From Chat" },
      jEdit: "Edit",
      jCancel: "Cancel",
      jUpdate: "Update",
      jNoResults: "Nothing found for the current filter.",
      addVerseBtn: "+ My verse",
      myVerseTag: "My verse",
      vAll: "All",
      vMine: "Mine",
      vRefPh: "Reference (e.g. Psalm 23:1)",
      vTextPh: "Verse text…",
      vNotePh: "Personal note (optional)…",
      vSave: "Save verse",
      quizFive: "5 questions",
      quizAll: (n) => `All (${n})`,
      quizReset: "↻ New round",
      quizStatus: (done, total, score) => `Answered: ${done}/${total} · Score: ${score}`,
      quizDiffs: { all: "All", easy: "Easy", medium: "Medium", hard: "Hard" },
      subtabCharacters: "Characters",
      charSearchPh: "Search characters…",
      addCharBtn: "+ Add character",
      charEmpty: "No character entries yet.",
      myCharTag: "Personal",
      cNamePh: "Name",
      cRolePh: "Role (optional)",
      cSummaryPh: "Study notes (optional)…",
      cRefPh: "Scripture refs (optional)",
      cSave: "Save",
      backupExport: "Backup (.json)",
      backupImport: "Restore backup",
      backupExported: "JSON backup downloaded ✓",
      backupRestored: "Backup restored ✓",
      backupInvalid: "Invalid backup file."
    },
    de: {
      offlineNote: "Offline-Modus · lokale Bibliothek (kein Kontingent verbraucht)",
      saveToJournal: "📓 Tagebuch",
      savedToJournal: "✓ Gespeichert",
      jTitlePh: "Titel (optional)",
      jSearchPh: "Notizen durchsuchen…",
      jCats: { all: "Alle", journal: "Tagebuch", prayer: "Gebet", chat: "Aus Chat" },
      jEdit: "Bearbeiten",
      jCancel: "Abbrechen",
      jUpdate: "Aktualisieren",
      jNoResults: "Nichts für den aktuellen Filter gefunden.",
      addVerseBtn: "+ Eigener Vers",
      myVerseTag: "Eigener Vers",
      vAll: "Alle",
      vMine: "Meine",
      vRefPh: "Bibelstelle (z. B. Psalm 23,1)",
      vTextPh: "Verstext…",
      vNotePh: "Persönliche Notiz (optional)…",
      vSave: "Vers speichern",
      quizFive: "5 Fragen",
      quizAll: (n) => `Alle (${n})`,
      quizReset: "↻ Neue Runde",
      quizStatus: (done, total, score) => `Beantwortet: ${done}/${total} · Punkte: ${score}`,
      quizDiffs: { all: "Alle", easy: "Leicht", medium: "Mittel", hard: "Schwer" },
      subtabCharacters: "Personen",
      charSearchPh: "Personen suchen…",
      addCharBtn: "+ Person hinzufügen",
      charEmpty: "Noch keine Einträge vorhanden.",
      myCharTag: "Persönlich",
      cNamePh: "Name",
      cRolePh: "Rolle (optional)",
      cSummaryPh: "Studiennotizen (optional)…",
      cRefPh: "Bibelstellen (optional)",
      cSave: "Speichern",
      backupExport: "Backup (.json)",
      backupImport: "Backup importieren",
      backupExported: "JSON-Backup heruntergeladen ✓",
      backupRestored: "Backup wiederhergestellt ✓",
      backupInvalid: "Ungültige Backup-Datei."
    }
  };
  const ex = () => EXTRA_UI[lang] || EXTRA_UI.ro;

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (_) {}
    }
  };

  const byId = (id) => document.getElementById(id);

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  /* ==================== APP STATE (English-only edition) ==================== */
  let lang = "en";

  let settings = store.get("nybc_settings", { aiMode: "offline", humor: "classic" });
  if (!["counseling", "classic", "standup"].includes(settings.humor)) settings.humor = "classic";

  let rhythm = store.get("nybc_rhythm", { days: {}, streak: 1 });
  let journalEntries = store.get("nybc_journal", []);
  let customVerses = store.get("nybc_custom_verses", []);
  let customCharacters = store.get("nybc_custom_characters", []);
  let customNotes = store.get("nybc_custom_notes", []);
  let customDaily = store.get("nybc_custom_daily", []);
  let customQas = store.get("nybc_custom_qas", []);
  let customPlans = store.get("nybc_custom_plans", []);
  let customArticles = store.get("nybc_custom_articles", []);

  let verseFilter = "all";
  let journalCat = "journal";
  let journalFilter = "all";
  let editingJournalId = null;
  let triviaMode = "five";
  let triviaDiff = "all";
  let triviaOrder = [];
  let triviaAnswers = {};

  let cloudNotes = [];
  let cloudDaily = [];
  let cloudQas = [];
  let cloudPlans = [];
  let cloudArticles = [];
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mrpkerqd";

  function isNativeApp() {
    try {
      if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function") {
        return Boolean(window.Capacitor.isNativePlatform());
      }
      if (new URLSearchParams(location.search).get("native") === "1") return true;
    } catch (_) {}
    return location.protocol === "capacitor:" || location.protocol === "ionic:";
  }

  if (isNativeApp()) {
    document.documentElement.classList.add("native-app");
  }

  let publicConfig = {};

  let adminPassword = store.get("nybc_admin_pass", "");
  let adminUnlocked = false;
  let adminBackend = "github";
  const GH_REPO = "draghiciu75-svg/lets-talk-about-the-soul";
  const GH_CONTENT_PATH = "www/cloud-content.json";
  let adminConfig = { aiInstructions: "", paymentLinks: { ronUrl: "", eurUrl: "", usdUrl: "" }, supporterCodes: [] };

  async function sha256Hex(str) {
    const buf = new TextEncoder().encode(str);
    const hash = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(hash))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function toBase64Utf8(str) {
    return btoa(unescape(encodeURIComponent(str)));
  }

  function fromBase64Utf8(b64) {
    return decodeURIComponent(escape(atob(b64.replace(/\n/g, ""))));
  }

  let dailyIdx = 0;
  let activeLensIdx = 0;
  let activeMoodId = "";
  let libFilter = "all";
  let speakingNow = false;
  let darkMode = store.get("nybc_dark", false);
  let breathTimer = null;
  let breathLeft = 60;
  let deferredInstallPrompt = null;

  /* ==================== DAILY RHYTHM & PROGRESS ==================== */
  function getTodaySteps() {
    const k = todayKey();
    if (!rhythm.days[k]) rhythm.days[k] = { read: false, journal: false, chat: false };
    return rhythm.days[k];
  }

  function markDailyStep(stepName) {
    const steps = getTodaySteps();
    if (!steps[stepName]) {
      steps[stepName] = true;
      store.set("nybc_rhythm", rhythm);
      renderTodayProgress();
    }
  }

  function renderTodayProgress() {
    const t = UI[lang];
    const steps = getTodaySteps();
    const doneCount = [steps.read, steps.journal, steps.chat].filter(Boolean).length;
    const pct = Math.round((doneCount / 3) * 100);

    byId("progressPct").textContent = `${pct}%`;
    byId("progressFill").style.width = `${pct}%`;

    const map = [
      ["stepPillRead", "stepReadIcon", steps.read],
      ["stepPillJournal", "stepJournalIcon", steps.journal],
      ["stepPillChat", "stepChatIcon", steps.chat]
    ];
    map.forEach(([pillId, iconId, isDone]) => {
      byId(pillId).classList.toggle("done", isDone);
      byId(iconId).textContent = isDone ? "✓" : "○";
    });

    const dayLetters =
      lang === "ro"
        ? ["L", "M", "M", "J", "V", "S", "D"]
        : lang === "de"
        ? ["M", "D", "M", "D", "F", "S", "S"]
        : ["M", "T", "W", "T", "F", "S", "S"];

    const now = new Date();
    const mondayOffset = (now.getDay() + 6) % 7;
    const container = byId("streakDays");
    container.innerHTML = "";
    let activeDays = 0;

    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() - mondayOffset + i);
      const dk = d.toISOString().slice(0, 10);
      const st = rhythm.days[dk];
      const completed = Boolean(st && (st.read || st.journal || st.chat));
      if (completed) activeDays++;

      const col = document.createElement("div");
      col.className = "streak-day";
      col.innerHTML = `<span>${dayLetters[i]}</span><div class="streak-dot${completed ? " done" : ""}${i === mondayOffset ? " today" : ""}">${completed ? "✓" : ""}</div>`;
      container.appendChild(col);
    }

    byId("streakCountBadge").textContent = `🔥 ${Math.max(1, activeDays)}`;
    byId("btnMarkDailyRead").textContent = steps.read ? t.markedReadBtn : t.markReadBtn;
  }

  /* ==================== COMBINED CLOUD + BUILT-IN CONTENT ==================== */
  function matchesLang(itemLang) {
    return !itemLang || itemLang === "all" || itemLang === lang;
  }

  function getCombinedNotes() {
    const seen = new Set();
    const out = [];
    [...cloudNotes, ...customNotes].forEach((n) => {
      if (!n || !n.id || seen.has(n.id)) return;
      seen.add(n.id);
      out.push(n);
    });
    return out;
  }

  function getDailyItems() {
    const seen = new Set();
    const out = [];
    const addItem = (item) => {
      if (!item || !item.id || seen.has(item.id)) return;
      seen.add(item.id);
      out.push(item);
    };
    [...customDaily.map((d) => ({ ...d, isCloud: false })), ...cloudDaily.map((d) => ({ ...d, isCloud: true }))]
      .filter((d) => matchesLang(d.lang))
      .forEach((d) => addItem({
        id: d.id,
        date: d.date || "",
        ref: d.ref || d.date || "",
        verse: d.verse || "",
        title: d.title,
        body: d.body,
        prompt: d.prompt || "",
        lang: d.lang || "en",
        isCloud: d.isCloud
      }));

    BUILTIN_DAILY.forEach((d) => {
      const loc = d[lang] || d.en || d.ro;
      addItem({ id: d.id, date: d.date || "", ...loc, lang: "en", isCloud: false, isBuiltin: true });
    });

    return out;
  }

  function getCombinedQAs() {
    const seen = new Set();
    const out = [];
    const addItem = (item) => {
      if (!item || !item.id || seen.has(item.id)) return;
      seen.add(item.id);
      out.push(item);
    };
    [...customQas.map((q) => ({ ...q, isCloud: false })), ...cloudQas.map((q) => ({ ...q, isCloud: true }))]
      .filter((q) => matchesLang(q.lang))
      .forEach((q) => addItem({
        id: q.id,
        tag: q.tag || "Honest Faith",
        askedCount: q.askedCount || 85,
        question: q.question,
        answer: q.answer,
        moral: q.moral || "",
        lang: q.lang || "en",
        isCloud: q.isCloud
      }));
    BUILTIN_QAS.forEach((q) => {
      const loc = q[lang] || q.en || q.ro;
      addItem({ id: q.id, tag: q.tag, askedCount: q.askedCount, ...loc, lang: "en", isCloud: false, isBuiltin: true });
    });
    return out;
  }

  function getCombinedPlans() {
    const seen = new Set();
    const out = [];
    const addItem = (item) => {
      if (!item || !item.id || seen.has(item.id)) return;
      seen.add(item.id);
      out.push(item);
    };
    [...customPlans.map((p) => ({ ...p, isCloud: false })), ...cloudPlans.map((p) => ({ ...p, isCloud: true }))]
      .filter((p) => matchesLang(p.lang))
      .forEach((p) => addItem({
        id: p.id,
        badge: p.badge || `${(p.days || []).length} Days`,
        title: p.title,
        subtitle: p.subtitle || "",
        days: p.days || [],
        lang: p.lang || "en",
        isCloud: p.isCloud
      }));
    BUILTIN_PLANS.forEach((p) => {
      const loc = p[lang] || p.en || p.ro;
      addItem({ id: p.id, badge: p.badge, ...loc, lang: "en", isCloud: false, isBuiltin: true });
    });
    return out;
  }

  function getCombinedArticles() {
    const seen = new Set();
    const out = [];
    const addItem = (item) => {
      const key = item && (item.slug || item.id);
      if (!key || seen.has(key)) return;
      seen.add(key);
      out.push(item);
    };
    [...customArticles.map((a) => ({ ...a, isCloud: false })), ...cloudArticles.map((a) => ({ ...a, isCloud: true }))]
      .forEach((a) => addItem({
        id: a.id || a.slug,
        slug: a.slug || a.id,
        cat: a.cat || "ideas",
        tag: a.tag || "Ideas & reflections",
        date: a.date || "",
        title: a.title || "",
        dek: a.dek || "",
        paras: Array.isArray(a.paras) ? a.paras : [],
        refs: Array.isArray(a.refs) ? a.refs : [],
        podcastTitle: a.podcastTitle || "",
        podcastScript: Array.isArray(a.podcastScript) ? a.podcastScript : [],
        isCloud: a.isCloud
      }));
    (window.NYBC_EDITORIAL_DATA || []).forEach((e) => {
      const art = e.article?.en || e.article?.ro || {};
      const pod = e.podcast?.en || e.podcast?.ro || {};
      addItem({
        id: e.slug,
        slug: e.slug,
        cat: "ideas",
        tag: "Editorial",
        date: "December 14, 2026",
        title: art.title || e.slug,
        dek: art.dek || "",
        paras: Array.isArray(art.paras) ? art.paras : [],
        refs: Array.isArray(art.refs) ? art.refs : [],
        podcastTitle: pod.title || "",
        podcastScript: Array.isArray(pod.script) ? pod.script : [],
        isCloud: false,
        isBuiltin: true
      });
    });
    return out;
  }

  // The cloud backend was removed, so there is no password that unlocks the studio.
  async function verifyAdminPass() {
    return false;
  }

  function populateAdminConfigForm() {
    if (byId("cfgApiBase")) byId("cfgApiBase").value = adminConfig.apiBaseUrl || publicConfig.apiBaseUrl || "";
    if (byId("cfgAi")) byId("cfgAi").value = adminConfig.aiInstructions || publicConfig.aiInstructions || "";
    if (byId("cfgLinkRon")) byId("cfgLinkRon").value = adminConfig.paymentLinks?.ronUrl || "";
    if (byId("cfgLinkEur")) byId("cfgLinkEur").value = adminConfig.paymentLinks?.eurUrl || "";
    if (byId("cfgLinkUsd")) byId("cfgLinkUsd").value = adminConfig.paymentLinks?.usdUrl || "";
    if (byId("cfgCodes")) byId("cfgCodes").value = Array.isArray(adminConfig.supporterCodes) ? adminConfig.supporterCodes.join(", ") : "";
  }

  function updateAdminUI() {
    const t = UI[lang];
    byId("adminStateText").textContent = adminUnlocked ? t.adminUnlocked : t.adminLocked;
    byId("adminLoginForm").style.display = adminUnlocked ? "none" : "flex";
    byId("btnAdminLogout").style.display = adminUnlocked ? "inline-flex" : "none";
    byId("btnAdminLogin").textContent = t.adminBtnUnlock;
    byId("btnAdminLogout").textContent = t.adminBtnLogout;
  }

  /* ==================== VIRAL 1080x1350 STORY CARD PNG GENERATOR ==================== */
  function wrapCanvasText(ctx, text, maxW) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      const next = cur ? cur + " " + w : w;
      if (ctx.measureText(next).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = next;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function downloadStoryCardPng(refText, headline, quoteText, bodyText) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");

    // Deep forest gradient background
    const g = ctx.createLinearGradient(0, 0, 1080, 1350);
    g.addColorStop(0, "#101d18");
    g.addColorStop(0.6, "#1b332a");
    g.addColorStop(1, "#12221c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1080, 1350);

    // Subtle gold frame
    ctx.strokeStyle = "rgba(251, 191, 36, 0.55)";
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 976, 1246);

    // Top brand eyebrow
    ctx.fillStyle = "#fbbf24";
    ctx.font = "700 26px monospace";
    ctx.textAlign = "left";
    ctx.fillText("\"LET'S TALK ABOUT THE SOUL\" · " + String(refText || "").toUpperCase().slice(0, 38), 100, 145);

    // Headline
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 54px Georgia, serif";
    let y = 245;
    wrapCanvasText(ctx, headline, 880).slice(0, 4).forEach((l) => {
      ctx.fillText(l, 100, y);
      y += 68;
    });

    // Quote
    if (quoteText) {
      y += 22;
      ctx.fillStyle = "#fbbf24";
      ctx.font = "italic 36px Georgia, serif";
      wrapCanvasText(ctx, quoteText, 860).slice(0, 4).forEach((l) => {
        ctx.fillText(l, 118, y);
        y += 50;
      });
    }

    // Body commentary
    y += 30;
    ctx.fillStyle = "rgba(246, 242, 234, 0.9)";
    ctx.font = "400 33px sans-serif";
    wrapCanvasText(ctx, bodyText, 880).slice(0, 8).forEach((l) => {
      ctx.fillText(l, 100, y);
      y += 48;
    });

    // Footer signature
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.beginPath();
    ctx.moveTo(100, 1140);
    ctx.lineTo(980, 1140);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 30px Georgia, serif";
    ctx.fillText("Constantin Daniel Ziegler", 100, 1196);
    ctx.fillStyle = "#fbbf24";
    ctx.font = "600 23px monospace";
    ctx.fillText("20+ YRS COUNSELING", 100, 1236);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.font = "500 22px monospace";
    ctx.fillText("draghiciu75-svg.github.io/lets-talk-about-the-soul", 100, 1272);

    const link = document.createElement("a");
    link.download = "not-your-bible-chat-story.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  /* ==================== MOOD CHECK-IN, BREATH RITUAL & VERSE FINDER ==================== */
  function renderMoods() {
    const pillsEl = byId("moodPills");
    const resEl = byId("moodResult");
    if (!pillsEl || !resEl) return;
    pillsEl.innerHTML = "";
    MOODS.forEach((m) => {
      const loc = m[lang] || m.en || m.ro;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mood-pill" + (activeMoodId === m.id ? " active" : "");
      btn.textContent = `${m.emoji} ${loc.label}`;
      btn.addEventListener("click", () => { activeMoodId = m.id; renderMoods(); });
      pillsEl.appendChild(btn);
    });
    const chosen = MOODS.find((m) => m.id === activeMoodId);
    if (!chosen) { resEl.style.display = "none"; return; }
    const loc = chosen[lang] || chosen.en || chosen.ro;
    resEl.style.display = "block";
    resEl.textContent = "";
    const note = document.createElement("p");
    note.textContent = `It’s okay to feel ${String(loc.label || "this way").toLowerCase()}. What would help you most right now?`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-gold btn-sm";
    btn.textContent = "Talk about it →";
    btn.addEventListener("click", () => {
      switchTab("chat");
      sendQuestion(`I’m feeling ${String(loc.label || "this way").toLowerCase()} today. Can we talk it through?`);
    });
    resEl.append(note, btn);
  }

  function renderVerses() {
    const listEl = byId("versesList");
    if (!listEl) return;
    const u = ex();
    const q = normalize((byId("verseSearch")?.value || "").trim());

    const rail = byId("verseFilterRail");
    if (rail) {
      rail.innerHTML = "";
      const filters = [
        { id: "all", label: u.vAll },
        ...(customVerses.length ? [{ id: "mine", label: `${u.vMine} (${customVerses.length})` }] : [])
      ];
      if (verseFilter === "mine" && !customVerses.length) verseFilter = "all";
      filters.forEach((f) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "filter-pill" + (verseFilter === f.id ? " active" : "");
        b.textContent = f.label;
        b.addEventListener("click", () => {
          verseFilter = f.id;
          renderVerses();
        });
        rail.appendChild(b);
      });
    }

    listEl.innerHTML = "";

    const personalItems = customVerses.map((v) => ({
      custom: true,
      id: v.id,
      cat: u.myVerseTag,
      ref: v.ref,
      text: v.text,
      note: v.note || ""
    }));
    const editorialItems = VERSES.map((v) => {
      const loc = v[lang] || v.ro;
      return { custom: false, cat: loc.cat, ref: loc.ref, text: loc.text, note: loc.note };
    });

    const items = (verseFilter === "mine" ? personalItems : [...personalItems, ...editorialItems]).filter(
      (it) => !q || normalize(`${it.cat} ${it.ref} ${it.text} ${it.note}`).includes(q)
    );

    if (!items.length) {
      listEl.innerHTML = `<div class="card card-cream" style="color:var(--muted);">${esc(u.jNoResults)}</div>`;
      return;
    }

    items.forEach((loc) => {
      const card = document.createElement("article");
      card.className = "card" + (loc.custom ? " custom-item-card" : "");
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="eyebrow">${esc(loc.cat)}</span>
          <strong style="font-family:var(--font-mono);font-size:0.75rem;color:var(--sage);">${esc(loc.ref)}</strong>
        </div>
        <p style="font-family:var(--font-serif);font-style:italic;font-size:1.04rem;margin-bottom:8px;">${esc(loc.text)}</p>
        ${loc.note ? `<p style="font-size:0.88rem;color:var(--ink-soft);margin-bottom:12px;">${esc(loc.note)}</p>` : ""}
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <button type="button" class="btn btn-dark btn-sm btn-v-chat">${esc(UI[lang].discussBtn)}</button>
          <button type="button" class="btn btn-outline btn-sm btn-v-audio">🔊</button>
          <button type="button" class="btn btn-outline btn-sm btn-v-png">📸 PNG</button>
          ${loc.custom ? `<button type="button" class="btn btn-outline btn-sm btn-v-edit">${esc(u.jEdit)}</button><button type="button" class="btn btn-danger btn-sm btn-v-del">${esc(UI[lang].deleteBtn)}</button>` : ""}
        </div>
      `;
      card.querySelector(".btn-v-chat").addEventListener("click", () => {
        switchTab("chat");
        sendQuestion(`${loc.ref}: ${loc.text}`);
      });
      card.querySelector(".btn-v-audio").addEventListener("click", () => speakText(`${loc.ref}. ${loc.text} ${loc.note}`));
      card.querySelector(".btn-v-png").addEventListener("click", () => downloadStoryCardPng(loc.ref, loc.cat, loc.text, loc.note));
      if (loc.custom) {
        card.querySelector(".btn-v-edit").addEventListener("click", () => {
          const form = byId("customVerseForm");
          if (!form) return;
          form.style.display = "block";
          byId("cvEditId").value = String(loc.id);
          byId("cvRef").value = loc.ref;
          byId("cvText").value = loc.text;
          byId("cvNote").value = loc.note;
          byId("cvSaveBtn").textContent = u.jUpdate;
          byId("cvRef").focus();
        });
        card.querySelector(".btn-v-del").addEventListener("click", () => {
          customVerses = customVerses.filter((x) => x.id !== loc.id);
          store.set("nybc_custom_verses", customVerses);
          renderVerses();
        });
      }
      listEl.appendChild(card);
    });
  }

  function applyTheme(isDark) {
    darkMode = Boolean(isDark);
    store.set("nybc_dark", darkMode);
    document.documentElement.classList.toggle("dark", darkMode);
    const t = UI[lang];
    if (byId("btnThemeToggle")) byId("btnThemeToggle").textContent = darkMode ? t.lightModeBtn : t.darkModeBtn;
    if (byId("btnMobTheme")) byId("btnMobTheme").textContent = darkMode ? "☀️" : "🌙";
  }

  function stopBreath() {
    if (breathTimer) {
      clearInterval(breathTimer);
      breathTimer = null;
    }
    breathLeft = 60;
    const orb = byId("breathOrb");
    if (orb) {
      orb.classList.remove("inhale", "hold", "exhale");
      orb.textContent = "60s";
    }
    if (byId("breathCue")) byId("breathCue").textContent = "";
    if (byId("btnBreathToggle")) byId("btnBreathToggle").textContent = UI[lang].breathStart;
  }

  function toggleBreath() {
    if (breathTimer) {
      stopBreath();
      return;
    }
    breathLeft = 60;
    const orb = byId("breathOrb");
    const cue = byId("breathCue");
    byId("btnBreathToggle").textContent = UI[lang].breathStop;

    const tick = () => {
      const elapsed = 60 - breathLeft;
      const phase = elapsed % 14;
      orb.classList.remove("inhale", "hold", "exhale");
      if (phase < 4) {
        orb.classList.add("inhale");
        cue.textContent = UI[lang].breathInhale;
      } else if (phase < 8) {
        orb.classList.add("hold");
        cue.textContent = UI[lang].breathHold;
      } else {
        orb.classList.add("exhale");
        cue.textContent = UI[lang].breathExhale;
      }
      orb.textContent = `${breathLeft}s`;
      if (breathLeft <= 0) {
        stopBreath();
        cue.textContent = "✓ 60s";
        return;
      }
      breathLeft -= 1;
    };
    tick();
    breathTimer = setInterval(tick, 1000);
  }

  /* ==================== RENDERERS: TODAY ==================== */
  function renderDailyCard() {
    const items = getDailyItems();
    const item = items[dailyIdx % items.length];
    if (!item) return;

    byId("dailyVerseRef").textContent = (item.isCloud ? "☁️ " : "") + (item.ref || "Daily reflection");
    byId("dailyVerseTitle").textContent = item.title;
    byId("dailyVerseQuote").textContent = item.verse || "";
    byId("dailyVerseQuote").style.display = item.verse ? "block" : "none";
    byId("dailyVerseBody").textContent = item.body;
    byId("btnDailyDiscuss").dataset.prompt = item.prompt || item.title;
    byId("btnListenDaily").textContent = speakingNow ? UI[lang].stopBtn : UI[lang].listenBtn;
  }

  function renderLenses() {
    const tabsEl = byId("lensTabs");
    const boxEl = byId("lensShowcase");
    tabsEl.innerHTML = "";

    LENSES.forEach((lens, idx) => {
      const loc = lens[lang] || lens.ro;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lens-tab" + (idx === activeLensIdx ? " active" : "");
      btn.textContent = loc.label;
      btn.addEventListener("click", () => {
        activeLensIdx = idx;
        renderLenses();
      });
      tabsEl.appendChild(btn);
    });

    const active = LENSES[activeLensIdx][lang] || LENSES[activeLensIdx].ro;
    boxEl.innerHTML = `
      <div>
        <span class="eyebrow">${esc(active.label)}</span>
        <h3 style="font-size:1.3rem;margin:10px 0 8px;">${esc(active.title)}</h3>
        <p style="color:var(--muted);font-size:0.9rem;">${esc(active.desc)}</p>
      </div>
      <div class="lens-prompts">
        ${active.prompts
          .map(
            (p) =>
              `<button type="button" class="lens-prompt-btn" data-ask="${esc(p)}"><span>${esc(p)}</span><span>→</span></button>`
          )
          .join("")}
      </div>
    `;

    boxEl.querySelectorAll("[data-ask]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab("chat");
        sendQuestion(btn.dataset.ask);
      });
    });
  }

  function renderStudyPlans() {
    const t = UI[lang];
    const grid = byId("studyPlansGrid");
    grid.innerHTML = "";

    getCombinedPlans().forEach((plan) => {
      const card = document.createElement("article");
      card.className = "plan-card-item";
      card.innerHTML = `
        <div>
          <span class="eyebrow">${plan.isCloud ? "☁️ " : ""}${esc(plan.badge)}</span>
          <h3 style="margin-top:9px;">${esc(plan.title)}</h3>
          <p style="margin-top:6px;">${esc(plan.subtitle)}</p>
        </div>
        <div>
          <button type="button" class="btn btn-dark btn-sm">${esc(t.openPlanBtn)}</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => openPlanModal(plan));
      grid.appendChild(card);
    });
  }

  function openPlanModal(plan) {
    byId("modalPlanBadge").textContent = plan.badge;
    byId("modalPlanTitle").textContent = plan.title;
    const body = byId("modalPlanBody");
    body.innerHTML = "";

    (plan.days || []).forEach((d) => {
      const box = document.createElement("div");
      box.className = "card card-cream";
      box.innerHTML = `
        <div style="font-family:var(--font-mono);font-size:0.7rem;font-weight:800;color:var(--coral);text-transform:uppercase;">Day ${esc(d.day)}${d.ref ? " · " + esc(d.ref) : ""}</div>
        <h3 style="font-size:1.1rem;margin:4px 0 8px;">${esc(d.title)}</h3>
        <p style="font-size:0.9rem;color:var(--ink-soft);white-space:pre-line;">${esc(d.body)}</p>
        ${d.prompt ? `<p style="font-size:0.84rem;color:var(--sage);font-weight:700;margin-top:10px;">✦ ${esc(d.prompt)}</p>` : ""}
        <div style="margin-top:12px;">
          <button type="button" class="btn btn-gold btn-sm">${esc(UI[lang].discussBtn)}</button>
        </div>
      `;
      box.querySelector("button").addEventListener("click", () => {
        byId("planModal").classList.remove("open");
        switchTab("chat");
        sendQuestion(d.prompt || d.title);
      });
      body.appendChild(box);
    });

    byId("planModal").classList.add("open");
  }

  function updateSupporterUI() {
    const t = UI[lang];
    if (isNativeApp()) {
      const nativeCopy = {
        ro: {
          nav: "Comunitate",
          mobNav: "Info",
          brandSub: "20+ ani Counseling · RO · EN · DE",
          title: "\"LET'S TALK ABOUT THE SOUL\" — Despre & Setări",
          sub: "Construit din pasiune, nu pentru bani — 20+ ani de consiliere umană & teologie fără dogmatism.",
          mTitle: "Construit din pasiune & 20+ ani de consiliere umană",
          mDesc: "\"LET'S TALK ABOUT THE SOUL\" a fost creat de Constantin Daniel Ziegler (M.A. Teologie, Friedensau · 20+ ani de consiliere) ca un spațiu pentru întrebări sincere și conversații umane. Poți trimite un mesaj personal, iar jurnalul rămâne stocat local pe dispozitivul tău."
          mDesc: "\"LET'S TALK ABOUT THE SOUL\" a fost creat de Constantin Daniel Ziegler (M.A. Teologie, Friedensau · 20+ ani de conversații pastorale) ca un spațiu uman, onest și lipsit de presiune. Această ediție oferă mesaje private către Constantin (răspuns personal pe email, în limita disponibilității), reflecții publice și jurnalul tău privat salvat local — fără AI și fără reclame."
        },
        en: {
          nav: "Community",
          mobNav: "About",
          brandSub: "by What Remains Sacred",
          title: "\"LET'S TALK ABOUT THE SOUL\" — About & Settings",
          sub: "Built out of passion, not for profit — 20+ years of hands-on counseling & honest theology.",
          mTitle: "Built out of passion & 20+ years of human counseling",
          mDesc: "Created by Constantin Daniel Ziegler (M.A. Theology, Friedensau · 20+ years of counseling) as a space for honest questions and human conversation. You can send a personal message; your private journal stays on your own device."
          mDesc: "Created by Constantin Daniel Ziegler (M.A. Theology, Friedensau · 20+ years of pastoral conversations) as an honest, human-led conversation space. This edition offers private messages to Constantin (personal email replies as time allows), public reflections, and your private local journal — with no AI chatbot and zero ads."
        },
        de: {
          nav: "Community",
          mobNav: "Info",
          brandSub: "20+ J. Beratung · RO · EN · DE",
          title: "\"LET'S TALK ABOUT THE SOUL\" — Über & Einstellungen",
          sub: "Aus Leidenschaft gebaut, nicht für Geld — 20+ Jahre Beratung & ehrliche Theologie.",
          mTitle: "Aus Leidenschaft & 20+ Jahren Beratung gebaut",
          mDesc: "Erstellt von Constantin Daniel Ziegler (M.A. Theologie, Friedensau · 20+ Jahre Beratung) als Raum für ehrliche Fragen und menschliche Gespräche. Du kannst eine persönliche Nachricht senden; dein privates Tagebuch bleibt auf deinem eigenen Gerät."
          mDesc: "Erstellt von Constantin Daniel Ziegler (M.A. Theologie, Friedensau · 20+ Jahre Seelsorge-Gespräche) als ehrlicher, menschlicher Gesprächsraum. Diese Edition bietet private Nachrichten an Constantin (persönliche Antwort per E-Mail nach Verfügbarkeit), öffentliche Impulse und dein privates lokales Tagebuch — ohne KI-Chatbot und ohne Werbung."
        }
      }[lang] || {};
      if (byId("sideNavSupporter")) byId("sideNavSupporter").textContent = nativeCopy.nav;
      if (byId("mobNavSupporter")) byId("mobNavSupporter").textContent = nativeCopy.mobNav;
      if (byId("mobBrandSub")) byId("mobBrandSub").textContent = nativeCopy.brandSub;
      if (byId("supporterTitle")) byId("supporterTitle").textContent = nativeCopy.title;
      if (byId("supporterSub")) byId("supporterSub").textContent = nativeCopy.sub;
      if (byId("nativeMissionTitle")) byId("nativeMissionTitle").textContent = nativeCopy.mTitle;
      if (byId("nativeMissionDesc")) byId("nativeMissionDesc").textContent = nativeCopy.mDesc;
    }

    if (byId("sideMiniTitle")) byId("sideMiniTitle").textContent = t.supporterMiniTitle;
  }

  // AI chat has been removed. Conversation prompts now open the personal contact form. The former offlineFallbackVerse helper is retired.

  function speakText(text) {
    if (!("speechSynthesis" in window)) return;
    if (speakingNow) {
      window.speechSynthesis.cancel();
      speakingNow = false;
      renderDailyCard();
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "ro" ? "ro-RO" : lang === "de" ? "de-DE" : "en-US";
    u.onend = () => {
      speakingNow = false;
      renderDailyCard();
    };
    speakingNow = true;
    renderDailyCard();
    window.speechSynthesis.speak(u);
  }

  const DEEP_LINK_PROMPTS = {
    doubt: {
      en: "Is it okay to doubt God? Why does God feel silent sometimes?",
      ro: "E în regulă să mă îndoiesc de Dumnezeu? De ce pare Dumnezeu tăcut uneori?",
      de: "Darf ich an Gott zweifeln? Warum fühlt sich Gott manchmal still an?"
    },
    church_hurt: {
      en: "I was hurt by church. Where do I start without losing my soul?",
      ro: "Am fost rănit de biserică. De unde încep fără să-mi pierd sufletul?",
      de: "Die Kirche hat mich verletzt. Wo fange ich an, ohne mich selbst zu verlieren?"
    },
    anxious: {
      en: "I’m feeling anxious tonight — what does the Bible actually say about fear and peace?",
      ro: "Mă simt anxios în seara asta — ce spune de fapt Biblia despre frică și liniște?",
      de: "Ich fühle mich heute ängstlich — was sagt die Bibel wirklich über Angst und Frieden?"
    },
    grief: {
      en: "How do I pray when I feel nothing or I’m grieving?",
      ro: "Cum mă rog când nu simt nimic sau trec prin durere?",
      de: "Wie bete ich, wenn ich nichts fühle oder traure?"
    },
    purpose: {
      en: "Help me understand a difficult Bible passage in its real historical context.",
      ro: "Ajută-mă să înțeleg un pasaj greu din Biblie în contextul lui real.",
      de: "Hilf mir, eine schwierige Bibelstelle in ihrem echten Zusammenhang zu verstehen."
    },
    forgiveness: {
      en: "How do I forgive without pretending the hurt didn’t happen?",
      ro: "Cum pot ierta fără să mă prefac că nu m-a durut?",
      de: "Wie kann ich vergeben, ohne so zu tun, als hätte es nicht wehgetan?"
    }
  };
  const TOPIC_ALIASES = {
    hurt: "church_hurt",
    hell: "anxious",
    hell_fear: "anxious",
    fear: "anxious",
    pray: "grief",
    prayer: "grief",
    prayer_mute: "grief",
    silence: "doubt",
    psalm: "purpose",
    verse: "purpose",
    confusing_verse: "purpose"
  };

  window.__NYBC_OPEN_TOPIC = function (rawTopic, targetLang) {
    if (targetLang && UI[targetLang]) {
      lang = targetLang;
      store.set("nybc_lang", lang);
      if (typeof applyLanguage === "function") applyLanguage(targetLang);
    }
    if (rawTopic === "all") {
      switchTab("explore");
      return;
    }
    const key = TOPIC_ALIASES[rawTopic] || rawTopic;
    const chatBtn = document.querySelector('.side-nav-btn[data-tab="chat"], .m-tab-btn[data-tab="chat"]');
    if (chatBtn) chatBtn.click();
    const promptObj = DEEP_LINK_PROMPTS[key];
    if (promptObj) {
      const q = promptObj[lang] || promptObj.en;
      sendQuestion(q);
    }
  };

  function sendQuestion(rawText) {
    const message = String(rawText || "").trim();
    switchTab("chat");
    const field = byId("directContactMessage");
    if (field && message) field.value = message;
    if (field) field.focus();
  }

  /* ==================== RENDERERS: EXPLORE ==================== */
  function renderLibrary() {
    const t = UI[lang];
    const searchEl = byId("libSearch");
    const listEl = byId("libList");
    if (!searchEl || !listEl) return;
    const q = normalize(searchEl.value.trim());
    listEl.innerHTML = "";

    const customItems = getCombinedNotes()
      .filter((n) => matchesLang(n.lang))
      .map((n) => ({
        id: n.id,
        cat: n.cat || "doctrine",
        isCloud: Boolean(n.isCloud),
        isCustom: true,
        title: n.title,
        ref: n.ref || "Constantin Ziegler",
        joke: n.joke,
        moral: n.moral || ""
      }));

    const builtinItems = BUILTIN_TOPICS.map((item) => {
      const loc = item[lang] || item.ro;
      return { id: item.id, cat: item.cat, isCloud: false, isCustom: false, ...loc };
    });

    const filtered = [...customItems, ...builtinItems].filter((e) => {
      if (libFilter === "cloud" && !e.isCustom) return false;
      if (libFilter !== "all" && libFilter !== "cloud" && e.cat !== libFilter) return false;
      if (!q) return true;
      return normalize(`${e.title} ${e.ref} ${e.joke} ${e.moral}`).includes(q);
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="card card-cream" style="color:var(--muted);">No lessons found.</div>`;
      return;
    }

    filtered.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
          <h3 style="font-size:1.12rem;">${entry.isCloud ? "☁️ " : ""}${esc(entry.title)}</h3>
          <span class="eyebrow">${esc(entry.ref)}</span>
        </div>
        <p style="font-size:0.9rem;color:var(--ink-soft);margin-bottom:8px;white-space:pre-line;">${esc(entry.joke)}</p>
        ${entry.moral ? `<p style="font-size:0.83rem;color:var(--sage);font-weight:700;margin-bottom:12px;">✦ ${esc(entry.moral)}</p>` : ""}
        <button type="button" class="btn btn-dark btn-sm">${esc(t.discussBtn)}</button>
      `;
      card.querySelector("button").addEventListener("click", () => {
        switchTab("chat");
        sendQuestion(entry.title);
      });
      listEl.appendChild(card);
    });
  }

  function renderQAs() {
    const t = UI[lang];
    const list = byId("qaList");
    if (!list) return;
    list.innerHTML = "";
    getCombinedQAs().forEach((qa) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="eyebrow">${qa.isCloud ? "☁️ " : ""}${esc(qa.tag)}</span>
          <span style="font-size:0.74rem;color:var(--muted);font-weight:700;">${esc(t.askedTimes.replace("{n}", String(qa.askedCount)))}</span>
        </div>
        <h3 style="font-size:1.1rem;margin-bottom:8px;">${esc(qa.question)}</h3>
        <p style="font-size:0.9rem;color:var(--ink-soft);margin-bottom:8px;white-space:pre-line;">${esc(qa.answer)}</p>
        ${qa.moral ? `<p style="font-size:0.83rem;color:var(--sage);font-weight:700;margin-bottom:12px;">✦ ${esc(qa.moral)}</p>` : ""}
        <button type="button" class="btn btn-gold btn-sm">${esc(t.discussBtn)}</button>
      `;
      card.querySelector("button").addEventListener("click", () => {
        switchTab("chat");
        sendQuestion(qa.question);
      });
      list.appendChild(card);
    });
  }

  function resetTriviaRound() {
    const hasDiff = TRIVIA.some((item) => item.difficulty);
    const pool = TRIVIA.map((item, i) => ({ item, i }))
      .filter(({ item }) => !hasDiff || triviaDiff === "all" || item.difficulty === triviaDiff)
      .map(({ i }) => i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    triviaOrder = triviaMode === "all" ? pool : pool.slice(0, Math.min(5, pool.length));
    triviaAnswers = {};
  }

  function renderTrivia() {
    const list = byId("triviaList");
    const ctrl = byId("triviaControls");
    if (!list) return;
    const u = ex();
    const hasDiff = TRIVIA.some((item) => item.difficulty);
    const poolLen = TRIVIA.filter((item) => !hasDiff || triviaDiff === "all" || item.difficulty === triviaDiff).length;

    if (!triviaOrder.length) resetTriviaRound();

    const answeredKeys = Object.keys(triviaAnswers);
    const score = answeredKeys.reduce((acc, idxStr) => {
      const item = TRIVIA[Number(idxStr)];
      const loc = item ? (item[lang] || item.ro) : null;
      return acc + (loc && triviaAnswers[idxStr] === loc.correct ? 1 : 0);
    }, 0);

    if (ctrl) {
      ctrl.innerHTML = "";
      const left = document.createElement("div");
      left.className = "filter-row";
      [
        { id: "five", label: u.quizFive },
        { id: "all", label: u.quizAll(poolLen) }
      ].forEach((m) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "filter-pill" + (triviaMode === m.id ? " active" : "");
        b.textContent = m.label;
        b.addEventListener("click", () => {
          triviaMode = m.id;
          resetTriviaRound();
          renderTrivia();
        });
        left.appendChild(b);
      });
      if (hasDiff) {
        ["all", "easy", "medium", "hard"].forEach((d) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "filter-pill" + (triviaDiff === d ? " active" : "");
          b.textContent = u.quizDiffs[d];
          b.addEventListener("click", () => {
            triviaDiff = d;
            resetTriviaRound();
            renderTrivia();
          });
          left.appendChild(b);
        });
      }
      const right = document.createElement("div");
      right.style.cssText = "display:flex;align-items:center;gap:8px;flex-wrap:wrap;";
      const badge = document.createElement("span");
      badge.className = "eyebrow";
      badge.textContent = u.quizStatus(answeredKeys.length, triviaOrder.length, score);
      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "btn btn-outline btn-sm";
      resetBtn.textContent = u.quizReset;
      resetBtn.addEventListener("click", () => {
        resetTriviaRound();
        renderTrivia();
      });
      right.append(badge, resetBtn);
      ctrl.append(left, right);
    }

    list.innerHTML = "";
    triviaOrder.forEach((origIdx, pos) => {
      const item = TRIVIA[origIdx];
      if (!item) return;
      const loc = item[lang] || item.ro;
      const picked = triviaAnswers[origIdx];
      const card = document.createElement("article");
      card.className = "card card-cream";
      card.innerHTML = `
        <span class="eyebrow">QUIZ #${pos + 1} / ${triviaOrder.length}</span>
        <h3 style="font-size:1.08rem;margin:8px 0 6px;">${esc(loc.q)}</h3>
        <div class="tr-opts"></div>
        <div class="status-note tr-exp" style="margin-top:10px;">${picked !== undefined ? esc(loc.explain) : ""}</div>
      `;
      const optsBox = card.querySelector(".tr-opts");
      loc.opts.forEach((opt, oIdx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "trivia-opt";
        b.textContent = opt;
        if (picked !== undefined) {
          b.disabled = true;
          if (oIdx === loc.correct) b.classList.add("correct");
          else if (oIdx === picked) b.classList.add("wrong");
        }
        b.addEventListener("click", () => {
          if (triviaAnswers[origIdx] !== undefined) return;
          triviaAnswers[origIdx] = oIdx;
          renderTrivia();
        });
        optsBox.appendChild(b);
      });
      list.appendChild(card);
    });
  }

  function renderCharacters() {
    const list = byId("charactersList");
    if (!list) return;
    const u = ex();
    const q = normalize((byId("charSearch")?.value || "").trim());

    const editorial = CHARACTERS.map((c) => {
      const loc = c[lang] || c.ro || c.en || {};
      return {
        custom: false,
        name: loc.name || "",
        role: loc.role || "",
        summary: loc.summary || "",
        ref: loc.ref || "",
        prompt: loc.prompt || ""
      };
    });
    const personal = customCharacters.map((c) => ({
      custom: true,
      id: c.id,
      name: c.name,
      role: c.role || "",
      summary: c.summary || "",
      ref: c.ref || "",
      prompt: ""
    }));
    const items = [...personal, ...editorial].filter(
      (c) => !q || normalize(`${c.name} ${c.role} ${c.summary} ${c.ref}`).includes(q)
    );

    list.innerHTML = "";
    if (!items.length) {
      list.innerHTML = `<div class="card card-cream" style="color:var(--muted);">${esc(q ? u.jNoResults : u.charEmpty)}</div>`;
      return;
    }

    items.forEach((c) => {
      const card = document.createElement("article");
      card.className = "card" + (c.custom ? " custom-item-card" : "");
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="eyebrow">${esc(c.role || (c.custom ? u.myCharTag : u.subtabCharacters))}</span>
          ${c.ref ? `<strong style="font-family:var(--font-mono);font-size:0.75rem;color:var(--sage);">${esc(c.ref)}</strong>` : ""}
        </div>
        <h3 style="font-size:1.12rem;margin-bottom:6px;">${esc(c.name)}</h3>
        ${c.summary ? `<p style="font-size:0.88rem;color:var(--ink-soft);margin-bottom:12px;">${esc(c.summary)}</p>` : ""}
        <div style="display:flex;gap:7px;flex-wrap:wrap;">
          <button type="button" class="btn btn-dark btn-sm btn-c-chat">${esc(UI[lang].discussBtn)}</button>
          ${c.custom ? `<button type="button" class="btn btn-outline btn-sm btn-c-edit">${esc(u.jEdit)}</button><button type="button" class="btn btn-danger btn-sm btn-c-del">${esc(UI[lang].deleteBtn)}</button>` : ""}
        </div>
      `;
      card.querySelector(".btn-c-chat").addEventListener("click", () => {
        switchTab("chat");
        sendQuestion(c.prompt || `${c.name}${c.ref ? ` (${c.ref})` : ""}`);
      });
      if (c.custom) {
        card.querySelector(".btn-c-edit").addEventListener("click", () => {
          const form = byId("customCharForm");
          if (!form) return;
          form.style.display = "block";
          byId("ccEditId").value = String(c.id);
          byId("ccName").value = c.name;
          byId("ccRole").value = c.role;
          byId("ccSummary").value = c.summary;
          byId("ccRef").value = c.ref;
          byId("ccSaveBtn").textContent = u.jUpdate;
          byId("ccName").focus();
        });
        card.querySelector(".btn-c-del").addEventListener("click", () => {
          customCharacters = customCharacters.filter((x) => x.id !== c.id);
          store.set("nybc_custom_characters", customCharacters);
          renderCharacters();
        });
      }
      list.appendChild(card);
    });
  }

  function renderJournal() {
    const list = byId("journalList");
    if (!list) return;
    const u = ex();

    if (byId("journalTitleInput")) byId("journalTitleInput").placeholder = u.jTitlePh;
    if (byId("journalSearch")) byId("journalSearch").placeholder = u.jSearchPh;
    if (byId("journalSaveBtn")) byId("journalSaveBtn").textContent = editingJournalId ? u.jUpdate : UI[lang].journalSaveBtn;
    if (byId("journalCancelBtn")) {
      byId("journalCancelBtn").textContent = u.jCancel;
      byId("journalCancelBtn").style.display = editingJournalId ? "inline-flex" : "none";
    }

    const catSeg = byId("journalCatSeg");
    if (catSeg) {
      catSeg.innerHTML = "";
      ["journal", "prayer", "chat"].forEach((cat) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "filter-pill" + (journalCat === cat ? " active" : "");
        b.textContent = u.jCats[cat];
        b.addEventListener("click", () => {
          journalCat = cat;
          renderJournal();
        });
        catSeg.appendChild(b);
      });
    }

    const rail = byId("journalFilterRail");
    if (rail) {
      rail.innerHTML = "";
      ["all", "journal", "prayer", "chat"].forEach((cat) => {
        const count = cat === "all" ? journalEntries.length : journalEntries.filter((n) => (n.cat || "journal") === cat).length;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "filter-pill" + (journalFilter === cat ? " active" : "");
        b.textContent = count ? `${u.jCats[cat]} (${count})` : u.jCats[cat];
        b.addEventListener("click", () => {
          journalFilter = cat;
          renderJournal();
        });
        rail.appendChild(b);
      });
    }

    const q = normalize((byId("journalSearch")?.value || "").trim());
    const filtered = journalEntries.filter((j) => {
      const cat = j.cat || "journal";
      if (journalFilter !== "all" && cat !== journalFilter) return false;
      return !q || normalize(`${j.title || ""} ${j.text}`).includes(q);
    });

    list.innerHTML = "";
    if (!filtered.length) {
      const msg = (q || journalFilter !== "all") ? u.jNoResults : UI[lang].journalEmpty;
      list.innerHTML = `<div class="card card-cream" style="color:var(--muted);">${esc(msg)}</div>`;
      return;
    }
    filtered.forEach((j) => {
      const catKey = j.cat || "journal";
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="eyebrow">${esc(u.jCats[catKey] || u.jCats.journal)}</span>
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--muted);">${esc(j.date)}</span>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline btn-sm btn-j-edit">${esc(u.jEdit)}</button>
            <button type="button" class="btn btn-danger btn-sm btn-j-del">${esc(UI[lang].deleteBtn)}</button>
          </div>
        </div>
        ${j.title ? `<h4 style="font-size:1.02rem;margin:4px 0 6px;">${esc(j.title)}</h4>` : ""}
        <p style="font-size:0.92rem;white-space:pre-line;">${esc(j.text)}</p>
      `;
      card.querySelector(".btn-j-edit").addEventListener("click", () => {
        editingJournalId = j.id;
        journalCat = j.cat || "journal";
        if (byId("journalTitleInput")) byId("journalTitleInput").value = j.title || "";
        byId("journalInput").value = j.text;
        byId("journalInput").focus();
        renderJournal();
      });
      card.querySelector(".btn-j-del").addEventListener("click", () => {
        journalEntries = journalEntries.filter((x) => x.id !== j.id);
        store.set("nybc_journal", journalEntries);
        if (editingJournalId === j.id) {
          editingJournalId = null;
          if (byId("journalTitleInput")) byId("journalTitleInput").value = "";
          byId("journalInput").value = "";
        }
        renderJournal();
      });
      list.appendChild(card);
    });
  }

  /* ==================== RENDERERS: ADMIN CMS LISTS ==================== */
  async function githubAdminPost(payload) {
    const apiUrl = `https://api.github.com/repos/${GH_REPO}/contents/${GH_CONTENT_PATH}`;
    const headers = {
      Authorization: `Bearer ${adminPassword}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };

    let sha = undefined;
    let doc = {
      notes: [],
      daily: [],
      qas: [],
      plans: [],
      articles: [],
      publicConfig: { paymentLinks: { ronUrl: "", eurUrl: "", usdUrl: "" }, supporterCodeHashes: [] }
    };

    const getRes = await fetch(apiUrl, { headers, cache: "no-store" });
    if (getRes.ok) {
      const fileData = await getRes.json();
      sha = fileData.sha;
      try {
        doc = { ...doc, ...JSON.parse(fromBase64Utf8(fileData.content || "")) };
      } catch (_) {}
    }

    const action = payload.action || "add";
    const kind = payload.kind || "note";
    const upsert = (arr, item, key = "id") => {
      const list = Array.isArray(arr) ? arr : [];
      const exists = list.some((x) => x && x[key] === item[key]);
      return exists ? list.map((x) => (x && x[key] === item[key] ? { ...x, ...item } : x)) : [item, ...list];
    };
    const stripMeta = (obj) => {
      const copy = { ...obj };
      delete copy.action;
      delete copy.kind;
      return copy;
    };

    if (action === "save_config") {
      const hashes = [];
      for (const code of payload.supporterCodes || []) {
        const clean = String(code || "").trim().toUpperCase();
        if (clean) hashes.push(await sha256Hex(clean));
      }
      doc.publicConfig = {
        apiBaseUrl: typeof payload.apiBaseUrl === "string" ? payload.apiBaseUrl.trim().replace(/\/+$/, "") : (doc.publicConfig?.apiBaseUrl || ""),
        aiInstructions: typeof payload.aiInstructions === "string" ? payload.aiInstructions.trim().slice(0, 2000) : (doc.publicConfig?.aiInstructions || ""),
        paymentLinks: payload.paymentLinks || doc.publicConfig?.paymentLinks || { ronUrl: "", eurUrl: "", usdUrl: "" },
        supporterCodeHashes: hashes
      };
    } else if (kind === "daily") {
      if (action === "delete") doc.daily = (doc.daily || []).filter((d) => d.id !== payload.id);
      else if (action === "edit" && payload.id) doc.daily = upsert(doc.daily, { ...stripMeta(payload), updatedAt: new Date().toISOString() });
      else doc.daily = [{ id: `daily-${Date.now()}`, ...stripMeta(payload), createdAt: new Date().toISOString() }, ...(doc.daily || [])];
    } else if (kind === "qa") {
      if (action === "delete") doc.qas = (doc.qas || []).filter((q) => q.id !== payload.id);
      else if (action === "edit" && payload.id) doc.qas = upsert(doc.qas, { ...stripMeta(payload), updatedAt: new Date().toISOString() });
      else doc.qas = [{ id: `qa-${Date.now()}`, askedCount: 50, ...stripMeta(payload), createdAt: new Date().toISOString() }, ...(doc.qas || [])];
    } else if (kind === "plan") {
      if (action === "delete") doc.plans = (doc.plans || []).filter((p) => p.id !== payload.id);
      else if (action === "edit" && payload.id) doc.plans = upsert(doc.plans, { ...stripMeta(payload), updatedAt: new Date().toISOString() });
      else doc.plans = [{ id: `plan-${Date.now()}`, ...stripMeta(payload), createdAt: new Date().toISOString() }, ...(doc.plans || [])];
    } else if (kind === "article") {
      if (action === "delete") doc.articles = (doc.articles || []).filter((a) => a.slug !== payload.slug && a.id !== payload.id);
      else if (action === "edit" && (payload.slug || payload.id)) doc.articles = upsert(doc.articles, { ...stripMeta(payload), updatedAt: new Date().toISOString() }, "slug");
      else doc.articles = [{ id: payload.slug || `art-${Date.now()}`, ...stripMeta(payload), createdAt: new Date().toISOString() }, ...(doc.articles || [])];
    } else {
      if (action === "delete") doc.notes = (doc.notes || []).filter((n) => n.id !== payload.id);
      else if (action === "edit" && payload.id) doc.notes = upsert(doc.notes, { ...stripMeta(payload), updatedAt: new Date().toISOString() });
      else doc.notes = [{ id: `cloud-${Date.now()}`, ...stripMeta(payload), createdAt: new Date().toISOString() }, ...(doc.notes || [])];
    }

    doc.updatedAt = new Date().toISOString();

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: `Admin CMS: ${action} ${kind}`,
        content: toBase64Utf8(JSON.stringify(doc, null, 2) + "\n"),
        ...(sha ? { sha } : {})
      })
    });
    if (!putRes.ok) {
      const errData = await putRes.json().catch(() => ({}));
      throw new Error(errData.message || "GitHub commit failed");
    }

    publicConfig = doc.publicConfig;
    return {
      ok: true,
      notes: doc.notes,
      daily: doc.daily,
      qas: doc.qas,
      plans: doc.plans,
      articles: doc.articles || [],
      adminConfig: {
        aiInstructions: payload.aiInstructions || adminConfig.aiInstructions || "",
        paymentLinks: doc.publicConfig.paymentLinks,
        supporterCodes: payload.supporterCodes || adminConfig.supporterCodes || []
      }
    };
  }

  async function adminPost(payload) {
    if (adminBackend === "github") return githubAdminPost(payload);
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-password": adminPassword },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Cloud error");
    return data;
  }

  function buildCloudExportDoc() {
    const mergeBy = (arrA, arrB, key = "id") => {
      const map = new Map();
      [...(arrB || []), ...(arrA || [])].forEach((x) => {
        if (!x || !x[key]) return;
        const clean = { ...x };
        delete clean.isCloud;
        delete clean.isBuiltin;
        map.set(x[key], clean);
      });
      return [...map.values()];
    };
    return {
      notes: mergeBy(customNotes, cloudNotes, "id"),
      daily: mergeBy(customDaily, cloudDaily, "id"),
      qas: mergeBy(customQas, cloudQas, "id"),
      plans: mergeBy(customPlans, cloudPlans, "id"),
      articles: mergeBy(customArticles, cloudArticles, "slug"),
      publicConfig,
      updatedAt: new Date().toISOString()
    };
  }

  function renderAdminLists() {
    // 1. Lessons
    const lsBox = byId("adminLessonsList");
    lsBox.innerHTML = "";
    getCombinedNotes().forEach((n) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <strong>${n.isCloud ? "☁️ " : "📱 "}${esc(n.title)}</strong>
            <div style="font-size:0.78rem;color:var(--muted);">${esc(n.ref || n.cat)}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline btn-sm btn-ed">${esc(UI[lang].editBtn)}</button>
            <button type="button" class="btn btn-danger btn-sm btn-del">${esc(UI[lang].deleteBtn)}</button>
          </div>
        </div>
        <p style="font-size:0.86rem;color:var(--ink-soft);margin-top:8px;">${esc(n.joke)}</p>
      `;
      card.querySelector(".btn-ed").addEventListener("click", () => {
        byId("lsEditId").value = n.id;
        byId("lsTitle").value = n.title;
        byId("lsRef").value = n.ref || "";
        byId("lsCat").value = n.cat || "doctrine";
        byId("lsLang").value = "en";
        byId("lsKeywords").value = n.keywords || "";
        byId("lsBody").value = n.joke || "";
        byId("lsMoral").value = n.moral || "";
        byId("btnSaveLesson").textContent = "Update lesson";
        byId("btnCancelLessonEdit").style.display = "inline-flex";
        byId("lessonForm").scrollIntoView({ behavior: "smooth" });
      });
      card.querySelector(".btn-del").addEventListener("click", async () => {
        if (n.isCloud && adminUnlocked) {
          try {
            const data = await adminPost({ action: "delete", kind: "note", id: n.id });
            cloudNotes = (data.notes || []).map((x) => ({ ...x, isCloud: true }));
            renderAll();
          } catch (err) {
            byId("lessonStatus").textContent = err.message;
          }
          return;
        }
        customNotes = customNotes.filter((x) => x.id !== n.id);
        store.set("nybc_custom_notes", customNotes);
        renderAll();
      });
      lsBox.appendChild(card);
    });

    // 2. Daily Reflections (Edit + Delete)
    const daBox = byId("adminDailyList");
    daBox.innerHTML = "";
    getDailyItems().forEach((d) => {
      const card = document.createElement("div");
      card.className = "card";
      const badge = d.isCloud ? "☁️ " : (d.isBuiltin ? "📘 " : "📱 ");
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
          <div><strong>${badge}${esc(d.title)}</strong><div style="font-size:0.78rem;color:var(--muted);">${esc(d.date || "")} ${d.ref ? "· " + esc(d.ref) : ""}</div></div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline btn-sm btn-ed">${esc(UI[lang].editBtn)}</button>
            ${!d.isBuiltin ? `<button type="button" class="btn btn-danger btn-sm btn-del">${esc(UI[lang].deleteBtn)}</button>` : ""}
          </div>
        </div>
        <p style="font-size:0.86rem;color:var(--ink-soft);margin-top:8px;">${esc(d.body)}</p>
      `;
      card.querySelector(".btn-ed").addEventListener("click", () => {
        if (byId("daEditId")) byId("daEditId").value = d.id;
        byId("daDate").value = d.date || todayKey();
        byId("daLang").value = "en";
        byId("daRef").value = d.ref || "";
        byId("daTitle").value = d.title || "";
        byId("daVerse").value = d.verse || "";
        byId("daBody").value = d.body || "";
        byId("daPrompt").value = d.prompt || "";
        byId("btnSaveDaily").textContent = "Update Daily Reflection";
        if (byId("btnCancelDailyEdit")) byId("btnCancelDailyEdit").style.display = "inline-flex";
        byId("dailyAdminForm").scrollIntoView({ behavior: "smooth" });
      });
      const delBtn = card.querySelector(".btn-del");
      if (delBtn) {
        delBtn.addEventListener("click", async () => {
          if (d.isCloud && adminUnlocked) {
            try {
              const data = await adminPost({ action: "delete", kind: "daily", id: d.id });
              cloudDaily = (data.daily || []).map((x) => ({ ...x, isCloud: true }));
              renderAll();
            } catch (err) {
              byId("dailyAdminStatus").textContent = err.message;
            }
            return;
          }
          customDaily = customDaily.filter((x) => x.id !== d.id);
          store.set("nybc_custom_daily", customDaily);
          renderAll();
        });
      }
      daBox.appendChild(card);
    });

    // 3. Q&As (Edit + Delete)
    const qaBox = byId("adminQaList");
    qaBox.innerHTML = "";
    getCombinedQAs().forEach((q) => {
      const card = document.createElement("div");
      card.className = "card";
      const badge = q.isCloud ? "☁️ " : (q.isBuiltin ? "📘 " : "📱 ");
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
          <div><strong>${badge}${esc(q.question)}</strong><div style="font-size:0.78rem;color:var(--muted);">${esc(q.tag)}</div></div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline btn-sm btn-ed">${esc(UI[lang].editBtn)}</button>
            ${!q.isBuiltin ? `<button type="button" class="btn btn-danger btn-sm btn-del">${esc(UI[lang].deleteBtn)}</button>` : ""}
          </div>
        </div>
        <p style="font-size:0.86rem;color:var(--ink-soft);margin-top:8px;">${esc(q.answer)}</p>
      `;
      card.querySelector(".btn-ed").addEventListener("click", () => {
        if (byId("qaEditId")) byId("qaEditId").value = q.id;
        byId("qaTag").value = q.tag || "";
        byId("qaLang").value = "en";
        byId("qaQuestion").value = q.question || "";
        byId("qaAnswer").value = q.answer || "";
        byId("qaMoral").value = q.moral || "";
        byId("btnSaveQa").textContent = "Update Q&A";
        if (byId("btnCancelQaEdit")) byId("btnCancelQaEdit").style.display = "inline-flex";
        byId("qaAdminForm").scrollIntoView({ behavior: "smooth" });
      });
      const delBtn = card.querySelector(".btn-del");
      if (delBtn) {
        delBtn.addEventListener("click", async () => {
          if (q.isCloud && adminUnlocked) {
            try {
              const data = await adminPost({ action: "delete", kind: "qa", id: q.id });
              cloudQas = (data.qas || []).map((x) => ({ ...x, isCloud: true }));
              renderAll();
            } catch (err) {
              byId("qaAdminStatus").textContent = err.message;
            }
            return;
          }
          customQas = customQas.filter((x) => x.id !== q.id);
          store.set("nybc_custom_qas", customQas);
          renderAll();
        });
      }
      qaBox.appendChild(card);
    });

    // 4. Plans (Edit + Delete)
    const plBox = byId("adminPlansList");
    plBox.innerHTML = "";
    getCombinedPlans().forEach((p) => {
      const card = document.createElement("div");
      card.className = "card";
      const badge = p.isCloud ? "☁️ " : (p.isBuiltin ? "📘 " : "📱 ");
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
          <div><strong>${badge}${esc(p.title)}</strong><div style="font-size:0.78rem;color:var(--muted);">${esc(p.badge || "")} · ${(p.days || []).length} day(s)</div></div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline btn-sm btn-ed">${esc(UI[lang].editBtn)}</button>
            ${!p.isBuiltin ? `<button type="button" class="btn btn-danger btn-sm btn-del">${esc(UI[lang].deleteBtn)}</button>` : ""}
          </div>
        </div>
        ${p.subtitle ? `<p style="font-size:0.86rem;color:var(--ink-soft);margin-top:8px;">${esc(p.subtitle)}</p>` : ""}
      `;
      card.querySelector(".btn-ed").addEventListener("click", () => {
        if (byId("plEditId")) byId("plEditId").value = p.id;
        byId("plTitle").value = p.title || "";
        byId("plLang").value = "en";
        byId("plSub").value = p.subtitle || "";
        const days = Array.isArray(p.days) ? p.days : [];
        byId("plDay1").value = days[0]?.body || "";
        byId("plDay2").value = days[1]?.body || "";
        byId("plDay3").value = days[2]?.body || "";
        byId("btnSavePlan").textContent = "Update Study Plan";
        if (byId("btnCancelPlanEdit")) byId("btnCancelPlanEdit").style.display = "inline-flex";
        byId("planAdminForm").scrollIntoView({ behavior: "smooth" });
      });
      const delBtn = card.querySelector(".btn-del");
      if (delBtn) {
        delBtn.addEventListener("click", async () => {
          if (p.isCloud && adminUnlocked) {
            try {
              const data = await adminPost({ action: "delete", kind: "plan", id: p.id });
              cloudPlans = (data.plans || []).map((x) => ({ ...x, isCloud: true }));
              renderAll();
            } catch (err) {
              byId("planAdminStatus").textContent = err.message;
            }
            return;
          }
          customPlans = customPlans.filter((x) => x.id !== p.id);
          store.set("nybc_custom_plans", customPlans);
          renderAll();
        });
      }
      plBox.appendChild(card);
    });

    // 5. Blog Articles & Podcast Scripts (Edit + Delete)
    const arBox = byId("adminArticlesList");
    if (arBox) {
      arBox.innerHTML = "";
      getCombinedArticles().forEach((a) => {
        const card = document.createElement("div");
        card.className = "card";
        const badge = a.isCloud ? "☁️ " : (a.isBuiltin ? "📘 " : "📱 ");
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <strong>${badge}${esc(a.title)}</strong>
              <div style="font-size:0.78rem;color:var(--muted);">/${esc(a.slug)} · ${esc(a.tag || a.cat)}${a.podcastScript?.length ? " · 🎙 Podcast" : ""}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <a class="btn btn-outline btn-sm" href="./blog/article.html?slug=${encodeURIComponent(a.slug)}" target="_blank" rel="noopener noreferrer">Open ↗</a>
              <button type="button" class="btn btn-outline btn-sm btn-ed">${esc(UI[lang].editBtn)}</button>
              ${!a.isBuiltin ? `<button type="button" class="btn btn-danger btn-sm btn-del">${esc(UI[lang].deleteBtn)}</button>` : ""}
            </div>
          </div>
          <p style="font-size:0.86rem;color:var(--ink-soft);margin-top:8px;">${esc(a.dek)}</p>
        `;
        card.querySelector(".btn-ed").addEventListener("click", () => {
          byId("arEditId").value = a.slug;
          byId("arTitle").value = a.title || "";
          byId("arSlug").value = a.slug || "";
          byId("arCat").value = a.cat || "ideas";
          byId("arTag").value = a.tag || "";
          byId("arDate").value = a.date || "";
          byId("arDek").value = a.dek || "";
          byId("arBody").value = (a.paras || []).join("\n\n");
          byId("arPodcastTitle").value = a.podcastTitle || "";
          byId("arPodcast").value = (a.podcastScript || []).join("\n\n");
          byId("arRefs").value = (a.refs || []).map((r) => Array.isArray(r) ? `${r[0]} | ${r[1]}` : "").filter(Boolean).join("\n");
          byId("btnSaveArticle").textContent = "Update Article";
          byId("btnCancelArticleEdit").style.display = "inline-flex";
          byId("articleAdminForm").scrollIntoView({ behavior: "smooth" });
        });
        const delBtn = card.querySelector(".btn-del");
        if (delBtn) {
          delBtn.addEventListener("click", async () => {
            if (a.isCloud && adminUnlocked) {
              try {
                const data = await adminPost({ action: "delete", kind: "article", id: a.slug, slug: a.slug });
                cloudArticles = (data.articles || []).map((x) => ({ ...x, isCloud: true }));
                renderAll();
              } catch (err) {
                byId("articleAdminStatus").textContent = err.message;
              }
              return;
            }
            customArticles = customArticles.filter((x) => x.slug !== a.slug);
            store.set("nybc_custom_articles", customArticles);
            renderAll();
          });
        }
        arBox.appendChild(card);
      });
    }
  }

  /* ==================== NAVIGATION & LANGUAGE ==================== */
  function switchTab(tabName) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = byId(`view-${tabName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll("[data-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabName);
    });

    if (tabName === "explore") {
      renderLibrary();
      renderQAs();
      renderTrivia();
      renderJournal();
    }
    if (tabName === "admin") renderAdminLists();
  }

  function applyLanguage(newLang) {
    lang = UI[newLang] ? newLang : "ro";
    store.set("nybc_lang", lang);
    document.documentElement.lang = lang;
    const t = UI[lang];

    const pairs = [
      ["sideBrandSub", t.brandSub],
      ["sideNavToday", t.navToday],
      ["sideNavChat", t.navChat],
      ["sideNavExplore", t.navExplore],
      ["sideNavSupporter", t.navSupporter],
      ["sideNavAdmin", t.navAdmin],
      ["mobNavToday", t.navToday],
      ["mobNavExplore", t.navExplore],
      ["sideMiniDesc", t.supporterMiniDesc],
      ["sideMiniBtn", t.supporterMiniBtn],
      ["todayGreeting", t.greetingMorning],
      ["todayHeroSub", t.todayHeroSub],
      ["streakTitle", t.streakTitle],
      ["progressLabel", t.progressLabel],
      ["stepReadLbl", t.stepRead],
      ["stepJournalLbl", t.stepJournal],
      ["stepChatLbl", t.stepChat],
      ["btnDailyDiscuss", t.discussBtn],
      ["btnShareDaily", t.shareBtn],
      ["lensesTitle", t.lensesTitle],
      ["lensesSub", t.lensesSub],
      ["plansTitle", t.plansTitle],
      ["plansSub", t.plansSub],
      ["exploreTitle", t.exploreTitle],
      ["exploreSub", t.exploreSub],
      ["subtabLessons", t.subtabLessons],
      ["subtabQA", t.subtabQA],
      ["subtabTrivia", t.subtabTrivia],
      ["subtabJournal", t.subtabJournal],
      ["fltAll", t.fltAll],
      ["fltOt", t.fltOt],
      ["fltNt", t.fltNt],
      ["fltDoc", t.fltDoc],
      ["fltLife", t.fltLife],
      ["fltCloud", t.fltCloud],
      ["journalTitle", t.journalTitle],
      ["journalSub", t.journalSub],
      ["journalSaveBtn", t.journalSaveBtn],
      ["supporterTitle", t.supporterTitle],
      ["supporterSub", t.supporterSub],
      ["adminTitle", t.adminTitle],
      ["adminSub", t.adminSub],
      ["inAppBannerText", t.inAppWarn],
      ["mobBrandSub", t.mobBrandSub],
      ["mobNavChat", t.mobNavChat],
      ["mobNavSupporter", t.mobNavSupporter],
      ["mobNavAdmin", t.mobNavAdmin],
      ["installTitle", t.installTitle],
      ["installDesc", t.installDesc],
      ["btnInstallPwa", t.btnInstallPwa],
      ["localSetTitle", t.localSetTitle],
      ["asubLesson", t.asubLesson],
      ["asubDaily", t.asubDaily],
      ["asubQa", t.asubQa],
      ["asubPlan", t.asubPlan],
      ["asubConfig", t.asubConfig],
      ["admLessonTitle", t.admLessonTitle],
      ["admDailyTitle", t.admDailyTitle],
      ["admQaTitle", t.admQaTitle],
      ["admPlanTitle", t.admPlanTitle],
      ["admConfigTitle", t.admConfigTitle],
      ["admConfigDesc", t.admConfigDesc],
      ["btnSaveLesson", t.btnSaveLesson],
      ["btnSaveDaily", t.btnSaveDaily],
      ["btnSaveQa", t.btnSaveQa],
      ["btnSavePlan", t.btnSavePlan],
      ["btnSaveConfig", t.btnSaveConfig],
      ["btnExportJson", t.btnExportJson],
      ["moodHeading", t.moodHeading],
      ["moodSub", t.moodSub],
      ["breathTitle", t.breathTitle],
      ["breathSub", t.breathSub],
      ["btnDailyPng", t.cardPngBtn],
      ["subtabVerses", t.subtabVerses],
      ["versesTitle", t.versesTitle],
      ["versesSub", t.versesSub],
      ["switchTitle", t.switchTitle],
      ["switchSaveText", t.switchSaveText],
      ["humanBannerTitle", t.humanBannerTitle],
      ["humanBannerDesc", t.humanBannerDesc],
      ["humanBannerBtn", t.humanBannerBtn],
      ["humanWriteBtn", t.humanWriteBtn],
      ["contactCardEyebrow", t.contactCardEyebrow],
      ["contactCardTitle", t.contactCardTitle],
      ["contactCardSub", t.contactCardSub],
      ["contactLblName", t.contactLblName],
      ["contactLblEmail", t.contactLblEmail],
      ["contactLblTopic", t.contactLblTopic],
      ["contactLblMsg", t.contactLblMsg],
      ["contactOptOneOnOne", t.contactOptOneOnOne],
      ["contactOptFeedback", t.contactOptFeedback],
      ["btnDirectContactSubmit", t.contactBtnSend]
    ];

    pairs.forEach(([id, val]) => {
      const el = byId(id);
      if (el && val !== undefined) el.textContent = val;
    });

    if (byId("installIos")) byId("installIos").innerHTML = t.installIos;
    if (byId("installAndroid")) byId("installAndroid").innerHTML = t.installAndroid;

    if (byId("libSearch")) byId("libSearch").placeholder = t.searchPh;
    byId("journalInput").placeholder = t.journalPh;
    if (byId("directContactName")) byId("directContactName").placeholder = t.contactPhName || "";
    if (byId("directContactEmail")) byId("directContactEmail").placeholder = t.contactPhEmail || "";
    if (byId("directContactMessage")) byId("directContactMessage").placeholder = t.contactPhMsg || "";

    const u = ex();
    if (byId("subtabCharacters")) byId("subtabCharacters").textContent = u.subtabCharacters;
    if (byId("btnToggleVerseForm")) byId("btnToggleVerseForm").textContent = u.addVerseBtn;
    if (byId("cvRef")) byId("cvRef").placeholder = u.vRefPh;
    if (byId("cvText")) byId("cvText").placeholder = u.vTextPh;
    if (byId("cvNote")) byId("cvNote").placeholder = u.vNotePh;
    if (byId("cvSaveBtn") && !byId("cvEditId")?.value) byId("cvSaveBtn").textContent = u.vSave;
    if (byId("cvCancelBtn")) byId("cvCancelBtn").textContent = u.jCancel;
    if (byId("charSearch")) byId("charSearch").placeholder = u.charSearchPh;
    if (byId("btnToggleCharForm")) byId("btnToggleCharForm").textContent = u.addCharBtn;
    if (byId("ccName")) byId("ccName").placeholder = u.cNamePh;
    if (byId("ccRole")) byId("ccRole").placeholder = u.cRolePh;
    if (byId("ccSummary")) byId("ccSummary").placeholder = u.cSummaryPh;
    if (byId("ccRef")) byId("ccRef").placeholder = u.cRefPh;
    if (byId("ccSaveBtn") && !byId("ccEditId")?.value) byId("ccSaveBtn").textContent = u.cSave;
    if (byId("ccCancelBtn")) byId("ccCancelBtn").textContent = u.jCancel;
    if (byId("btnBackupExport")) byId("btnBackupExport").textContent = u.backupExport;
    if (byId("btnBackupImport")) byId("btnBackupImport").textContent = u.backupImport;

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    renderAll();
  }

  function renderAll() {
    renderTodayProgress();
    renderDailyCard();
    renderMoods();
    renderLenses();
    renderStudyPlans();
    renderLibrary();
    renderVerses();
    renderQAs();
    renderTrivia();
    renderCharacters();
    renderJournal();
    renderAdminLists();
    updateAdminUI();
    updateSupporterUI();
    applyTheme(darkMode);
    if (!breathTimer && byId("btnBreathToggle")) byId("btnBreathToggle").textContent = UI[lang].breathStart;
  }

  /* ==================== EVENT BINDINGS ==================== */
  document.querySelectorAll("[data-tab]").forEach((b) => {
    b.addEventListener("click", () => switchTab(b.dataset.tab));
  });
  document.querySelectorAll("[data-jump]").forEach((b) => {
    b.addEventListener("click", () => switchTab(b.dataset.jump));
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => {
      const next = b.dataset.lang;
      applyLanguage(next);
    });
  });

  // Today steps & daily actions
  byId("stepPillRead")?.addEventListener("click", () => {
    markDailyStep("read");
    const vc = byId("dailyVerseCard");
    if (vc && vc.offsetParent !== null) vc.scrollIntoView({ behavior: "smooth" });
  });
  byId("stepPillJournal")?.addEventListener("click", () => {
    markDailyStep("journal");
    switchTab("chat");
  });
  byId("stepPillChat")?.addEventListener("click", () => switchTab("chat"));

  byId("btnNextDaily").addEventListener("click", () => {
    dailyIdx += 1;
    renderDailyCard();
  });
  byId("btnMarkDailyRead").addEventListener("click", () => markDailyStep("read"));
  byId("btnListenDaily").addEventListener("click", () => {
    const items = getDailyItems();
    const item = items[dailyIdx % items.length];
    if (item) speakText(`${item.title}. ${item.verse || ""} ${item.body}`);
  });
  byId("btnDailyDiscuss").addEventListener("click", () => {
    const p = byId("btnDailyDiscuss").dataset.prompt || byId("dailyVerseTitle").textContent;
    switchTab("chat");
    sendQuestion(p);
  });
  byId("btnShareDaily").addEventListener("click", async () => {
    const txt = `${byId("dailyVerseTitle").textContent}\n${byId("dailyVerseQuote").textContent}\n${byId("dailyVerseBody").textContent}\n("LET'S TALK ABOUT THE SOUL" · Constantin Ziegler)`;
    try {
      await navigator.clipboard.writeText(txt);
      byId("btnShareDaily").textContent = UI[lang].copiedBtn;
      setTimeout(() => (byId("btnShareDaily").textContent = UI[lang].shareBtn), 1400);
    } catch (_) {}
  });
  byId("btnDailyPng").addEventListener("click", () => {
    const items = getDailyItems();
    const item = items[dailyIdx % items.length];
    if (!item) return;
    downloadStoryCardPng(item.ref, item.title, item.verse, item.body);
    byId("dailyPngStatus").textContent = UI[lang].cardPngSaved;
    setTimeout(() => (byId("dailyPngStatus").textContent = ""), 3000);
  });
  byId("btnBreathToggle").addEventListener("click", toggleBreath);
  byId("btnThemeToggle").addEventListener("click", () => applyTheme(!darkMode));
  byId("btnMobTheme").addEventListener("click", () => applyTheme(!darkMode));
  if (byId("verseSearch")) byId("verseSearch").addEventListener("input", renderVerses);
  byId("btnCloseModal").addEventListener("click", () => byId("planModal").classList.remove("open"));
  byId("planModal").addEventListener("click", (e) => {
    if (e.target === byId("planModal")) byId("planModal").classList.remove("open");
  });

  // Chat controls
  document.querySelectorAll(".tone-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.tone === settings.humor);
    p.addEventListener("click", () => {
      settings.humor = p.dataset.tone;
      store.set("nybc_settings", settings);
      document.querySelectorAll(".tone-pill").forEach((x) => x.classList.toggle("active", x.dataset.tone === settings.humor));
    });
  });

  // Explore subtabs & filters
  function activateExploreSubtab(name) {
    document.querySelectorAll("#exploreSubtabs .subtab-btn").forEach((b) => b.classList.toggle("active", b.dataset.sub === name));
    ["lessons", "verses", "qa", "trivia", "characters", "journal"].forEach((s) => {
      const el = byId(`exp-${s}`);
      if (el) el.style.display = s === name ? "flex" : "none";
    });
  }
  document.querySelectorAll("#exploreSubtabs .subtab-btn").forEach((b) => {
    b.addEventListener("click", () => activateExploreSubtab(b.dataset.sub));
  });
  byId("libSearch")?.addEventListener("input", renderLibrary);
  document.querySelectorAll("#libFilters .filter-pill").forEach((p) => {
    p.addEventListener("click", () => {
      document.querySelectorAll("#libFilters .filter-pill").forEach((x) => x.classList.remove("active"));
      p.classList.add("active");
      libFilter = p.dataset.cat;
      renderLibrary();
    });
  });

  // Custom verses CRUD
  if (byId("btnToggleVerseForm")) {
    byId("btnToggleVerseForm").addEventListener("click", () => {
      const f = byId("customVerseForm");
      if (!f) return;
      const open = f.style.display !== "block";
      f.style.display = open ? "block" : "none";
      if (!open) {
        byId("cvEditId").value = "";
        f.reset();
        byId("cvSaveBtn").textContent = ex().vSave;
      } else {
        byId("cvRef").focus();
      }
    });
  }
  if (byId("cvCancelBtn")) {
    byId("cvCancelBtn").addEventListener("click", () => {
      const f = byId("customVerseForm");
      if (!f) return;
      f.style.display = "none";
      byId("cvEditId").value = "";
      f.reset();
      byId("cvSaveBtn").textContent = ex().vSave;
    });
  }
  if (byId("customVerseForm")) {
    byId("customVerseForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const ref = byId("cvRef").value.trim();
      const text = byId("cvText").value.trim();
      const note = byId("cvNote").value.trim();
      if (!ref || !text) return;
      const editId = byId("cvEditId").value;
      if (editId) {
        const v = customVerses.find((x) => String(x.id) === editId);
        if (v) { v.ref = ref; v.text = text; v.note = note; }
      } else {
        customVerses.unshift({ id: "cv-" + Date.now(), ts: Date.now(), ref, text, note });
      }
      store.set("nybc_custom_verses", customVerses);
      byId("cvEditId").value = "";
      byId("customVerseForm").reset();
      byId("customVerseForm").style.display = "none";
      byId("cvSaveBtn").textContent = ex().vSave;
      renderVerses();
    });
  }

  // Custom characters CRUD
  if (byId("charSearch")) byId("charSearch").addEventListener("input", renderCharacters);
  if (byId("btnToggleCharForm")) {
    byId("btnToggleCharForm").addEventListener("click", () => {
      const f = byId("customCharForm");
      if (!f) return;
      const open = f.style.display !== "block";
      f.style.display = open ? "block" : "none";
      if (!open) {
        byId("ccEditId").value = "";
        f.reset();
        byId("ccSaveBtn").textContent = ex().cSave;
      } else {
        byId("ccName").focus();
      }
    });
  }
  if (byId("ccCancelBtn")) {
    byId("ccCancelBtn").addEventListener("click", () => {
      const f = byId("customCharForm");
      if (!f) return;
      f.style.display = "none";
      byId("ccEditId").value = "";
      f.reset();
      byId("ccSaveBtn").textContent = ex().cSave;
    });
  }
  if (byId("customCharForm")) {
    byId("customCharForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = byId("ccName").value.trim();
      if (!name) return;
      const role = byId("ccRole").value.trim();
      const summary = byId("ccSummary").value.trim();
      const ref = byId("ccRef").value.trim();
      const editId = byId("ccEditId").value;
      if (editId) {
        const c = customCharacters.find((x) => String(x.id) === editId);
        if (c) { c.name = name; c.role = role; c.summary = summary; c.ref = ref; }
      } else {
        customCharacters.unshift({ id: "cc-" + Date.now(), ts: Date.now(), name, role, summary, ref });
      }
      store.set("nybc_custom_characters", customCharacters);
      byId("ccEditId").value = "";
      byId("customCharForm").reset();
      byId("customCharForm").style.display = "none";
      byId("ccSaveBtn").textContent = ex().cSave;
      renderCharacters();
    });
  }

  // Journal form & search
  if (byId("journalSearch")) byId("journalSearch").addEventListener("input", renderJournal);
  if (byId("journalCancelBtn")) {
    byId("journalCancelBtn").addEventListener("click", () => {
      editingJournalId = null;
      if (byId("journalTitleInput")) byId("journalTitleInput").value = "";
      byId("journalInput").value = "";
      renderJournal();
    });
  }
  byId("journalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = byId("journalInput").value.trim();
    const title = (byId("journalTitleInput")?.value || "").trim();
    if (!text) return;
    if (editingJournalId) {
      const entry = journalEntries.find((x) => x.id === editingJournalId);
      if (entry) { entry.title = title; entry.cat = journalCat; entry.text = text; }
      editingJournalId = null;
    } else {
      journalEntries.unshift({ id: "j-" + Date.now(), date: todayKey(), title, cat: journalCat, text });
    }
    store.set("nybc_journal", journalEntries);
    if (byId("journalTitleInput")) byId("journalTitleInput").value = "";
    byId("journalInput").value = "";
    markDailyStep("journal");
    renderJournal();
  });

  // JSON Backup Export & Import (journal, custom verses, custom characters, chat)
  if (byId("btnBackupExport")) {
    byId("btnBackupExport").addEventListener("click", () => {
      const payload = {
        version: 2,
        exportedAt: new Date().toISOString(),
        journal: journalEntries,
        customVerses,
        customCharacters
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = Object.assign(document.createElement("a"), { href: url, download: `not-your-bible-chat-backup-${todayKey()}.json` });
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      if (byId("settingsStatus")) byId("settingsStatus").textContent = ex().backupExported;
    });
  }
  if (byId("btnBackupImport") && byId("backupFileInput")) {
    byId("btnBackupImport").addEventListener("click", () => byId("backupFileInput").click());
    byId("backupFileInput").addEventListener("change", async (e) => {
      const f = e.target.files?.[0];
      e.target.value = "";
      if (!f) return;
      try {
        const parsed = JSON.parse(await f.text());
        if (!parsed || typeof parsed !== "object") throw new Error("bad");
        if (Array.isArray(parsed.journal)) {
          const map = new Map(journalEntries.map((n) => [String(n.id), n]));
          parsed.journal.forEach((n) => {
            if (n && typeof n.text === "string" && n.text.trim()) {
              map.set(String(n.id || Date.now()), {
                id: n.id || "j-" + Date.now(),
                date: n.date || todayKey(),
                title: typeof n.title === "string" ? n.title.slice(0, 120) : "",
                cat: ["journal", "prayer", "chat"].includes(n.cat) ? n.cat : "journal",
                text: n.text.slice(0, 4000)
              });
            }
          });
          journalEntries = [...map.values()];
          store.set("nybc_journal", journalEntries);
        }
        if (Array.isArray(parsed.customVerses)) {
          const map = new Map(customVerses.map((v) => [String(v.id), v]));
          parsed.customVerses.forEach((v) => {
            if (v && typeof v.ref === "string" && typeof v.text === "string") {
              map.set(String(v.id || Date.now()), { id: v.id || "cv-" + Date.now(), ts: v.ts || Date.now(), ref: v.ref.slice(0, 80), text: v.text.slice(0, 1000), note: (v.note || "").slice(0, 500) });
            }
          });
          customVerses = [...map.values()];
          store.set("nybc_custom_verses", customVerses);
        }
        if (Array.isArray(parsed.customCharacters)) {
          const map = new Map(customCharacters.map((c) => [String(c.id), c]));
          parsed.customCharacters.forEach((c) => {
            if (c && typeof c.name === "string" && c.name.trim()) {
              map.set(String(c.id || Date.now()), { id: c.id || "cc-" + Date.now(), ts: c.ts || Date.now(), name: c.name.slice(0, 80), role: (c.role || "").slice(0, 120), summary: (c.summary || "").slice(0, 800), ref: (c.ref || "").slice(0, 120) });
            }
          });
          customCharacters = [...map.values()];
          store.set("nybc_custom_characters", customCharacters);
        }
        renderAll();
        if (byId("settingsStatus")) byId("settingsStatus").textContent = ex().backupRestored;
      } catch (_) {
        if (byId("settingsStatus")) byId("settingsStatus").textContent = ex().backupInvalid;
      }
    });
  }

  if (byId("btnResetAllData")) {
    byId("btnResetAllData").addEventListener("click", () => {
      const msg =
        lang === "en"
          ? "Delete all local data (chat history, private journal, streak, and settings) from this device?"
          : lang === "de"
          ? "Alle lokalen Daten (Chatverlauf, Tagebuch, Streak und Einstellungen) von diesem Gerät löschen?"
          : "Delete all local data (chat history, private journal, streak and settings) from this device?";
      if (!confirm(msg)) return;
      [
        "nybc_chat",
        "nybc_journal",
        "nybc_custom_verses",
        "nybc_custom_characters",
        "nybc_streak",
        "nybc_daily_steps",
        "nybc_settings",
        "nybc_custom_notes",
        "nybc_ai_usage",
        "nybc_supporter",
        "nybc_admin_pass"
      ].forEach((k) => {
        try {
          localStorage.removeItem(k);
        } catch (_) {}
      });
      location.reload();
    });
  }

  // Admin subtabs & forms
  document.querySelectorAll("#adminSubtabs .subtab-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#adminSubtabs .subtab-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      ["lesson", "daily", "qa", "plan", "article", "config"].forEach((s) => {
        const panel = byId(`adm-${s}`);
        if (panel) panel.style.display = s === b.dataset.asub ? "flex" : "none";
      });
    });
  });

  if (byId("btnDownloadCloudJson")) {
    byId("btnDownloadCloudJson").addEventListener("click", () => {
      const doc = buildCloudExportDoc();
      const blob = new Blob([JSON.stringify(doc, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = Object.assign(document.createElement("a"), { href: url, download: "cloud-content.json" });
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      if (byId("adminStatus")) {
        byId("adminStatus").className = "status-note";
        byId("adminStatus").textContent = "✓ Downloaded cloud-content.json — upload or paste into www/cloud-content.json on GitHub.";
      }
    });
  }

  byId("adminLoginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const pass = byId("adminPasswordInput").value.trim();
    byId("adminPasswordInput").value = "";
    await verifyAdminPass(pass, false);
    renderAdminLists();
  });

  byId("btnAdminLogout").addEventListener("click", () => {
    adminUnlocked = false;
    adminPassword = "";
    store.set("nybc_admin_pass", "");
    updateAdminUI();
    updateSupporterUI();
    byId("adminStatus").textContent = "Signed out of Admin Cloud.";
  });

  byId("btnCancelLessonEdit").addEventListener("click", () => {
    byId("lessonForm").reset();
    byId("lsEditId").value = "";
    byId("btnSaveLesson").textContent = "Publish lesson";
    byId("btnCancelLessonEdit").style.display = "none";
  });

  byId("lessonForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = byId("lsEditId").value.trim();
    const payload = {
      kind: "note",
      action: editId ? "edit" : "add",
      id: editId || undefined,
      title: byId("lsTitle").value.trim(),
      ref: byId("lsRef").value.trim(),
      cat: byId("lsCat").value,
      lang: "en",
      keywords: byId("lsKeywords").value.trim(),
      joke: byId("lsBody").value.trim(),
      moral: byId("lsMoral").value.trim()
    };
    if (!payload.title || !payload.joke) return;

    if (adminUnlocked && adminPassword) {
      try {
        const data = await adminPost(payload);
        cloudNotes = (data.notes || []).map((x) => ({ ...x, isCloud: true }));
        byId("lessonForm").reset();
        byId("lsEditId").value = "";
        byId("btnSaveLesson").textContent = "Publish lesson";
        byId("btnCancelLessonEdit").style.display = "none";
        byId("lessonStatus").className = "status-note";
        byId("lessonStatus").textContent = "☁️ Published live to GitHub / Cloud!";
        renderAll();
      } catch (err) {
        byId("lessonStatus").className = "status-note error";
        byId("lessonStatus").textContent = err.message;
      }
      return;
    }

    if (editId) {
      const idx = customNotes.findIndex((n) => n.id === editId);
      if (idx >= 0) customNotes[idx] = { ...customNotes[idx], ...payload, id: editId };
      else customNotes.unshift({ ...payload, id: editId });
    } else {
      customNotes.unshift({ id: "local-" + Date.now(), ...payload });
    }
    store.set("nybc_custom_notes", customNotes);
    byId("lessonForm").reset();
    byId("lsEditId").value = "";
    byId("btnSaveLesson").textContent = "Publish lesson";
    byId("btnCancelLessonEdit").style.display = "none";
    byId("lessonStatus").textContent = "📱 Saved locally for preview. Unlock Admin above or click Download cloud-content.json to publish.";
    renderAll();
  });

  if (byId("btnCancelDailyEdit")) {
    byId("btnCancelDailyEdit").addEventListener("click", () => {
      byId("dailyAdminForm").reset();
      byId("daDate").value = todayKey();
      if (byId("daEditId")) byId("daEditId").value = "";
      byId("btnSaveDaily").textContent = "Publish Daily Reflection";
      byId("btnCancelDailyEdit").style.display = "none";
    });
  }

  byId("dailyAdminForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = byId("dailyAdminStatus");
    const editId = (byId("daEditId")?.value || "").trim();
    const payload = {
      kind: "daily",
      action: editId ? "edit" : "add",
      id: editId || undefined,
      date: byId("daDate").value || todayKey(),
      lang: "en",
      ref: byId("daRef").value.trim(),
      title: byId("daTitle").value.trim(),
      verse: byId("daVerse").value.trim(),
      body: byId("daBody").value.trim(),
      prompt: byId("daPrompt").value.trim()
    };
    if (!payload.title || !payload.body) return;

    if (adminUnlocked && adminPassword) {
      try {
        const data = await adminPost(payload);
        cloudDaily = (data.daily || []).map((x) => ({ ...x, isCloud: true }));
        byId("dailyAdminForm").reset();
        byId("daDate").value = todayKey();
        if (byId("daEditId")) byId("daEditId").value = "";
        byId("btnSaveDaily").textContent = "Publish Daily Reflection";
        if (byId("btnCancelDailyEdit")) byId("btnCancelDailyEdit").style.display = "none";
        dailyIdx = 0;
        st.className = "status-note";
        st.textContent = editId ? "☁️ Daily Reflection updated live!" : "☁️ Daily Reflection published live!";
        renderAll();
      } catch (err) {
        st.className = "status-note error";
        st.textContent = err.message;
      }
      return;
    }

    const localId = editId || ("daily-" + Date.now());
    const idx = customDaily.findIndex((d) => d.id === localId);
    if (idx >= 0) customDaily[idx] = { ...customDaily[idx], ...payload, id: localId };
    else customDaily.unshift({ ...payload, id: localId });
    store.set("nybc_custom_daily", customDaily);
    byId("dailyAdminForm").reset();
    byId("daDate").value = todayKey();
    if (byId("daEditId")) byId("daEditId").value = "";
    byId("btnSaveDaily").textContent = "Publish Daily Reflection";
    if (byId("btnCancelDailyEdit")) byId("btnCancelDailyEdit").style.display = "none";
    dailyIdx = 0;
    st.className = "status-note";
    st.textContent = "📱 Saved locally for preview. Unlock Admin above or click Download cloud-content.json to publish.";
    renderAll();
  });

  if (byId("btnCancelQaEdit")) {
    byId("btnCancelQaEdit").addEventListener("click", () => {
      byId("qaAdminForm").reset();
      if (byId("qaEditId")) byId("qaEditId").value = "";
      byId("btnSaveQa").textContent = "Publish Q&A";
      byId("btnCancelQaEdit").style.display = "none";
    });
  }

  byId("qaAdminForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = byId("qaAdminStatus");
    const editId = (byId("qaEditId")?.value || "").trim();
    const payload = {
      kind: "qa",
      action: editId ? "edit" : "add",
      id: editId || undefined,
      tag: byId("qaTag").value.trim() || "Honest Faith",
      lang: "en",
      question: byId("qaQuestion").value.trim(),
      answer: byId("qaAnswer").value.trim(),
      moral: byId("qaMoral").value.trim()
    };
    if (!payload.question || !payload.answer) return;

    if (adminUnlocked && adminPassword) {
      try {
        const data = await adminPost(payload);
        cloudQas = (data.qas || []).map((x) => ({ ...x, isCloud: true }));
        byId("qaAdminForm").reset();
        if (byId("qaEditId")) byId("qaEditId").value = "";
        byId("btnSaveQa").textContent = "Publish Q&A";
        if (byId("btnCancelQaEdit")) byId("btnCancelQaEdit").style.display = "none";
        st.className = "status-note";
        st.textContent = editId ? "☁️ Q&A updated live!" : "☁️ Q&A published live!";
        renderAll();
      } catch (err) {
        st.className = "status-note error";
        st.textContent = err.message;
      }
      return;
    }

    const localId = editId || ("qa-" + Date.now());
    const idx = customQas.findIndex((q) => q.id === localId);
    if (idx >= 0) customQas[idx] = { ...customQas[idx], ...payload, id: localId };
    else customQas.unshift({ askedCount: 50, ...payload, id: localId });
    store.set("nybc_custom_qas", customQas);
    byId("qaAdminForm").reset();
    if (byId("qaEditId")) byId("qaEditId").value = "";
    byId("btnSaveQa").textContent = "Publish Q&A";
    if (byId("btnCancelQaEdit")) byId("btnCancelQaEdit").style.display = "none";
    st.className = "status-note";
    st.textContent = "📱 Saved locally for preview. Unlock Admin above or click Download cloud-content.json to publish.";
    renderAll();
  });

  if (byId("btnCancelPlanEdit")) {
    byId("btnCancelPlanEdit").addEventListener("click", () => {
      byId("planAdminForm").reset();
      if (byId("plEditId")) byId("plEditId").value = "";
      byId("btnSavePlan").textContent = "Publish Study Plan";
      byId("btnCancelPlanEdit").style.display = "none";
    });
  }

  byId("planAdminForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = byId("planAdminStatus");
    const editId = (byId("plEditId")?.value || "").trim();
    const days = [byId("plDay1").value.trim(), byId("plDay2").value.trim(), byId("plDay3").value.trim()]
      .filter(Boolean)
      .map((body, idx) => ({ day: idx + 1, title: `Day ${idx + 1}`, ref: "", body, prompt: "" }));
    const payload = {
      kind: "plan",
      action: editId ? "edit" : "add",
      id: editId || undefined,
      title: byId("plTitle").value.trim(),
      subtitle: byId("plSub").value.trim(),
      lang: "en",
      badge: `${days.length} Days`,
      days
    };
    if (!payload.title || !days.length) return;

    if (adminUnlocked && adminPassword) {
      try {
        const data = await adminPost(payload);
        cloudPlans = (data.plans || []).map((x) => ({ ...x, isCloud: true }));
        byId("planAdminForm").reset();
        if (byId("plEditId")) byId("plEditId").value = "";
        byId("btnSavePlan").textContent = "Publish Study Plan";
        if (byId("btnCancelPlanEdit")) byId("btnCancelPlanEdit").style.display = "none";
        st.className = "status-note";
        st.textContent = editId ? "☁️ Study Plan updated live!" : "☁️ Study Plan published live!";
        renderAll();
      } catch (err) {
        st.className = "status-note error";
        st.textContent = err.message;
      }
      return;
    }

    const localId = editId || ("plan-" + Date.now());
    const idx = customPlans.findIndex((p) => p.id === localId);
    if (idx >= 0) customPlans[idx] = { ...customPlans[idx], ...payload, id: localId };
    else customPlans.unshift({ ...payload, id: localId });
    store.set("nybc_custom_plans", customPlans);
    byId("planAdminForm").reset();
    if (byId("plEditId")) byId("plEditId").value = "";
    byId("btnSavePlan").textContent = "Publish Study Plan";
    if (byId("btnCancelPlanEdit")) byId("btnCancelPlanEdit").style.display = "none";
    st.className = "status-note";
    st.textContent = "📱 Saved locally for preview. Unlock Admin above or click Download cloud-content.json to publish.";
    renderAll();
  });

  if (byId("btnCancelArticleEdit")) {
    byId("btnCancelArticleEdit").addEventListener("click", () => {
      byId("articleAdminForm").reset();
      byId("arEditId").value = "";
      byId("btnSaveArticle").textContent = "Publish Article";
      byId("btnCancelArticleEdit").style.display = "none";
    });
  }

  if (byId("articleAdminForm")) {
    byId("articleAdminForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const st = byId("articleAdminStatus");
      const editSlug = (byId("arEditId")?.value || "").trim();
      const title = byId("arTitle").value.trim();
      const rawSlug = (byId("arSlug").value.trim() || editSlug || title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 80) || ("article-" + Date.now());
      const paras = byId("arBody").value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
      const podcastScript = byId("arPodcast").value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
      const refs = byId("arRefs").value
        .split("\n")
        .map((line) => line.split("|").map((s) => s.trim()))
        .filter((parts) => parts.length >= 2 && parts[0] && /^https?:\/\//i.test(parts[1]))
        .map(([label, url]) => [label, url]);
      const payload = {
        kind: "article",
        action: editSlug ? "edit" : "add",
        id: rawSlug,
        slug: rawSlug,
        cat: byId("arCat").value || "ideas",
        tag: byId("arTag").value.trim() || "Ideas & reflections",
        date: byId("arDate").value.trim() || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        title,
        dek: byId("arDek").value.trim(),
        paras,
        refs,
        podcastTitle: byId("arPodcastTitle").value.trim(),
        podcastScript
      };
      if (!payload.title || !payload.paras.length) return;

      if (adminUnlocked && adminPassword) {
        try {
          const data = await adminPost(payload);
          cloudArticles = (data.articles || []).map((x) => ({ ...x, isCloud: true }));
          byId("articleAdminForm").reset();
          byId("arEditId").value = "";
          byId("btnSaveArticle").textContent = "Publish Article";
          byId("btnCancelArticleEdit").style.display = "none";
          st.className = "status-note";
          st.textContent = editSlug ? "☁️ Article updated live!" : "☁️ Article published live to Blog & Landing!";
          renderAll();
        } catch (err) {
          st.className = "status-note error";
          st.textContent = err.message;
        }
        return;
      }

      const idx = customArticles.findIndex((a) => a.slug === rawSlug);
      if (idx >= 0) customArticles[idx] = { ...customArticles[idx], ...payload };
      else customArticles.unshift(payload);
      store.set("nybc_custom_articles", customArticles);
      byId("articleAdminForm").reset();
      byId("arEditId").value = "";
      byId("btnSaveArticle").textContent = "Publish Article";
      byId("btnCancelArticleEdit").style.display = "none";
      st.className = "status-note";
      st.textContent = "📱 Saved locally for preview. Unlock Admin above or click Download cloud-content.json to publish.";
      renderAll();
    });
  }

  byId("configAdminForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = byId("configAdminStatus");
    if (!adminUnlocked) {
      st.className = "status-note error";
      st.textContent = "Unlock Admin above first.";
      return;
    }
    const codes = byId("cfgCodes")
      .value.split(",")
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean);
    try {
      const data = await adminPost({
        action: "save_config",
        apiBaseUrl: byId("cfgApiBase") ? byId("cfgApiBase").value.trim() : "",
        aiInstructions: byId("cfgAi") ? byId("cfgAi").value.trim() : "",
        paymentLinks: {
          ronUrl: byId("cfgLinkRon") ? byId("cfgLinkRon").value.trim() : "",
          eurUrl: byId("cfgLinkEur") ? byId("cfgLinkEur").value.trim() : "",
          usdUrl: byId("cfgLinkUsd") ? byId("cfgLinkUsd").value.trim() : ""
        },
        supporterCodes: codes
      });
      adminConfig = data.adminConfig || adminConfig;
      if (byId("cfgApiBase")) adminConfig.apiBaseUrl = byId("cfgApiBase").value.trim();
      st.className = "status-note";
      st.textContent = "☁️ Configuration saved to Cloud!";
    } catch (err) {
      st.className = "status-note error";
      st.textContent = err.message;
    }
  });

  byId("btnExportJson").addEventListener("click", async () => {
    const json = JSON.stringify(buildCloudExportDoc(), null, 2);
    try {
      await navigator.clipboard.writeText(json);
      byId("lessonStatus").textContent = "✓ cloud-content.json copied to clipboard!";
    } catch (_) {}
  });

  // PWA & Mobile Viewport
  const ua = navigator.userAgent || "";
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (/FBAN|FBAV|Instagram|TikTok|Snapchat/i.test(ua) && !isStandalone) byId("inAppBanner").hidden = false;
  byId("btnCloseInApp").addEventListener("click", () => (byId("inAppBanner").hidden = true));

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });
  byId("btnInstallPwa").addEventListener("click", async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt = null;
      return;
    }
    byId("installStatus").textContent = /iPhone|iPad/i.test(ua)
      ? "On iPhone (Safari): tap Share (↑) → Add to Home Screen."
      : "On Android (Chrome): tap menu ⋮ → Install app.";
  });

  const layoutEl = byId("appLayout");
  function syncViewport() {
    if (window.innerWidth > 960) {
      document.documentElement.style.removeProperty("--app-h");
      layoutEl.classList.remove("kb-open");
      return;
    }
    if (window.visualViewport) {
      const vh = Math.round(window.visualViewport.height);
      document.documentElement.style.setProperty("--app-h", `${vh}px`);
      layoutEl.classList.toggle("kb-open", window.innerHeight - vh > 140);
    }
  }
  if (window.visualViewport) window.visualViewport.addEventListener("resize", syncViewport);
  window.addEventListener("resize", syncViewport);
  syncViewport();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !isNativeApp()) {
    navigator.serviceWorker.register("./sw.js").then((r) => r.update().catch(() => {})).catch(() => {});
  }

  // Direct Contact Form (Web3Forms / Formspree — works on GitHub Pages without backend)
  byId("humanWriteBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("chat");
    byId("directContactMessage")?.focus();
  });

  const CRISIS_RE = /\b(suicid(?:e|al)|kill myself|end my life|want to die|self[- ]?harm|hurt myself|sinucid|s[ăa]\s+mor|[îi]mi\s+fac\s+r[ăa]u|suizid|selbstmord|umbringen|mir\s+etwas\s+anzutun)\b/i;

  function checkContactCrisis(text) {
    const banner = byId("directContactCrisisBanner");
    if (!banner) return false;
    const hit = CRISIS_RE.test(String(text || ""));
    banner.hidden = !hit;
    banner.style.display = hit ? "block" : "none";
    return hit;
  }

  const directContactForm = byId("directContactForm");
  if (directContactForm) {
    byId("directContactMessage")?.addEventListener("input", (ev) => {
      checkContactCrisis(ev.target.value);
    });
    directContactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const t = UI[lang];
      const name = (byId("directContactName")?.value || "").trim();
      const email = (byId("directContactEmail")?.value || "").trim();
      const topic = byId("directContactTopic")?.value || "Question / Feedback";
      const message = (byId("directContactMessage")?.value || "").trim();
      const botcheck = byId("directContactBotcheck");
      const statusEl = byId("directContactStatus");
      const btn = byId("btnDirectContactSubmit");

      statusEl.className = "status-note";
      checkContactCrisis(message);

      if (botcheck && botcheck.checked) {
        directContactForm.reset();
        statusEl.textContent = t.contactSuccess;
        return;
      }

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
        statusEl.className = "status-note error";
        statusEl.textContent = t.contactInvalid;
        return;
      }
      const consentCb = byId("directContactConsent");
      if (consentCb && !consentCb.checked) {
        statusEl.className = "status-note error";
        statusEl.textContent = "Please confirm you are 18+ and tick the GDPR consent box before sending.";
        return;
      }

      btn.disabled = true;
      btn.textContent = t.contactBtnSending;
      statusEl.textContent = "";

      try {
        const subject = `"LET'S TALK ABOUT THE SOUL" — ${topic} (${lang.toUpperCase()})`;
        if (!FORMSPREE_ENDPOINT) throw new Error("Formspree endpoint not configured");
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            _subject: subject,
            _replyto: email,
            name,
            email,
            topic,
            language: lang.toUpperCase(),
            message,
            gdpr_art9_consent: "explicit_18plus_yes",
            source: "\"LET'S TALK ABOUT THE SOUL\"",
            page_url: location.href
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Formspree request failed");

        directContactForm.reset();
        checkContactCrisis("");
        statusEl.className = "status-note";
        statusEl.textContent = t.contactSuccess;
      } catch (err) {
        console.error("[\"LET'S TALK ABOUT THE SOUL\" contact form]", err);
        statusEl.className = "status-note error";
        statusEl.textContent = t.contactError;
      } finally {
        btn.disabled = false;
        btn.textContent = UI[lang].contactBtnSend;
      }
    });
  }

  // Boot
  byId("daDate").value = todayKey();
  applyLanguage(lang);
  const bootParams = new URLSearchParams(location.search);
  const bootTopic = (bootParams.get("topic") || "").toLowerCase().trim();
  const bootQ = (bootParams.get("q") || "").trim().slice(0, 500);
  const bootStart = bootParams.get("start") === "1";
  const bootTab = (bootParams.get("tab") || "").toLowerCase().trim();
  const hash = (location.hash || "").replace("#", "");
  const allowAdminBoot = bootParams.get("admin") === "1";
  const allowedTabs = allowAdminBoot ? ["today", "chat", "explore", "supporter", "admin"] : ["today", "chat", "explore", "supporter"];
  if (allowedTabs.includes(bootTab)) switchTab(bootTab);
  else if (allowedTabs.includes(hash)) switchTab(hash);
  if (bootTopic || bootQ || bootStart) {
    // Direct links ("Talk it through", "Write to Constantin") must land on the form, not on the home page.
    document.body.classList.remove("mode-landing");
    document.body.classList.add("mode-app");
    switchTab("chat");
    if (bootTopic) {
      window.__NYBC_OPEN_TOPIC(bootTopic, lang);
    } else if (bootQ) {
      const inp = byId("directContactMessage");
      if (inp) { inp.value = bootQ; inp.focus(); }
    }
    try { history.replaceState(null, "", location.pathname + location.hash); } catch (_) {}
  }
  if (adminPassword) verifyAdminPass(adminPassword, true).then(() => renderAdminLists());
})();
