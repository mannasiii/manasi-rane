
(() => {
  const $ = id => document.getElementById(id);
  const catalog = window.MOCK_CATALOG;
  const full = catalog.filter(x => x.category === "full");
  const subjects = [...new Set(catalog.filter(x=>x.category==="subject").map(x=>x.subject))];
  const history = CET.getHistory();
  const completed = catalog.filter(x=>CET.getStats(x.id).completed).length;
  const totalAttempts = history.length;
  const scores = history.map(x=>x.score);
  const avg = history.length ? Math.round(history.reduce((n,x)=>n+(x.accuracy||0),0)/history.length) : 0;
  const attemptedQuestions = history.reduce((n,x)=>n+(x.attempted||0),0);
  $("overviewStats").innerHTML = [
    ["Papers Completed",`${completed} / ${catalog.length}`],
    ["Total Attempts",totalAttempts],
    ["Questions Attempted",attemptedQuestions],
    ["Average Score",scores.length?`${avg}%`:"—"]
  ].map(x=>`<article class="dash-stat"><small>${x[0]}</small><strong>${x[1]}</strong></article>`).join("");
  $("overallProgressText").textContent = `${completed} / ${catalog.length} papers`;
  $("overallProgressBar").style.width = `${completed/catalog.length*100}%`;
  $("subjectProgress").innerHTML = subjects.map(slug=>{
    const rows=catalog.filter(x=>x.subject===slug), done=rows.filter(x=>CET.getStats(x.id).completed).length;
    return `<div class="subject-progress-item"><div><span>${CET.escapeHTML(rows[0].subjectName)}</span><b>${done}/5</b></div><div class="progress"><div class="progress-bar" style="width:${done/5*100}%"></div></div></div>`;
  }).join("");
  function card(mock) {
    const stats=CET.getStats(mock.id), attempt=CET.getAttempt(mock.id);
    const active=attempt && !attempt.submitted;
    const status=active?"In Progress":stats.completed?"Completed":mock.available?"Not Started":"Questions Pending";
    const action=mock.available ? `<a class="btn btn-primary btn-sm" href="instructions.html?mock=${encodeURIComponent(mock.id)}">${active?"Resume Test":stats.completed?"Attempt Again":"Start Test"} →</a>` : `<button class="btn btn-outline-secondary btn-sm" disabled>Coming Soon</button>`;
    return `<article class="mock-card ${mock.available?"":"mock-locked"}"><div class="mock-card-top"><span class="mock-chip">${mock.category==="full"?"FULL MOCK":CET.escapeHTML(mock.subjectName||"SUBJECT")}</span><span class="mock-status ${active?"status-active":stats.completed?"status-done":""}">${status}</span></div><h3>${CET.escapeHTML(mock.title)}</h3><p>${mock.totalQuestions} Questions <span>·</span> ${mock.durationMinutes} Minutes</p><div class="mock-card-meta"><span>${stats.attempts} attempt${stats.attempts===1?"":"s"}</span><span>${stats.bestScore===null?"Best score —":`Best ${stats.bestScore}/${mock.totalQuestions}`}</span></div>${action}</article>`;
  }
  $("fullMocks").innerHTML=full.map(card).join("");
  $("subjectMocks").innerHTML=subjects.map(slug=>{
    const rows=catalog.filter(x=>x.subject===slug);
    return `<section class="subject-block"><div class="subject-block-head"><h3>${CET.escapeHTML(rows[0].subjectName)}</h3><span>5 papers · 250 questions</span></div><div class="mock-grid subject-grid">${rows.map(card).join("")}</div></section>`;
  }).join("");
})();
