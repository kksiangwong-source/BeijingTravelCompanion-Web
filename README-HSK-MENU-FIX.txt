HSK menu not visible — corrective patch.
Replace these files in repository root:
- hsk-vocabulary.js
- hsk-vocabulary.css
- sw.js
Keep index.html and hsk-vocab-data.js unchanged (their script/link references are already present in the current GitHub index).
Fixes: robustly injects HSK button into .bottom-nav even if nav is rebuilt; forces it visible and styled as a sixth nav item; adds all HSK assets to Service Worker precache; bumps cache to beijing-journey-hsk-1.1.0.
After commit: close app/PWA fully, reopen site, then reload. On iPhone Safari use a fresh tab if old service worker remains.
The data file currently contains 40 demo words, not the complete HSK 3.0 list.
