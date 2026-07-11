/* KPPSC Prep — application logic (vanilla JS, no dependencies, offline-first).
   All progress persists in localStorage under one key. */

(function () {
  "use strict";

  const STORE_KEY = "kppsc-prep-v1";
  const STATUS_LABELS = ["Not started", "Learning", "Revised", "Mastered"];
  const DAY_MS = 86400000;

  /* ---------- State ---------- */
  const defaults = () => ({
    examDate: "2026-10-01",
    dailyHours: 6,
    theme: null,
    topics: {},        // pid -> { idx: 0..3 }
    quizStats: {},     // pid -> { attempted, correct }
    mockHistory: [],   // { date, scope, total, correct, sec }
    cards: {},         // "pid:i" -> { due, iv, ease }
    tasksDone: {},     // taskId -> true
    activity: {},      // "YYYY-MM-DD" -> true
    essays: []         // { topic, words, score, date }
  });

  let S = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign(defaults(), JSON.parse(raw));
    } catch (e) { /* corrupted store — start fresh */ }
    return defaults();
  }
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }

  function todayKey(d) {
    const t = d || new Date();
    return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
  }
  function logActivity() { S.activity[todayKey()] = true; save(); }

  /* ---------- Helpers ---------- */
  const $ = (sel, el) => (el || document).querySelector(sel);
  const view = () => $("#view");
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function toast(msg) {
    const region = $("#toast-region");
    const el = document.createElement("div");
    el.className = "toast"; el.textContent = msg;
    region.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmtDate(d) { return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }); }

  function daysToExam() {
    const exam = new Date(S.examDate + "T09:00:00");
    return Math.max(0, Math.ceil((exam - new Date()) / DAY_MS));
  }

  function paperProgress(pid) {
    const paper = SYLLABUS.find(p => p.id === pid);
    const st = S.topics[pid] || {};
    let pts = 0;
    paper.topics.forEach((_, i) => { pts += (st[i] || 0); });
    return pts / (paper.topics.length * 3); // mastered = 3 points
  }
  function overallProgress() {
    let w = 0, total = 0;
    SYLLABUS.forEach(p => { w += paperProgress(p.id) * p.marks; total += p.marks; });
    return total ? w / total : 0;
  }

  function quizAccuracy(pid) {
    const q = S.quizStats[pid];
    if (!q || !q.attempted) return null;
    return q.correct / q.attempted;
  }

  function streak() {
    let n = 0;
    const d = new Date();
    if (!S.activity[todayKey(d)]) d.setDate(d.getDate() - 1); // streak survives until today is missed
    while (S.activity[todayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function dueCardCount() {
    const now = Date.now();
    let n = 0;
    Object.keys(FLASHCARDS).forEach(pid => {
      FLASHCARDS[pid].forEach((_, i) => {
        const c = S.cards[pid + ":" + i];
        if (!c || c.due <= now) n++;
      });
    });
    return n;
  }

  /* ---------- Study plan generation ----------
     Deterministic week-by-week plan from today to the exam:
     Phase 1 Foundation (~55% of weeks): first full pass over every topic,
       papers interleaved and weighted by marks.
     Phase 2 Revision (~30%): second pass, grouped by paper.
     Phase 3 Final (~15%): mocks, past papers, weak areas. */
  function buildPlan() {
    const totalDays = daysToExam();
    const weeks = Math.max(1, Math.floor(totalDays / 7));
    const fWeeks = Math.max(1, Math.round(weeks * 0.55));
    const rWeeks = Math.max(1, Math.round(weeks * 0.30));
    const finalWeeks = Math.max(1, weeks - fWeeks - rWeeks);

    // Interleave topics across papers proportional to marks.
    const queues = SYLLABUS.map(p => ({ pid: p.id, name: p.name, marks: p.marks, topics: p.topics.map((t, i) => ({ pid: p.id, paper: p.name, idx: i, text: t })) }));
    const all = [];
    let remaining = queues.reduce((s, q) => s + q.topics.length, 0);
    while (remaining > 0) {
      queues.forEach(q => {
        const take = q.marks >= 200 ? 2 : 1; // double-mark papers get two slots per round
        for (let k = 0; k < take && q.topics.length; k++) { all.push(q.topics.shift()); remaining--; }
      });
    }

    const plan = [];
    const perWeek = Math.ceil(all.length / fWeeks);
    for (let w = 0; w < fWeeks; w++) {
      plan.push({
        phase: "Foundation",
        title: "Learn new topics — first pass",
        topics: all.slice(w * perWeek, (w + 1) * perWeek),
        extras: ["20 MCQs daily (mixed papers)", "Review due flashcards daily", "One précis OR essay outline this week", "Read current-affairs digest (30 min daily)"]
      });
    }
    // Revision: group papers into revision weeks.
    const perRev = Math.ceil(SYLLABUS.length / rWeeks);
    for (let w = 0; w < rWeeks; w++) {
      const papers = SYLLABUS.slice(w * perRev, (w + 1) * perRev);
      plan.push({
        phase: "Revision",
        title: "Second pass: " + (papers.map(p => p.name).join(", ") || "all papers"),
        topics: [],
        extras: ["Re-attempt every topic marked 'Learning'", "40 MCQs daily from this week's papers", "All due flashcards daily", "One full timed essay this week", "Solve one past paper per paper"]
      });
    }
    for (let w = 0; w < finalWeeks; w++) {
      plan.push({
        phase: "Final",
        title: "Mocks and weak areas",
        topics: [],
        extras: ["One full mock test every 2 days", "Drill weakest subjects (see Progress page)", "Rapid revision from flashcards only", "Précis + essay under exam timing", "Sleep, health and exam-day logistics"]
      });
    }
    return plan;
  }
  function currentWeekIndex(planLength) {
    // Week 0 starts today at first render of the plan; anchor on first-use date.
    if (!S.planAnchor) { S.planAnchor = todayKey(); save(); }
    const anchor = new Date(S.planAnchor + "T00:00:00");
    const idx = Math.floor((Date.now() - anchor) / (7 * DAY_MS));
    return Math.min(Math.max(0, idx), planLength - 1);
  }

  /* Daily tasks for today, derived from the current plan week. */
  function todaysTasks() {
    const plan = buildPlan();
    const wi = currentWeekIndex(plan.length);
    const week = plan[wi];
    const dow = new Date().getDay(); // 0 Sun .. 6 Sat
    const tasks = [];
    if (week.topics.length) {
      const perDay = Math.ceil(week.topics.length / 6); // 6 study days, 1 lighter day
      const dayIdx = (dow + 6) % 7; // Mon=0
      const chunk = week.topics.slice(dayIdx * perDay, dayIdx * perDay + perDay);
      chunk.forEach(t => tasks.push({ id: "t:" + todayKey() + ":" + t.pid + ":" + t.idx, label: t.paper + " — " + t.text, topic: t }));
    }
    week.extras.slice(0, 3).forEach((x, i) => tasks.push({ id: "x:" + todayKey() + ":" + i, label: x }));
    if (dueCardCount() > 0) tasks.push({ id: "fc:" + todayKey(), label: "Review " + dueCardCount() + " due flashcards" });
    return { tasks, week, weekIndex: wi, totalWeeks: plan.length };
  }

  /* ---------- Router ---------- */
  const routes = {
    dashboard: renderDashboard, syllabus: renderSyllabus, planner: renderPlanner,
    practice: renderPractice, mock: renderMock, flashcards: renderFlashcards,
    essay: renderEssay, progress: renderProgress, settings: renderSettings
  };
  function route() {
    const name = (location.hash.replace("#/", "") || "dashboard").split("?")[0];
    const fn = routes[name] || renderDashboard;
    document.querySelectorAll(".nav-link[data-route]").forEach(a =>
      a.classList.toggle("active", a.dataset.route === name));
    stopTimers();
    fn();
    view().focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  /* ---------- Timers registry (cleared on navigation) ---------- */
  let timers = [];
  function addTimer(id) { timers.push(id); }
  function stopTimers() { timers.forEach(clearInterval); timers = []; }

  /* ---------- Views ---------- */

  function renderDashboard() {
    const days = daysToExam();
    const prog = overallProgress();
    const due = dueCardCount();
    const stk = streak();
    const { tasks } = todaysTasks();
    const doneCount = tasks.filter(t => S.tasksDone[t.id]).length;

    const weakest = SYLLABUS
      .map(p => ({ p, prog: paperProgress(p.id) }))
      .sort((a, b) => a.prog - b.prog).slice(0, 3);

    view().innerHTML = `
      <h1 class="page-title">Assalam-o-Alaikum! Let's get to work.</h1>
      <p class="page-sub">KPPSC PMS — ${esc(fmtDate(new Date(S.examDate + "T00:00:00")))} · 1200 written marks + 300 viva</p>

      <div class="grid cols-2">
        <div class="card">
          <div class="stat-label" style="margin-bottom:10px">Time until exam</div>
          <div class="countdown">
            <div class="cd-unit"><div class="cd-num">${days}</div><div class="cd-lbl">days</div></div>
            <div class="cd-unit"><div class="cd-num">${Math.floor(days / 7)}</div><div class="cd-lbl">weeks</div></div>
            <div class="cd-unit"><div class="cd-num">${(days * S.dailyHours).toLocaleString()}</div><div class="cd-lbl">study hrs @ ${S.dailyHours}h/day</div></div>
          </div>
        </div>
        <div class="card">
          <div class="spread">
            <div><div class="stat-value primary">${Math.round(prog * 100)}%</div><div class="stat-label">Syllabus mastered (marks-weighted)</div></div>
            <div><div class="stat-value accent">${stk}</div><div class="stat-label">Day streak</div></div>
            <div><div class="stat-value ${due ? "warn" : ""}">${due}</div><div class="stat-label">Flashcards due</div></div>
          </div>
          <div class="bar" style="margin-top:14px"><span style="width:${Math.round(prog * 100)}%"></span></div>
        </div>
      </div>

      <div class="grid cols-2" style="margin-top:16px">
        <div class="card">
          <div class="spread"><h3 class="mt-0" style="margin-bottom:8px">Today's plan</h3>
            <span class="badge purple">${doneCount}/${tasks.length} done</span></div>
          <div id="today-tasks">${tasks.map(t => taskRowHTML(t)).join("") || '<div class="empty-state">No tasks — check the Planner.</div>'}</div>
          <a class="btn small" href="#/planner" style="margin-top:10px">Full planner →</a>
        </div>
        <div class="card">
          <h3 class="mt-0" style="margin-bottom:8px">Needs the most work</h3>
          ${weakest.map(w => `
            <div class="hbar-row">
              <span>${esc(w.p.name)}</span>
              <div class="bar"><span style="width:${Math.round(w.prog * 100)}%"></span></div>
              <span class="num">${Math.round(w.prog * 100)}%</span>
            </div>`).join("")}
          <div class="row" style="margin-top:12px">
            <a class="btn small primary" href="#/practice">Practice MCQs</a>
            <a class="btn small" href="#/syllabus">Open syllabus</a>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <h3 class="mt-0" style="margin-bottom:4px">Your papers (1500 total marks)</h3>
        <p class="page-sub" style="margin-bottom:10px">Compulsory 600 written + Viva 300 · Optionals 600</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Paper</th><th>Group</th><th>Marks</th><th>Progress</th></tr></thead>
          <tbody>
            ${SYLLABUS.map(p => `<tr>
              <td>${esc(p.name)}</td><td>${p.group}</td><td class="num">${p.marks}</td>
              <td style="min-width:130px"><div class="bar"><span style="width:${Math.round(paperProgress(p.id) * 100)}%"></span></div></td>
            </tr>`).join("")}
            <tr><td>${esc(VIVA.name)}</td><td>Compulsory</td><td class="num">${VIVA.marks}</td><td><span class="badge amber">prep near exam</span></td></tr>
          </tbody>
        </table></div>
      </div>`;

    bindTaskRows($("#today-tasks"));
  }

  function taskRowHTML(t) {
    const done = !!S.tasksDone[t.id];
    return `<div class="task-row ${done ? "done" : ""}">
      <input type="checkbox" id="${esc(t.id)}" data-task="${esc(t.id)}" ${done ? "checked" : ""}>
      <label for="${esc(t.id)}">${esc(t.label)}</label>
    </div>`;
  }
  function bindTaskRows(container) {
    if (!container) return;
    container.querySelectorAll("input[data-task]").forEach(cb => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.task;
        if (cb.checked) { S.tasksDone[id] = true; logActivity(); } else { delete S.tasksDone[id]; }
        save();
        cb.closest(".task-row").classList.toggle("done", cb.checked);
      });
    });
  }

  function renderSyllabus() {
    view().innerHTML = `
      <h1 class="page-title">Syllabus tracker</h1>
      <p class="page-sub">Tap a topic's status to cycle: Not started → Learning → Revised → Mastered. Progress is weighted by paper marks.</p>
      <div class="stack" id="papers"></div>`;
    const wrap = $("#papers");
    SYLLABUS.forEach(p => {
      const st = S.topics[p.id] || {};
      const prog = Math.round(paperProgress(p.id) * 100);
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="paper-head" role="button" tabindex="0" aria-expanded="false">
          <h3>${esc(p.name)}</h3>
          <div class="paper-meta">
            <span class="badge ${p.group === "Compulsory" ? "purple" : "green"}">${p.group} · ${p.marks}</span>
            <span class="num" style="font-size:.85rem;color:var(--fg-muted)">${prog}%</span>
          </div>
        </div>
        <div class="bar" style="margin-top:10px"><span style="width:${prog}%"></span></div>
        <div class="topics" hidden>
          ${p.topics.map((t, i) => {
            const s = st[i] || 0;
            return `<div class="topic-row ${s === 3 ? "done" : ""}">
              <span class="t-name">${esc(t)}</span>
              <button class="status-btn s${s}" data-pid="${p.id}" data-idx="${i}">${STATUS_LABELS[s]}</button>
            </div>`;
          }).join("")}
        </div>`;
      const head = $(".paper-head", card);
      const topicsEl = $(".topics", card);
      const toggle = () => {
        topicsEl.hidden = !topicsEl.hidden;
        head.setAttribute("aria-expanded", String(!topicsEl.hidden));
      };
      head.addEventListener("click", toggle);
      head.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      topicsEl.querySelectorAll(".status-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const pid = btn.dataset.pid, idx = btn.dataset.idx;
          S.topics[pid] = S.topics[pid] || {};
          const next = ((S.topics[pid][idx] || 0) + 1) % 4;
          S.topics[pid][idx] = next;
          logActivity(); save();
          btn.className = "status-btn s" + next;
          btn.textContent = STATUS_LABELS[next];
          btn.closest(".topic-row").classList.toggle("done", next === 3);
          const pr = Math.round(paperProgress(pid) * 100);
          $(".bar > span", card).style.width = pr + "%";
          $(".num", card).textContent = pr + "%";
        });
      });
      wrap.appendChild(card);
    });
  }

  function renderPlanner() {
    const plan = buildPlan();
    const wi = currentWeekIndex(plan.length);
    const { tasks } = todaysTasks();
    view().innerHTML = `
      <h1 class="page-title">Study planner</h1>
      <p class="page-sub">${plan.length} weeks until the exam · Foundation → Revision → Final mocks. The plan recalculates automatically as the exam approaches.</p>

      <div class="card">
        <div class="spread"><h3 class="mt-0" style="margin-bottom:8px">Today (${esc(fmtDate(new Date()))})</h3>
        <span class="badge purple">Week ${wi + 1} of ${plan.length}</span></div>
        <div id="today-tasks">${tasks.map(t => taskRowHTML(t)).join("")}</div>
      </div>

      <div class="card" style="margin-top:16px">
        <h3 class="mt-0">Week-by-week roadmap</h3>
        ${plan.map((w, i) => `
          <div class="week-block ${i === wi ? "current" : ""}">
            <h4>Week ${i + 1} — <span class="badge ${w.phase === "Foundation" ? "purple" : w.phase === "Revision" ? "amber" : "green"}">${w.phase}</span> ${i === wi ? "· current week" : ""}</h4>
            <div style="font-size:.88rem;color:var(--fg-muted)">${esc(w.title)}</div>
            ${w.topics.length ? `<details style="margin-top:6px"><summary style="cursor:pointer;font-size:.85rem">${w.topics.length} topics this week</summary>
              <ul style="font-size:.85rem;margin:8px 0 0;padding-left:20px">${w.topics.map(t => `<li>${esc(t.paper)} — ${esc(t.text)}</li>`).join("")}</ul></details>` : ""}
            <ul style="font-size:.83rem;color:var(--fg-muted);margin:8px 0 0;padding-left:20px">${w.extras.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          </div>`).join("")}
      </div>`;
    bindTaskRows($("#today-tasks"));
  }

  /* ---------- MCQ practice ---------- */
  let quizState = null;

  function renderPractice() {
    view().innerHTML = `
      <h1 class="page-title">MCQ practice</h1>
      <p class="page-sub">Instant feedback with explanations. Accuracy per paper feeds your Progress page.</p>
      <div class="card">
        <div class="field">
          <label for="q-paper">Choose a paper</label>
          <select id="q-paper">
            <option value="__all__">All papers (mixed)</option>
            ${SYLLABUS.filter(p => QUESTIONS[p.id]).map(p => `<option value="${p.id}">${esc(p.name)} (${QUESTIONS[p.id].length} questions)</option>`).join("")}
          </select>
        </div>
        <button class="btn primary" id="q-start">Start practice</button>
      </div>
      <div id="quiz-area" style="margin-top:16px"></div>`;
    $("#q-start").addEventListener("click", () => {
      const pid = $("#q-paper").value;
      let pool = [];
      if (pid === "__all__") {
        Object.keys(QUESTIONS).forEach(k => QUESTIONS[k].forEach(q => pool.push({ ...q, pid: k })));
      } else {
        pool = QUESTIONS[pid].map(q => ({ ...q, pid }));
      }
      quizState = { pool: shuffle(pool), i: 0, correct: 0, answered: false };
      renderQuizQuestion();
    });
  }

  function renderQuizQuestion() {
    const area = $("#quiz-area");
    if (!area || !quizState) return;
    if (quizState.i >= quizState.pool.length) {
      area.innerHTML = `<div class="card"><h3 class="mt-0">Round complete</h3>
        <p>You scored <strong>${quizState.correct} / ${quizState.pool.length}</strong> (${Math.round(quizState.correct / quizState.pool.length * 100)}%).</p>
        <button class="btn primary" onclick="location.reload()">Practice again</button></div>`;
      return;
    }
    const q = quizState.pool[quizState.i];
    const paper = SYLLABUS.find(p => p.id === q.pid);
    area.innerHTML = `<div class="card">
      <div class="spread" style="margin-bottom:10px">
        <span class="badge purple">${esc(paper ? paper.name : q.pid)}</span>
        <span style="font-size:.85rem;color:var(--fg-muted)">Q ${quizState.i + 1} / ${quizState.pool.length} · Score ${quizState.correct}</span>
      </div>
      <p style="font-weight:600;margin-top:0">${esc(q.q)}</p>
      <div id="opts">${q.options.map((o, i) => `<button class="quiz-option" data-i="${i}">${esc(o)}</button>`).join("")}</div>
      <div id="q-exp"></div>
      <div class="row" style="margin-top:12px"><button class="btn" id="q-next" disabled>Next question</button></div>
    </div>`;
    area.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        if (quizState.answered) return;
        quizState.answered = true;
        const chosen = Number(btn.dataset.i);
        const right = chosen === q.a;
        if (right) quizState.correct++;
        area.querySelectorAll(".quiz-option").forEach((b, i) => {
          b.disabled = true;
          if (i === q.a) b.classList.add("correct");
          else if (i === chosen) b.classList.add("wrong");
        });
        $("#q-exp").innerHTML = `<div class="quiz-exp"><strong>${right ? "Correct." : "Incorrect."}</strong> ${esc(q.exp)}</div>`;
        $("#q-next").disabled = false;
        const st = S.quizStats[q.pid] = S.quizStats[q.pid] || { attempted: 0, correct: 0 };
        st.attempted++; if (right) st.correct++;
        logActivity(); save();
      });
    });
    $("#q-next").addEventListener("click", () => { quizState.i++; quizState.answered = false; renderQuizQuestion(); });
  }

  /* ---------- Mock test ---------- */
  let mock = null;

  function renderMock() {
    view().innerHTML = `
      <h1 class="page-title">Mock test</h1>
      <p class="page-sub">Timed, no feedback until the end — like the real hall. Results are saved to your history.</p>
      <div class="card" id="mock-setup">
        <div class="grid cols-3">
          <div class="field"><label for="m-scope">Scope</label>
            <select id="m-scope">
              <option value="__all__">All papers (mixed)</option>
              ${SYLLABUS.filter(p => QUESTIONS[p.id]).map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("")}
            </select></div>
          <div class="field"><label for="m-count">Questions</label>
            <select id="m-count"><option>10</option><option selected>20</option><option>30</option></select></div>
          <div class="field"><label for="m-time">Seconds per question</label>
            <select id="m-time"><option>30</option><option selected>45</option><option>60</option></select></div>
        </div>
        <button class="btn primary" id="m-start">Start mock test</button>
      </div>
      <div id="mock-area" style="margin-top:16px"></div>
      ${mockHistoryHTML()}`;
    $("#m-start").addEventListener("click", startMock);
  }

  function mockHistoryHTML() {
    if (!S.mockHistory.length) return "";
    const rows = S.mockHistory.slice().reverse().slice(0, 10).map(m => `
      <tr><td>${esc(m.date)}</td><td>${esc(m.scope)}</td>
      <td class="num">${m.correct}/${m.total}</td>
      <td class="num">${Math.round(m.correct / m.total * 100)}%</td></tr>`).join("");
    return `<div class="card" style="margin-top:16px"><h3 class="mt-0">Recent mock results</h3>
      <div class="table-wrap"><table><thead><tr><th>Date</th><th>Scope</th><th>Score</th><th>%</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
  }

  function startMock() {
    const scope = $("#m-scope").value;
    const count = Number($("#m-count").value);
    const perQ = Number($("#m-time").value);
    let pool = [];
    if (scope === "__all__") Object.keys(QUESTIONS).forEach(k => QUESTIONS[k].forEach(q => pool.push({ ...q, pid: k })));
    else pool = QUESTIONS[scope].map(q => ({ ...q, pid: scope }));
    const qs = shuffle(pool).slice(0, Math.min(count, pool.length));
    const scopeName = scope === "__all__" ? "Mixed" : (SYLLABUS.find(p => p.id === scope) || {}).name || scope;
    mock = { qs, i: 0, answers: new Array(qs.length).fill(null), secLeft: qs.length * perQ, scopeName };
    $("#mock-setup").hidden = true;
    const t = setInterval(() => {
      if (!mock) return clearInterval(t);
      mock.secLeft--;
      const el = $("#m-timer");
      if (el) {
        el.textContent = fmtClock(mock.secLeft);
        el.classList.toggle("low", mock.secLeft < 60);
      }
      if (mock.secLeft <= 0) { clearInterval(t); finishMock(); }
    }, 1000);
    addTimer(t);
    renderMockQuestion();
  }
  function fmtClock(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function renderMockQuestion() {
    const area = $("#mock-area");
    if (!area || !mock) return;
    if (mock.i >= mock.qs.length) return finishMock();
    const q = mock.qs[mock.i];
    area.innerHTML = `<div class="card">
      <div class="timer-big ${mock.secLeft < 60 ? "low" : ""}" id="m-timer">${fmtClock(mock.secLeft)}</div>
      <hr class="divider">
      <div class="spread" style="margin-bottom:10px">
        <span class="badge purple">Question ${mock.i + 1} / ${mock.qs.length}</span>
      </div>
      <p style="font-weight:600;margin-top:0">${esc(q.q)}</p>
      ${q.options.map((o, i) => `<button class="quiz-option" data-i="${i}">${esc(o)}</button>`).join("")}
      <div class="row" style="margin-top:10px">
        <button class="btn" id="m-skip">Skip</button>
      </div>
    </div>`;
    area.querySelectorAll(".quiz-option").forEach(btn => btn.addEventListener("click", () => {
      mock.answers[mock.i] = Number(btn.dataset.i);
      mock.i++; renderMockQuestion();
    }));
    $("#m-skip").addEventListener("click", () => { mock.i++; renderMockQuestion(); });
  }

  function finishMock() {
    if (!mock) return;
    stopTimers();
    const correct = mock.qs.reduce((s, q, i) => s + (mock.answers[i] === q.a ? 1 : 0), 0);
    S.mockHistory.push({ date: todayKey(), scope: mock.scopeName, total: mock.qs.length, correct });
    logActivity(); save();
    const area = $("#mock-area");
    const pct = Math.round(correct / mock.qs.length * 100);
    area.innerHTML = `<div class="card">
      <h3 class="mt-0">Result: ${correct} / ${mock.qs.length} (${pct}%)</h3>
      <div class="bar ${pct >= 60 ? "green" : ""}" style="margin-bottom:14px"><span style="width:${pct}%"></span></div>
      <p style="font-size:.9rem;color:var(--fg-muted)">${pct >= 70 ? "Strong performance — keep this level." : pct >= 50 ? "Decent, but push for 70%+. Review every miss below." : "Below the safe zone. Re-study these areas, then retest."}</p>
      ${mock.qs.map((q, i) => {
        const ok = mock.answers[i] === q.a;
        const skipped = mock.answers[i] === null;
        return `<div style="border-top:1px solid var(--border);padding:12px 0">
          <div style="font-weight:600;font-size:.92rem">${i + 1}. ${esc(q.q)}
            <span class="badge ${ok ? "green" : "red"}">${ok ? "correct" : skipped ? "skipped" : "wrong"}</span></div>
          <div style="font-size:.86rem;margin-top:4px">Answer: <strong>${esc(q.options[q.a])}</strong>${!ok && !skipped ? " · You chose: " + esc(q.options[mock.answers[i]]) : ""}</div>
          <div style="font-size:.84rem;color:var(--fg-muted);margin-top:2px">${esc(q.exp)}</div>
        </div>`;
      }).join("")}
      <button class="btn primary" style="margin-top:14px" onclick="location.hash='#/mock';location.reload()">New mock</button>
    </div>`;
    mock = null;
  }

  /* ---------- Flashcards (SM-2 lite) ---------- */
  let fcState = null;

  function dueCards() {
    const now = Date.now();
    const due = [];
    Object.keys(FLASHCARDS).forEach(pid => {
      FLASHCARDS[pid].forEach((c, i) => {
        const key = pid + ":" + i;
        const meta = S.cards[key];
        if (!meta || meta.due <= now) due.push({ ...c, key, pid });
      });
    });
    return shuffle(due);
  }

  function renderFlashcards() {
    const due = dueCards();
    if (!due.length) {
      view().innerHTML = `<h1 class="page-title">Flashcards</h1>
        <div class="card empty-state">All caught up — no cards due right now. Come back later today or tomorrow.<br><br>
        <span class="badge green">Spaced repetition is working</span></div>`;
      return;
    }
    fcState = { due, i: 0, flipped: false };
    view().innerHTML = `
      <h1 class="page-title">Flashcards</h1>
      <p class="page-sub"><span id="fc-count">${due.length}</span> cards due · tap the card to flip, then grade yourself honestly.</p>
      <div id="fc-area"></div>`;
    renderCard();
  }

  function renderCard() {
    const area = $("#fc-area");
    if (!fcState || fcState.i >= fcState.due.length) {
      area.innerHTML = `<div class="card empty-state">Session done. Well played — consistency beats cramming.</div>`;
      return;
    }
    const c = fcState.due[fcState.i];
    const paper = SYLLABUS.find(p => p.id === c.pid);
    area.innerHTML = `
      <div class="card flashcard" id="fc-card" role="button" tabindex="0" aria-label="Flashcard, tap to flip">
        <span class="badge purple">${esc(paper ? paper.name : c.pid)}</span>
        <div class="fc-side">${fcState.flipped ? "Answer" : "Question"}</div>
        <div>${esc(fcState.flipped ? c.b : c.f)}</div>
      </div>
      <div class="fc-controls" style="margin-top:14px">
        ${fcState.flipped ? `
          <button class="btn danger" data-g="0">Again</button>
          <button class="btn" data-g="1">Hard</button>
          <button class="btn" data-g="2">Good</button>
          <button class="btn primary" data-g="3">Easy</button>
        ` : `<button class="btn primary" id="fc-flip">Show answer</button>`}
      </div>
      <p style="text-align:center;font-size:.82rem;color:var(--fg-muted);margin-top:10px">${fcState.due.length - fcState.i} remaining</p>`;
    const flip = () => { fcState.flipped = !fcState.flipped; renderCard(); };
    $("#fc-card").addEventListener("click", flip);
    $("#fc-card").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    const flipBtn = $("#fc-flip");
    if (flipBtn) flipBtn.addEventListener("click", e => { e.stopPropagation(); flip(); });
    area.parentElement.querySelectorAll("[data-g]").forEach(btn => btn.addEventListener("click", () => gradeCard(Number(btn.dataset.g))));
  }

  function gradeCard(grade) {
    const c = fcState.due[fcState.i];
    const meta = S.cards[c.key] || { iv: 0, ease: 2.3 };
    if (grade === 0) { meta.iv = 0; meta.ease = Math.max(1.3, meta.ease - 0.2); }
    else if (grade === 1) { meta.iv = Math.max(1, Math.round(meta.iv * 1.2)) || 1; meta.ease = Math.max(1.3, meta.ease - 0.05); }
    else if (grade === 2) { meta.iv = meta.iv ? Math.round(meta.iv * meta.ease) : 1; }
    else { meta.iv = meta.iv ? Math.round(meta.iv * meta.ease * 1.3) : 3; meta.ease = Math.min(3, meta.ease + 0.05); }
    meta.due = Date.now() + (meta.iv === 0 ? 10 * 60 * 1000 : meta.iv * DAY_MS); // "Again" comes back in 10 min
    S.cards[c.key] = meta;
    logActivity(); save();
    if (grade === 0) fcState.due.push(c); // re-queue failed card this session
    fcState.i++; fcState.flipped = false;
    renderCard();
  }

  /* ---------- Essay & précis ---------- */
  function renderEssay() {
    const done = S.essays.length;
    view().innerHTML = `
      <h1 class="page-title">Essay &amp; précis practice</h1>
      <p class="page-sub">English Essay and Précis are where most candidates fail — write, don't just read. ${done} practice essays logged.</p>

      <div class="grid cols-2">
        <div class="card">
          <h3 class="mt-0">Essay topics (past-paper style)</h3>
          <div class="field">
            <select id="e-topic">${ESSAY_TOPICS.map(t => `<option>${esc(t.topic)}</option>`).join("")}</select>
          </div>
          <div class="row">
            <button class="btn" id="e-random">Random topic</button>
            <button class="btn primary" id="e-start">Write now</button>
          </div>
        </div>
        <div class="card">
          <h3 class="mt-0">Précis method</h3>
          <ol style="font-size:.88rem;padding-left:20px;margin:0">${PRECIS_STEPS.map(s => `<li style="margin-bottom:6px">${esc(s)}</li>`).join("")}</ol>
        </div>
      </div>
      <div id="e-area" style="margin-top:16px"></div>
      ${done ? `<div class="card" style="margin-top:16px"><h3 class="mt-0">Essay log</h3>
        <div class="table-wrap"><table><thead><tr><th>Date</th><th>Topic</th><th>Words</th><th>Checklist</th></tr></thead>
        <tbody>${S.essays.slice().reverse().slice(0, 10).map(e => `<tr><td>${esc(e.date)}</td><td>${esc(e.topic)}</td><td class="num">${e.words}</td><td class="num">${e.score}/${ESSAY_CHECKLIST.length}</td></tr>`).join("")}</tbody></table></div></div>` : ""}`;

    $("#e-random").addEventListener("click", () => {
      const sel = $("#e-topic");
      sel.selectedIndex = Math.floor(Math.random() * ESSAY_TOPICS.length);
    });
    $("#e-start").addEventListener("click", () => startEssay($("#e-topic").value));
  }

  function startEssay(topic) {
    const area = $("#e-area");
    let seconds = 0;
    const t = setInterval(() => {
      seconds++;
      const el = $("#e-timer");
      if (el) el.textContent = fmtClock(seconds);
    }, 1000);
    addTimer(t);
    area.innerHTML = `<div class="card">
      <div class="spread">
        <h3 class="mt-0" style="margin-bottom:4px">${esc(topic)}</h3>
        <div class="timer-big" id="e-timer" style="font-size:1.4rem">00:00</div>
      </div>
      <p class="page-sub">Write the outline first. Real exam: ~3 hours, 2500–3000 words.</p>
      <div class="field">
        <textarea id="e-text" rows="14" placeholder="I. Introduction — thesis statement...&#10;II. ..."></textarea>
        <span class="hint"><span id="e-words">0</span> words</span>
      </div>
      <h4 style="margin:4px 0 8px">Self-evaluation before saving</h4>
      <div id="e-check">${ESSAY_CHECKLIST.map((c, i) => `
        <div class="task-row"><input type="checkbox" id="ec${i}"><label for="ec${i}">${esc(c)}</label></div>`).join("")}
      </div>
      <button class="btn primary" id="e-save" style="margin-top:10px">Save session</button>
    </div>`;
    const ta = $("#e-text");
    ta.addEventListener("input", () => {
      const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      $("#e-words").textContent = words;
    });
    $("#e-save").addEventListener("click", () => {
      const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      const score = Array.from(document.querySelectorAll("#e-check input")).filter(c => c.checked).length;
      S.essays.push({ date: todayKey(), topic, words, score });
      logActivity(); save();
      toast("Essay session saved");
      renderEssay();
    });
    ta.focus();
  }

  /* ---------- Progress ---------- */
  function renderProgress() {
    const rows = SYLLABUS.map(p => {
      const prog = paperProgress(p.id);
      const acc = quizAccuracy(p.id);
      return { p, prog, acc };
    });
    const mocks = S.mockHistory;
    const avgMock = mocks.length ? Math.round(mocks.reduce((s, m) => s + m.correct / m.total, 0) / mocks.length * 100) : null;

    view().innerHTML = `
      <h1 class="page-title">Progress</h1>
      <p class="page-sub">Marks-weighted mastery, MCQ accuracy, and mock trend. Aim: every bar above 80% before September 2026.</p>

      <div class="grid cols-3">
        <div class="card"><div class="stat-value primary">${Math.round(overallProgress() * 100)}%</div><div class="stat-label">Overall syllabus mastery</div></div>
        <div class="card"><div class="stat-value accent">${streak()}</div><div class="stat-label">Current day streak</div></div>
        <div class="card"><div class="stat-value ${avgMock === null ? "" : avgMock >= 60 ? "accent" : "warn"}">${avgMock === null ? "—" : avgMock + "%"}</div><div class="stat-label">Average mock score (${mocks.length} taken)</div></div>
      </div>

      <div class="card" style="margin-top:16px">
        <h3 class="mt-0">Syllabus mastery by paper</h3>
        ${rows.map(r => `<div class="hbar-row">
          <span>${esc(r.p.name)}</span>
          <div class="bar"><span style="width:${Math.round(r.prog * 100)}%"></span></div>
          <span class="num">${Math.round(r.prog * 100)}%</span></div>`).join("")}
      </div>

      <div class="card" style="margin-top:16px">
        <h3 class="mt-0">MCQ accuracy by paper</h3>
        ${rows.every(r => r.acc === null) ? '<div class="empty-state">No MCQs attempted yet — start on the Practice page.</div>' :
        rows.filter(r => r.acc !== null).map(r => `<div class="hbar-row">
          <span>${esc(r.p.name)}</span>
          <div class="bar green"><span style="width:${Math.round(r.acc * 100)}%"></span></div>
          <span class="num">${Math.round(r.acc * 100)}%</span></div>`).join("")}
      </div>

      ${mocks.length ? `<div class="card" style="margin-top:16px">
        <h3 class="mt-0">Mock test trend</h3>
        <div class="table-wrap"><table><thead><tr><th>#</th><th>Date</th><th>Scope</th><th>Score</th><th>%</th></tr></thead>
        <tbody>${mocks.map((m, i) => `<tr><td class="num">${i + 1}</td><td>${esc(m.date)}</td><td>${esc(m.scope)}</td><td class="num">${m.correct}/${m.total}</td><td class="num">${Math.round(m.correct / m.total * 100)}%</td></tr>`).join("")}</tbody></table></div>
      </div>` : ""}`;
  }

  /* ---------- Settings ---------- */
  function renderSettings() {
    view().innerHTML = `
      <h1 class="page-title">Settings</h1>
      <p class="page-sub">Everything is stored on this device only. Export a backup regularly.</p>
      <div class="card">
        <div class="field">
          <label for="s-date">Exam date</label>
          <input type="date" id="s-date" value="${esc(S.examDate)}">
          <span class="hint">Set the exact date once KPPSC announces the October 2026 schedule — the planner recalculates automatically.</span>
        </div>
        <div class="field">
          <label for="s-hours">Daily study hours target</label>
          <input type="number" id="s-hours" min="1" max="16" value="${S.dailyHours}">
        </div>
        <button class="btn primary" id="s-save">Save settings</button>
      </div>
      <div class="card" style="margin-top:16px">
        <h3 class="mt-0">Backup</h3>
        <div class="row">
          <button class="btn" id="s-export">Export progress (JSON)</button>
          <label class="btn" style="position:relative;overflow:hidden">Import backup
            <input type="file" id="s-import" accept=".json" style="position:absolute;inset:0;opacity:0;cursor:pointer">
          </label>
          <button class="btn danger" id="s-reset">Reset everything</button>
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <h3 class="mt-0">A word of honesty</h3>
        <p style="font-size:.9rem;color:var(--fg-muted);margin:0">No app can guarantee a pass — but the syllabus is finite and this plan covers all of it with time to spare.
        Show up daily, keep the streak alive, keep mock scores above 70%, and you give yourself the best possible odds. The guarantee is your consistency.</p>
      </div>`;

    $("#s-save").addEventListener("click", () => {
      const d = $("#s-date").value;
      if (d) S.examDate = d;
      S.dailyHours = Math.min(16, Math.max(1, Number($("#s-hours").value) || 6));
      save(); toast("Settings saved");
    });
    $("#s-export").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "kppsc-prep-backup-" + todayKey() + ".json";
      a.click();
      URL.revokeObjectURL(a.href);
    });
    $("#s-import").addEventListener("change", e => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const data = JSON.parse(r.result);
          if (typeof data !== "object" || !data.examDate) throw new Error("bad file");
          S = Object.assign(defaults(), data);
          save(); toast("Backup imported"); route();
        } catch (err) { toast("That file is not a valid backup"); }
      };
      r.readAsText(f);
    });
    $("#s-reset").addEventListener("click", () => {
      if (confirm("Delete ALL progress on this device? This cannot be undone.")) {
        S = defaults(); save(); toast("Progress reset"); route();
      }
    });
  }

  /* ---------- Theme ---------- */
  function applyTheme() {
    const pref = S.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = pref;
  }
  $("#theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme;
    S.theme = cur === "dark" ? "light" : "dark";
    save(); applyTheme();
  });

  applyTheme();
  route();
})();
