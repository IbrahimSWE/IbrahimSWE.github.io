# Ibrahim Aloudah — Personal Portfolio

Personal portfolio website built as an interactive CV. Live at [ibrahimswe.github.io](https://ibrahimswe.github.io)

## Features

- **Bilingual** — Arabic / English with full RTL/LTR support
- **Dark & Light mode** — toggle with preference saved in localStorage
- **Multi-page** — separate pages for About, Projects, Experience, Education, Certificates, and Contact
- **PDF viewer** — view and download certificates, graduation document, and recommendation letters directly in the browser
- **Responsive** — works on mobile, tablet, and desktop

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — name, title, CV download, stats |
| `/about` | About — bio, skills, services |
| `/projects` | Projects — expandable cards with full detail |
| `/experience` | Experience — internship responsibilities and learnings |
| `/education` | Education — degree, courses, documents |
| `/certificates` | Certificates — skills gained, what I learned, PDF viewer |
| `/contact` | Contact — email, phone, LinkedIn, GitHub |

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS v4**
- **react-router-dom** (HashRouter for GitHub Pages)
- **react-i18next** for bilingual support

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Deployment

Deployed to GitHub Pages via the `gh-pages` package.

```bash
npm run deploy
```

This builds the project and pushes the `dist/` folder to the `gh-pages` branch.
In the repo settings, set **Pages > Source** to the `gh-pages` branch.

## License

All rights reserved © Ibrahim Aloudah
