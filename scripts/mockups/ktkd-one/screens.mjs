// Fictional K-TKD One screen mockups for the portfolio.
// Every name, number, amount, date and message here is invented.
// Rendered to PNG by render.mjs; the HTML is not published.

export const css = `
:root {
  --red: #cd2e3a; --blue: #0047a0; --navy: #0b1e36; --navy2: #15304d;
  --bg: #f4f4f1; --line: #e2e1da; --ink: #151a22; --muted: #5d6570; --soft: #8a919b;
  --green: #1f8a52; --green-bg: #e4f4ea; --amber: #a3600f; --amber-bg: #fdf0dc; --red-bg: #fbe6e8; --blue-bg: #e6eefa;
  --font: "Public Sans", "IBM Plex Sans KR", Inter, system-ui, sans-serif;
}
* { box-sizing: border-box; }
html, body { margin: 0; }
body { font-family: var(--font); color: var(--ink); font-size: 14px; line-height: 1.4;
  background: radial-gradient(circle at 0% 100%, rgba(205,46,58,.07), transparent 35%), radial-gradient(circle at 100% 0%, rgba(0,71,160,.08), transparent 40%), var(--bg); }
.app { display: grid; grid-template-columns: 236px minmax(0, 1fr); gap: 20px; min-height: 100vh; padding: 14px 22px 14px 14px; }
.side { display: flex; flex-direction: column; gap: 4px; padding: 18px 12px; border-radius: 20px; color: #fff;
  background: linear-gradient(180deg, rgba(11,30,54,.96), rgba(21,48,77,.94)); box-shadow: 0 18px 40px rgba(11,30,54,.25); }
.brand { display: flex; align-items: center; gap: 10px; padding: 0 6px 14px; border-bottom: 1px solid rgba(255,255,255,.1); margin-bottom: 10px; }
.crest { width: 34px; height: 34px; border-radius: 50%; background: conic-gradient(from 90deg, var(--red) 0 50%, var(--blue) 50% 100%); box-shadow: 0 0 0 3px rgba(255,255,255,.9); }
.brand b { font-size: 15px; letter-spacing: .06em; }
.studio-pill { margin: 0 4px 10px; padding: 9px 12px; border-radius: 12px; background: rgba(255,255,255,.08); color: #dfe7f2; font-size: 13px; display: flex; justify-content: space-between; }
.nav a { display: flex; align-items: center; gap: 11px; min-height: 42px; padding: 0 12px; border-radius: 12px; color: #c9d5e5; text-decoration: none; font-weight: 600; font-size: 14px; }
.nav a.on { background: #fff; color: var(--navy); }
.nav a .badge { margin-left: auto; min-width: 22px; padding: 1px 7px; border-radius: 99px; background: var(--red); color: #fff; font-size: 11px; text-align: center; }
.ico { width: 18px; height: 18px; display: inline-grid; place-items: center; opacity: .9; font-size: 15px; }
.side-foot { margin-top: auto; display: grid; gap: 10px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.1); }
.langs { display: flex; gap: 4px; padding: 0 4px; }
.langs span { flex: 1; text-align: center; padding: 6px 0; border-radius: 9px; font-size: 12px; color: #c9d5e5; background: rgba(255,255,255,.06); }
.langs span.on { background: rgba(255,255,255,.95); color: var(--navy); font-weight: 700; }
.me { display: flex; gap: 10px; align-items: center; padding: 4px 6px; font-size: 13px; }
.me small { display: block; color: #9fb2c9; font-size: 12px; }
.main { min-width: 0; padding-top: 6px; }
.top { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 16px; }
.eyebrow { color: var(--muted); font-size: 13px; font-weight: 600; }
h1 { margin: 2px 0 0; font-size: 30px; letter-spacing: -.01em; }
.stripe { height: 4px; width: 120px; margin-top: 8px; border-radius: 4px; background: linear-gradient(90deg, var(--red) 50%, var(--blue) 50%); }
.actions { display: flex; gap: 8px; align-items: center; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 42px; padding: 0 16px; border-radius: 11px; border: 1px solid var(--line); background: #fff; color: var(--ink); font-weight: 700; font-size: 14px; white-space: nowrap; }
.btn.primary { background: var(--blue); border-color: var(--blue); color: #fff; }
.btn.sm { min-height: 34px; padding: 0 11px; font-size: 13px; border-radius: 9px; }
.search { display: flex; align-items: center; gap: 8px; min-width: 300px; min-height: 42px; padding: 0 14px; border-radius: 11px; border: 1px solid var(--line); background: #fff; color: var(--soft); }
.panel { background: #fff; border: 1px solid var(--line); border-radius: 16px; box-shadow: 0 1px 2px rgba(0,0,0,.03), 0 10px 28px rgba(21,26,34,.05); }
.panel-h { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; border-bottom: 1px solid var(--line); }
.panel-h h2 { margin: 0; font-size: 16px; }
.panel-h a { color: var(--blue); font-weight: 700; font-size: 13px; text-decoration: none; }
.pad { padding: 16px 18px; }
.tiles { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-bottom: 14px; }
.tile { padding: 16px 18px; }
.tile span { color: var(--muted); font-size: 13px; font-weight: 600; }
.tile b { display: block; margin: 4px 0 2px; font-size: 30px; letter-spacing: -.02em; }
.tile small { color: var(--muted); font-size: 12.5px; }
.grid2 { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); gap: 14px; }
.row { display: flex; align-items: center; gap: 12px; padding: 11px 18px; border-bottom: 1px solid #efeee9; }
.row:last-child { border-bottom: 0; }
.av { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-size: 12.5px; color: var(--navy); }
.who b { display: block; font-size: 14px; }
.who small { color: var(--muted); font-size: 12.5px; }
.chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 99px; font-size: 12px; font-weight: 700; white-space: nowrap; }
.chip.g { background: var(--green-bg); color: var(--green); }
.chip.a { background: var(--amber-bg); color: var(--amber); }
.chip.r { background: var(--red-bg); color: var(--red); }
.chip.b { background: var(--blue-bg); color: var(--blue); }
.chip.n { background: #eeeee9; color: var(--muted); }
.ml { margin-left: auto; }
.belt { display: inline-block; width: 34px; height: 9px; border-radius: 2px; border: 1px solid rgba(0,0,0,.18); vertical-align: middle; }
.bar { height: 8px; border-radius: 9px; background: #ecebe6; overflow: hidden; }
.bar i { display: block; height: 100%; border-radius: 9px; background: var(--blue); }
table { width: 100%; border-collapse: collapse; }
th { text-align: left; color: var(--muted); font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; padding: 10px 14px; border-bottom: 1px solid var(--line); }
td { padding: 10px 14px; border-bottom: 1px solid #efeee9; font-size: 13.5px; vertical-align: middle; }
tr:last-child td { border-bottom: 0; }
table.nw td { white-space: nowrap; }
td:first-child b { white-space: nowrap; }
.tabs { display: flex; gap: 6px; }
.tabs span { padding: 7px 13px; border-radius: 10px; font-weight: 700; font-size: 13px; color: var(--muted); background: #fff; border: 1px solid var(--line); }
.tabs span.on { background: var(--ink); border-color: var(--ink); color: #fff; }
.note { color: var(--muted); font-size: 12.5px; }
.seg { display: inline-flex; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; }
.seg span { white-space: nowrap; padding: 6px 11px; font-size: 12.5px; font-weight: 700; color: var(--muted); border-right: 1px solid var(--line); background: #fff; }
.seg span:last-child { border-right: 0; }
.seg span.on { background: var(--blue); color: #fff; }
.seg span.on-g { background: var(--green); color: #fff; }
.field { display: grid; gap: 5px; margin-bottom: 12px; }
.field label { color: var(--muted); font-size: 12.5px; font-weight: 700; }
.input { min-height: 40px; padding: 9px 12px; border: 1px solid var(--line); border-radius: 10px; background: #fff; font-size: 14px; }
.check { display: flex; gap: 9px; align-items: flex-start; font-size: 13.5px; }
.check i { flex: none; width: 18px; height: 18px; border-radius: 5px; background: var(--blue); color: #fff; font-style: normal; font-size: 12px; display: grid; place-items: center; }
.demo-tag { position: fixed; right: 18px; bottom: 14px; padding: 5px 10px; border-radius: 8px; background: rgba(21,26,34,.82); color: #fff; font-size: 11.5px; font-weight: 700; letter-spacing: .03em; }
`;

const beltColor = { white: "#f7f7f4", yellow: "#f4c542", orange: "#f08a24", purple: "#7b4bb7", green: "#2e9d55", blue: "#1f5fbf", brown: "#7a4a26", red: "#cd2e3a", black: "#15171a" };
const avColors = ["#f4c542", "#9cc3ff", "#f3a8ae", "#a7dcc0", "#d6c2f3", "#ffd29d", "#bfe3ee"];
const belt = (name) => `<span class="belt" style="background:${beltColor[name]}"></span>`;
const stripeBelt = (a, b) => `<span class="belt" style="background:linear-gradient(180deg,${beltColor[a]} 0 35%,${beltColor[b]} 35% 65%,${beltColor[a]} 65%)"></span>`;
const av = (name, i = 0) => `<span class="av" style="background:${avColors[i % avColors.length]}">${name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()}</span>`;

const navItems = [
  ["home", "Home", "⌂"], ["students", "Students", "☺"], ["trials", "Trials", "✎", 3], ["finance", "Finances", "$"],
  ["schedule", "Schedule", "▦"], ["testing", "Testing", "✪"], ["tournament", "Tournament", "⚑"]
];

export function shell(active, main, { studio = "Pasadena" } = {}) {
  const nav = navItems.map(([key, label, icon, badge]) => `<a class="${key === active ? "on" : ""}"><span class="ico">${icon}</span>${label}${badge ? `<span class="badge">${badge}</span>` : ""}</a>`).join("");
  return `<div class="app">
  <aside class="side">
    <div class="brand"><span class="crest"></span><b>K·TKD ONE</b></div>
    <div class="studio-pill"><span>${studio}</span><span>▾</span></div>
    <nav class="nav">${nav}</nav>
    <div class="side-foot">
      <nav class="nav"><a class="${active === "settings" ? "on" : ""}"><span class="ico">⚙</span>Settings</a></nav>
      <div class="langs"><span class="on">EN</span><span>한국어</span><span>ES</span></div>
      <div class="me">${av("Demo Owner", 1)}<div>Demo Owner<small>Owner</small></div></div>
    </div>
  </aside>
  <main class="main">${main}</main>
</div><span class="demo-tag">FICTIONAL DATA · PORTFOLIO MOCKUP</span>`;
}

function qrGrid(seed = 7, size = 21, px = 3) {
  let s = seed;
  const cells = [];
  const finder = (r, c) => {
    const inBox = (r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
    for (const [r0, c0] of [[0, 0], [0, size - 7], [size - 7, 0]]) {
      if (inBox(r0, c0)) {
        const rr = r - r0, cc = c - c0;
        return rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4);
      }
    }
    return null;
  };
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      s = (s * 1103515245 + 12345) >>> 0;
      const f = finder(r, c);
      const on = f === null ? (s >>> 16) % 2 === 0 : f;
      if (on) cells.push(`<rect x="${c * px}" y="${r * px}" width="${px}" height="${px}"/>`);
    }
  }
  const dim = size * px;
  return `<svg viewBox="-${px} -${px} ${dim + px * 2} ${dim + px * 2}" style="background:#fff;display:block;width:100%;height:100%"><g fill="#0b1e36">${cells.join("")}</g></svg>`;
}

export function idCard({ name = "Mina Lee", korean = "이민아", number = "P-0208", rank = "purple", rankLabel = "Purple Belt", theme = "white", scale = 1, qrSeed = 11 } = {}) {
  const order = ["white", "yellow", "orange", "purple", "green", "blue", "brown", "red", "black"];
  const idx = order.indexOf(rank);
  const squares = order.slice(0, 8).map((b, i) => `<span style="box-sizing:border-box;width:${15 * scale}px;height:${15 * scale}px;border:1px solid rgba(0,0,0,.25);background:${i === 0 ? "#fff" : beltColor[b]};display:grid;place-items:center;color:${["white", "yellow"].includes(b) ? "#15171a" : "#fff"};font-size:${10 * scale}px;font-weight:900">${i <= idx ? "✓" : ""}</span>`).join("");
  const face = theme === "navy" ? "#0b1e36" : "#ffffff";
  const ink = theme === "navy" ? "#ffffff" : "#0b1e36";
  return `<div style="width:${215 * scale}px;height:${300 * scale}px;border-radius:${12 * scale}px;overflow:hidden;display:grid;grid-template-columns:${34 * scale}px minmax(0,1fr);background:${face};color:${ink};border:1px solid #cfd6df;box-shadow:0 14px 30px rgba(11,30,54,.18);position:relative;font-family:var(--font)">
    <div style="background:#0b1e36;color:#fff;writing-mode:vertical-rl;display:grid;place-items:center;font-weight:800;font-size:${17 * scale}px;letter-spacing:.35em">${korean}</div>
    <div style="padding:${10 * scale}px ${11 * scale}px;display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:${5 * scale}px;position:relative;overflow:hidden;min-width:0">
      <div style="position:absolute;inset:0;display:grid;place-items:center;font-size:${64 * scale}px;font-weight:900;color:${ink};opacity:.05;writing-mode:vertical-rl">${korean}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;white-space:nowrap;font-size:${8.5 * scale}px;font-weight:800;letter-spacing:.06em"><span>K-TAEKWONDO</span><span style="opacity:.7">${number}</span></div>
      <div style="width:${80 * scale}px;height:${96 * scale}px;border-radius:${6 * scale}px;background:radial-gradient(circle at 50% 36%,#b9c5d4 0 24%,transparent 25%),radial-gradient(ellipse at 50% 100%,#b9c5d4 0 44%,transparent 45%),#dfe6ef"></div>
      <div style="font-size:${16 * scale}px;font-weight:900;line-height:1.1">${name}</div>
      <div style="height:${13 * scale}px;border-radius:2px;background:${beltColor[rank]};border:1px solid rgba(0,0,0,.25);position:relative"><span style="position:absolute;left:38%;top:-${3 * scale}px;width:${16 * scale}px;height:${17 * scale}px;border-radius:3px;background:${beltColor[rank]};border:1px solid rgba(0,0,0,.3)"></span></div>
      <div style="font-size:${10.5 * scale}px;font-weight:800">${rankLabel}</div>
      <div style="display:flex;gap:${3 * scale}px;flex-wrap:nowrap;margin-top:${2 * scale}px">${squares}</div>
      <div style="display:flex;justify-content:space-between;align-items:end;margin-top:${4 * scale}px">
        <div style="font-size:${9 * scale}px;line-height:1.45;opacity:.85;white-space:nowrap">Member until<br><b>03/31/2027</b><br>WT 05/12/2027</div>
        <div style="width:${58 * scale}px;height:${58 * scale}px;border:1px solid #0b1e36">${qrGrid(qrSeed)}</div>
      </div>
    </div>
  </div>`;
}

// ---------- Screens ----------

export const screens = {};

screens.home = () => shell("home", `
  <div class="top">
    <div><div class="eyebrow">Thursday, Dec 3 · Pasadena ▾</div><h1>Home</h1><div class="stripe"></div></div>
    <div class="actions"><div class="search">⌕ Find a student — name, number or phone</div><span class="btn">Print IDs</span><span class="btn">More ▾</span><span class="btn primary">Check in</span></div>
  </div>
  <div class="tiles">
    <div class="panel tile"><span>Checked in today</span><b>23</b><small>On the mat now: 9 · 6:00 PM Intermediate</small></div>
    <div class="panel tile"><span>Money in today</span><b>$1,240</b><small>8 payments · Zelle $750 · Cash $330 · Card $160</small></div>
    <div class="panel tile"><span>Belt test</span><b>Sat, Dec 19</b><small>31 registered · 27 paid · 2 to review</small></div>
    <div class="panel tile"><span>Owed</span><b style="color:var(--red)">$640</b><small>5 families · oldest 12 days</small></div>
  </div>
  <div class="grid2">
    <div class="panel">
      <div class="panel-h"><h2>Today's classes</h2><span class="seg"><span class="on">Today</span><span>Tomorrow</span></span></div>
      <table><thead><tr><th>Time</th><th>Class</th><th>Here</th><th style="width:30%">Capacity 20</th><th>Status</th></tr></thead><tbody>
        <tr><td><b>4:00 PM</b></td><td>Little Tigers<br><span class="note">Ages 4–6 · Coach Rivera</span></td><td>14 of 20</td><td><div class="bar"><i style="width:70%"></i></div></td><td><span class="chip n">Done</span></td></tr>
        <tr><td><b>5:00 PM</b></td><td>Beginners<br><span class="note">White–Yellow · Coach Tan</span></td><td>18 of 20</td><td><div class="bar"><i style="width:90%;background:var(--amber)"></i></div></td><td><span class="chip a">Almost full</span></td></tr>
        <tr><td><b>6:00 PM</b></td><td>Intermediate<br><span class="note">Orange–Blue · Coach Rivera</span></td><td>9 of 20 · 12 booked</td><td><div class="bar"><i style="width:45%"></i></div></td><td><span class="chip g">On now</span></td></tr>
        <tr><td><b>7:00 PM</b></td><td>Advanced &amp; Black Belt<br><span class="note">Brown+ · Coach Moore</span></td><td>0 of 20 · 6 booked</td><td><div class="bar"><i style="width:0"></i></div></td><td><span class="chip b">Next</span></td></tr>
        <tr><td><b>8:00 PM</b></td><td>Adults<br><span class="note">All ranks · Coach Moore</span></td><td>0 of 20 · 3 booked</td><td><div class="bar"><i style="width:0"></i></div></td><td><span class="chip n">Later</span></td></tr>
      </tbody></table>
    </div>
    <div style="display:grid;gap:14px;align-content:start">
      <div class="panel">
        <div class="panel-h"><h2>Needs you</h2><a>All 9</a></div>
        <div class="row"><span class="chip r">Payment</span><div class="who"><b>Zelle $250 matched to Jordan Reyes</b><small>December tuition · confirm or hold</small></div><span class="btn sm ml">Review</span></div>
        <div class="row"><span class="chip a">Renew</span><div class="who"><b>Hana Cho — membership ends Dec 9</b><small>Renewal offer not sent yet</small></div><span class="btn sm ml">Renew</span></div>
        <div class="row"><span class="chip b">New</span><div class="who"><b>Trial application · Leo Grant, 7</b><small>Submitted last night · photo included</small></div><span class="btn sm ml">Open</span></div>
      </div>
      <div class="panel">
        <div class="panel-h"><h2>Checked in today</h2><a>See all 23</a></div>
        ${[["Alex Kim", "6:02 PM · Intermediate"], ["Mina Lee", "5:58 PM · Intermediate"], ["Chris Ortiz", "5:55 PM · Intermediate"], ["Ava Moreno", "5:01 PM · Beginners"]].map(([n, t], i) => `<div class="row">${av(n, i)}<div class="who"><b>${n}</b><small>${t}</small></div><span class="note ml">Undo</span></div>`).join("")}
      </div>
    </div>
  </div>`);

screens.students = () => {
  const dist = [["white", 18], ["yellow", 24], ["orange", 16], ["purple", 14], ["green", 12], ["blue", 11], ["brown", 8], ["red", 6], ["black", 13]];
  const total = dist.reduce((a, [, n]) => a + n, 0);
  const rows = [
    ["Alex Kim", "알렉스 김", "P-0142", "yellow", "Yellow", "2/week · 1 year", ["08/31/2027", "g"], "03/15/2027", "Today"],
    ["Mina Lee", "이민아", "P-0208", "purple", "Purple", "3/week · 1 year", ["03/31/2027", "g"], "05/12/2027", "Today"],
    ["Hana Cho", "조하나", "P-0115", "orange", "Orange", "2/week · monthly", ["12/09/2026", "a"], "01/20/2027", "Mon"],
    ["Chris Ortiz", "크리스 오티즈", "P-0311", "blue", "Blue", "3/week · 1 year", ["06/30/2027", "g"], "11/02/2027", "Today"],
    ["Daniel Han", "한다니엘", "P-0042", "brown", "Brown", "Black Belt Club", ["Lifetime", "b"], "Lifetime", "Tue"],
    ["Ella Novak", "엘라 노박", "P-0277", "green", "Green", "2/week · 1 year", ["11/28/2026", "r"], "02/03/2027", "Nov 24"],
    ["Ryan Patel", "라이언 파텔", "P-0190", "red", "Red", "3/week · 1 year", ["09/30/2027", "g"], "07/07/2027", "Wed"],
    ["Sofia Park", "박소피아", "P-0256", "white", "White", "2/week · monthly", ["01/05/2027", "a"], "Not yet", "Today"]
  ];
  return shell("students", `
  <div class="top">
    <div><div class="eyebrow">Pasadena · 117 current students</div><h1>Students</h1><div class="stripe"></div></div>
    <div class="actions"><div class="search">⌕ Name, number or parent phone</div><span class="btn">Tools ▾</span><span class="btn primary">Add student</span></div>
  </div>
  <div class="panel pad" style="margin-bottom:14px">
    <div style="display:flex;height:14px;border-radius:7px;overflow:hidden;border:1px solid rgba(0,0,0,.08)">${dist.map(([b, n]) => `<span style="flex:${n};background:${beltColor[b]}"></span>`).join("")}</div>
    <div style="display:flex;justify-content:space-between;margin-top:8px;font-size:12.5px;color:var(--muted)">${dist.map(([b, n]) => `<span>${belt(b)} ${b[0].toUpperCase() + b.slice(1)} <b style="color:var(--ink)">${n}</b></span>`).join("")}<span>Total <b style="color:var(--ink)">${total}</b></span></div>
  </div>
  <div style="display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px">
    <div class="panel">
      <div class="panel-h"><div class="tabs"><span class="on">Current 117</span><span>Trials 22</span><span>Past 84</span></div><span class="note">Sort: Membership ends ▾</span></div>
      <table class="nw"><thead><tr><th>Student</th><th>Belt</th><th>Number</th><th>Program</th><th>Membership</th><th>WT due</th></tr></thead><tbody>
      ${rows.map(([n, k, num, b, bl, prog, [exp, tone], wt, last], i) => `<tr style="${i === 1 ? "background:#f3f7fd" : ""}"><td><div style="display:flex;gap:10px;align-items:center">${av(n, i)}<div class="who"><b>${n}</b><small>${k}</small></div></div></td><td>${belt(b)} ${bl}</td><td>${num}</td><td>${prog}</td><td><span class="chip ${tone}">${exp}</span></td><td>${wt}</td></tr>`).join("")}
      </tbody></table>
    </div>
    <div class="panel" style="overflow:hidden">
      <div style="padding:18px;display:grid;justify-items:center;gap:6px;background:linear-gradient(180deg,#eef3fb,#fff)">
        <div style="width:96px;height:118px;border-radius:12px;background:radial-gradient(circle at 50% 36%,#b9c5d4 0 24%,transparent 25%),radial-gradient(ellipse at 50% 100%,#b9c5d4 0 44%,transparent 45%),#dfe6ef"></div>
        <b style="font-size:19px">Mina Lee <span style="font-weight:600;color:var(--muted)">이민아</span></b>
        <span class="note">P-0208 · ${belt("purple")} Purple belt · Intermediate</span>
      </div>
      <div class="pad" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div class="panel" style="padding:10px;box-shadow:none;background:var(--green-bg);border-color:#cfe9d8"><span class="note">Membership</span><b style="display:block">03/31/2027</b></div>
        <div class="panel" style="padding:10px;box-shadow:none;background:var(--blue-bg);border-color:#d3e0f5"><span class="note">WT</span><b style="display:block">05/12/2027</b></div>
        <div class="panel" style="padding:10px;box-shadow:none"><span class="note">This week</span><b style="display:block">2 of 3 classes</b></div>
        <div class="panel" style="padding:10px;box-shadow:none"><span class="note">Owes</span><b style="display:block">$0</b></div>
      </div>
      <div style="padding:0 18px 12px"><div class="note" style="font-weight:700;margin-bottom:6px">Family</div>
        <div class="row" style="padding:8px 0">${av("Grace Lee", 3)}<div class="who"><b>Grace Lee · Parent</b><small>(626) •••-••12 · updates by text</small></div></div>
        <div class="row" style="padding:8px 0">${av("Noah Lee", 5)}<div class="who"><b>Noah Lee · Brother</b><small>P-0209 · Yellow belt</small></div></div>
      </div>
      <div style="padding:0 18px 18px;display:grid;grid-template-columns:1fr 1fr;gap:8px"><span class="btn primary">Check in</span><span class="btn">Show ID</span><span class="btn">Text parent</span><span class="btn">Edit</span></div>
    </div>
  </div>`);
};

screens.kiosk = () => `
<div style="min-height:100vh;display:grid;grid-template-rows:auto 1fr auto;background:linear-gradient(160deg,#0b1e36,#15304d);color:#fff;padding:22px 30px">
  <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;gap:12px;align-items:center"><span class="crest"></span><b style="letter-spacing:.06em">K·TKD ONE</b><span style="color:#9fb2c9">· Front desk · Pasadena</span></div><div class="langs" style="width:230px"><span class="on">EN</span><span>한국어</span><span>ES</span></div></div>
  <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:center;padding:24px 0">
    <div>
      <div style="font-size:34px;font-weight:800;line-height:1.15;margin-bottom:16px">Scan your ID card<br><span style="color:#9fb2c9;font-weight:600;font-size:22px">or type your student number</span></div>
      <div style="position:relative;height:300px;border-radius:22px;overflow:hidden;background:repeating-linear-gradient(135deg,#1d3a5c 0 14px,#1a3454 14px 28px);border:1px solid rgba(255,255,255,.15)">
        <div style="position:absolute;inset:50px 120px;border:4px solid #7fd3a0;border-radius:18px;box-shadow:0 0 0 9999px rgba(11,30,54,.35)"></div>
        <div style="position:absolute;left:50%;top:50%;width:120px;height:120px;transform:translate(-50%,-50%) rotate(-6deg);border:6px solid #fff;background:#fff">${qrGrid(5)}</div>
        <span style="position:absolute;left:16px;bottom:14px;padding:6px 10px;border-radius:9px;background:rgba(0,0,0,.45);font-size:13px">Camera: Back ▾</span>
      </div>
      <div style="display:flex;gap:10px;margin-top:14px"><div style="flex:1;min-height:56px;border-radius:14px;background:rgba(255,255,255,.1);display:flex;align-items:center;padding:0 18px;font-size:20px;color:#c9d5e5">P-0 _ _ _</div><span class="btn" style="min-height:56px;border-radius:14px;font-size:17px;padding:0 24px">Find</span></div>
    </div>
    <div style="background:#fff;color:var(--ink);border-radius:26px;padding:34px;display:grid;justify-items:center;gap:10px;text-align:center;box-shadow:0 30px 60px rgba(0,0,0,.35)">
      <span class="av" style="width:110px;height:110px;font-size:36px;background:#f4c542">AK</span>
      <div style="font-size:34px;font-weight:900">Alex K.</div>
      <div style="font-size:17px;color:var(--muted)">${belt("yellow")} Yellow belt</div>
      <div style="margin:6px 0;padding:10px 16px;border-radius:14px;background:var(--blue-bg);color:var(--blue);font-weight:800;font-size:18px">6:00 PM · Intermediate</div>
      <span class="btn primary" style="width:100%;min-height:64px;font-size:22px;border-radius:16px">Confirm check in</span>
      <span class="note" style="font-size:14px">Not you? Start over · resets for the next student in 4 seconds</span>
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;color:#9fb2c9;font-size:13px"><span>The kiosk shows first name and belt only. No contact, fee or office details.</span><span></span></div>
</div><span class="demo-tag">FICTIONAL DATA · PORTFOLIO MOCKUP</span>`;

screens.ids = () => {
  const designs = [["Belt Band", "white", true], ["Belt Band White", "white"], ["Belt Ladder", "navy"], ["Classic", "white"], ["Wordmark Side", "navy"], ["Readable", "white"]];
  return shell("students", `
  <div class="top">
    <div><div class="eyebrow">Students › Mina Lee</div><h1>Student ID</h1><div class="stripe"></div></div>
    <div class="actions"><span class="btn">Save PDF</span><span class="btn">PNG</span><span class="btn primary">Print ID</span></div>
  </div>
  <div style="display:grid;grid-template-columns:250px minmax(0,1fr) 330px;gap:14px">
    <div class="panel">
      <div class="panel-h"><h2>Design</h2><span class="note">Studio default</span></div>
      <div class="pad" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${designs.map(([label, theme, on], i) => `<div style="display:grid;gap:6px;justify-items:center;padding:8px;border-radius:12px;border:2px solid ${on ? "var(--blue)" : "var(--line)"};background:${on ? "var(--blue-bg)" : "#fff"}">${idCard({ theme, scale: 0.42, qrSeed: 20 + i, rank: ["purple", "purple", "black", "purple", "blue", "purple"][i], rankLabel: "" })}<span style="font-size:11.5px;font-weight:700;text-align:center">${label}</span></div>`).join("")}
      </div>
    </div>
    <div class="panel" style="display:grid;place-items:center;padding:24px;background:linear-gradient(180deg,#fbfbf9,#f1f1ec)">
      <div style="display:flex;gap:28px;align-items:center">${idCard({ scale: 1.45 })}
        <div style="display:grid;gap:10px;max-width:230px">
          <span class="chip g">✓ Approved photo</span><span class="chip b">QR saved · KQ-7F3A-91C2</span><span class="chip a">Print attention: new belt</span>
          <p class="note" style="margin:6px 0 0;font-size:13.5px">The QR belongs to the student, not the card. Belt, photo, design and dates can change and reprint without replacing it.</p>
          <p class="note" style="margin:0;font-size:13.5px">Korean name fills the side rail and the faded background automatically. Staff can edit or turn it off.</p>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-h"><h2>Print batch</h2><span class="chip b">6 selected</span></div>
      <div class="pad">
        <div style="aspect-ratio:11/8.5;border:1px solid var(--line);border-radius:6px;background:#fff;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:8px;padding:12px;position:relative">
          ${Array.from({ length: 6 }, (_, i) => `<div style="border:1px dashed #b9c0ca;border-radius:3px;background:linear-gradient(90deg,#0b1e36 0 16%,#fff 16%);position:relative"><span style="position:absolute;right:4px;bottom:4px;width:16px;height:16px">${qrGrid(40 + i, 21, 1)}</span><span style="position:absolute;left:22%;top:12%;width:34%;height:34%;background:#dfe6ef;border-radius:2px"></span><span style="position:absolute;left:22%;top:54%;width:60%;height:5px;background:${beltColor[["yellow", "purple", "orange", "blue", "green", "red"][i]]}"></span></div>`).join("")}
        </div>
        <p class="note" style="margin:8px 0 14px">Letter, landscape · 6 cards per sheet · cut marks</p>
        <div class="field"><label>Paper</label><div class="seg"><span class="on">Letter</span><span>A4</span><span>Card printer</span></div></div>
        <div class="field"><label>Print scale (remembered on this device)</label><div style="display:flex;gap:8px;align-items:center"><span class="btn sm">−</span><div class="input" style="flex:1;text-align:center;font-weight:800">130%</div><span class="btn sm">+</span></div><span class="note">Output 3.50 × 4.88 in · use “Actual size” in the print dialog</span></div>
        <div class="check" style="margin-bottom:14px"><i>✓</i>Record paper printing only after I confirm the sheet came out right</div>
        <span class="btn primary" style="width:100%">Print batch (6)</span>
      </div>
    </div>
  </div>`);
};

screens.testing = () => {
  const rows = [
    ["Sofia Park", 6, "white", "yellow", "Confirmed", "g", "Paid", "g", "Pass"],
    ["Alex Kim", 8, "yellow", "orange", "Confirmed", "g", "Paid", "g", "Pass"],
    ["Hana Cho", 9, "orange", "purple", "Submitted · review", "a", "Paid", "g", "Pass"],
    ["Mina Lee", 10, "purple", "green", "Confirmed", "g", "Paid", "g", "Pass"],
    ["Ella Novak", 11, "green", "blue", "Confirmed", "g", "Due $84", "r", "Retest"],
    ["Chris Ortiz", 12, "blue", "brown", "Confirmed", "g", "Paid", "g", "Pass"],
    ["Ryan Patel", 14, "red", "black", "Application pending", "n", "Credit", "b", "No show"]
  ];
  return shell("testing", `
  <div class="top">
    <div><div class="eyebrow">December 2026 · Pasadena &amp; Glendale</div><h1>Belt testing</h1><div class="stripe"></div></div>
    <div class="actions"><div class="seg"><span>FRI Dec 18</span><span class="on">SAT Dec 19</span><span>Both days</span></div><span class="btn">Pass all</span><span class="btn primary">Print certificates + IDs</span></div>
  </div>
  <div class="panel pad" style="margin-bottom:14px;display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
    ${[["1", "Sign-ups", "31 students · 27 paid", "g"], ["2", "Reviews", "2 parent forms to check", "a"], ["3", "Test day", "Saturday · 7 shown here", "b"], ["4", "Certificates", "5 ready · IDs flagged to print", "n"]].map(([n, t, s, tone], i) => `<div style="display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;background:${i === 2 ? "var(--blue-bg)" : "#f7f7f3"}"><span class="chip ${tone}" style="width:26px;height:26px;justify-content:center;padding:0">${n}</span><div class="who"><b>${t}</b><small>${s}</small></div></div>`).join("")}
  </div>
  <div style="display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px">
    <div class="panel">
      <div class="panel-h"><h2>Saturday testers</h2><span class="note">Sorted: lowest belt, then youngest</span></div>
      <table class="nw"><thead><tr><th>Student</th><th>Age</th><th>Belt</th><th>Application</th><th>Fee</th><th>Result</th></tr></thead><tbody>
      ${rows.map(([n, age, from, to, app, at, fee, ft, res], i) => `<tr style="${res === "Pass" ? "background:#f3faf5" : ""}"><td><div style="display:flex;gap:10px;align-items:center">${av(n, i)}<b>${n}</b></div></td><td>${age}</td><td>${belt(from)} → ${belt(to)}</td><td><span class="chip ${at}">${app}</span></td><td><span class="chip ${ft}">${fee}</span></td><td><span class="seg"><span class="${res === "Pass" ? "on-g" : ""}">Pass</span><span class="${res === "Retest" ? "on" : ""}">Retest</span><span class="${res === "No show" ? "on" : ""}">No show</span></span></td></tr>`).join("")}
      </tbody></table>
    </div>
    <div class="panel pad" style="display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-content:start">
      <h2 style="margin:0;font-size:16px">Certificate preview</h2>
      <div style="aspect-ratio:11/8.5;border-radius:6px;background:#fbf6e9;border:8px double #b8954a;padding:14px;display:grid;justify-items:center;align-content:center;gap:4px;text-align:center;font-family:Georgia,serif;color:#3a2a12">
        <span style="font-size:10px;letter-spacing:.2em">K-TAEKWONDO</span><b style="font-size:17px">Certificate of Promotion</b><span style="font-size:10.5px">This certifies that</span><b style="font-size:19px;font-style:italic">Mina Lee</b><span style="font-size:10.5px">has been promoted to</span><b style="font-size:14px">Green Belt</b><span style="font-size:9.5px">December 19, 2026</span>
        <span style="margin-top:4px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,#cd2e3a 0 55%,#a8222c 56%)"></span>
      </div>
      <p class="note" style="margin:0">Approving passes updates each student's belt, adds the test month to their ID, prepares certificates and flags new IDs to print, all in one save.</p>
      <span class="btn primary">Print 5 certificates</span><span class="btn">Print 5 IDs</span>
    </div>
  </div>`);
};

screens.trials = () => shell("trials", `
  <div class="top">
    <div><div class="eyebrow">Pasadena &amp; Glendale</div><h1>Trials</h1><div class="stripe"></div></div>
    <div class="actions"><div class="tabs"><span class="on">To review 3</span><span>In trial 22</span><span>Finished</span></div><span class="btn">Add trial by hand</span></div>
  </div>
  <div style="display:grid;grid-template-columns:330px minmax(0,1fr);gap:14px">
    <div class="panel">
      ${[["Leo Grant", "7 · Pasadena · 2 weeks", "Photo ✓", "b"], ["Maya Brooks", "11 · Glendale · 9 weeks", "Photo ✓", "b"], ["Ethan Wu", "5 · Pasadena · 2 weeks", "Picture is needed", "r"]].map(([n, s, p, t], i) => `<div class="row" style="${i === 0 ? "background:#f3f7fd" : ""}">${av(n, i + 2)}<div class="who"><b>${n}</b><small>${s}</small></div><span class="chip ${t} ml">${p}</span></div>`).join("")}
    </div>
    <div class="panel">
      <div class="panel-h"><h2>Leo Grant · trial application</h2><span class="chip a">Submitted Dec 2, 7:14 PM</span></div>
      <div class="pad" style="display:grid;grid-template-columns:150px 1fr 1fr;gap:22px">
        <div><div style="width:150px;height:185px;border-radius:12px;background:radial-gradient(circle at 50% 36%,#b9c5d4 0 24%,transparent 25%),radial-gradient(ellipse at 50% 100%,#b9c5d4 0 44%,transparent 45%),#e9eef4"></div><p class="note">Background removed on the parent's phone. Approve or ask for a retake.</p></div>
        <div>
          <div class="field"><label>Student</label><div class="input">Leo Grant · age 7 · Male</div></div>
          <div class="field"><label>Parent</label><div class="input">Dana Grant · (818) •••-••47</div></div>
          <div class="field"><label>Trial length</label><div class="seg"><span class="on">2 weeks</span><span>9 weeks</span></div></div>
          <div class="field"><label>Start date</label><div class="input">Sat, Dec 5, 2026 (requested)</div><span class="note">Ends Sat, Dec 19 · up to 4 classes</span></div>
        </div>
        <div>
          <div class="field"><label>How did they pay?</label><div class="seg"><span>Cash</span><span>Check</span><span class="on">Zelle</span><span>Venmo</span><span>Card</span></div></div>
          <div class="field"><label>Amount received</label><div class="input">$49.00 · received Dec 3</div><span class="note">Recorded in the Income book on the day received, not the start date.</span></div>
          <div class="field"><label>Signed</label><div class="input" style="font-family:'Brush Script MT',cursive;font-size:20px">Dana Grant</div><span class="note">Typed signature · signer 18+ · original kept unchanged</span></div>
          <div class="check" style="margin:10px 0 14px"><i>✓</i>I reviewed this application and the payment above was received.</div>
          <span class="btn primary" style="width:100%">Approve &amp; start trial</span>
        </div>
      </div>
    </div>
  </div>`);

screens.renewal = () => shell("students", `
  <div class="top">
    <div><div class="eyebrow">Students › Hana Cho › Contracts &amp; renewals</div><h1>Renewal offer</h1><div class="stripe"></div></div>
    <div class="actions"><span class="btn">Save draft</span><span class="btn primary">Review &amp; send</span></div>
  </div>
  <div style="display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:14px">
    <div class="panel pad">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div class="field"><label>Program</label><div class="input">Color belt · 2 classes a week</div></div>
        <div class="field"><label>Term</label><div class="input">12 months · Dec 10, 2026 – Dec 9, 2027</div><span class="note">Starts after the current membership ends, so no time is lost.</span></div>
        <div class="field"><label>Tuition</label><div class="input">$2,640.00</div></div>
        <div class="field"><label>Payments</label><div class="seg"><span>1 payment</span><span>2 payments</span><span class="on">3 payments</span></div><span class="note">1 payment includes a uniform · 2 include a T-shirt</span></div>
      </div>
      <div class="field"><label>Add-ons</label><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip b">WT Membership · $30</span><span class="chip n">Uniform · $120</span><span class="chip n">T-shirt · $30</span><span class="chip n">+ Custom item</span></div></div>
      <table style="margin-top:6px"><thead><tr><th>Payment</th><th>Due</th><th>Amount</th><th>Status</th></tr></thead><tbody>
        <tr><td>1 of 3</td><td>Dec 10, 2026</td><td>$910.00</td><td><span class="chip g">Received · Zelle Dec 2</span></td></tr>
        <tr><td>2 of 3</td><td>Jan 10, 2027</td><td>$880.00</td><td><span class="chip n">Scheduled</span></td></tr>
        <tr><td>3 of 3</td><td>Feb 10, 2027</td><td>$880.00</td><td><span class="chip n">Scheduled</span></td></tr>
      </tbody></table>
      <div class="panel" style="margin-top:14px;padding:14px;box-shadow:none;background:#fafaf7">
        <b>Before sending</b>
        <div class="check" style="margin-top:8px"><i>✓</i>Send to Grace Cho · g•••@example.com and text (626) •••-••58</div>
        <div class="check" style="margin-top:8px"><i>✓</i>The offer, agreement and waiver wording are frozen when the parent opens the link.</div>
        <p class="note" style="margin:8px 0 0">Nothing is charged. Future payments are reminders, not Income, until money is received.</p>
      </div>
    </div>
    <div style="display:grid;place-items:center">
      <div style="width:330px;height:640px;border-radius:44px;background:#0d1016;padding:12px;box-shadow:0 30px 60px rgba(11,30,54,.3)">
        <div style="height:100%;border-radius:34px;background:#fff;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto">
          <div style="padding:22px 18px 12px;background:linear-gradient(180deg,#eef3fb,#fff)"><div style="display:flex;gap:8px;align-items:center"><span class="crest" style="width:24px;height:24px"></span><b style="font-size:13px">K-Taekwondo Pasadena</b></div><b style="display:block;font-size:20px;margin-top:10px">Membership renewal</b><span class="note">For Hana Cho · Orange belt</span></div>
          <div style="padding:6px 18px;display:grid;gap:8px;align-content:start;font-size:13px">
            <div style="display:flex;justify-content:space-between"><span>12 months · 2 classes/week</span><b>$2,640</b></div>
            <div style="display:flex;justify-content:space-between"><span>WT Membership</span><b>$30</b></div>
            <div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:8px"><span>Total</span><b>$2,670</b></div>
            <div style="display:flex;justify-content:space-between;color:var(--green)"><span>Already received</span><b>−$910</b></div>
            <div style="padding:10px;border-radius:10px;background:#f6f6f2;color:var(--muted);font-size:11.5px;line-height:1.5">Agreement · I understand the membership runs from Dec 10, 2026 to Dec 9, 2027, with payments on Jan 10 and Feb 10, 2027…</div>
            <div class="check" style="font-size:12px"><i>✓</i>I agree to the membership agreement and the release waiver</div>
            <label class="note" style="font-weight:700">Type your full name to sign</label><div class="input" style="font-family:'Brush Script MT',cursive;font-size:20px">Grace Cho</div>
          </div>
          <div style="padding:14px 18px 22px"><span class="btn primary" style="width:100%">Sign &amp; submit</span></div>
        </div>
      </div>
    </div>
  </div>`);

screens.finance = () => shell("finance", `
  <div class="top">
    <div><div class="eyebrow">Finances · Pasadena</div><h1>Income book</h1><div class="stripe"></div></div>
    <div class="actions"><div class="input" style="min-width:210px">Dec 1 – Dec 3, 2026 ▾</div><span class="btn">Export</span><span class="btn primary">Record payment</span></div>
  </div>
  <div class="tiles">
    ${[["Total received", "$4,385", "31 payments"], ["Zelle", "$2,310", "14"], ["Cash", "$1,105", "11"], ["Venmo · Check · Card", "$970", "6"]].map(([a, b, c]) => `<div class="panel tile"><span>${a}</span><b>${b}</b><small>${c}</small></div>`).join("")}
  </div>
  <div style="display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:14px">
    <div class="panel">
      <table><thead><tr><th>Date</th><th>Student</th><th>For</th><th>Method</th><th style="text-align:right">Amount</th></tr></thead><tbody>
      ${[["Dec 3", "Jordan Reyes", "December tuition", "Zelle", "$250.00"], ["Dec 3", "Hana Cho", "Belt test · Dec 19", "Venmo", "$84.00"], ["Dec 3", "Leo Grant", "2-week trial", "Zelle", "$49.00"], ["Dec 2", "Hana Cho", "Renewal · payment 1 of 3", "Zelle", "$910.00"], ["Dec 2", "Alex Kim", "WT Membership", "Cash", "$30.00"], ["Dec 2", "Ava Moreno", "Uniform", "Card", "$120.00"], ["Dec 1", "Lee family", "December tuition · 20% sibling", "Check", "$448.00"], ["Dec 1", "Chris Ortiz", "December tuition", "Cash", "$280.00"]].map(([d, s, f, m, a], i) => `<tr><td>${d}</td><td><div style="display:flex;gap:9px;align-items:center">${av(s, i)}<b style="color:var(--blue)">${s}</b></div></td><td>${f}</td><td><span class="chip n">${m}</span></td><td style="text-align:right;font-weight:800">${a}</td></tr>`).join("")}
      </tbody></table>
    </div>
    <div class="panel">
      <div class="panel-h"><h2>Payment notices from email</h2><span class="chip a">1 held</span></div>
      ${[["Zelle $250.00", "From J REYES · memo “Jordan Dec”", "Matched: Jordan Reyes · December tuition", "g", "Confirm"], ["Venmo $84.00", "From a known parent account", "Matched: Hana Cho · Belt test Dec 19", "g", "Confirm"], ["Zelle $280.00", "From K PARK · no memo", "Held: 2 possible students — choose one", "a", "Review"]].map(([a, f, m, t, btn]) => `<div class="row" style="align-items:flex-start"><div class="who" style="flex:1"><b>${a}</b><small>${f}</small><div style="margin-top:6px"><span class="chip ${t}">${m}</span></div></div><span class="btn sm ${btn === "Confirm" ? "primary" : ""}">${btn}</span></div>`).join("")}
      <div class="pad note" style="border-top:1px solid var(--line)">Read from the studio's connected mailbox each hour. Only one clear match is applied; anything unsure waits for staff. Nothing is ever charged.</div>
    </div>
  </div>`);

screens.staff = () => {
  const days = ["M 1", "T 2", "W 3", "T 4", "F 5", "S 6", "M 8", "T 9", "W 10", "T 11", "F 12", "S 13"];
  const staff = [["Coach Rivera", "$24/hr", [4, 4, 4, 4, 3, 5, 4, 4, 0, 0, 0, 0], [3], 31.5], ["Coach Tan", "$20/hr", [3, 0, 3, 4, 3, 0, 3, 0, 0, 0, 0, 0], [], 16], ["Coach Moore", "$26/hr", [2, 2, 2, 2, 2, 4, 2, 2, 0, 0, 0, 0], [], 18]];
  return shell("finance", `
  <div class="top">
    <div><div class="eyebrow">Pasadena &amp; Glendale</div><h1>Staff hours &amp; pay</h1><div class="stripe"></div></div>
    <div class="actions"><div class="seg"><span class="on">Current 2 weeks</span><span>Last 2 weeks</span></div><div class="input">Dec 1 – Dec 15</div></div>
  </div>
  <div class="panel" style="margin-bottom:14px">
    ${staff.map(([n, rate, hrs, ded, total], si) => `<div style="display:grid;grid-template-columns:200px minmax(0,1fr) 330px;gap:14px;align-items:center;padding:14px 18px;border-bottom:1px solid var(--line)">
      <div style="display:flex;gap:10px;align-items:center">${av(n, si + 1)}<div class="who"><b>${n}</b><small>${rate}</small></div></div>
      <div style="display:grid;grid-template-columns:repeat(12,1fr);gap:5px">${days.map((d, i) => `<div style="text-align:center;padding:6px 0;border-radius:8px;background:${hrs[i] ? "#f2f6fc" : "#f7f7f3"};border:1px solid ${ded.includes(i) ? "var(--red)" : "transparent"}"><div class="note" style="font-size:11px">${d}</div><b style="font-size:13px">${hrs[i] ? hrs[i] + "h" : "—"}</b><div style="font-size:10.5px;color:${ded.includes(i) ? "var(--red)" : "#b0b5bc"};font-weight:700">${ded.includes(i) ? "−$5 ✎" : hrs[i] ? "−$5" : ""}</div></div>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;font-size:12px;text-align:center">
        <div><span class="note">Hours</span><b style="display:block;font-size:15px">${total}</b></div>
        <div><span class="note">Gross</span><b style="display:block;font-size:15px">$${(total * parseInt(rate.slice(1))).toLocaleString()}</b></div>
        <div><span class="note">Net</span><b style="display:block;font-size:15px">$${(total * parseInt(rate.slice(1)) - ded.length * 5).toLocaleString()}</b></div>
        <div><span class="btn sm">Review pay</span></div>
      </div></div>`).join("")}
  </div>
  <div class="grid2">
    <div class="panel"><div class="panel-h"><h2>Shifts waiting for approval</h2><span class="chip a">2</span></div>
      <div class="row">${av("Coach Tan", 2)}<div class="who"><b>Thu, Dec 3 · 4:00 – 8:00 PM</b><small>Submitted by Coach Tan · Glendale · “covered beginners”</small></div><span class="btn sm ml">Edit</span><span class="btn sm primary">Approve</span></div>
      <div class="row">${av("Coach Moore", 3)}<div class="who"><b>Sat, Dec 5 · 9:00 AM – 1:00 PM</b><small>Recorded by Coach Rivera for Coach Moore · Pasadena</small></div><span class="btn sm ml">Edit</span><span class="btn sm primary">Approve</span></div>
    </div>
    <div class="panel pad"><h2 style="margin:0 0 8px;font-size:16px">How pay is worked out</h2><p class="note" style="margin:0 0 6px;font-size:13px">Exact minutes from approved shifts × rate, minus dated deductions, minus what's already been paid. Only approved shifts count, and every edit keeps the original submission.</p><p class="note" style="margin:0;font-size:13px">Staff without pay access can still log their own hours; only the owner sees rates and totals.</p></div>
  </div>`);
};

screens.schedule = () => {
  const ev = { 5: ["Trial day", "b"], 12: ["Nunchuck class", "b"], 18: ["Belt test", "r"], 19: ["Belt test", "r"], 24: ["Closed", "n"], 25: ["Closed", "n"], 26: ["Closed", "n"], 31: ["New Year's Eve · no adult class", "a"] };
  const cells = [];
  for (let i = 0; i < 2; i += 1) cells.push(`<div style="background:#fafaf7"></div>`);
  for (let d = 1; d <= 31; d += 1) cells.push(`<div style="padding:6px 7px;background:#fff;min-height:74px;${d === 3 ? "box-shadow:inset 0 0 0 2px var(--blue)" : ""}"><b style="font-size:12.5px">${d}</b>${ev[d] ? `<div style="margin-top:4px"><span class="chip ${ev[d][1]}" style="font-size:11px;white-space:normal">${ev[d][0]}</span></div>` : ""}</div>`);
  while (cells.length % 7) cells.push(`<div style="background:#fafaf7"></div>`);
  return shell("schedule", `
  <div class="top">
    <div><div class="eyebrow">Pasadena · events by month</div><h1>Schedule</h1><div class="stripe"></div></div>
    <div class="actions"><div class="seg"><span>Weekly classes</span><span class="on">Events by month</span></div><span class="btn">Print calendar</span><span class="btn primary">Publish to website</span></div>
  </div>
  <div style="display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:14px">
    <div class="panel">
      <div class="panel-h"><h2>December 2026</h2><span class="note">‹ Nov · Jan ›</span></div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1px;background:var(--line);border-radius:0 0 16px 16px;overflow:hidden">${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => `<div style="padding:7px;background:#f7f7f3;font-size:12px;font-weight:700;color:var(--muted)">${d}</div>`).join("")}${cells.join("")}</div>
    </div>
    <div style="display:grid;gap:14px;align-content:start">
      <div class="panel"><div class="panel-h"><h2>Website</h2><span class="chip a">1 unpublished change</span></div>
        <div class="row"><span class="chip g">EN</span><div class="who"><b>English published</b><small>Dec 2, 4:12 PM · 26 events</small></div></div>
        <div class="row"><span class="chip g">ES</span><div class="who"><b>Spanish published</b><small>Dec 2, 4:12 PM · 26 events</small></div></div>
        <div class="pad note">Saving and publishing are separate. Publishing rebuilds both languages from saved events; the studio website widget keeps the same address.</div>
      </div>
      <div class="panel pad">
        <div class="note" style="font-weight:700;margin-bottom:8px">What visitors see</div>
        <div style="border-radius:12px;border:1px solid var(--line);overflow:hidden"><div style="padding:10px 12px;background:var(--navy);color:#fff;font-weight:800">K-Taekwondo Pasadena · This week</div>
          ${[["Thu 4:00 PM", "Little Tigers", "6 spots"], ["Thu 5:00 PM", "Beginners", "2 spots"], ["Thu 6:00 PM", "Intermediate", "Trial OK"], ["Sat 10:00 AM", "Trial day", "Book"]].map(([t, c, s]) => `<div class="row" style="padding:9px 12px"><b style="color:var(--red);font-size:12.5px;width:90px">${t}</b><span>${c}</span><span class="chip b ml">${s}</span></div>`).join("")}
        </div>
      </div>
    </div>
  </div>`);
};

screens.receptionist = () => `
<div style="min-height:100vh;display:grid;grid-template-columns:420px 1fr;gap:40px;align-items:center;padding:34px 60px;background:radial-gradient(circle at 0 100%,rgba(205,46,58,.1),transparent 40%),radial-gradient(circle at 100% 0,rgba(0,71,160,.12),transparent 45%),var(--bg)">
  <div style="width:380px;height:760px;border-radius:52px;background:#0d1016;padding:13px;box-shadow:0 30px 70px rgba(11,30,54,.3)">
    <div style="height:100%;border-radius:40px;background:#fff;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto">
      <div style="padding:30px 18px 12px;text-align:center;border-bottom:1px solid var(--line)"><span class="crest" style="display:inline-block;width:34px;height:34px"></span><b style="display:block;margin-top:6px">K-Taekwondo Pasadena</b><span class="note">Text message</span></div>
      <div style="padding:14px;display:grid;gap:10px;align-content:start;font-size:14px">
        ${[["in", "Hi! Do you have a trial class this Saturday for my 7 year old?"], ["out", "Yes! This Saturday, Dec 5 at our Pasadena studio there's a Trial day class at 10:00 AM for ages 4–7. A 2-week trial includes up to 4 classes. You can book here: ktkd.example/trial"], ["in", "Great. Can someone call me about monthly pricing?"], ["out", "Of course. I've asked the front desk to call you back today. Is this number the best one to reach you?"], ["in", "Yes thank you!"]].map(([d, t]) => `<div style="max-width:78%;justify-self:${d === "in" ? "start" : "end"};padding:10px 13px;border-radius:18px;${d === "in" ? "background:#ecedf0;border-bottom-left-radius:5px" : "background:var(--blue);color:#fff;border-bottom-right-radius:5px"}">${t}</div>`).join("")}
      </div>
      <div style="padding:12px 14px 26px;border-top:1px solid var(--line)"><div class="input" style="border-radius:99px;color:var(--soft)">Text message</div></div>
    </div>
  </div>
  <div style="display:grid;gap:16px;max-width:620px">
    <span class="chip b" style="justify-self:start">AI receptionist · calls and texts</span>
    <h1 style="font-size:40px;line-height:1.1">Answers families from the published schedule, and hands people to staff.</h1>
    <div class="panel">
      <div class="row"><span class="chip g">Answered</span><div class="who"><b>Class times, trial classes and how to book</b><small>From the same published schedule the website shows</small></div></div>
      <div class="row"><span class="chip a">Handed off</span><div class="who"><b>Pricing, billing and anything it isn't sure about</b><small>Creates a callback for the front desk · calls can transfer to a person</small></div></div>
      <div class="row"><span class="chip n">Never</span><div class="who"><b>Takes payments or changes student records</b><small>It reads published information only</small></div></div>
    </div>
    <div class="panel pad" style="display:flex;gap:12px;align-items:center">${av("Front Desk", 4)}<div class="who"><b>Callback · Dana G. · (818) •••-••47</b><small>Asked about monthly pricing · from text · 4:18 PM</small></div><span class="btn sm primary ml">Call back</span></div>
  </div>
</div><span class="demo-tag">FICTIONAL DATA · PORTFOLIO MOCKUP</span>`;

screens.setup = () => shell("settings", `
  <div class="top">
    <div><div class="eyebrow">New studio · Riverside (example)</div><h1>Set up your studio</h1><div class="stripe"></div></div>
    <div class="actions"><span class="btn">Skip for now</span><span class="btn primary">Save &amp; continue</span></div>
  </div>
  <div style="display:grid;grid-template-columns:280px minmax(0,1fr);gap:14px">
    <div class="panel">
      ${[["Studio", "done"], ["Belts & Keub", "on"], ["Classes & groups", ""], ["Fees", ""], ["Programs & trials", ""], ["Templates & certificates", ""], ["ID cards & paper", ""], ["Staff & permissions", ""], ["Website booking", ""]].map(([t, s], i) => `<div class="row" style="${s === "on" ? "background:var(--blue-bg)" : ""}"><span class="chip ${s === "done" ? "g" : s === "on" ? "b" : "n"}" style="width:26px;height:26px;justify-content:center;padding:0">${s === "done" ? "✓" : i + 1}</span><b style="font-size:14px">${t}</b></div>`).join("")}
    </div>
    <div class="panel">
      <div class="panel-h"><h2>Belts &amp; Keub</h2><span class="note">Copied from a reviewed studio · edit anything</span></div>
      <table><thead><tr><th>Order</th><th>Belt</th><th>Korean</th><th>Keub</th><th>Printed category</th><th>Test fee</th></tr></thead><tbody>
      ${[["white", "White", "흰띠", "10급", "Color belt", "—"], ["yellow", "Yellow", "노란띠", "9급", "Color belt", "$79"], ["orange", "Orange", "주황띠", "8급", "Color belt", "$79"], ["purple", "Purple", "보라띠", "7급", "Color belt", "$79"], ["green", "Green", "초록띠", "6급", "Color belt", "$79"], ["blue", "Blue", "파란띠", "5급", "Color belt", "$84"], ["brown", "Brown", "밤띠", "3급", "Color belt", "$84"], ["red", "Red", "빨간띠", "1급", "Color belt", "$84"], ["black", "1st Dan", "1단", "—", "Black belt", "$350"]].map(([b, n, k, kb, cat, fee], i) => `<tr><td>${i + 1}</td><td>${belt(b)} ${n}</td><td>${k}</td><td>${kb}</td><td>${cat}</td><td>${fee}</td></tr>`).join("")}
      </tbody></table>
      <div class="pad note">Only settings are copied, never students, staff or ID numbers. Each studio owns its own belts, fees, templates and permissions.</div>
    </div>
  </div>`);

export const phone = {};

phone.homeKo = () => `
<div style="min-height:100vh;display:grid;grid-template-rows:auto 1fr auto;background:radial-gradient(circle at 0 100%,rgba(205,46,58,.08),transparent 40%),var(--bg)">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;background:rgba(255,255,255,.9);border-bottom:1px solid var(--line)"><div style="display:flex;gap:8px;align-items:center"><span class="crest" style="width:26px;height:26px"></span><b style="letter-spacing:.05em;font-size:14px">K·TKD ONE</b></div><div class="langs" style="width:150px"><span style="background:#eef0f3;color:var(--muted)">EN</span><span class="on" style="background:var(--navy);color:#fff">한국어</span><span style="background:#eef0f3;color:var(--muted)">ES</span></div></div>
  <div style="padding:14px 14px 0;display:grid;gap:12px;align-content:start">
    <div><div class="eyebrow">12월 3일 목요일 · 패서디나 ▾</div><h1 style="font-size:26px">홈</h1><div class="stripe" style="width:80px"></div></div>
    <span class="btn primary" style="min-height:54px;font-size:18px;border-radius:14px">출석 체크</span>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div class="panel tile" style="padding:12px 14px"><span>오늘 출석</span><b style="font-size:26px">23</b><small>지금 수업 중 9명</small></div>
      <div class="panel tile" style="padding:12px 14px"><span>오늘 입금</span><b style="font-size:26px">$1,240</b><small>8건</small></div>
      <div class="panel tile" style="padding:12px 14px;grid-column:1/-1"><span>승급 심사</span><b style="font-size:22px">12월 19일 (토)</b><small>31명 등록 · 27명 납부</small></div>
    </div>
    <div class="panel"><div class="panel-h"><h2>확인 필요</h2><a>전체 9</a></div>
      <div class="row"><span class="chip r">입금</span><div class="who"><b>Zelle $250 · 조던 레예스</b><small>12월 수강료 · 확인하기</small></div></div>
      <div class="row"><span class="chip a">갱신</span><div class="who"><b>조하나 · 12월 9일 만료</b><small>갱신 안내 미발송</small></div></div>
      <div class="row"><span class="chip b">신규</span><div class="who"><b>체험 신청 · 레오 그랜트 (7세)</b><small>어젯밤 제출 · 사진 있음</small></div></div>
    </div>
  </div>
  <div style="margin:10px 12px 14px;padding:8px;border-radius:22px;background:rgba(11,30,54,.92);display:grid;grid-template-columns:repeat(5,1fr);color:#c9d5e5;font-size:11.5px;text-align:center">${[["⌂", "홈", 1], ["☺", "학생"], ["✓", "출석"], ["$", "재무"], ["⋯", "더보기"]].map(([i, l, on]) => `<div style="padding:6px 0;border-radius:14px;${on ? "background:#fff;color:var(--navy);font-weight:800" : ""}"><div style="font-size:17px">${i}</div>${l}</div>`).join("")}</div>
</div><span class="demo-tag" style="font-size:9px;bottom:84px">FICTIONAL DATA</span>`;
