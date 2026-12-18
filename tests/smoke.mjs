// Headless-Chrome smoke test via raw CDP over file:// (no dependencies).
import { spawn } from "node:child_process";
import { homedir } from "node:os";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pageUrl = "file://" + resolve(here, "..", "index.html");
const chrome = homedir() + "/.cache/ms-playwright/chromium_headless_shell-1187/chrome-linux/headless_shell";
const PORT = 9333;

const proc = spawn(chrome, ["--headless", "--no-sandbox", "--disable-gpu",
  `--remote-debugging-port=${PORT}`, "about:blank"], { stdio: "ignore" });

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitJson(url) {
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(url); if (r.ok) return await r.json(); } catch {}
    await sleep(200);
  }
  throw new Error("chrome debugging port never came up");
}

let pass = 0, fail = 0;
const check = (cond, label) => { if (cond) pass++; else { fail++; console.log("FAIL", label); } };

try {
  const targets = await waitJson(`http://127.0.0.1:${PORT}/json/list`);
  const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(); const errors = []; const requests = [];
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
    if (m.method === "Network.requestWillBeSent") requests.push(m.params.request.url);
  };
  const send = (method, params = {}) => new Promise(res => {
    const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
  });
  const evalJs = async expr => {
    const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
    return r.result.result.value;
  };

  await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable");
  for (const width of [1280, 390]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url: pageUrl });
    await sleep(700);
    const tag = `@${width}`;
    check(await evalJs(`document.title.includes("Egret BD")`), "title " + tag);
    check(await evalJs(`document.querySelectorAll("#panel-guide .card").length`) === 6, "6 fact cards " + tag);
    check(await evalJs(`document.querySelectorAll("#spGrid .card").length`) === 9, "9 species cards " + tag);
    check(await evalJs(`document.documentElement.scrollWidth <= ${width} + 1`), "no h-overflow " + tag);

    // species search + filter
    await evalJs(`document.querySelector('[data-tab="species"]').click()`);
    await evalJs(`{const i=document.getElementById("spSearch");i.value="garzetta";i.dispatchEvent(new Event("input",{bubbles:true}))}`);
    check(await evalJs(`document.querySelectorAll("#spGrid .card").length`) === 1, "search garzetta=1 " + tag);
    await evalJs(`{const i=document.getElementById("spSearch");i.value="";i.dispatchEvent(new Event("input",{bubbles:true}));document.querySelector('[data-group="heron"]').click()}`);
    check(await evalJs(`document.querySelectorAll("#spGrid .card").length`) === 2, "heron filter=2 " + tag);
    await evalJs(`document.querySelector('[data-group="all"]').click()`);

    // identify: white + black bill + yellow feet -> Little first
    await evalJs(`document.querySelector('[data-tab="identify"]').click()`);
    await evalJs(`document.querySelector('[data-clue="colour"][data-val="white"]').click();
                  document.querySelector('[data-clue="bill"][data-val="black"]').click();
                  document.querySelector('[data-clue="feet"][data-val="yellow"]').click();
                  document.getElementById("idRun").click()`);
    check(await evalJs(`document.querySelector("#idResults .rank b").textContent.includes("Little Egret")`), "ID picks Little " + tag);

    // size tool
    await evalJs(`document.querySelector('[data-tab="tools"]').click();
                  document.getElementById("lenInput").value="104";
                  document.getElementById("lenRun").click()`);
    check(await evalJs(`document.getElementById("lenResult").textContent.includes("100%")`), "104cm=100% " + tag);
    await evalJs(`document.getElementById("lenInput").value="0";document.getElementById("lenRun").click()`);
    check(await evalJs(`!!document.querySelector("#lenResult .error")`), "0cm rejected " + tag);

    // log: empty place rejected, valid entry added, totals update
    await evalJs(`localStorage.removeItem("egret-bd-log");location.reload()`);
    await sleep(600);
    await evalJs(`document.querySelector('[data-tab="log"]').click();
                  document.getElementById("logCount").value="3";
                  document.getElementById("logForm").requestSubmit()`);
    check(await evalJs(`!document.getElementById("logError").hidden`), "empty place rejected " + tag);
    await evalJs(`document.getElementById("logPlace").value="Tanguar Haor";
                  document.getElementById("logForm").requestSubmit()`);
    check(await evalJs(`document.querySelectorAll(".log-item").length`) === 1, "log entry added " + tag);
    check(await evalJs(`document.getElementById("logTotals").textContent.includes("3 birds")`), "log totals " + tag);

    // quiz: answer all correctly via logic answers
    await evalJs(`document.querySelector('[data-tab="quiz"]').click()`);
    check(await evalJs(`document.querySelectorAll(".quiz-q").length`) === 8, "8 quiz questions " + tag);
    await evalJs(`EgretLogic.QUIZ.forEach((q,i)=>{document.querySelector('input[name="q'+i+'"][value="'+q.ans+'"]').click()});
                  document.getElementById("quizSubmit").click()`);
    check(await evalJs(`document.getElementById("quizResult").textContent.includes("8 / 8")`), "quiz 8/8 " + tag);

    // Bangla toggle + digits
    await evalJs(`document.getElementById("langToggle").click()`);
    check(await evalJs(`document.getElementById("appSub").textContent.includes("বক")`), "BN subtitle " + tag);
    await evalJs(`document.querySelector('[data-tab="species"]').click()`);
    check(await evalJs(`document.getElementById("spCount").textContent.includes("৯")`), "BN digits count " + tag);
    await evalJs(`localStorage.clear();location.reload()`);
    await sleep(500);
  }
  const external = requests.filter(u => /^https?:/.test(u));
  check(external.length === 0, "zero network requests");
  check(errors.length === 0, "zero page errors: " + errors.join("; "));
  ws.close();
} finally {
  proc.kill("SIGKILL");
}
console.log(`\n${pass}/${pass + fail} smoke checks passed`);
process.exit(fail ? 1 : 0);
