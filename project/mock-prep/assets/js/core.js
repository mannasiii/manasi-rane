
window.CET = (() => {
  const HISTORY_KEY = "cetMockHistoryV2";
  const ATTEMPT_PREFIX = "cetMockAttemptV2:";
  const getHistory = () => { try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch (_) { return []; } };
  const saveHistory = rows => localStorage.setItem(HISTORY_KEY, JSON.stringify(rows));
  const attemptKey = id => ATTEMPT_PREFIX + id;
  const getAttempt = id => { try { return JSON.parse(localStorage.getItem(attemptKey(id))); } catch (_) { return null; } };
  const saveAttempt = a => localStorage.setItem(attemptKey(a.mockId), JSON.stringify(a));
  const getStats = id => {
    const rows = getHistory().filter(x => x.mockId === id);
    return { attempts: rows.length, completed: rows.length > 0, bestScore: rows.length ? Math.max(...rows.map(x => x.score)) : null, latest: rows.sort((a,b)=>b.submittedAt-a.submittedAt)[0] || null };
  };
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const loadMock = mock => new Promise((resolve,reject) => {
    if (!mock || !mock.available) return reject(new Error("This mock is not available yet."));
    window.MOCK_DATA = null;
    const script = document.createElement("script");
    script.src = mock.questionFile;
    script.onload = () => {
      const data = window.MOCK_DATA;
      if (!data || data.id !== mock.id || !Array.isArray(data.questions)) return reject(new Error("Question file does not match the catalog entry."));
      if (data.questions.length !== mock.totalQuestions) return reject(new Error(`Expected ${mock.totalQuestions} questions, found ${data.questions.length}.`));
      const ids = new Set();
      for (const q of data.questions) {
        if (q.id == null || ids.has(String(q.id)) || !q.question || !Array.isArray(q.options) || !Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
          return reject(new Error("Question data validation failed. Check unique IDs, question text, options and answer indexes."));
        }
        ids.add(String(q.id));
      }
      resolve(data.questions);
    };
    script.onerror = () => reject(new Error("Could not load question file: " + mock.questionFile));
    document.head.appendChild(script);
  });
  return { getHistory, saveHistory, attemptKey, getAttempt, saveAttempt, getStats, escapeHTML, loadMock };
})();
