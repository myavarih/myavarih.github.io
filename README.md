# Developer Portfolio & GitHub Profile README — Mohammad Yavari

Standalone static developer portfolio website and matching GitHub Profile README built exclusively from verified facts in `/home/emmwhy/Projects` (`SmartFinance`, `SRE-Hands-On`, `CLIP-LoRA`, `Agha Ansari`, `RadioComp`, `BlinkShot`, and `my-resume`).

## Files

- `index.html` — Single-page semantic HTML portfolio with zero external build steps or CDN dependencies.
- `styles.css` — Dark-first glassmorphic design system with warm light mode, ambient dot-grid backdrop, cursor spotlight cards, scroll reveal, and responsive layout.
- `app.js` — Dependency-free JavaScript for theme switching, interactive card spotlight, scroll-reveal, active nav scrollspy, category filtering, mobile navigation, and copy-email feedback.
- `PROFILE_README.md` — Ready-to-use GitHub Profile README for `https://github.com/myavarih/myavarih`.
- `test_portfolio.py` — Automated `unittest` verification suite checking HTML well-formedness, asset links, JS syntax, absence of placeholders, removed/excluded projects, and verified links.

## Local Preview

Open `index.html` directly in a browser, or serve locally with Python:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.

## Deploy to GitHub Pages

1. Push `index.html`, `styles.css`, and `app.js` to the root of a repository (for example, `myavarih.github.io`).
2. In repository **Settings → Pages**, set the source to **Deploy from a branch** (`main` / `/ (root)`).

## Use the GitHub Profile README

Copy `PROFILE_README.md` to `README.md` in the special profile repository `https://github.com/myavarih/myavarih`.

## Verification

Run the automated test suite:

```bash
python3 -m unittest discover -v -s . -p "test_*.py"
```
