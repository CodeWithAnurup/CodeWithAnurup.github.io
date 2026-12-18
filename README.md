# CodeWithAnurup.github.io

Personal Data Science & Machine Learning resume portfolio website built with plain HTML, CSS, and JavaScript and hosted on GitHub Pages at `https://codewithanurup.github.io`.

## Folder Structure

```text
CodeWithAnurup.github.io/
├── index.html          # Single-page portfolio markup
├── README.md           # Setup and update instructions
├── css/
│   └── style.css       # Responsive styles and light/dark theme variables
├── js/
│   └── main.js         # Theme toggle and mobile navbar interactions
└── assets/
    ├── resume.pdf      # Downloadable resume PDF
    └── images/
        └── favicon.svg # Site favicon
```

## Local Setup & Preview

1. Clone or open the repository folder:
   ```bash
   git clone https://github.com/CodeWithAnurup/CodeWithAnurup.github.io.git
   cd CodeWithAnurup.github.io
   ```
2. Start a local static server using Python:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

## How to Update Content

- **Profile, Bio, Skills, Projects, Certifications, Contact:** Edit the corresponding sections in `index.html`.
- **Resume PDF:** Replace `assets/resume.pdf` with your latest PDF file (keep the same filename so the download link works without code changes).
- **Theme Colors & Layout:** Adjust the CSS variables at the top of `css/style.css`.

## Publishing Updates to GitHub Pages

```bash
git add .
git commit -m "Update portfolio content"
git push origin main
```

GitHub Pages serves from the `main` branch root (`/`) at `https://codewithanurup.github.io`.
