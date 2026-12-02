(() => {
  const key = "mbaCetMockAttempt";
  const start = document.getElementById("startTest");
  const resume = localStorage.getItem(key);
  if (resume) document.getElementById("resumeNote").hidden = false;
  start.addEventListener("click", () => {
    let attempt = null;
    try { attempt = JSON.parse(localStorage.getItem(key)); } catch (_) {}
    if (!attempt || attempt.submitted) {
      attempt = { startedAt: Date.now(), answers: {}, visited: [1], submitted: false };
      localStorage.setItem(key, JSON.stringify(attempt));
    }
    window.location.href = "test.html";
  });
})();
