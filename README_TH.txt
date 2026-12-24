BEIJING JOURNEY — BRAND ASSETS V1
=================================

Chosen visual direction:
1) Minimal Forbidden City emblem (image 1): app icon + compact header logo.
2) Detailed Beijing Journey artwork (image 2): welcome / login / More hero artwork.

FILES
-----
icon-192.png, icon-512.png, apple-touch-icon.png
  iPhone Home Screen and PWA icon assets, based on image 1.

beijing-journey-logo.png
  Compact header logo, based on image 1. Replace the existing same-name file in GitHub.

beijing-journey-welcome-art.png
  Detailed welcome artwork, based on image 2. Add this file to repository root.
  It is an asset only; it is not automatically inserted into Welcome/Login/More pages.

manifest.webmanifest
  PWA icon configuration using PNG icons.

INSTALL
-------
- For a quick first step, upload and replace beijing-journey-logo.png in the repository root.
- For PWA icons, upload icon-192.png, icon-512.png, apple-touch-icon.png and replace manifest.webmanifest.
- Add beijing-journey-welcome-art.png. A later UI update is needed to place it in the Welcome/Login/More hero areas.
- Do not replace index.html or sw.js with this asset pack; those need a coordinated update to ensure correct caching and markup.
- iPhone Home Screen icon is cached: remove old shortcut and Add to Home Screen again after deployment.

No user posts, login data, or Supabase tables are changed by these image assets.
