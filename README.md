# Navanethan K — Developer & Data Science Portfolio

Responsive personal portfolio built from your resume and GitHub repositories (`github.com/Navanethank`).

## Structure

- `index.html` — Semantic portfolio layout (Hero, About, Filterable Projects + Case Study Modal, Skills, Education & Certifications, Contact)
- `styles.css` — Dark/Light theme styling, responsive grid, glassmorphism cards, print-ready layout
- `script.js` — Category filters, project case-study modal, theme persistence, clipboard email copy, role typing animation, live GitHub repo count sync

## Preview Locally

From inside the `portfolio` folder:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy Free on GitHub Pages

1. Push the contents of `portfolio/` to a GitHub repository (for example, `Navanethank.github.io` for `https://navanethank.github.io`).
2. Go to **Settings → Pages** and set the source branch to `main` (`/ (root)`).
