<<<<<<< HEAD
// ============================================================
//  SmartDo — Frontend Script
//  Talks to your local Express server at http://localhost:3000
// ============================================================

const EXAMPLES = [
  "Study DSA for 2 hours, hit the gym, buy groceries, cook dinner, call mom, finish the UI assignment",
  "Team standup, write project report, fix 3 bugs, review PRs, prep presentation for tomorrow, reply to emails",
  "Study math and physics chapters, solve 20 practice problems, submit lab report, group project meeting, revise yesterday's notes"
];

let tasks = [];
let activeFilter = "all";

// ---- Helpers ----
function fillExample(i) {
  document.getElementById("inputText").value = EXAMPLES[i];
}

function setFilter(f) {
  activeFilter = f;
  renderTasks();
}

function toggleTask(idx) {
  tasks[idx].done = !tasks[idx].done;
  renderTasks();
}

function fmt12h(totalMins) {
  const h24 = 9 + Math.floor(totalMins / 60);
  const m   = totalMins % 60;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12  = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2,"0")} ${ampm}`;
}

// ---- Render ----
function renderTasks() {
  const filtered =
    activeFilter === "all"  ? tasks :
    activeFilter === "done" ? tasks.filter(t => t.done) :
    tasks.filter(t => !t.done && t.priority === activeFilter);

  const high    = tasks.filter(t => t.priority === "high").length;
  const done    = tasks.filter(t => t.done).length;
  const totalM  = tasks.reduce((s, t) => s + (t.duration || 30), 0);
  const timeStr = totalM >= 60
    ? `${Math.floor(totalM/60)}h${totalM%60>0?" "+totalM%60+"m":""}`
    : `${totalM}m`;

  const priLabel = { high:"High", medium:"Medium", low:"Low" };
  const priMap   = { high:"badge-high", medium:"badge-medium", low:"badge-low" };

  // metrics
  let html = `
    <div class="metrics-row">
      <div class="metric"><div class="metric-num">${tasks.length}</div><div class="metric-label">Tasks</div></div>
      <div class="metric"><div class="metric-num">${high}</div><div class="metric-label">High Priority</div></div>
      <div class="metric"><div class="metric-num">${timeStr}</div><div class="metric-label">Est. Time</div></div>
    </div>
  `;

  // filters
  const filters = [["all","All"], ["high","High"], ["medium","Medium"], ["low","Low"]];
  if (done > 0) filters.push(["done", `Done (${done})`]);

  html += `<div class="filter-tabs">`;
  filters.forEach(([key, label]) => {
    html += `<button class="tab-btn ${activeFilter===key?"active":""}" onclick="setFilter('${key}')">${label}</button>`;
  });
  html += `</div>`;

  // tasks
  html += `<p class="section-head">Tasks</p><div class="task-list">`;
  filtered.forEach(t => {
    const realIdx = tasks.indexOf(t);
    html += `
      <div class="task-card pri-${t.priority} ${t.done?"done":""}" onclick="toggleTask(${realIdx})">
        <div class="check-circle ${t.done?"checked":""}"></div>
        <div class="task-content">
          <div class="task-title">${t.title}</div>
          <div class="task-badges">
            <span class="badge ${priMap[t.priority]}">${priLabel[t.priority]}</span>
            ${t.duration ? `<span class="badge badge-time">${t.duration} min</span>` : ""}
            ${t.category ? `<span class="badge badge-cat">${t.category}</span>` : ""}
          </div>
          ${t.note ? `<div class="task-note">${t.note}</div>` : ""}
        </div>
      </div>`;
  });
  html += `</div>`;

  // schedule
  const sorted = [...tasks].sort((a,b) => {
    return {high:0,medium:1,low:2}[a.priority] - {high:0,medium:1,low:2}[b.priority];
  });

  html += `<p class="section-head">Suggested Schedule</p><div class="schedule-block">`;
  let elapsed = 0;
  sorted.forEach(t => {
    const dur = t.duration || 30;
    html += `
      <div class="sched-row">
        <span class="sched-time">${fmt12h(elapsed)}</span>
        <span class="sched-dot ${t.priority}"></span>
        <span class="sched-title">${t.title}</span>
        <span class="sched-dur">${dur} min</span>
      </div>`;
    elapsed += dur + 10;
  });
  html += `</div>`;

  const out = document.getElementById("output");
  out.innerHTML = html;
  out.classList.remove("hidden");
}

// ---- Generate ----
async function generateTasks() {
  const input = document.getElementById("inputText").value.trim();
  if (!input) return;

  const btn     = document.getElementById("genBtn");
  const btnText = document.getElementById("btnText");
  btn.disabled  = true;
  btnText.textContent = "Thinking...";

  const out = document.getElementById("output");
  out.classList.remove("hidden");
  out.innerHTML = `
    <div class="loading-state">
      <div class="dots"><span></span><span></span><span></span></div>
      Building your plan...
    </div>`;

  try {
    const res = await fetch("https://ai-todo-production-544c.up.railway.app/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Server error ${res.status}`);
    }

    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("No tasks were returned. Try rephrasing your input.");
    }

    tasks = data.map(t => ({ ...t, done: false }));
    activeFilter = "all";
    renderTasks();

  } catch (err) {
    out.innerHTML = `<div class="error-box">❌ ${err.message}</div>`;
  }

  btn.disabled = false;
  btnText.textContent = "Generate Plan";
=======
// ============================================================
//  SmartDo — Frontend Script
//  Talks to your local Express server at http://localhost:3000
// ============================================================

const EXAMPLES = [
  "Study DSA for 2 hours, hit the gym, buy groceries, cook dinner, call mom, finish the UI assignment",
  "Team standup, write project report, fix 3 bugs, review PRs, prep presentation for tomorrow, reply to emails",
  "Study math and physics chapters, solve 20 practice problems, submit lab report, group project meeting, revise yesterday's notes"
];

let tasks = [];
let activeFilter = "all";

// ---- Helpers ----
function fillExample(i) {
  document.getElementById("inputText").value = EXAMPLES[i];
}

function setFilter(f) {
  activeFilter = f;
  renderTasks();
}

function toggleTask(idx) {
  tasks[idx].done = !tasks[idx].done;
  renderTasks();
}

function fmt12h(totalMins) {
  const h24 = 9 + Math.floor(totalMins / 60);
  const m   = totalMins % 60;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12  = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2,"0")} ${ampm}`;
}

// ---- Render ----
function renderTasks() {
  const filtered =
    activeFilter === "all"  ? tasks :
    activeFilter === "done" ? tasks.filter(t => t.done) :
    tasks.filter(t => !t.done && t.priority === activeFilter);

  const high    = tasks.filter(t => t.priority === "high").length;
  const done    = tasks.filter(t => t.done).length;
  const totalM  = tasks.reduce((s, t) => s + (t.duration || 30), 0);
  const timeStr = totalM >= 60
    ? `${Math.floor(totalM/60)}h${totalM%60>0?" "+totalM%60+"m":""}`
    : `${totalM}m`;

  const priLabel = { high:"High", medium:"Medium", low:"Low" };
  const priMap   = { high:"badge-high", medium:"badge-medium", low:"badge-low" };

  // metrics
  let html = `
    <div class="metrics-row">
      <div class="metric"><div class="metric-num">${tasks.length}</div><div class="metric-label">Tasks</div></div>
      <div class="metric"><div class="metric-num">${high}</div><div class="metric-label">High Priority</div></div>
      <div class="metric"><div class="metric-num">${timeStr}</div><div class="metric-label">Est. Time</div></div>
    </div>
  `;

  // filters
  const filters = [["all","All"], ["high","High"], ["medium","Medium"], ["low","Low"]];
  if (done > 0) filters.push(["done", `Done (${done})`]);

  html += `<div class="filter-tabs">`;
  filters.forEach(([key, label]) => {
    html += `<button class="tab-btn ${activeFilter===key?"active":""}" onclick="setFilter('${key}')">${label}</button>`;
  });
  html += `</div>`;

  // tasks
  html += `<p class="section-head">Tasks</p><div class="task-list">`;
  filtered.forEach(t => {
    const realIdx = tasks.indexOf(t);
    html += `
      <div class="task-card pri-${t.priority} ${t.done?"done":""}" onclick="toggleTask(${realIdx})">
        <div class="check-circle ${t.done?"checked":""}"></div>
        <div class="task-content">
          <div class="task-title">${t.title}</div>
          <div class="task-badges">
            <span class="badge ${priMap[t.priority]}">${priLabel[t.priority]}</span>
            ${t.duration ? `<span class="badge badge-time">${t.duration} min</span>` : ""}
            ${t.category ? `<span class="badge badge-cat">${t.category}</span>` : ""}
          </div>
          ${t.note ? `<div class="task-note">${t.note}</div>` : ""}
        </div>
      </div>`;
  });
  html += `</div>`;

  // schedule
  const sorted = [...tasks].sort((a,b) => {
    return {high:0,medium:1,low:2}[a.priority] - {high:0,medium:1,low:2}[b.priority];
  });

  html += `<p class="section-head">Suggested Schedule</p><div class="schedule-block">`;
  let elapsed = 0;
  sorted.forEach(t => {
    const dur = t.duration || 30;
    html += `
      <div class="sched-row">
        <span class="sched-time">${fmt12h(elapsed)}</span>
        <span class="sched-dot ${t.priority}"></span>
        <span class="sched-title">${t.title}</span>
        <span class="sched-dur">${dur} min</span>
      </div>`;
    elapsed += dur + 10;
  });
  html += `</div>`;

  const out = document.getElementById("output");
  out.innerHTML = html;
  out.classList.remove("hidden");
}

// ---- Generate ----
async function generateTasks() {
  const input = document.getElementById("inputText").value.trim();
  if (!input) return;

  const btn     = document.getElementById("genBtn");
  const btnText = document.getElementById("btnText");
  btn.disabled  = true;
  btnText.textContent = "Thinking...";

  const out = document.getElementById("output");
  out.classList.remove("hidden");
  out.innerHTML = `
    <div class="loading-state">
      <div class="dots"><span></span><span></span><span></span></div>
      Building your plan...
    </div>`;

  try {
    const res = await fetch("https://ai-todo-production-544c.up.railway.app/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Server error ${res.status}`);
    }

    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("No tasks were returned. Try rephrasing your input.");
    }

    tasks = data.map(t => ({ ...t, done: false }));
    activeFilter = "all";
    renderTasks();

  } catch (err) {
    out.innerHTML = `<div class="error-box">❌ ${err.message}</div>`;
  }

  btn.disabled = false;
  btnText.textContent = "Generate Plan";
>>>>>>> b8b7e1eb96bbde217f1354ddda304951a89e697e
}