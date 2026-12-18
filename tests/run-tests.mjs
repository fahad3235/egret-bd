import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const L = require("../js/logic.js");

let pass = 0, fail = 0;
function eq(actual, expected, label) {
  const a = JSON.stringify(actual), e = JSON.stringify(expected);
  if (a === e) { pass++; } else { fail++; console.log(`FAIL ${label}: got ${a} want ${e}`); }
}
function ok(cond, label) { eq(!!cond, true, label); }

// data integrity
eq(L.SPECIES.length, 9, "9 species");
eq(new Set(L.SPECIES.map(s => s.id)).size, 9, "unique ids");
ok(L.SPECIES.every(s => s.lenMin < s.lenMax && s.wingMin < s.wingMax), "ranges sane");
ok(L.SPECIES.every(s => s.bn && s.en && s.sci && s.noteEn && s.noteBn), "bilingual fields");
eq(L.speciesById("little").sci, "Egretta garzetta", "little sci");
eq(L.speciesById("nope"), null, "unknown id null");

// digits
eq(L.toBnDigits("104 cm 2026"), "১০৪ cm ২০২৬", "bn digits");
eq(L.fmtNum(9, "bn"), "৯", "fmt bn");
eq(L.fmtNum(9, "en"), "9", "fmt en");

// filter
eq(L.filterSpecies(L.SPECIES, "", "all").length, 9, "filter all");
eq(L.filterSpecies(L.SPECIES, "", "egret").length, 4, "filter egrets");
eq(L.filterSpecies(L.SPECIES, "", "heron").length, 2, "filter herons");
eq(L.filterSpecies(L.SPECIES, "", "pond").length, 3, "filter pond");
eq(L.filterSpecies(L.SPECIES, "garzetta", "all").map(s => s.id), ["little"], "search sci");
eq(L.filterSpecies(L.SPECIES, "কানিবক", "all").map(s => s.id), ["indian-pond"], "search bn");
eq(L.filterSpecies(L.SPECIES, "zzz", "all").length, 0, "search none");

// identify
eq(L.identify({})[0], undefined, "identify empty");
eq(L.identify({ colour: "white", bill: "black", feet: "yellow" })[0].id, "little", "identify little");
eq(L.identify({ colour: "white", size: "large", bill: "yellow" })[0].id, "great", "identify great");
eq(L.identify({ habitat: "cattle" })[0].id, "cattle", "identify cattle");
eq(L.identify({ colour: "darkcap", habitat: "dusk" })[0].id, "night", "identify night");
eq(L.identify({ colour: "grey" })[0].id, "grey", "identify grey");
ok(L.identify({ colour: "white" }).length >= 4, "identify white many");

// length tool
eq(L.matchByLength(0).ok, false, "length 0 invalid");
eq(L.matchByLength(-5).ok, false, "length negative invalid");
eq(L.matchByLength("60").ok, false, "length string invalid");
ok(L.matchByLength(60).hits.includes("little"), "60cm fits little");
ok(L.matchByLength(100).hits.includes("great"), "100cm fits great");
eq(L.matchByLength(104).pctOfGreatMax, 100, "104 = 100%");
eq(L.matchByLength(30).hits.length, 0, "30cm fits none");
ok(!L.matchByLength(50).hits.includes("great"), "50cm not great");

// log validation
const today = "2026-12-18";
eq(L.validateEntry({ speciesId: "little", place: "Tanguar Haor", date: "2026-12-17", count: 12 }, today).ok, true, "valid entry");
ok(L.validateEntry({ speciesId: "x", place: "P", date: "2026-12-17", count: 1 }, today).errors.includes("species"), "bad species");
ok(L.validateEntry({ speciesId: "little", place: "  ", date: "2026-12-17", count: 1 }, today).errors.includes("place"), "blank place");
ok(L.validateEntry({ speciesId: "little", place: "P", date: "2026-12-19", count: 1 }, today).errors.includes("future"), "future date");
ok(L.validateEntry({ speciesId: "little", place: "P", date: "17-12-2026", count: 1 }, today).errors.includes("date"), "bad date fmt");
ok(L.validateEntry({ speciesId: "little", place: "P", date: "2026-12-17", count: 0 }, today).errors.includes("count"), "zero count");
ok(L.validateEntry({ speciesId: "little", place: "P", date: "2026-12-17", count: 2.5 }, today).errors.includes("count"), "fractional count");

// totals
eq(L.logTotals([]), { entries: 0, birds: 0, places: 0, species: 0 }, "totals empty");
eq(L.logTotals([
  { speciesId: "little", place: "Haor", date: "2026-12-01", count: 5 },
  { speciesId: "little", place: "haor", date: "2026-12-02", count: 3 },
  { speciesId: "grey", place: "Beel", date: "2026-12-02", count: 1 }
]), { entries: 3, birds: 9, places: 2, species: 2 }, "totals mixed");

// import
eq(L.parseImport("not json", today).ok, false, "import bad json");
eq(L.parseImport("{}", today).ok, false, "import not array");
eq(L.parseImport(JSON.stringify([{ speciesId: "x", place: "P", date: "2026-01-01", count: 1 }]), today).ok, false, "import bad entry");
eq(L.parseImport(JSON.stringify([{ speciesId: "grey", place: "P", date: "2026-01-01", count: 2 }]), today).entries.length, 1, "import ok");
eq(L.parseImport("[]", today).entries.length, 0, "import empty ok");

// quiz
eq(L.QUIZ.length, 8, "8 quiz questions");
ok(L.QUIZ.every(q => q.optsEn.length === 3 && q.optsBn.length === 3 && q.ans >= 0 && q.ans < 3), "quiz shape");
eq(L.scoreQuiz(L.QUIZ.map(q => q.ans)), { score: 8, total: 8 }, "quiz perfect");
eq(L.scoreQuiz([]), { score: 0, total: 8 }, "quiz blank");
eq(L.scoreQuiz([0, 0, 0, 0, 0, 0, 0, 0]).score, 3, "quiz all-zero answers");

console.log(`\n${pass}/${pass + fail} unit tests passed`);
process.exit(fail ? 1 : 0);
