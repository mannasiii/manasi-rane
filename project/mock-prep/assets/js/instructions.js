
(() => {
 const id=new URLSearchParams(location.search).get("mock");
 const mock=MOCK_CATALOG.find(x=>x.id===id);
 const root=document.getElementById("mockInstructions");
 if(!mock || !mock.available){root.innerHTML="<h1>Mock unavailable</h1><p>This paper is not ready yet.</p><a class='btn btn-primary' href='index.html'>Back to Dashboard</a>";return;}
 const old=CET.getAttempt(id), active=old&&!old.submitted;
 root.innerHTML=`<div class="eyebrow">MAHARASHTRA MBA CET</div><h1>${CET.escapeHTML(mock.title)}</h1><p class="lead-copy">Get ready to test your aptitude, speed and accuracy.</p><div class="stats-grid"><div class="stat-card"><span class="stat-icon">Q</span><strong>${mock.totalQuestions}</strong><small>Total Questions</small></div><div class="stat-card"><span class="stat-icon">◷</span><strong>${mock.durationMinutes} min</strong><small>Test Duration</small></div><div class="stat-card"><span class="stat-icon">＋</span><strong>+1</strong><small>Correct Answer</small></div><div class="stat-card"><span class="stat-icon">−</span><strong>0</strong><small>Negative Marking</small></div></div><div class="instructions-box"><h2>General Instructions</h2><ul><li>This paper contains ${mock.totalQuestions} multiple-choice questions.</li><li>Each correct answer carries 1 mark. There is no negative marking.</li><li>You can move between questions using Previous, Next or the question palette.</li><li>Your selected answers are saved automatically in this browser.</li><li>The test will be submitted automatically when the countdown reaches zero.</li><li>You can review your answers after submission.</li></ul></div><div class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mt-4"><div class="secure-note"><span class="secure-dot"></span> No login required · Practice mode</div><button class="btn btn-primary btn-lg px-5" id="startMock">${active?"Resume Test":"Start Test"} →</button></div><p class="resume-note" ${active?"":"hidden"}>A saved attempt was found. You can resume where you left off.</p>`;
 document.getElementById("startMock").addEventListener("click",()=>{
   let a=CET.getAttempt(id);
   if(!a||a.submitted){a={mockId:id,startedAt:Date.now(),answers:{},visited:[0],submitted:false};CET.saveAttempt(a);}
   location.href=`test.html?mock=${encodeURIComponent(id)}`;
 });
})();
