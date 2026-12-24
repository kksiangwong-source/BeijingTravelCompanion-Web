BEIJING JOURNEY — FOUR-LANGUAGE PHRASEBOOK PATCH

This patch enhances the existing More > Phrasebook section. It does NOT add another bottom-nav item.

Files to add at repository root:
- phrasebook-4lang-data.js
- phrasebook-4lang.js
- phrasebook-4lang.css

index.html additions:
1) In <head>, after the existing HSK CSS:
<link rel="stylesheet" href="phrasebook-4lang.css">

2) Before </body>, after hsk-vocabulary.js:
<script src="phrasebook-4lang-data.js"></script>
<script src="phrasebook-4lang.js"></script>

Features:
- 42 practical Mandarin sentences for greetings, daily life, transport, hotels, restaurants,
  shopping and emergencies.
- Every entry has Simplified Chinese, Pinyin, Thai and English.
- Search across all four languages.
- Category filters, favorites saved in localStorage, Mandarin speech playback, copy Chinese.
- Appears in existing More > Phrasebook; no new bottom menu item.
- No edits to trip data, Memories, IndexedDB, or HSK vocabulary.

Dataset is an initial curated phrase set, not a complete phrase dictionary. Review wording and
regional usage before relying on emergency phrases.
