BEIJING JOURNEY — ITINERARY UPDATE v3 (COMPLETE FILES)

This package fixes the incomplete v2 patch by including complete replacement files:
- index.html
- sw.js
- itinerary-update.js

INSTALLATION (GitHub repository root)
1. Back up your current trip data first. The itinerary migration replaces the Daily Itinerary and destination pins. Other local data such as journal/media, tickets, expenses and packing is intended to remain untouched.
2. Open your repository: https://github.com/kksiangwong-source/BeijingTravelCompanion-Web
3. Upload these three files to the repository root and choose Replace files:
   - index.html
   - sw.js
   - itinerary-update.js
4. Commit the changes to the main branch.
5. Wait for GitHub Pages deployment to finish.
6. On your iPhone/desktop, fully close the installed app/browser tab, reopen the website, then refresh. If the old version remains, clear the site's cached website data/service worker and reopen.

IMPORTANT
- Do not upload index.html.patch.txt or sw.js.patch.txt from the old package; this v3 package contains full files.
- The new service-worker cache name forces the browser to install a fresh cache.
- Leaflet is loaded before itinerary-update.js.
- The map uses OpenStreetMap tiles and requires an internet connection.
- Shui Guo Tangquan pin remains approximate until the exact branch is confirmed.
- Beijing Zoo is optional and is not in the main daily schedule.
- Destination Club event lineup for 1 Jan 2027 is not confirmed.
- The one-time migration replaces the itinerary and destination pins. Back up any manual edits to those two sections before installing.
