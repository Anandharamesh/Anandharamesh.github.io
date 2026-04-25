# Anandha Ramesh — Portfolio

A clean, modern, responsive portfolio site showcasing Python backend, AI/GenAI,
and web-scraping work. Pure HTML + CSS + JS — **no build step**, deploys
anywhere as static files.

## Project structure

```
portfolio/
├── index.html         # Page markup
├── styles.css         # All styling (dark theme, glass, gradients)
├── script.js          # Nav + scroll reveal interactions
├── assets/
│   ├── resume.pdf     # Downloadable resume (PDF)
│   └── resume.docx    # Downloadable resume (DOCX)
└── README.md
```

## Run locally

Open `index.html` directly in a browser, or serve with Python:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

---

## Free deployment options

Pick **any one** below — all are 100% free and give you a live URL.

### 1) GitHub Pages — recommended (custom URL `username.github.io`)

```bash
# from the portfolio/ folder
git init
git add .
git commit -m "Initial portfolio commit"

# create a NEW empty repo on github.com named:  <your-username>.github.io
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git branch -M main
git push -u origin main
```

Your site is live at: `https://<your-username>.github.io` within ~1 minute.

> Tip: if you'd rather use a project repo (e.g. `portfolio`), push there and
> enable Pages in **Settings → Pages → Source: main / root**.
> The site will be at `https://<user>.github.io/portfolio/`.

### 2) Netlify Drop — fastest (no account, no CLI)

1. Go to <https://app.netlify.com/drop>
2. Drag and drop the entire `portfolio/` folder into the page.
3. Done — you instantly get a `https://<random>.netlify.app` URL.
4. Sign in to claim the site permanently and rename the subdomain.

### 3) Vercel

```bash
npm i -g vercel
cd portfolio
vercel
# follow the prompts — accept defaults; it auto-deploys.
```

URL: `https://<project>.vercel.app`

### 4) Cloudflare Pages

1. Push the repo to GitHub (see option 1).
2. Go to <https://pages.cloudflare.com> → **Create project** → connect GitHub.
3. Build command: *(leave empty)*  Output dir: `/`
4. Deploy. URL: `https://<project>.pages.dev`

---

## Customising

* **Name / contact info** — edit the relevant sections in `index.html`.
* **Colours / theme** — change CSS variables at the top of `styles.css`.
* **Replace placeholder URLs** for LinkedIn / GitHub in the navigation,
  contact, and footer sections of `index.html`.
* **Resume file** — replace `assets/resume.pdf` with your latest copy.

## License

Personal portfolio — all rights reserved.
