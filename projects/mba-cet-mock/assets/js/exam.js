(() => {
  const CONFIG = window.EXAM_CONFIG, QUESTIONS = window.QUESTIONS, KEY = "mbaCetMockAttempt";
  let attempt;
  try { attempt = JSON.parse(localStorage.getItem(KEY)); } catch (_) {}
  if (!attempt || attempt.submitted || !attempt.startedAt) { window.location.replace("index.html"); return; }
  let current = 1, submitting = false;
  const $ = id => document.getElementById(id);
  const save = () => localStorage.setItem(KEY, JSON.stringify(attempt));
  const question = () => QUESTIONS[current - 1];
  const remaining = () => Math.max(0, CONFIG.durationMinutes * 60000 - (Date.now() - attempt.startedAt));
  const fmt = ms => { const s=Math.ceil(ms/1000), h=Math.floor(s/3600), m=Math.floor((s%3600)/60), sec=s%60; return [h,m,sec].map(v=>String(v).padStart(2,"0")).join(":"); };
  function counts() {
    let answered=0, notVisited=0, notAnswered=0;
    QUESTIONS.forEach(q => { if (Object.prototype.hasOwnProperty.call(attempt.answers,q.id)) answered++; else if (!attempt.visited.includes(q.id)) notVisited++; else notAnswered++; });
    $("answeredCount").textContent=answered; $("notVisitedCount").textContent=notVisited; $("notAnsweredCount").textContent=notAnswered;
  }
  function renderPalette() {
    const p=$("questionPalette"); p.innerHTML="";
    QUESTIONS.forEach(q=>{
      const b=document.createElement("button"); b.type="button"; b.textContent=q.id; b.className="palette-btn";
      if (Object.prototype.hasOwnProperty.call(attempt.answers,q.id)) b.classList.add("is-answered");
      else if (attempt.visited.includes(q.id)) b.classList.add("is-not-answered");
      else b.classList.add("is-not-visited");
      if(q.id===current) b.classList.add("is-current");
      b.setAttribute("aria-label",`Question ${q.id}`); b.addEventListener("click",()=>go(q.id)); p.appendChild(b);
    });
    counts();
  }
  function render() {
    const q=question(); $("questionNumber").textContent=String(current).padStart(2,"0"); $("totalQuestions").textContent=QUESTIONS.length;
    $("paletteCount").textContent=QUESTIONS.length; $("questionText").textContent=q.question;
    $("progressBar").style.width=`${(current/QUESTIONS.length)*100}%`;
    const options=$("options"); options.innerHTML="";
    q.options.forEach((opt,i)=>{
      const label=document.createElement("label"); label.className="option-row"+(attempt.answers[q.id]===i?" selected":"");
      const radio=document.createElement("input"); radio.type="radio"; radio.name="answer"; radio.value=i; radio.checked=attempt.answers[q.id]===i;
      radio.addEventListener("change",()=>{attempt.answers[q.id]=i;save();render();});
      const mark=document.createElement("span"); mark.className="option-letter"; mark.textContent=String.fromCharCode(65+i);
      const text=document.createElement("span"); text.className="option-text"; text.textContent=opt;
      label.append(radio,mark,text); options.appendChild(label);
    });
    $("previousBtn").disabled=current===1; $("nextBtn").textContent=current===QUESTIONS.length?"Finish Questions":"Save & Next →";
    renderPalette();
  }
  function go(n){current=Math.min(QUESTIONS.length,Math.max(1,n));if(!attempt.visited.includes(current))attempt.visited.push(current);save();render();}
  function submit(auto=false) {
    if(submitting || attempt.submitted)return;
    if(!auto && !window.confirm("Are you sure you want to submit the test? You cannot change your answers after submission."))return;
    submitting=true; attempt.submitted=true; attempt.submittedAt=Date.now(); attempt.timeTakenMs=Math.min(CONFIG.durationMinutes*60000,attempt.submittedAt-attempt.startedAt); save(); window.location.href="result.html";
  }
  $("previousBtn").addEventListener("click",()=>go(current-1));
  $("nextBtn").addEventListener("click",()=> current===QUESTIONS.length ? submit(false) : go(current+1));
  $("clearResponse").addEventListener("click",()=>{delete attempt.answers[question().id];save();render();});
  $("submitTest").addEventListener("click",()=>submit(false));
  const tick=()=>{const ms=remaining();$("timer").textContent=fmt(ms);$("timer").classList.toggle("timer-danger",ms<=5*60*1000);if(ms<=0)submit(true);};
  render();tick();setInterval(tick,250);
})();
