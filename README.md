# Beijing Journey — Personal Travel Companion

A reusable, mobile-first, local-first Progressive Web App (PWA).

## Included
- Editable trip configuration and live departure countdown
- Daily itinerary: add/edit/delete activities, times, notes, costs, status
- Destination list with OpenStreetMap overview, Google Maps and Amap search links
- Check-in with optional GPS permission and photo attachments
- Private journal and local photo gallery
- Expense tracker, currency conversion using editable rate, category summaries and CSV export
- Destination guide notes
- Thai / English / Chinese survival phrasebook, search, copy and Chinese text-to-speech
- Ticket and reservation file organizer
- Editable packing checklist
- Emergency quick-reference and personal emergency fields
- JSON settings/data backup and restore
- IndexedDB for uploaded files/photos; LocalStorage for trip data
- PWA manifest and service worker

## Deploy to Netlify
1. Unzip the package.
2. In Netlify, choose **Add new site → Deploy manually**.
3. Drag the unzipped folder (the folder containing `index.html`) into the deploy area.
4. Open the HTTPS site on your phone.

No build command or server environment variables are required.

## Add to iPhone Home Screen
1. Open the deployed HTTPS URL in Safari.
2. Tap **Share**.
3. Choose **Add to Home Screen**.
4. Confirm the name and tap **Add**.

On Android, open in Chrome and use **Install app** / **Add to Home screen**.

## Customize for another trip
Open **More → Settings → Edit Trip Configuration** to change destination, dates, departure date/time, timezone, travelers, flights, hotel, budget, currencies, exchange rate, travel style and language. Use the itinerary and map tabs to replace daily activities and pins. The sample Beijing destination data can be edited or deleted.

For a correct countdown, enter an ISO-8601 departure datetime including the UTC offset, e.g. `2027-04-11T08:30:00+07:00`.

## Data & privacy
- Trip settings, itinerary, expenses, packing, check-ins and journal text are stored in this browser's LocalStorage.
- Photo and ticket binaries are stored in IndexedDB on this device/browser.
- Data does not automatically sync across devices and may be lost if browser site data is cleared.
- Export JSON backups regularly. Current JSON export contains structured trip data; it does not embed binary photo/ticket files. Save important uploaded files separately.
- Photos and documents are not sent to a cloud backend by this app.

## Important limitations / verification
- This is a client-only application; no account, cloud sync, server-side backup or shared access is implemented.
- The map is an OpenStreetMap embed plus external Google Maps/Amap search links; it does not render a live multi-stop route or live GPS tracking.
- Live weather, live opening hours, ticket inventory/prices, embassy contact details and real-time route ETAs are not connected. Verify with official providers.
- The sample flight and hotel details are editable trip notes, not proof of booking. Verify the return flight time, hotel address/phone, exact Shui Guo Tangquan branch, tickets and transport.
- Browser support for geolocation, speech synthesis, clipboard and PWA installation depends on device/browser permissions and HTTPS.
- Test offline behavior after first online load; only the app shell is cached, not all external map resources.


## Weather update (v1.1)
The Home dashboard now shows current temperature and conditions for Beijing and Bangkok, loaded from the Open-Meteo public forecast API. Internet access is required; weather is not guaranteed offline. Tap Refresh to request the latest values.


## Forbidden City Cultural Guide (v4)
- Added offline-first Forbidden City guide under More → 故宫 Guide.
- Includes history, emperors and notable people, palace layout, halls, colors, symbols, imperial routes, architecture, Chinese vocabulary, stories and a knowledge quiz.
- Search, expandable reading cards and Thai text-to-speech are included.
