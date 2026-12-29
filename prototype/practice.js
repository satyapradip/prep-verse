const $ = selector => document.querySelector(selector);
const key = "prepverse.design.v1";
const fresh = () => ({ skills: {}, points: {}, pack: 0 });
const packs = [
  ["Placement mix", 0, 1, 2],
  ["Developer mix", 3, 2, 4],
  ["Core technical", 4, 0, 3]
];
let data = fresh(), temporary = false;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved?.skills && saved?.points && packs[saved.pack]) data = saved;
} catch { temporary = true; }
let tab = "practice", timed = false, round;
const weak = () => Object.keys(data.skills).map(Number).filter(id => data.skills[id].needs);
const escapeText = text => text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
function storeProgress() {
  try { localStorage.setItem(key, JSON.stringify(data)); }
  catch { temporary = true; }
}
function newRound(ids = packs[data.pack].slice(1), custom = false) {
  round = { ids, custom, results: [] };
  nextQuestion();
}
function nextQuestion() {
  const id = round.ids[round.results.length];
  round.q = id === undefined ? null : {
    id, variant: (data.skills[id]?.tries || 0) % 2,
    hint: false, choice: null, result: null, deadline: timed ? Date.now() + 60000 : null
  };
}
function submit() {
  const q = round.q;
  if (!q || q.result || q.choice === null) return;
  const variant = bank[q.id].variants[q.variant];
  const correct = q.choice === variant[3];
  const late = q.deadline !== null && Date.now() >= q.deadline;
  const needs = !correct || late || q.hint;
  const label = !correct ? "Missed" : q.hint ? "With a hint" : late ? "Over time" : "Independent";
  const code = q.id + "-" + q.variant;
  const xp = correct && !data.points[code] ? (needs ? 5 : 10) : 0;
  if (xp) data.points[code] = xp;
  const prior = data.skills[q.id];
  data.skills[q.id] = { tries: (prior?.tries || 0) + 1, needs, label };
  q.result = { id:q.id, needs, label, xp, correct, late };
  round.results.push(q.result);
  storeProgress();
  render();
}
function heading(title, subtitle, controls = "") {
  return `<div class="between heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${controls}</div>`;
}
function plan() {
  const menu = round.custom ? '<h3>Focused practice</h3>' :
    `<label for="pack" class="eyebrow">Practice set</label>
     <select id="pack">${packs.map(([name],i) => `<option value="${i}" ${i===data.pack?"selected":""}>${name}</option>`).join("")}</select>`;
  return `<aside><section class="card">${$("#trail").innerHTML}
    <div class="plan">${menu}
     ${round.ids.map((id,i) => {
       const result = round.results[i];
       return `<div class="item ${result?"done":i===round.results.length?"now":""}">
         <span class="dot">${result ? "✓" : i+1}</span>
         <div>${bank[id].subject}<small>${result?.label || bank[id].name}</small></div></div>`;
     }).join("")}
     ${round.custom?'<button class="text" data-action="restart">Back to mixed set</button>':""}
    </div></section>
    <div class="tip"><strong>${timed?"One minute per question":"When you go blank"}</strong>
    <p>${timed?"Keep going after the clock runs out. We'll save that question for review.":"Try the smallest example you can think of. Say what you know before you solve."}</p></div></aside>`;
}
function feedback(q, item) {
  const [,, choices, correct, explanation] = item;
  const r = q.result;
  const title = !r.correct ? "Let's trace it" : r.needs ? "You got there" : "Solved independently";
  return `<div class="feedback ${r.correct?"good":""}" role="status">
    <h3>${title}${r.xp?" · +"+r.xp+" XP":""}</h3>
    <p>Your answer was <b>${choices[q.choice]}</b>.${r.correct?"":" The answer is <b>"+choices[correct]+"</b>."}</p>
    <p>${explanation}</p>
    ${r.needs?`<p><b>Saved for review.</b> ${r.late?"You went over time. ":""}${q.hint?"Try the next example without the hint.":"Try another example at your own pace."}</p>`:""}
  </div>
  <details><summary>Explain it out loud</summary><p>${bank[q.id].say}</p>
    <details><summary>Compare your explanation</summary><p>${bank[q.id].answer}</p></details>
  </details>
  <div class="actions row"><button class="primary" data-action="next">${round.results.length===round.ids.length?"See results":"Next question"} →</button></div>`;
}
function exercise() {
  const q = round.q, skill = bank[q.id], item = skill.variants[q.variant];
  const number = round.results.length + (q.result ? 0 : 1);
  return `<article class="card exercise">
    <div class="between"><span class="eyebrow">Question ${number} of ${round.ids.length}</span>
      <strong id="clock">${q.deadline?"": "Untimed"}</strong></div>
    <div class="steps">${round.ids.map((_,i)=>`<span class="${i<number?"on":""}"></span>`).join("")}</div>
    <span class="subject">${skill.subject} · ${skill.name}</span>
    <h2 class="prompt" id="prompt">${item[0]}</h2>
    ${item[1]?`<pre>${escapeText(item[1])}</pre>`:""}
    ${q.result ? feedback(q,item) : `
      <div class="answers" role="radiogroup" aria-labelledby="prompt">
      ${item[2].map((answer,i)=>`<label><input type="radio" name="choice" value="${i}" ${q.choice===i?"checked":""}>
        <span class="option"><b>${"ABCD"[i]}</b>${answer}</span></label>`).join("")}</div>
      ${q.hint?`<div class="tip" role="status"><strong>First step</strong><p>${skill.hint}</p></div>`:""}
      <div class="between actions">
        ${q.hint?'<span>Hint used</span>':'<button class="text" data-action="hint">I\'m stuck</button>'}
        <button data-action="check" class="primary" ${q.choice===null?"disabled":""}>Check answer →</button>
      </div>`}
  </article>`;
}
function summary() {
  const wins = round.results.filter(r=>!r.needs).length;
  const xp = round.results.reduce((sum,r)=>sum+r.xp,0);
  return `<section class="card exercise"><div class="subject">Set complete · +${xp} XP</div>
    <h2 class="prompt">${wins} of ${round.ids.length} solved independently</h2>
    ${round.results.map(r=>`<div class="between item"><span>${bank[r.id].name}</span><small>${r.label}</small></div>`).join("")}
    <p>${weak().length ? "Try a different example for each saved topic. Revisit the rule tomorrow." : "Your queue is clear. Try explaining one answer without looking at the note."}</p>
    <div class="between actions"><button class="secondary" data-action="restart">New set</button>
    <button class="primary" data-tab="${weak().length?"review":"notes"}">${weak().length?"Review topics":"Quick notes"} →</button></div></section>`;
}
function practice() {
  const mode = round.q && !round.q.result ? `<div class="mode" role="group" aria-label="Practice pace">
    <button data-action="untimed" aria-pressed="${!timed}">Untimed</button>
    <button data-action="timed" aria-pressed="${timed}">60s drill</button></div>`:"";
  return heading("Today’s practice", round.custom?"Focus on one topic at a time.":"Three questions. Take them at your own pace.",mode)
    + `<div class="grid">${round.q?exercise():summary()}${plan()}</div>`;
}
function review() {
  const ids = weak();
  return heading("Review", "Missed, assisted and over-time questions land here.")
   + `<div class="stack">${ids.length?ids.map(id=>{
     const skill = bank[id];
     return `<section class="card entry between"><div>
       <span class="subject">${skill.subject} · ${data.skills[id].label}</span>
       <h2 class="prompt">${skill.name}</h2><p>${skill.rule}</p></div>
       <button class="primary" data-retry="${id}">Try another →</button></section>`;
   }).join(""):`<section class="card entry"><h2>Your review queue is clear</h2>
     <p>One independent solve clears a topic in this demo. Each topic has two alternating examples.</p>
     <button class="text" data-tab="practice">Back to practice →</button></section>`}</div>
   <div class="tip"><strong>How rewards work</strong><p>Earn 10 XP for an independent correct answer or 5 XP with help or extra time. Each example awards points once.</p></div>`;
}
function notes() {
  return heading("Quick notes", "Five minutes left? Explain each rule with one example.",'<button class="secondary" data-action="print">Print notes</button>')
  + `<div class="notes">${bank.map((skill,id)=>`<article class="card entry">
    <span class="subject">${skill.subject}</span><h3>${skill.name}</h3><p>${skill.rule}</p>
    <details><summary>Say it out loud</summary><p>${skill.say}</p><details><summary>Check the key idea</summary><p>${skill.answer}</p></details></details>
    <button class="text" data-retry="${id}">Practise →</button></article>`).join("")}
    <article class="tip"><h3>Before you start</h3><p>Check the instructions and your setup. If you go blank, name the input, walk through a tiny example and explain your first workable idea.</p></article></div>`;
}
function updateClock() {
  const el = $("#clock"), q = round.q;
  if (!el || !q?.deadline) return;
  const seconds = Math.ceil((q.deadline - Date.now()) / 1000);
  el.textContent = q.result ? (q.result.late?"Over time":"On time") : seconds>0 ? seconds+"s left" : "Time’s up · keep going";
}
function render() {
  document.querySelectorAll("nav button").forEach(btn=>{
    if (btn.dataset.tab === tab) btn.setAttribute("aria-current","page");
    else btn.removeAttribute("aria-current");
  });
  $("#points").textContent = Object.values(data.points).reduce((a,b)=>a+b,0)+" XP";
  $("#badge").textContent = weak().length || "";
  $("#storage").textContent = temporary ? "Demo · Temporary session only" : "Design demo · Review and XP saved in this browser";
  $("#main").innerHTML = ({practice, review, notes})[tab]();
  updateClock();
}
document.addEventListener("change",e=>{
  if (e.target.name === "choice") {
    round.q.choice = Number(e.target.value);
    $('[data-action="check"]').disabled = false;
  }
  if (e.target.id === "pack") {
    data.pack = Number(e.target.value);
    storeProgress();
    newRound();
    render();
    $("#pack").focus();
  }
});
document.addEventListener("click",e=>{
  const button = e.target.closest("button");
  if (!button) return;
  const {action, retry} = button.dataset;
  if (button.id === "reset") {
    if (!confirm("Clear all demo progress in this browser?")) return;
    data = fresh(); storeProgress(); timed = false; tab = "practice"; newRound();
  } else if (button.dataset.tab) tab = button.dataset.tab;
  else if (retry !== undefined) {
    timed = false; tab = "practice"; newRound([Number(retry)],true);
  } else if (action === "check") {
    submit();
    $(".feedback").tabIndex = -1;
    $(".feedback").focus();
    return;
  } else if (action === "hint") {
    round.q.hint = true;
    render();
    $(".exercise .tip").tabIndex = -1;
    $(".exercise .tip").focus();
    return;
  } else if (action === "timed" || action === "untimed") {
    if (timed === (action === "timed")) return;
    timed = !timed;
    round.q.deadline = timed ? Date.now()+60000 : null;
  } else if (action === "next") nextQuestion();
  else if (action === "restart") newRound();
  else if (action === "print") return window.print();
  render();
  $("#main").focus({preventScroll:true});
  window.scrollTo(0,0);
});
newRound();
render();
setInterval(updateClock, 500);
