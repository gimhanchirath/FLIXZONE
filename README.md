# CineWorld

A responsive movie discovery website powered by The Movie Database (TMDB).

## Files
- `index.html` — complete website (HTML, CSS and JavaScript in one file)
- `.nojekyll` — prevents GitHub Pages from applying Jekyll processing

## Publish with GitHub Pages
1. Create a **public** repository named `cineworld` in your GitHub account.
2. Upload `index.html`, `README.md`, and `.nojekyll` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for the Pages deployment. Your site address will be:
   `https://gimhanchirath.github.io/cineworld/`

## Connect movie data
1. Create/sign in to a TMDB account and request an API credential from account settings.
2. Open your published site and press the ⚙ button.
3. Choose credential type and paste the credential, then Save.

**Security note:** GitHub Pages is static hosting. A credential entered into this browser is sent directly to TMDB and saved in that browser's local storage. Do not hard-code a private credential into the public repository. For a production site where visitors should not see an API credential, use a server-side proxy or serverless function.

Movie metadata and images are supplied by TMDB. This project is an independent fan-made interface and is not endorsed by TMDB.
