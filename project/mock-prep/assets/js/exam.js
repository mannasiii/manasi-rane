
(async () => {
 const id=new URLSearchParams(location.search).get("mock"), mock=MOCK_CATALOG.find(x=>x.id===id);
 const $=x=>document.getElementById(x);
 if(!mock){location.replace("index.html");return;}
 let QUESTIONS, attempt=CET.getAttempt(id), current=0, submitting=false;
 if(!attempt||attempt.submitted){location.replace("instructions.html?mock="+encodeURIComponent(id));return;}
 try{QUESTIONS=await CET.loadMock(mock);}catch(e){alert(e.message);location.replace("index.html");return;}
 $("examHeading").innerHTML=`MBA CET <span>${CET.escapeHTML(mock.title)}</span>`;
 $("totalQuestions").textContent=QUESTIONS.length;$("paletteCount").textContent=QUESTIONS.length;
 current=Number(attempt.currentIndex||0);
 const save=()=>{attempt.currentIndex=current;CET.saveAttempt(attempt);};
 const remaining=()=>Math.max(0,mock.durationMinutes*60000-(Date.now()-attempt.startedAt));
 const fmt=ms=>{const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;return [h,m,sec].map(v=>String(v).padStart(2,"0")).join(":");};
 function counts(){let answered=0,notVisited=0,notAnswered=0;QUESTIONS.forEach((q,i)=>{if(Object.hasOwn(attempt.answers,q.id))answered++;else if(!attempt.visited.includes(i))notVisited++;else notAnswered++;});$("answeredCount").textContent=answered;$("notVisitedCount").textContent=notVisited;$("notAnsweredCount").textContent=notAnswered;}
 function palette(){const p=$("questionPalette");p.innerHTML="";QUESTIONS.forEach((q,i)=>{const b=document.createElement("button");b.type="button";b.textContent=i+1;b.className="palette-btn";if(Object.hasOwn(attempt.answers,q.id))b.classList.add("is-answered");else if(attempt.visited.includes(i))b.classList.add("is-not-answered");else b.classList.add("is-not-visited");if(i===current)b.classList.add("is-current");b.addEventListener("click",()=>go(i));p.appendChild(b);});counts();}
 function render(){const q=QUESTIONS[current];$("questionNumber").textContent=String(current+1).padStart(2,"0");$("questionText").textContent=q.question;$("sectionTag").textContent=q.section||mock.subjectName||"MBA CET · Practice";$("progressBar").style.width=`${(current+1)/QUESTIONS.length*100}%`;const box=$("options");box.innerHTML="";q.options.forEach((opt,i)=>{const label=document.createElement("label");label.className="option-row"+(attempt.answers[q.id]===i?" selected":"");const radio=document.createElement("input");radio.type="radio";radio.name="answer";radio.value=i;radio.checked=attempt.answers[q.id]===i;radio.addEventListener("change",()=>{attempt.answers[q.id]=i;save();render();});const mark=document.createElement("span");mark.className="option-letter";mark.textContent=String.fromCharCode(65+i);const txt=document.createElement("span");txt.className="option-text";txt.textContent=opt;label.append(radio,mark,txt);box.appendChild(label);});$("previousBtn").disabled=current===0;$("nextBtn").textContent=current===QUESTIONS.length-1?"Finish Questions":"Save & Next →";palette();}
 function go(n){current=Math.max(0,Math.min(QUESTIONS.length-1,n));if(!attempt.visited.includes(current))attempt.visited.push(current);save();render();}
 function submit(auto=false){if(submitting||attempt.submitted)return;if(!auto&&!confirm("Submit this test? You cannot change your answers after submission."))return;submitting=true;attempt.submitted=true;attempt.submittedAt=Date.now();attempt.timeTakenMs=Math.min(mock.durationMinutes*60000,attempt.submittedAt-attempt.startedAt);CET.saveAttempt(attempt);location.href="result.html?mock="+encodeURIComponent(id);}
 $("previousBtn").addEventListener("click",()=>go(current-1));$("nextBtn").addEventListener("click",()=>current===QUESTIONS.length-1?submit():go(current+1));$("clearResponse").addEventListener("click",()=>{delete attempt.answers[QUESTIONS[current].id];save();render();});$("submitTest").addEventListener("click",()=>submit());
 const tick=()=>{const ms=remaining();$("timer").textContent=fmt(ms);$("timer").classList.toggle("timer-danger",ms<=300000);if(ms<=0)submit(true);};
 if(!attempt.visited.includes(current))attempt.visited.push(current);render();tick();setInterval(tick,250);
})();
