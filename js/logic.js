// egret-bd — pure logic (browser + Node tests share this file)
(function (root) {
  "use strict";

  var BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  function toBnDigits(v) {
    return String(v).replace(/[0-9]/g, function (d) { return BN_DIGITS[+d]; });
  }
  function fmtNum(v, lang) {
    var s = (typeof v === "number" && !Number.isInteger(v)) ? v.toFixed(1) : String(v);
    return lang === "bn" ? toBnDigits(s) : s;
  }

  // Species data — sizes are typical published ranges (cm), labelled as such in UI.
  var SPECIES = [
    { id: "great", group: "egret", en: "Great Egret", bn: "বড় বক", sci: "Ardea alba",
      lenMin: 80, lenMax: 104, wingMin: 131, wingMax: 170, bill: "yellow", feet: "dark",
      colour: "white", habitat: "wetland",
      noteEn: "Tallest white egret; long dagger yellow bill (darkens when breeding), black legs and feet, kinked S-neck.",
      noteBn: "সবচেয়ে বড় সাদা বক; লম্বা হলুদ ঠোঁট (প্রজননে কালো হয়), কালো পা, গলায় S-ভাঁজ।" },
    { id: "intermediate", group: "egret", en: "Intermediate Egret", bn: "মাঝলা বক", sci: "Ardea intermedia",
      lenMin: 56, lenMax: 72, wingMin: 105, wingMax: 115, bill: "yellow", feet: "dark",
      colour: "white", habitat: "wetland",
      noteEn: "Medium white egret; shorter, stouter yellow bill often black-tipped outside breeding season.",
      noteBn: "মাঝারি সাদা বক; খাটো মোটা হলুদ ঠোঁট, প্রায়ই কালো ডগা।" },
    { id: "little", group: "egret", en: "Little Egret", bn: "ছোট বক", sci: "Egretta garzetta",
      lenMin: 55, lenMax: 65, wingMin: 88, wingMax: 106, bill: "black", feet: "yellow",
      colour: "white", habitat: "wetland",
      noteEn: "Slender black bill, black legs, bright yellow feet — the 'golden slippers' are the key field mark.",
      noteBn: "সরু কালো ঠোঁট, কালো পা, উজ্জ্বল হলুদ পায়ের পাতা — এটাই প্রধান চেনার চিহ্ন।" },
    { id: "cattle", group: "egret", en: "Cattle Egret", bn: "গো-বক", sci: "Bubulcus ibis",
      lenMin: 46, lenMax: 56, wingMin: 88, wingMax: 96, bill: "yellow", feet: "pale",
      colour: "white", habitat: "cattle",
      noteEn: "Stocky, short-necked; follows cattle and ploughs for insects. Breeding birds flush orange-buff on head and back.",
      noteBn: "মোটাসোটা, খাটো গলা; গরু ও লাঙলের পিছু পিছু পোকা ধরে। প্রজননে মাথা-পিঠে কমলা আভা।" },
    { id: "indian-pond", group: "pond", en: "Indian Pond Heron", bn: "কানিবক", sci: "Ardeola grayii",
      lenMin: 40, lenMax: 46, wingMin: 75, wingMax: 90, bill: "yellow", feet: "pale",
      colour: "brown", habitat: "pond",
      noteEn: "Streaky brown and hunched at pond edges — then flashes snow-white wings the moment it flies.",
      noteBn: "পুকুরপাড়ে ডোরাকাটা বাদামি, গুটিসুটি; উড়লেই ঝকঝকে সাদা ডানা দেখা যায়।" },
    { id: "chinese-pond", group: "pond", en: "Chinese Pond Heron", bn: "চীনা বক", sci: "Ardeola bacchus",
      lenMin: 42, lenMax: 45, wingMin: 75, wingMax: 90, bill: "yellow", feet: "pale",
      colour: "brown", habitat: "pond",
      noteEn: "Winter visitor, near-identical to Indian Pond Heron outside breeding plumage — separate with care.",
      noteBn: "শীতের অতিথি; প্রজনন পালক ছাড়া কানিবক থেকে আলাদা করা কঠিন — সাবধানে চিনুন।" },
    { id: "night", group: "pond", en: "Black-crowned Night Heron", bn: "নিশি বক", sci: "Nycticorax nycticorax",
      lenMin: 58, lenMax: 66, wingMin: 105, wingMax: 112, bill: "black", feet: "pale",
      colour: "darkcap", habitat: "dusk",
      noteEn: "Stocky, black cap and back, grey wings, red eye; feeds at dusk and night, roosts by day.",
      noteBn: "মোটাসোটা, কালো টুপি ও পিঠ, ধূসর ডানা, লাল চোখ; সন্ধ্যা-রাতে খায়, দিনে বিশ্রাম।" },
    { id: "grey", group: "heron", en: "Grey Heron", bn: "ধূসর বক", sci: "Ardea cinerea",
      lenMin: 90, lenMax: 98, wingMin: 155, wingMax: 195, bill: "yellow", feet: "dark",
      colour: "grey", habitat: "wetland",
      noteEn: "Big grey heron with black brow stripe and dagger bill; stands statue-still, then spears fish.",
      noteBn: "বড় ধূসর বক, চোখের ওপর কালো দাগ; মূর্তির মতো দাঁড়িয়ে হঠাৎ মাছ গেঁথে ধরে।" },
    { id: "purple", group: "heron", en: "Purple Heron", bn: "বেগুনি বক", sci: "Ardea purpurea",
      lenMin: 70, lenMax: 94, wingMin: 120, wingMax: 150, bill: "yellow", feet: "dark",
      colour: "brown", habitat: "wetland",
      noteEn: "Slimmer, darker and more secretive than Grey Heron; chestnut neck with black stripes, loves reed beds.",
      noteBn: "ধূসর বকের চেয়ে সরু ও গাঢ়, লুকিয়ে থাকে; বাদামি গলায় কালো ডোরা, নলখাগড়া পছন্দ।" }
  ];

  function speciesById(id) {
    for (var i = 0; i < SPECIES.length; i++) if (SPECIES[i].id === id) return SPECIES[i];
    return null;
  }

  function filterSpecies(list, query, group) {
    var q = (query || "").trim().toLowerCase();
    return list.filter(function (s) {
      if (group && group !== "all" && s.group !== group) return false;
      if (!q) return true;
      return (s.en + " " + s.bn + " " + s.sci).toLowerCase().indexOf(q) !== -1;
    });
  }

  // clues: {size:'small'|'medium'|'large', colour, bill, feet, habitat} — any may be ''
  function identify(clues) {
    clues = clues || {};
    var scored = SPECIES.map(function (s) {
      var score = 0, why = [];
      if (clues.size) {
        var mid = (s.lenMin + s.lenMax) / 2;
        var bucket = mid < 52 ? "small" : (mid <= 75 ? "medium" : "large");
        if (bucket === clues.size) { score += 2; why.push("size"); }
      }
      ["colour", "bill", "feet", "habitat"].forEach(function (k) {
        if (clues[k] && s[k] === clues[k]) { score += (k === "colour" ? 3 : 2); why.push(k); }
      });
      return { id: s.id, score: score, why: why };
    }).filter(function (r) { return r.score > 0; });
    scored.sort(function (a, b) { return b.score - a.score || a.id.localeCompare(b.id); });
    return scored;
  }

  function matchByLength(cm) {
    if (typeof cm !== "number" || !isFinite(cm) || cm <= 0) return { ok: false, error: "length" };
    var hits = SPECIES.filter(function (s) { return cm >= s.lenMin && cm <= s.lenMax; })
      .map(function (s) { return s.id; });
    return { ok: true, cm: cm, hits: hits, pctOfGreatMax: Math.round(cm / 104 * 100) };
  }

  function validateEntry(e, todayIso) {
    var errors = [];
    if (!e || !speciesById(e.speciesId)) errors.push("species");
    if (!e || !String(e.place || "").trim()) errors.push("place");
    if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) errors.push("date");
    else if (todayIso && e.date > todayIso) errors.push("future");
    var count = Number(e && e.count);
    if (!Number.isInteger(count) || count < 1 || count > 100000) errors.push("count");
    return { ok: errors.length === 0, errors: errors };
  }

  function logTotals(entries) {
    var birds = 0, places = {}, species = {};
    (entries || []).forEach(function (e) {
      birds += Number(e.count) || 0;
      places[String(e.place || "").trim().toLowerCase()] = 1;
      species[e.speciesId] = 1;
    });
    return { entries: (entries || []).length, birds: birds,
             places: Object.keys(places).filter(Boolean).length,
             species: Object.keys(species).length };
  }

  function parseImport(text, todayIso) {
    var data;
    try { data = JSON.parse(text); } catch (err) { return { ok: false, error: "json" }; }
    if (!Array.isArray(data)) return { ok: false, error: "shape" };
    for (var i = 0; i < data.length; i++) {
      var v = validateEntry(data[i], todayIso);
      if (!v.ok) return { ok: false, error: "entry", index: i, errors: v.errors };
    }
    return { ok: true, entries: data };
  }

  var QUIZ = [
    { qEn: "Which egret has a black bill and bright yellow feet?", qBn: "কোন বকের ঠোঁট কালো আর পায়ের পাতা উজ্জ্বল হলুদ?",
      optsEn: ["Little Egret", "Great Egret", "Cattle Egret"], optsBn: ["ছোট বক", "বড় বক", "গো-বক"], ans: 0 },
    { qEn: "Banglapedia lists how many egret species in Bangladesh?", qBn: "বাংলাপিডিয়া অনুযায়ী বাংলাদেশে কয় প্রজাতির বক (egret) আছে?",
      optsEn: ["Three", "Five", "Twelve"], optsBn: ["তিন", "পাঁচ", "বারো"], ans: 1 },
    { qEn: "Which egret follows cattle and ploughs to catch insects?", qBn: "কোন বক গরু ও লাঙলের পিছু পিছু পোকা ধরে?",
      optsEn: ["Grey Heron", "Night Heron", "Cattle Egret"], optsBn: ["ধূসর বক", "নিশি বক", "গো-বক"], ans: 2 },
    { qEn: "How do herons and egrets fly, unlike storks and cranes?", qBn: "সারসের তুলনায় বকরা কীভাবে ওড়ে?",
      optsEn: ["Neck folded back in an S", "Neck stretched straight out", "They cannot fly far"],
      optsBn: ["গলা S-আকারে ভাঁজ করে", "গলা সোজা বাড়িয়ে", "বেশি দূর উড়তে পারে না"], ans: 0 },
    { qEn: "The hunched brown pond bird that flashes white wings is…", qBn: "পুকুরপাড়ের গুটিসুটি বাদামি পাখি, উড়লে সাদা ডানা — সেটি…",
      optsEn: ["Purple Heron", "Indian Pond Heron", "Little Egret"], optsBn: ["বেগুনি বক", "কানিবক", "ছোট বক"], ans: 1 },
    { qEn: "In a 2021–23 survey of northern Bangladesh colonies, the most abundant colonial waterbird was…",
      qBn: "২০২১–২৩-এর উত্তরাঞ্চলের জরিপে সবচেয়ে বেশি সংখ্যায় পাওয়া কলোনির জলপাখি ছিল…",
      optsEn: ["Great Egret", "Asian Openbill", "Cattle Egret"], optsBn: ["বড় বক", "শামুকখোল", "গো-বক"], ans: 2 },
    { qEn: "A very tall white egret, yellow dagger bill, black feet — most likely…", qBn: "খুব লম্বা সাদা বক, হলুদ ছোরার মতো ঠোঁট, কালো পা — সম্ভবত…",
      optsEn: ["Great Egret", "Little Egret", "Cattle Egret"], optsBn: ["বড় বক", "ছোট বক", "গো-বক"], ans: 0 },
    { qEn: "Black cap, grey wings, red eye, feeds at dusk — that is…", qBn: "কালো টুপি, ধূসর ডানা, লাল চোখ, সন্ধ্যায় খায় — সেটি…",
      optsEn: ["Grey Heron", "Black-crowned Night Heron", "Intermediate Egret"], optsBn: ["ধূসর বক", "নিশি বক", "মাঝলা বক"], ans: 1 }
  ];

  function scoreQuiz(answers) {
    var score = 0;
    QUIZ.forEach(function (q, i) { if (answers && answers[i] === q.ans) score++; });
    return { score: score, total: QUIZ.length };
  }

  var api = { SPECIES: SPECIES, QUIZ: QUIZ, toBnDigits: toBnDigits, fmtNum: fmtNum,
    speciesById: speciesById, filterSpecies: filterSpecies, identify: identify,
    matchByLength: matchByLength, validateEntry: validateEntry, logTotals: logTotals,
    parseImport: parseImport, scoreQuiz: scoreQuiz };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.EgretLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
