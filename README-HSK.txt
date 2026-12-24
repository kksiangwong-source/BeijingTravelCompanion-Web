BEIJING JOURNEY — HSK VOCABULARY PATCH
Files to add:
- hsk-vocabulary.js
- hsk-vocabulary.css
- hsk-vocab-data.js

Then add these lines in index.html:
<link rel="stylesheet" href="hsk-vocabulary.css">
<script src="hsk-vocab-data.js"></script>
<script src="hsk-vocabulary.js"></script>

Add them after the existing V7.2 assets/scripts (CSS in head; JS before </body>).
Do not delete or replace app.js, any existing version files, Memories data, LocalStorage or IndexedDB.

The HSK button is appended to the bottom navigation. Search covers Chinese, Pinyin, Thai and English.
Level filters, favorites (LocalStorage), and Chinese pronunciation (browser Speech Synthesis) are included.

IMPORTANT DATA SCOPE:
This first package contains 35 curated sample words only. It is a functional UI/demo dataset,
NOT the complete 1,000-word HSK 3.0 2025 syllabus. The HSK 3.0 2025 syllabus totals 300
Level 1, 500 cumulative Level 2, and 1,000 cumulative Level 3. Do not represent this sample
as the complete list. The complete Thai/English translations need a verified 1,000-row source
and translation review before production release.
