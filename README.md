# FLIXZONE — Firebase-connected starter

Dark-theme movie catalog prototype connected to Firebase project `flixzone-a462a`.

## Included
- Firebase Email/Password admin sign-in
- Firestore movie catalog read
- Admin dashboard to add, edit and delete movie metadata
- Existing FLIXZONE responsive UI, search, genre filters and watchlist
- Demo catalog remains visible until at least one Firestore movie exists

## Required Firebase setup
1. In Firebase Authentication, enable Email/Password and create the admin user.
2. In Firestore Database > Rules, paste the contents of `firestore.rules`.
3. Replace `REPLACE_WITH_ADMIN_EMAIL` with the exact admin email address created in Firebase Authentication, then Publish.
4. In Authentication > Settings > Authorized domains, ensure the domain used to host this site is listed. For local testing, use a local web server (not `file://`).
5. Upload the site to a static host such as Firebase Hosting or GitHub Pages. Firebase SDK imports use the browser CDN.

## Run locally
A local static server is required because this uses JavaScript ES modules. For example, from this folder run `python -m http.server 8000`, then open `http://localhost:8000`.

## Important limitations
- This phase connects Firebase Authentication and Firestore only.
- TMDB has not yet been integrated. The visible sample catalog is demo content; movies added through Admin are saved in Firestore.
- Posters should use valid image URLs. Firebase Storage is not configured.
- No movie files are hosted and no streaming source is connected. Only use video sources you own or are licensed to distribute.
- Firestore public reads are enabled for the movie catalog; writes are restricted by the admin email in the rules. Do not publish until the placeholder email has been replaced and the rules have been published.
