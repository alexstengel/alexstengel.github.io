# alexstengel personal site

Static site (HTML/CSS/JS, no build step). Open `index.html` or serve with `python3 -m http.server`.

- **Design:** "Field Notes." Newsreader (display) + Inter (body), self-hosted in `fonts/`. All styling lives in `styles.css`, which starts with the design tokens (colors, type scale, spacing).
- **Portrait:** `images/portrait.webp` with a JPEG fallback at `images/portrait.jpg`. To swap in a different photo, replace both files (same names). Adjust `--frame-ratio` and `--frame-pos` at the top of `styles.css` if the new photo needs a different crop.
- **Résumé:** every download link points to `files/Alex-Stengel-Resume.pdf` (the public copy, no phone number).
- **Projects:** update the entries in the `#projects` section as coursework is finished. Only mark an item "Earned" once there's a verifiable credential.
- **Photos:** the four photos in About are WebP files in `photos/`, each with a JPEG fallback. The other family JPEGs in `photos/` are kept for easy swapping.
- **Social card:** `images/og-image.jpg` (1200x630).
- **Deploy:** GitHub Pages serves `main` from the root folder. Keep the `CNAME` file set to `alex-stengel.com`.
