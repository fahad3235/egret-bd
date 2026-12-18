(function () {
  "use strict";
  var L = window.EgretLogic;
  var lang = localStorage.getItem("egret-bd-lang") || "en";
  var entries = [];
  try { entries = JSON.parse(localStorage.getItem("egret-bd-log") || "[]"); } catch (e) { entries = []; }
  if (!Array.isArray(entries)) entries = [];

  var T = {
    en: { sub: "Egrets & herons (বক) of Bangladesh — offline field guide",
      tabs: ["Guide", "Species", "Identify", "Size tool", "Sighting log", "Quiz"],
      searchPh: "Search English, বাংলা or scientific name…",
      groups: { all: "All", egret: "White egrets", heron: "Large herons", pond: "Pond & night" },
      speciesCount: function (n) { return n + " species shown"; },
      noSpecies: "No species matches that search.",
      length: "Length", wingspan: "Wingspan", cm: "cm", typical: "typical range",
      idIntro: "Pick the clues you saw — the helper ranks the nine guide species. Leave a clue blank if unsure.",
      idRun: "Identify", idNone: "No match — add at least one clue.",
      idDisclaimer: "A ranking helper, not a definitive ID. Pond herons and white egrets need the bill/feet check in good light.",
      clues: { size: ["Size", { small: "Small (under ~52 cm)", medium: "Medium (52–75 cm)", large: "Large (over 75 cm)" }],
        colour: ["Overall colour", { white: "All white", grey: "Grey", brown: "Brown / streaky", darkcap: "Black cap, grey wings" }],
        bill: ["Bill colour", { black: "Black", yellow: "Yellow" }],
        feet: ["Feet", { yellow: "Bright yellow", dark: "Dark / black", pale: "Pale / yellowish" }],
        habitat: ["Where / when", { wetland: "Open wetland / haor", cattle: "With cattle or plough", pond: "Pond or ditch edge", dusk: "At dusk / night" }] },
      matchScore: "match points",
      toolTitle: "Length checker", toolIntro: "Estimate the bird's length (bill tip to tail) and see which guide species fit that range.",
      toolLabel: "Estimated length (cm)", toolRun: "Check",
      toolBad: "Enter a length between 1 and 300 cm.",
      toolHits: function (n, pct) { return n + " species fit; that is about " + pct + "% of a Great Egret's maximum length (104 cm)."; },
      toolNoHits: "No guide species has that typical length — re-check the estimate.",
      logTitle: "Sighting log", species: "Species", place: "Place", date: "Date", count: "How many",
      note: "Note (optional)", add: "Add sighting", remove: "Remove",
      logEmpty: "No sightings yet — your first বক is waiting at the nearest pond.",
      logTotals: function (t) { return t.entries + " entries · " + t.birds + " birds · " + t.species + " species · " + t.places + " places"; },
      logErr: { species: "Pick a species.", place: "Place is required.", date: "Enter a valid date.", future: "Date cannot be in the future.", count: "Count must be a whole number of 1 or more." },
      dataTitle: "Your data (this browser only)", export: "Export JSON", import: "Import JSON",
      eraseLabel: "Type DELETE to erase the whole log", erase: "Erase log",
      erased: "Log erased.", importOk: function (n) { return "Imported " + n + " entries."; },
      importBad: "Import failed — the file is not a valid egret-bd log. Nothing was changed.",
      quizBest: function (b, t) { return b === null ? "8 questions. Best score will be saved on this device." : "Best score: " + b + " / " + t; },
      quizSubmit: "Check answers", quizResult: function (s, t) { return "You scored " + s + " / " + t + "."; },
      foot: "Facts checked 2026-12-18 against Banglapedia, IUCN/BirdLife listings and published field-guide ranges; sizes are typical ranges, not measurements of individual birds. Works fully offline; no data leaves this browser.",
      guideTitle: "The white ghosts of the haor",
      facts: [
        ["Five true egrets", "Banglapedia lists five egret species for Bangladesh — Great, Intermediate, Little, Cattle and the coastal Pacific Reef Egret. This guide covers the four you will meet inland, plus their heron cousins."],
        ["Golden slippers", "A white egret with a black bill and bright yellow feet is a Little Egret. The much taller Great Egret has a yellow bill and black feet."],
        ["Neck folded in flight", "Herons and egrets fly with the neck folded back in an S. Storks and cranes stretch theirs straight out — an instant family check."],
        ["The cattle follower", "Cattle Egrets trail cows and ploughs, snapping up flushed insects. In a 2021–23 colony survey across northern Bangladesh they were the most abundant colonial waterbird (about 34% of birds counted)."],
        ["Now you see it…", "The Indian Pond Heron (কানিবক) sits streaky-brown and invisible at pond edges — then erupts into snow-white wings when it flies."],
        ["Haor country", "Bangladesh's haors, beels and paddy fields are egret heartland. Grey and Purple Herons stalk the shallows; Night Herons take over at dusk. All nine species here are IUCN Least Concern globally — but wetlands still need guarding."]
      ] },
    bn: { sub: "বাংলাদেশের বক — অফলাইন ফিল্ড গাইড",
      tabs: ["গাইড", "প্রজাতি", "শনাক্ত করুন", "আকার টুল", "দেখার খাতা", "কুইজ"],
      searchPh: "ইংরেজি, বাংলা বা বৈজ্ঞানিক নাম খুঁজুন…",
      groups: { all: "সব", egret: "সাদা বক", heron: "বড় বক", pond: "পুকুর ও নিশি" },
      speciesCount: function (n) { return L.fmtNum(n, "bn") + "টি প্রজাতি দেখাচ্ছে"; },
      noSpecies: "এই খোঁজে কোনো প্রজাতি মিলল না।",
      length: "দৈর্ঘ্য", wingspan: "ডানার বিস্তার", cm: "সেমি", typical: "সাধারণ পরিসর",
      idIntro: "যে চিহ্নগুলো দেখেছেন বেছে নিন — সহায়কটি নয়টি প্রজাতিকে সাজিয়ে দেবে। অনিশ্চিত হলে ফাঁকা রাখুন।",
      idRun: "শনাক্ত করুন", idNone: "কোনো মিল নেই — অন্তত একটি চিহ্ন দিন।",
      idDisclaimer: "এটি সাজানোর সহায়ক, চূড়ান্ত শনাক্তকরণ নয়। কানিবক ও সাদা বকের ক্ষেত্রে ভালো আলোয় ঠোঁট/পা দেখুন।",
      clues: { size: ["আকার", { small: "ছোট (প্রায় ৫২ সেমির নিচে)", medium: "মাঝারি (৫২–৭৫ সেমি)", large: "বড় (৭৫ সেমির ওপরে)" }],
        colour: ["গায়ের রং", { white: "পুরো সাদা", grey: "ধূসর", brown: "বাদামি / ডোরাকাটা", darkcap: "কালো টুপি, ধূসর ডানা" }],
        bill: ["ঠোঁটের রং", { black: "কালো", yellow: "হলুদ" }],
        feet: ["পায়ের পাতা", { yellow: "উজ্জ্বল হলুদ", dark: "কালো / গাঢ়", pale: "ফ্যাকাশে / হলদেটে" }],
        habitat: ["কোথায় / কখন", { wetland: "খোলা জলাভূমি / হাওর", cattle: "গরু বা লাঙলের সঙ্গে", pond: "পুকুর বা নালার পাড়", dusk: "সন্ধ্যা / রাতে" }] },
      matchScore: "মিলের পয়েন্ট",
      toolTitle: "দৈর্ঘ্য যাচাই", toolIntro: "পাখিটির আনুমানিক দৈর্ঘ্য (ঠোঁট থেকে লেজ) দিন, কোন প্রজাতির পরিসরে পড়ে দেখুন।",
      toolLabel: "আনুমানিক দৈর্ঘ্য (সেমি)", toolRun: "যাচাই করুন",
      toolBad: "১ থেকে ৩০০ সেমির মধ্যে দৈর্ঘ্য দিন।",
      toolHits: function (n, pct) { return L.fmtNum(n, "bn") + "টি প্রজাতি মেলে; এটি বড় বকের সর্বোচ্চ দৈর্ঘ্যের (১০৪ সেমি) প্রায় " + L.fmtNum(pct, "bn") + "%।"; },
      toolNoHits: "এই দৈর্ঘ্যের কোনো প্রজাতি গাইডে নেই — অনুমানটা আবার দেখুন।",
      logTitle: "দেখার খাতা", species: "প্রজাতি", place: "জায়গা", date: "তারিখ", count: "কয়টি",
      note: "নোট (ঐচ্ছিক)", add: "যোগ করুন", remove: "মুছুন",
      logEmpty: "এখনো কিছু লেখা হয়নি — কাছের পুকুরেই প্রথম বক অপেক্ষা করছে।",
      logTotals: function (t) { return L.fmtNum(t.entries, "bn") + "টি এন্ট্রি · " + L.fmtNum(t.birds, "bn") + "টি পাখি · " + L.fmtNum(t.species, "bn") + "টি প্রজাতি · " + L.fmtNum(t.places, "bn") + "টি জায়গা"; },
      logErr: { species: "প্রজাতি বেছে নিন।", place: "জায়গা দিতেই হবে।", date: "সঠিক তারিখ দিন।", future: "তারিখ ভবিষ্যতের হতে পারে না।", count: "সংখ্যা ১ বা তার বেশি পূর্ণসংখ্যা হতে হবে।" },
      dataTitle: "আপনার তথ্য (শুধু এই ব্রাউজারে)", export: "JSON রপ্তানি", import: "JSON আমদানি",
      eraseLabel: "পুরো খাতা মুছতে DELETE লিখুন", erase: "খাতা মুছুন",
      erased: "খাতা মোছা হয়েছে।", importOk: function (n) { return L.fmtNum(n, "bn") + "টি এন্ট্রি আমদানি হয়েছে।"; },
      importBad: "আমদানি ব্যর্থ — ফাইলটি সঠিক egret-bd খাতা নয়। কিছু বদলায়নি।",
      quizBest: function (b, t) { return b === null ? "৮টি প্রশ্ন। সেরা স্কোর এই ডিভাইসেই থাকবে।" : "সেরা স্কোর: " + L.fmtNum(b, "bn") + " / " + L.fmtNum(t, "bn"); },
      quizSubmit: "উত্তর যাচাই করুন", quizResult: function (s, t) { return "আপনার স্কোর " + L.fmtNum(s, "bn") + " / " + L.fmtNum(t, "bn") + "।"; },
      foot: "তথ্য ২০২৬-১২-১৮ তারিখে বাংলাপিডিয়া, IUCN/BirdLife তালিকা ও প্রকাশিত ফিল্ড-গাইড পরিসরের সঙ্গে মিলিয়ে দেখা; আকারগুলো সাধারণ পরিসর, কোনো নির্দিষ্ট পাখির মাপ নয়। সম্পূর্ণ অফলাইনে চলে; তথ্য এই ব্রাউজার ছেড়ে যায় না।",
      guideTitle: "হাওরের সাদা ভূতেরা",
      facts: [
        ["পাঁচটি আসল বক (egret)", "বাংলাপিডিয়া অনুযায়ী বাংলাদেশে পাঁচ প্রজাতির egret আছে — বড়, মাঝলা, ছোট, গো-বক আর উপকূলের প্রশান্ত প্রাচীর বক। এই গাইডে ভেতরের চারটির সঙ্গে তাদের বক-আত্মীয়রাও আছে।"],
        ["সোনালি জুতো", "কালো ঠোঁট আর উজ্জ্বল হলুদ পায়ের পাতা মানেই ছোট বক। অনেক লম্বা বড় বকের ঠোঁট হলুদ, পা কালো।"],
        ["ওড়ার সময় গলা ভাঁজ", "বকরা গলা S-আকারে ভাঁজ করে ওড়ে। সারসরা গলা সোজা বাড়িয়ে ওড়ে — দূর থেকেই পরিবার চেনা যায়।"],
        ["গরুর সঙ্গী", "গো-বক গরু ও লাঙলের পিছু পিছু উড়ে-ওঠা পোকা ধরে। ২০২১–২৩-এর উত্তরাঞ্চলের কলোনি জরিপে এরাই ছিল সবচেয়ে বেশি সংখ্যার জলপাখি (গণনার প্রায় ৩৪%)।"],
        ["এই আছে, এই নেই…", "কানিবক পুকুরপাড়ে ডোরাকাটা বাদামি হয়ে অদৃশ্য বসে থাকে — উড়লেই ঝকঝকে সাদা ডানা!"],
        ["হাওরের দেশ", "হাওর, বিল আর ধানক্ষেত বকের প্রাণ। ধূসর ও বেগুনি বক অগভীর জলে শিকার খোঁজে; সন্ধ্যায় দায়িত্ব নেয় নিশি বক। এখানকার নয়টি প্রজাতিই বিশ্বে IUCN Least Concern — তবু জলাভূমি রক্ষা জরুরি।"]
      ] }
  };

  function t() { return T[lang]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function todayIso() { var d = new Date(); return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function name(s) { return lang === "bn" ? s.bn + " (" + s.en + ")" : s.en + " · " + s.bn; }

  var tabIds = ["guide", "species", "identify", "tools", "log", "quiz"];
  var activeTab = "guide", activeGroup = "all", clues = {}, quizDone = false;

  function renderTabs() {
    $("tabs").innerHTML = tabIds.map(function (id, i) {
      return '<button role="tab" data-tab="' + id + '" aria-selected="' + (id === activeTab) + '">' + esc(t().tabs[i]) + "</button>";
    }).join("");
    tabIds.forEach(function (id) { $("panel-" + id).hidden = id !== activeTab; });
  }

  function renderGuide() {
    $("panel-guide").innerHTML = "<h2>" + esc(t().guideTitle) + '</h2><div class="facts">' +
      t().facts.map(function (f) { return '<article class="card"><h3>' + esc(f[0]) + "</h3><p>" + esc(f[1]) + "</p></article>"; }).join("") + "</div>";
  }

  function renderSpecies() {
    $("spSearch").placeholder = t().searchPh;
    $("spChips").innerHTML = Object.keys(t().groups).map(function (g) {
      return '<button data-group="' + g + '" aria-pressed="' + (g === activeGroup) + '">' + esc(t().groups[g]) + "</button>";
    }).join("");
    var list = L.filterSpecies(L.SPECIES, $("spSearch").value, activeGroup);
    $("spCount").textContent = t().speciesCount(list.length);
    $("spEmpty").hidden = list.length > 0;
    $("spEmpty").textContent = t().noSpecies;
    $("spGrid").innerHTML = list.map(function (s) {
      var pct = Math.round(s.lenMax / 104 * 100);
      return '<article class="card"><span class="tag">' + esc(t().groups[s.group]) + "</span><h3>" + esc(name(s)) +
        '</h3><p class="sci">' + esc(s.sci) + "</p><p>" + esc(lang === "bn" ? s.noteBn : s.noteEn) + "</p>" +
        '<div class="sizebar"><i style="width:' + pct + '%"></i></div>' +
        '<p class="muted small">' + esc(t().length) + " " + L.fmtNum(s.lenMin, lang) + "–" + L.fmtNum(s.lenMax, lang) + " " + esc(t().cm) +
        " · " + esc(t().wingspan) + " " + L.fmtNum(s.wingMin, lang) + "–" + L.fmtNum(s.wingMax, lang) + " " + esc(t().cm) +
        " (" + esc(t().typical) + ")</p></article>";
    }).join("");
  }

  function renderIdentify() {
    $("idIntro").textContent = t().idIntro;
    $("idRun").textContent = t().idRun;
    $("idDisclaimer").textContent = t().idDisclaimer;
    $("idClues").innerHTML = Object.keys(t().clues).map(function (k) {
      var c = t().clues[k];
      return '<div class="clue"><span>' + esc(c[0]) + '</span><div class="opts">' +
        Object.keys(c[1]).map(function (v) {
          return '<button data-clue="' + k + '" data-val="' + v + '" aria-pressed="' + (clues[k] === v) + '">' + esc(c[1][v]) + "</button>";
        }).join("") + "</div></div>";
    }).join("");
  }

  function runIdentify() {
    var res = L.identify(clues);
    $("idResults").innerHTML = res.length === 0
      ? '<p class="empty">' + esc(t().idNone) + "</p>"
      : res.map(function (r) {
          var s = L.speciesById(r.id);
          return '<div class="rank"><span><b>' + esc(name(s)) + '</b> <span class="sci">' + esc(s.sci) + "</span></span><span>" +
            L.fmtNum(r.score, lang) + " " + esc(t().matchScore) + "</span></div>";
        }).join("");
  }

  function renderTools() {
    $("toolTitle").textContent = t().toolTitle;
    $("toolIntro").textContent = t().toolIntro;
    $("toolLabel").textContent = t().toolLabel;
    $("lenRun").textContent = t().toolRun;
  }

  function runLength() {
    var cm = Number($("lenInput").value);
    var r = (cm >= 1 && cm <= 300) ? L.matchByLength(cm) : { ok: false };
    if (!r.ok) { $("lenResult").innerHTML = '<p class="error">' + esc(t().toolBad) + "</p>"; return; }
    if (r.hits.length === 0) { $("lenResult").innerHTML = '<p class="empty">' + esc(t().toolNoHits) + "</p>"; return; }
    $("lenResult").innerHTML = "<p>" + esc(t().toolHits(r.hits.length, r.pctOfGreatMax)) + "</p>" +
      r.hits.map(function (id) { var s = L.speciesById(id);
        return '<div class="rank"><span><b>' + esc(name(s)) + '</b></span><span class="muted">' +
          L.fmtNum(s.lenMin, lang) + "–" + L.fmtNum(s.lenMax, lang) + " " + esc(t().cm) + "</span></div>"; }).join("");
  }

  function saveLog() { localStorage.setItem("egret-bd-log", JSON.stringify(entries)); }

  function renderLog() {
    $("logTitle").textContent = t().logTitle;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n"); if (t()[k]) el.textContent = t()[k];
    });
    var sel = $("logSpecies"), cur = sel.value;
    sel.innerHTML = L.SPECIES.map(function (s) { return '<option value="' + s.id + '">' + esc(name(s)) + "</option>"; }).join("");
    if (cur) sel.value = cur;
    if (!$("logDate").value) $("logDate").value = todayIso();
    $("logTotals").textContent = t().logTotals(L.logTotals(entries));
    $("logEmpty").hidden = entries.length > 0;
    $("logEmpty").textContent = t().logEmpty;
    $("logList").innerHTML = entries.map(function (e, i) {
      var s = L.speciesById(e.speciesId);
      return '<div class="log-item"><div><b>' + esc(s ? name(s) : e.speciesId) + "</b> × " + L.fmtNum(e.count, lang) +
        '<br><span class="muted">' + esc(e.place) + " · " + esc(lang === "bn" ? L.toBnDigits(e.date) : e.date) +
        (e.note ? " · " + esc(e.note) : "") + '</span></div><button data-del="' + i + '">' + esc(t().remove) + "</button></div>";
    }).join("");
  }

  function renderQuiz() {
    var best = localStorage.getItem("egret-bd-quiz-best");
    $("quizBest").textContent = t().quizBest(best === null ? null : Number(best), L.QUIZ.length);
    $("quizSubmit").textContent = t().quizSubmit;
    $("quizBox").innerHTML = L.QUIZ.map(function (q, i) {
      var opts = lang === "bn" ? q.optsBn : q.optsEn;
      return '<div class="quiz-q"><p>' + L.fmtNum(i + 1, lang) + ". " + esc(lang === "bn" ? q.qBn : q.qEn) + "</p>" +
        opts.map(function (o, j) {
          return '<label><input type="radio" name="q' + i + '" value="' + j + '"> ' + esc(o) + "</label>";
        }).join("") + "</div>";
    }).join("");
    $("quizResult").textContent = "";
    quizDone = false;
  }

  function renderAll() {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    $("appSub").textContent = t().sub;
    $("langToggle").textContent = lang === "bn" ? "English" : "বাংলা";
    $("footNote").textContent = t().foot;
    renderTabs(); renderGuide(); renderSpecies(); renderIdentify(); renderTools(); renderLog(); renderQuiz();
    $("idResults").innerHTML = ""; $("lenResult").innerHTML = "";
  }

  $("tabs").addEventListener("click", function (e) {
    var b = e.target.closest("[data-tab]"); if (!b) return;
    activeTab = b.getAttribute("data-tab"); renderTabs();
  });
  $("langToggle").addEventListener("click", function () {
    lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem("egret-bd-lang", lang); renderAll();
  });
  $("spSearch").addEventListener("input", renderSpecies);
  $("spChips").addEventListener("click", function (e) {
    var b = e.target.closest("[data-group]"); if (!b) return;
    activeGroup = b.getAttribute("data-group"); renderSpecies();
  });
  $("idClues").addEventListener("click", function (e) {
    var b = e.target.closest("[data-clue]"); if (!b) return;
    var k = b.getAttribute("data-clue"), v = b.getAttribute("data-val");
    clues[k] = clues[k] === v ? "" : v; renderIdentify();
  });
  $("idRun").addEventListener("click", runIdentify);
  $("lenRun").addEventListener("click", runLength);

  $("logForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var entry = { speciesId: $("logSpecies").value, place: $("logPlace").value.trim(),
      date: $("logDate").value, count: Number($("logCount").value), note: $("logNote").value.trim() };
    var v = L.validateEntry(entry, todayIso());
    if (!v.ok) {
      $("logError").hidden = false;
      $("logError").textContent = v.errors.map(function (k) { return t().logErr[k]; }).join(" ");
      return;
    }
    $("logError").hidden = true;
    entries.unshift(entry); saveLog(); renderLog();
    $("logPlace").value = ""; $("logCount").value = ""; $("logNote").value = "";
  });
  $("logList").addEventListener("click", function (e) {
    var b = e.target.closest("[data-del]"); if (!b) return;
    entries.splice(Number(b.getAttribute("data-del")), 1); saveLog(); renderLog();
  });
  $("logExport").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(entries, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "egret-bd-log.json"; a.click();
    URL.revokeObjectURL(a.href);
  });
  $("logImport").addEventListener("change", function (e) {
    var f = e.target.files[0]; if (!f) return;
    f.text().then(function (text) {
      var r = L.parseImport(text, todayIso());
      if (!r.ok) { $("logMsg").textContent = t().importBad; return; }
      entries = r.entries; saveLog(); renderLog();
      $("logMsg").textContent = t().importOk(entries.length);
    });
    e.target.value = "";
  });
  $("logEraseBtn").addEventListener("click", function () {
    if ($("logErase").value !== "DELETE") return;
    entries = []; saveLog(); renderLog();
    $("logErase").value = ""; $("logMsg").textContent = t().erased;
  });

  $("quizSubmit").addEventListener("click", function () {
    var answers = L.QUIZ.map(function (_, i) {
      var picked = document.querySelector('input[name="q' + i + '"]:checked');
      return picked ? Number(picked.value) : -1;
    });
    var r = L.scoreQuiz(answers);
    L.QUIZ.forEach(function (q, i) {
      document.querySelectorAll('input[name="q' + i + '"]').forEach(function (input) {
        var label = input.closest("label");
        label.classList.toggle("right", Number(input.value) === q.ans);
        label.classList.toggle("wrong", input.checked && Number(input.value) !== q.ans);
      });
    });
    var best = Number(localStorage.getItem("egret-bd-quiz-best") || -1);
    if (r.score > best) localStorage.setItem("egret-bd-quiz-best", String(r.score));
    $("quizResult").textContent = t().quizResult(r.score, r.total);
    quizDone = true;
    renderQuizBestOnly();
  });
  function renderQuizBestOnly() {
    var best = localStorage.getItem("egret-bd-quiz-best");
    $("quizBest").textContent = t().quizBest(best === null ? null : Number(best), L.QUIZ.length);
  }

  renderAll();
})();
