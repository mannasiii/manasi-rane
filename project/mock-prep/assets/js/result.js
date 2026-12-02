
(async()=>{
 const id=new URLSearchParams(location.search).get("mock"),mock=MOCK_CATALOG.find(x=>x.id===id),$=x=>document.getElementById(x);
 if(!mock){location.replace("index.html");return;}
 let Q;try{Q=await CET.loadMock(mock);}catch(e){alert(e.message);location.replace("index.html");return;}
 const a=CET.getAttempt(id);if(!a||!a.submitted){location.replace("index.html");return;}
 let correct=0,wrong=0,attempted=0;
 Q.forEach(q=>{if(Object.hasOwn(a.answers,q.id)){attempted++;if(a.answers[q.id]===q.answer)correct++;else wrong++;}});
 const unattempted=Q.length-attempted,score=correct,accuracy=attempted?Math.round(correct/attempted*100):0;
 const history=CET.getHistory();
 if(!a.recorded){history.push({mockId:id,title:mock.title,category:mock.category,subject:mock.subject||null,score,total:Q.length,correct,wrong,unattempted,attempted,accuracy,timeTakenMs:a.timeTakenMs||0,submittedAt:a.submittedAt||Date.now()});CET.saveHistory(history);a.recorded=true;CET.saveAttempt(a);}
 const same=history.filter(x=>x.mockId===id);
 $("resultEyebrow").textContent="MBA CET · "+mock.title.toUpperCase();$("finalScore").innerHTML=`${score} <em>/ ${Q.length}</em>`;$("accuracy").textContent=`${accuracy}% accuracy`;$("resultTotal").textContent=Q.length;$("attemptNumber").textContent=same.length;
 const ms=a.timeTakenMs||0;$("timeTaken").textContent=`${Math.floor(ms/60000)}m ${Math.floor(ms/1000)%60}s`;
 $("resultStats").innerHTML=[["Attempted",attempted,""],["Correct",correct,"good"],["Wrong",wrong,"bad"],["Unattempted",unattempted,""]].map(s=>`<div class="result-stat"><small>${s[0]}</small><strong class="${s[2]}">${s[1]}</strong></div>`).join("");
 $("answerReview").innerHTML=Q.map((q,i)=>{const has=Object.hasOwn(a.answers,q.id),chosen=has?a.answers[q.id]:null,ok=has&&chosen===q.answer;return `<article class="review-item"><div class="review-q-head"><strong>Q${i+1}</strong><span class="review-status ${ok?"status-correct":has?"status-wrong":"status-empty"}">${ok?"Correct":has?"Incorrect":"Not attempted"}</span></div><p class="review-question">${CET.escapeHTML(q.question)}</p><div class="review-options">${q.options.map((o,j)=>`<div class="${j===q.answer?"correct-option":has&&j===chosen?"wrong-option":""}"><b>${String.fromCharCode(65+j)}.</b> ${CET.escapeHTML(o)} ${j===q.answer?"✓":has&&j===chosen?"×":""}</div>`).join("")}</div><p class="explanation">${CET.escapeHTML(q.explanation||"")}</p></article>`;}).join("");
 $("retryMock").href="instructions.html?mock="+encodeURIComponent(id);
})();
