(() => {
  const KEY="mbaCetMockAttempt"; let attempt;
  try{attempt=JSON.parse(localStorage.getItem(KEY));}catch(_){}
  if(!attempt || !attempt.submitted){window.location.replace("index.html");return;}
  const C=window.EXAM_CONFIG,Q=window.QUESTIONS,$=id=>document.getElementById(id);
  let correct=0,wrong=0,attempted=0;
  Q.forEach(q=>{if(Object.prototype.hasOwnProperty.call(attempt.answers,q.id)){attempted++;if(attempt.answers[q.id]===q.answer)correct++;else wrong++;}});
  const unattempted=Q.length-attempted,score=correct*C.marksPerCorrect+wrong*C.marksPerWrong+unattempted*C.marksPerUnattempted;
  const accuracy=attempted?Math.round(correct/attempted*100):0;
  const ms=attempt.timeTakenMs||Math.min(C.durationMinutes*60000,Date.now()-attempt.startedAt);
  const time=Math.floor(ms/60000),seconds=Math.floor(ms/1000)%60;
  $("finalScore").innerHTML=`${score} <em>/ ${Q.length}</em>`;$("accuracy").textContent=`${accuracy}% accuracy`;
  $("resultTotal").textContent=Q.length;$("timeTaken").textContent=`${time}m ${seconds}s`;
  const stats=[["Attempted",attempted,""],["Correct",correct,"good"],["Wrong",wrong,"bad"],["Unattempted",unattempted,""]];
  $("resultStats").innerHTML=stats.map(s=>`<div class="result-stat"><small>${s[0]}</small><strong class="${s[2]}">${s[1]}</strong></div>`).join("");
  $("answerReview").innerHTML=Q.map(q=>{
    const has=Object.prototype.hasOwnProperty.call(attempt.answers,q.id),chosen=has?attempt.answers[q.id]:null,ok=has&&chosen===q.answer;
    return `<article class="review-item"><div class="review-q-head"><strong>Q${q.id}</strong><span class="review-status ${ok?"status-correct":has?"status-wrong":"status-empty"}">${ok?"Correct":has?"Incorrect":"Not attempted"}</span></div><p class="review-question">${escapeHtml(q.question)}</p><div class="review-options">${q.options.map((o,i)=>`<div class="${i===q.answer?"correct-option":has&&i===chosen?"wrong-option":""}"><b>${String.fromCharCode(65+i)}.</b> ${escapeHtml(o)} ${i===q.answer?"✓":has&&i===chosen?"×":""}</div>`).join("")}</div><p class="explanation">${escapeHtml(q.explanation||"")}</p></article>`;
  }).join("");
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  $("newTest").addEventListener("click",()=>{localStorage.removeItem(KEY);window.location.href="index.html";});
})();

