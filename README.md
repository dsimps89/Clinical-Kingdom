# Clinical Kingdom 2.5 • browser demonstration
Use fictional data only. This is an educational interface. It cannot establish or exclude a diagnosis, predict an outcome or guide care. All scripts, reference tables, fonts and model chunks are static. Do not include case files, reports, profiles, secrets, desktop installers or private material in this repository.

## Preview
Use a local HTTP server in the extracted folder. With Python 3 run
```
python -m http.server 8000 --bind 127.0.0.1
```
Open http://127.0.0.1:8000/ in a current browser with WebGL 2. Opening index.html directly can block model and font requests. Save case works only within the current page session. Reloading or closing clears everything entered, including protection settings. Downloaded PDFs and attachments remain unencrypted on your device. Hosting servers can log file requests.

## GitHub Pages
1. Review redistribution permissions and notices in Privacy & terms, NOTICES.txt, ODbL.txt, GPL.txt and ACTG-notes.txt. Begin in a private repository. Do not publish before reviewing third-party rights and the visibility of the site. Private repositories may still have publicly visible Pages sites.
2. Put this folder's contents, including index.html and .nojekyll, at the repository root. Preserve exact names and case. Use GitHub Desktop or Git. For the web uploader use small batches if necessary. Do not upload the archive itself. Do not mix this with the Windows build folder.
3. For an authorized Pages deployment use Settings → Pages → Deploy from a branch → main → / (root) → Save. The site uses relative links. No backend or build action is required. Serve over HTTPS.
4. Test Assessment → Condition course → Load example → Run assessment. Verify a PDF downloads and the 3D viewer loads. Check incomplete uploads, renamed files and stale caches if something fails.

## Layout
index.html loads the scripts. bridge.js implements tab memory, downloads and asset loading. All .dat files are required. They replace large geometry, motion and font files. Regenerate bridge.js and the split assets together if changing their names. Keep the Windows and browser bridges separate. A real deployment needs a separate privacy, clinical and software review.
