"use strict";

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

window.addEventListener("scroll", () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  $("#progress").style.width = pct + "%";
});

(function emailInspector() {
  const found = new Set();
  const total = Object.keys(FLAGS).length;
  const info = $("#flagInfo");
  const startMsg = "👆 Click a highlighted area to learn why it is suspicious.";
  $("#flagTotal").textContent = total;

  $("#emailBox").addEventListener("click", (e) => {
    const hot = e.target.closest(".hot");
    if (!hot) return;
    e.preventDefault();
    const key = hot.dataset.flag;
    found.add(key);
    hot.classList.add("found");
    const f = FLAGS[key];
    info.replaceChildren(el("h4", null, "🚩 " + f.title), el("p", null, f.text));
    $("#flagCount").textContent = found.size;
    if (found.size === total) info.append(el("p", "win", "🎉 Excellent! You found all the red flags."));
  });

  $("#flagReset").addEventListener("click", () => {
    found.clear();
    $$(".hot").forEach((h) => h.classList.remove("found"));
    $("#flagCount").textContent = 0;
    info.replaceChildren(document.createTextNode(startMsg));
  });
})();

function analyzeUrl(raw) {
  const input = raw.trim();
  if (!input) return { error: "Please enter a URL." };

  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(input);
  let url;
  try { url = new URL(hasScheme ? input : "https://" + input); }
  catch { return { error: "That doesn't look like a valid URL." }; }

  const host = url.hostname.toLowerCase();
  const parts = host.split(".");
  const label = parts.length >= 2 ? parts[parts.length - 2] : host;
  const findings = [];
  let score = 0;
  const add = (pts, msg) => { score += pts; findings.push(msg); };

  if (hasScheme && url.protocol === "http:") add(2, "Uses plain HTTP, so the connection isn't encrypted.");
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) add(3, "Uses a raw IP address instead of a domain name.");
  if (url.username || url.password) add(3, "Contains '@' credentials, a trick that hides the real destination.");
  if (host.includes("xn--")) add(3, "Uses punycode (xn--), which can hide lookalike characters.");
  if (parts.length >= 5) add(2, "Has many subdomains, a common way to fake a trusted name.");
  if ((host.match(/-/g) || []).length >= 1) add(1, "Hyphens in the domain are often used in lookalike sites.");
  if (/[a-z]/.test(label) && /\d/.test(label)) add(2, `Domain name "${label}" mixes letters and digits, which could be a lookalike (e.g. paypa1).`);
  if (/(login|signin|verify|secure|update|account|confirm|wallet|bank)/.test(host)) add(2, "Domain contains sensitive keywords (login, verify, secure...).");
  if (/\.(xyz|top|click|work|tk|gq|ml|cf|zip|country|loan)$/.test(host)) add(1, "Uses a top-level domain frequently abused in scams.");
  if (/^(bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly|rb\.gy)$/.test(host)) add(2, "Link shortener: you can't see the real destination.");
  if (input.length > 75) add(1, "Very long URL, which can hide the real destination.");
  if (/[?&](redirect|url|next|return)=/i.test(url.search)) add(1, "Contains a redirect parameter that may forward you elsewhere.");

  return { host, label, findings, score };
}

(function urlUi() {
  const out = $("#urlResult");
  function run() {
    const r = analyzeUrl($("#urlInput").value);
    out.classList.remove("hidden", "low", "mid", "high");
    out.replaceChildren();
    if (r.error) { out.classList.add("mid"); out.append(el("p", null, r.error)); return; }

    let level, title;
    if (r.score >= 4)      { level = "high"; title = "🔴 High risk: likely phishing"; }
    else if (r.score >= 2) { level = "mid";  title = "🟠 Suspicious: be careful"; }
    else                   { level = "low";  title = "🟢 No obvious red flags"; }
    out.classList.add(level);

    out.append(el("h4", null, `${title} (score ${r.score})`));
    out.append(el("p", null, "Detected host: " + r.host));
    if (r.findings.length) {
      const ul = el("ul");
      r.findings.forEach((f) => ul.append(el("li", null, f)));
      out.append(ul);
    } else {
      out.append(el("p", null, "Still verify the sender and the context before entering any information."));
    }
  }
  $("#urlBtn").addEventListener("click", run);
  $("#urlInput").addEventListener("keydown", (e) => { if (e.key === "Enter") run(); });
  $$("#urlExamples .chip").forEach((c) =>
    c.addEventListener("click", () => { $("#urlInput").value = c.dataset.url; run(); }));
})();

TACTICS.forEach((t) => {
  const c = el("article", "card");
  c.append(el("div", "icon", t.icon), el("h3", null, t.name), el("p", null, t.how),
           el("p", "example", "Example: " + t.example), el("p", "defense", "🛡️ " + t.defense));
  $("#tactics").append(c);
});

EXAMPLES.forEach((x) => {
  const c = el("article", "card");
  c.append(el("p", "muted small", x.year), el("h3", null, x.title), el("p", null, x.what));
  const ul = el("ul", "tick bad");
  x.flags.forEach((f) => ul.append(el("li", null, f)));
  c.append(el("p", "small", "Red flags:"), ul, el("p", "defense", "💡 Lesson: " + x.lesson));
  $("#examples").append(c);
});

(function checklist() {
  const box = $("#checklist");
  function update() {
    const done = $$("input:checked", box).length;
    $("#checkFill").style.width = (done / CHECKLIST.length) * 100 + "%";
    $("#checkText").textContent = `${done} of ${CHECKLIST.length} habits adopted` + (done === CHECKLIST.length ? " 🎉 Cyber-smart!" : "");
  }
  CHECKLIST.forEach((t) => {
    const label = el("label", "check");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.addEventListener("change", update);
    label.append(cb, el("span", null, t));
    box.append(label);
  });
  update();
})();

function createQuiz(root, questions) {
  let idx = 0, score = 0;
  const total = questions.length;

  const shuffle = (a) => {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  function render() {
    root.replaceChildren();
    if (idx >= total) return showResult();

    const q = questions[idx];
    let answered = false;

    const head = el("div", "quiz-head");
    head.append(el("span", null, `Question ${idx + 1} of ${total}`), el("span", null, `Score: ${score}`));
    const bar = el("div", "bar");
    const fill = el("div", "fill");
    fill.style.width = (idx / total) * 100 + "%";
    bar.append(fill);

    root.append(head, bar, el("p", "q-text", q.q));
    if (q.context) root.append(el("blockquote", "q-context", q.context));

    const items = q.options.map((text, i) => ({ text, correct: i === q.answer }));
    const ordered = q.fixed ? items : shuffle(items);
    const list = el("div", "options");
    const feedback = el("div", "feedback hidden");
    const next = el("button", "btn", idx === total - 1 ? "See Result" : "Next →");
    next.classList.add("hidden");
    next.addEventListener("click", () => { idx++; render(); });

    const buttons = ordered.map((item) => {
      const b = el("button", "option", item.text);
      b.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        if (item.correct) { score++; b.classList.add("correct"); }
        else b.classList.add("wrong");
        buttons.forEach((x) => { x.btn.disabled = true; if (x.item.correct) x.btn.classList.add("correct"); });
        feedback.textContent = (item.correct ? "✅ Correct! " : "❌ Not quite. ") + q.explain;
        feedback.classList.remove("hidden");
        next.classList.remove("hidden");
      });
      list.append(b);
      return { btn: b, item };
    });

    root.append(list, feedback, next);
  }

  function showResult() {
    const pct = Math.round((score / total) * 100);
    let msg;
    if (pct >= 80) msg = "🏆 Phishing Pro! You're hard to fool.";
    else if (pct >= 50) msg = "👍 Getting there. Review the sections above and try again.";
    else msg = "📚 Keep learning. Revisit the modules and retake the quiz.";

    const again = el("button", "btn", "Retake Quiz");
    again.addEventListener("click", () => { idx = 0; score = 0; render(); });
    root.append(el("p", "score-big", `${score} / ${total}`), el("p", "center", `${pct}%. ${msg}`), again);
    again.style.display = "block";
    again.style.margin = "16px auto 0";
  }

  render();
}

createQuiz($("#quiz"), QUIZ);
createQuiz($("#plQuiz"), PHISH_OR_LEGIT);