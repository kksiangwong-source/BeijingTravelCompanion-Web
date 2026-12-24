BEIJING JOURNEY — SUPABASE SOCIAL/AUTH PATCH (INITIAL UI INTEGRATION)

Files:
- index.html (complete replacement)
- sw.js (complete replacement; cache version bumped)
- social-auth.js (new)
- social-auth.css (new)

IMPORTANT STATUS:
This is an initial client integration package, not a production-ready launch.
It expects the Supabase project and SQL tables/storage policies previously configured.
It uses only the project's Publishable Key in browser code. Never add a Secret or Service Role key.

INSTALL:
1. Download and unzip this package.
2. In GitHub repository kksiangwong-source/BeijingTravelCompanion-Web, upload/replace:
   - index.html
   - sw.js
3. Upload as new files:
   - social-auth.js
   - social-auth.css
4. Commit the changes to the main branch.
5. Wait for GitHub Pages deployment, then open the app in a private/incognito browser window or clear the site's cache.

BEHAVIOUR:
- Memories tab shows account sign-in/sign-up if signed out.
- Registration uses email/password and asks for email confirmation.
- New profile is private by default (created by the database trigger).
- New posts default to Private; Public posts are visible to signed-in members.
- Email is not copied into the public profiles table or shown in the feed.
- Existing on-device memories remain in IndexedDB and are still accessible using the "Memories on this device" link.
- Profile editing, avatar upload, posting photos, likes, comments and saved posts are included in this initial UI.

KNOWN LIMITATIONS / REQUIRED NEXT WORK:
- This is an initial integration; test with disposable accounts before real use.
- Supabase default email delivery may be rate-limited; configure custom SMTP before public launch.
- The SQL schema as currently installed does not yet include a dedicated safe public author display view. For privacy, feed author labels are generic ("Beijing Journey member").
- The current SQL Storage policies use user_id/post_id/filename paths as required.
- Private Storage media is displayed through short-lived signed URLs for signed-in members.
- The app requires internet access for Supabase authentication and feed features.
- Before production use, we must run two-account access tests, password reset/confirmation tests, storage authorization tests, and inspect browser console errors.
- Do not delete the existing IndexedDB or localStorage data.
