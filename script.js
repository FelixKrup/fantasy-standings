// Raw weekly fantasy scores (Gameweeks 1 to 12)
const weeklyData = [
 { gw: "GW 1", matches: [["Fortress of Tzolis-Tude", 65.5, "Andrew", 47.25], ["Lou", 50.5, "Louisiana Cunhass", 50.25], ["Ted L@sshole", 49.25, "3ric_ski_88", 72.75], ["Nick Ski", 43, "PolitaTheHun", 59.25], ["Jason", 64.75, "Reece’s Set Pieces", 56.25]] },
 { gw: "GW 2", matches: [["Andrew", 47.75, "Lou", 55.5], ["Fortress of Tzolis-Tude", 54.75, "Ted L@sshole", 43.5], ["Louisiana Cunhass", 60.25, "Nick Ski", 44.25], ["3ric_ski_88", 41.25, "Jason", 34], ["PolitaTheHun", 69, "Reece’s Set Pieces", 58.25]] },
 { gw: "GW 3", matches: [["Ted L@sshole", 55, "Andrew", 54.25], ["Nick Ski", 50, "Lou", 52.25], ["Jason", 38.5, "Fortress of Tzolis-Tude", 46], ["Reece’s Set Pieces", 44.25, "Louisiana Cunhass", 29.25], ["PolitaTheHun", 50.25, "3ric_ski_88", 45.25]] },
 { gw: "GW 4", matches: [["Andrew", 66.25, "Nick Ski", 46.5], ["Ted L@sshole", 62.75, "Jason", 40.5], ["Lou", 75.5, "Reece’s Set Pieces", 60.25], ["Fortress of Tzolis-Tude", 33.75, "PolitaTheHun", 40.75], ["Louisiana Cunhass", 34.75, "3ric_ski_88", 47]] },
 { gw: "GW 5", matches: [["Jason", 48.5, "Andrew", 31.5], ["Reece’s Set Pieces", 59.5, "Nick Ski", 39.25], ["PolitaTheHun", 47, "Ted L@sshole", 48.5], ["3ric_ski_88", 39.75, "Lou", 83], ["Louisiana Cunhass", 51.75, "Fortress of Tzolis-Tude", 49]] },
 { gw: "GW 6", matches: [["Andrew", 54.5, "Reece’s Set Pieces", 62.75], ["Jason", 58, "PolitaTheHun", 70.75], ["Nick Ski", 45.25, "3ric_ski_88", 59.25], ["Ted L@sshole", 20.5, "Louisiana Cunhass", 41.5], ["Lou", 70.75, "Fortress of Tzolis-Tude", 69.75]] },
 { gw: "GW 7", matches: [["PolitaTheHun", 63.25, "Andrew", 15.75], ["3ric_ski_88", 40.75, "Reece’s Set Pieces", 64], ["Louisiana Cunhass", 52.75, "Jason", 46], ["Fortress of Tzolis-Tude", 66.25, "Nick Ski", 45.75], ["Lou", 51, "Ted L@sshole", 51.5]] },
 { gw: "GW 8", matches: [["Andrew", 44, "3ric_ski_88", 68.5], ["PolitaTheHun", 20.5, "Louisiana Cunhass", 47.75], ["Reece’s Set Pieces", 47.25, "Fortress of Tzolis-Tude", 48.25], ["Jason", 61.5, "Lou", 61.25], ["Nick Ski", 59.25, "Ted L@sshole", 40.5]] },
 { gw: "GW 9", matches: [["Louisiana Cunhass", 43, "Andrew", 35.25], ["Fortress of Tzolis-Tude", 64.25, "3ric_ski_88", 53.25], ["Lou", 59.75, "PolitaTheHun", 23.5], ["Ted L@sshole", 44.75, "Reece’s Set Pieces", 47.25], ["Nick Ski", 41.75, "Jason", 55]] },
 { gw: "GW 10", matches: [["Andrew", 44.5, "Fortress of Tzolis-Tude", 35.25], ["Louisiana Cunhass", 60.5, "Lou", 44.25], ["3ric_ski_88", 35, "Ted L@sshole", 47.5], ["PolitaTheHun", 30.25, "Nick Ski", 71.75], ["Reece’s Set Pieces", 63.75, "Jason", 53.75]] },
 { gw: "GW 11", matches: [["Lou", 53.5, "Andrew", 30], ["Ted L@sshole", 51.75, "Fortress of Tzolis-Tude", 36.75], ["Nick Ski", 51, "Louisiana Cunhass", 43], ["Jason", 32.75, "3ric_ski_88", 33.25], ["Reece’s Set Pieces", 62.5, "PolitaTheHun", 46.5]] },
 { gw: "GW 12", matches: [["Andrew", 54, "Ted L@sshole", 74.5], ["Lou", 37.25, "Nick Ski", 46.75], ["Fortress of Tzolis-Tude", 73.25, "Jason", 34.5], ["Louisiana Cunhass", 55, "Reece’s Set Pieces", 56.75], ["3ric_ski_88", 57.25, "PolitaTheHun", 56.5]] }
];

const teamColors = {
 "Lou": "#38bdf8",
 "Reece’s Set Pieces": "#f43f5e",
 "Fortress of Tzolis-Tude": "#4ade80",
 "3ric_ski_88": "#facc15",
 "Ted L@sshole": "#a855f7",
 "Louisiana Cunhass": "#fb923c",
 "PolitaTheHun": "#2dd4bf",
 "Nick Ski": "#e879f9",
 "Jason": "#94a3b8",
 "Andrew": "#f87171"
};

const teams = Object.keys(teamColors);
const stats = {};
teams.forEach(t => {
 stats[t] = { pts: [], pf: [], ranks: [], weeklyPts: [], weeklyPf: [], results: [] };
});

weeklyData.forEach((week, idx) => {
 const prevPts = t => (idx === 0 ? 0 : stats[t].pts[idx - 1]);
 const prevPf = t => (idx === 0 ? 0 : stats[t].pf[idx - 1]);

 week.matches.forEach(([t1, s1, t2, s2]) => {
 let p1 = 0, p2 = 0, r1 = "L", r2 = "L";
 if (s1 > s2) { p1 = 3; r1 = "W"; }
 else if (s2 > s1) { p2 = 3; r2 = "W"; }
 else { p1 = 1; p2 = 1; r1 = "D"; r2 = "D"; }

 stats[t1].pts.push(prevPts(t1) + p1);
 stats[t1].pf.push(Number((prevPf(t1) + s1).toFixed(2)));
 stats[t1].weeklyPts.push(p1);
 stats[t1].weeklyPf.push(s1);
 stats[t1].results.push(r1);

 stats[t2].pts.push(prevPts(t2) + p2);
 stats[t2].pf.push(Number((prevPf(t2) + s2).toFixed(2)));
 stats[t2].weeklyPts.push(p2);
 stats[t2].weeklyPf.push(s2);
 stats[t2].results.push(r2);
 });

 const sorted = [...teams].sort((a, b) => {
 if (stats[b].pts[idx] !== stats[a].pts[idx]) return stats[b].pts[idx] - stats[a].pts[idx];
 return stats[b].pf[idx] - stats[a].pf[idx];
 });
 sorted.forEach((team, rIdx) => { stats[team].ranks.push(rIdx + 1); });
});
let currentMode = "pts";
let focusedTeam = null;
let maxGw = weeklyData.length;
let formWindow = 5;

const slider = document.getElementById("gwSlider");
slider.max = weeklyData.length;
slider.value = weeklyData.length;

const pillsContainer = document.getElementById("teamPills");
const resetBtn = document.getElementById("resetFocusBtn");

function renderPills() {
 pillsContainer.innerHTML = "";
 teams.forEach(team => {
 const btn = document.createElement("button");
 btn.className = "pill";
 if (focusedTeam === team) btn.classList.add("focused");
 else if (focusedTeam && focusedTeam !== team) btn.classList.add("dimmed");
 const dot = document.createElement("span");
 dot.className = "team-dot";
 dot.style.background = teamColors[team];
 btn.appendChild(dot);
 btn.appendChild(document.createTextNode(team));
 btn.onclick = () => {
 focusedTeam = focusedTeam === team ? null : team;
 resetBtn.style.display = focusedTeam ? "inline-block" : "none";
 renderPills();
 updateChart();
 renderFormTable();
 };
 pillsContainer.appendChild(btn);
 });
}

resetBtn.onclick = () => {
 focusedTeam = null;
 resetBtn.style.display = "none";
 renderPills();
 updateChart();
 renderFormTable();
};

const ctx = document.getElementById("standingsChart").getContext("2d");
const chart = new Chart(ctx, {
 type: "line",
 data: { labels: [], datasets: [] },
 options: {
 responsive: true,
 maintainAspectRatio: false,
 animation: { duration: 250 },
 interaction: { mode: "index", intersect: false },
 plugins: {
 legend: { display: false },
 tooltip: {
 backgroundColor: "#0f172a",
 borderColor: "#475569",
 borderWidth: 1,
 titleColor: "#f8fafc",
 bodyColor: "#e2e8f0",
 padding: 12,
 itemSort: (a, b) => stats[a.dataset.label].ranks[a.dataIndex] - stats[b.dataset.label].ranks[b.dataIndex],
 callbacks: {
 label: function(c) {
 const t = c.dataset.label, gw = c.dataIndex;
 return " #" + stats[t].ranks[gw] + " " + t + ": " + stats[t].pts[gw] + " pts | Total PF: " + stats[t].pf[gw].toFixed(2) + " (Wk: " + stats[t].weeklyPf[gw].toFixed(2) + ")";
 }
 }
 }
 },
 scales: {
 x: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(148, 163, 184, 0.1)" } },
 y: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(148, 163, 184, 0.15)" } }
 }
 }
});

function updateChart() {
 const isRank = currentMode === "rank";
 document.getElementById("chartTitle").textContent = (isRank ? "League Position Bump Chart (GW 1–" : "Fantasy League Standings Evolution (GW 1–") + maxGw + ")";
 document.getElementById("gwLabel").textContent = "GW 1 – GW " + maxGw;
 chart.data.labels = weeklyData.slice(0, maxGw).map(w => w.gw);
 chart.data.datasets = teams.map(team => {
 const isFocused = focusedTeam === team, isDimmed = focusedTeam && !isFocused;
 return {
 label: team,
 data: (isRank ? stats[team].ranks : stats[team].pts).slice(0, maxGw),
 borderColor: isDimmed ? teamColors[team] + "28" : teamColors[team],
 backgroundColor: isDimmed ? teamColors[team] + "28" : teamColors[team],
 borderWidth: isFocused ? 4 : isDimmed ? 1.5 : 2.5,
 pointRadius: isFocused ? 5 : isDimmed ? 2 : 3.5,
 pointHoverRadius: 6,
 tension: 0.15,
 order: isFocused ? 0 : 1
 };
 });
 chart.options.scales.y = isRank
 ? { reverse: true, min: 1, max: teams.length, title: { display: true, text: "League Position (1st = Top)", color: "#94a3b8" }, ticks: { color: "#94a3b8", stepSize: 1, callback: v => "#" + v }, grid: { color: "rgba(148, 163, 184, 0.15)" } }
 : { beginAtZero: true, reverse: false, title: { display: true, text: "Cumulative Points", color: "#94a3b8" }, ticks: { color: "#94a3b8", stepSize: 3 }, grid: { color: "rgba(148, 163, 184, 0.15)" } };
 chart.update();
}

function getStreak(arr) {
 if (!arr.length) return "-";
 const last = arr[arr.length - 1];
 let count = 0;
 for (let i = arr.length - 1; i >= 0; i--) { if (arr[i] === last) count++; else break; }
 return count + last;
}

function createBoldCell(text) {
 const cell = document.createElement("td"), strong = document.createElement("strong");
 strong.textContent = text;
 cell.appendChild(strong);
 return cell;
}

function renderFormTable() {
 const endIdx = maxGw, actualWin = Math.min(formWindow, endIdx), startGw = endIdx - actualWin + 1;
 document.getElementById("formTitle").textContent = "Last " + actualWin + " Games Form Guide (GW " + startGw + "–" + endIdx + ")";
 document.getElementById("formColHeader").textContent = "Last " + actualWin + " (GW" + startGw + " → GW" + endIdx + ")";
 const rows = teams.map(team => ({
 team,
 resSlice: stats[team].results.slice(endIdx - actualWin, endIdx),
 streak: getStreak(stats[team].results.slice(0, endIdx)),
 formPts: stats[team].weeklyPts.slice(endIdx - actualWin, endIdx).reduce((a, b) => a + b, 0),
 formPf: Number(stats[team].weeklyPf.slice(endIdx - actualWin, endIdx).reduce((a, b) => a + b, 0).toFixed(2)),
 seasonPts: stats[team].pts[endIdx - 1],
 seasonPf: stats[team].pf[endIdx - 1],
 seasonRank: stats[team].ranks[endIdx - 1]
 })).sort((a, b) => (b.formPts - a.formPts) || (b.formPf - a.formPf) || (b.seasonPf - a.seasonPf));

 const tbody = document.querySelector("#formTable tbody");
 tbody.innerHTML = "";
 rows.forEach((r, idx) => {
 const tr = document.createElement("tr");
 if (focusedTeam === r.team) tr.classList.add("highlight-row");
 tr.appendChild(createBoldCell("#" + (idx + 1)));
 const teamCell = document.createElement("td"), dot = document.createElement("span"), strongName = document.createElement("strong");
 dot.className = "team-dot"; dot.style.background = teamColors[r.team]; dot.style.marginRight = "8px";
 strongName.textContent = r.team;
 teamCell.appendChild(dot); teamCell.appendChild(strongName);
 tr.appendChild(teamCell);
 const badgesCell = document.createElement("td"), badgesWrap = document.createElement("div");
 badgesWrap.className = "badges";
 r.resSlice.forEach(res => {
 const badge = document.createElement("span");
 badge.className = "badge " + res; badge.textContent = res;
 badgesWrap.appendChild(badge);
 });
 badgesCell.appendChild(badgesWrap); tr.appendChild(badgesCell);
 tr.appendChild(createBoldCell(r.streak));
 tr.appendChild(createBoldCell(r.formPts + " pts"));
 const pfCell = document.createElement("td"); pfCell.textContent = r.formPf.toFixed(2); tr.appendChild(pfCell);
 const seasonCell = document.createElement("td"); seasonCell.textContent = r.seasonPts + " pts (#" + r.seasonRank + ")"; tr.appendChild(seasonCell);
 tbody.appendChild(tr);
 });
}

document.querySelectorAll("#modeToggle button").forEach(btn => {
 btn.onclick = () => {
 document.querySelectorAll("#modeToggle button").forEach(b => b.classList.remove("active"));
 btn.classList.add("active");
 currentMode = btn.dataset.mode;
 updateChart();
 };
});

document.querySelectorAll("#formWindowToggle button").forEach(btn => {
 btn.onclick = () => {
 document.querySelectorAll("#formWindowToggle button").forEach(b => b.classList.remove("active"));
 btn.classList.add("active");
 formWindow = Number(btn.dataset.win);
 renderFormTable();
 };
});

slider.oninput = () => { maxGw = Number(slider.value); updateChart(); renderFormTable(); };

renderPills();
updateChart();
renderFormTable();
