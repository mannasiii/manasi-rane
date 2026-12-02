# MBA CET Mock Test Platform – Advanced Structure

## What's included
- Dashboard for 10 full-length mocks and 4 subjects × 5 papers (30 slots total).
- Existing 150-question bank is loaded as Full Length Mock 01.
- Full mocks: 150 questions / 120 minutes.
- Subject papers: 50 questions / 40 minutes by default. Change `durationMinutes` in `assets/js/catalog.js` per paper if required.
- Separate question files for every mock. Full and subject questions are independent.
- Browser localStorage saves active attempts and attempt history.
- Multiple attempts, resume after refresh, answer palette, auto-submit, answer review, best score and progress tracking.
- Login is intentionally not included; the structure can later be connected to a backend/database.

## Add a new mock
1. Create a JS file at the `questionFile` path shown in `assets/js/catalog.js`.
2. Use this exact structure (IDs must be unique within that paper):
   ```js
   window.MOCK_DATA = {
     id: "lr-paper-01",
     questions: [
       {
         id: 1,
         section: "Logical Reasoning",
         question: "Your question text",
         options: ["Option A", "Option B", "Option C", "Option D"],
         answer: 0,
         explanation: "Optional explanation"
       }
     ]
   };
   ```
3. In `assets/js/catalog.js`, set that mock's `available` to `true`.
4. Ensure the question count matches `totalQuestions` (150 for full mock, 50 for subject mock). Answer is a zero-based option index.
5. Refresh the dashboard. The loader validates the file, question count, unique IDs and answer indexes.

## Important
- The provided 150 questions were read from the ZIP's valid `assets/js/questions.js` file and preserved as supplied in `assets/js/data/full-mocks/mock-1.js`.
- The ZIP also contained an older `assets/js/mock-1.js` file whose array syntax was malformed, so it was not used as the data source.
- Progress is stored in this browser only. Clearing browser site data will remove local progress. Export/backup and login/cloud sync can be added in a later phase.
- Subject timer default is 40 minutes and can be changed independently for each paper in the catalog.
