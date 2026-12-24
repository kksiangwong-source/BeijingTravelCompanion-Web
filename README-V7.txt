BEIJING JOURNEY V7 PATCH
Replace: index.html, sw.js
Add: v7.js, v7.css
Keep all existing app.js, styles.css, v2/v3/v4/v6 assets and manifest/icons.

Fixes:
1) Translate app.js popup forms created inside #modalRoot (V6 only observed #view).
2) Add independent delete controls for each journal entry and each image in Memories.
3) Deletion is confirmed in the selected language. Journal deletion only removes the selected
   journal entry from tripConfig; photo deletion only removes the selected IndexedDB media row.
4) Existing V6 Photo Viewer and theme code remain loaded.

Important:
- Export a backup before testing delete.
- Photos are stored locally in IndexedDB. Deleting a photo is permanent on this device unless
  it exists in a backup.
- The gallery may include photos from Journal and Check-in; the delete control removes the
  selected image record only.
