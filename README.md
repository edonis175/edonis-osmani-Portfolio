# Edonis Osmani — Full-Stack Developer Portfolio

A modern, minimalist, dark-mode-first portfolio web application built for a MERN stack developer focusing on frontend architecture and seeking freelance and agency opportunities.

---

## 🚀 Features

- **Dark & Light Mode**: Seamless theme switching with state persistence in `localStorage` and a pre-paint script to eliminate theme flashing on load.
- **Dynamic Centered Navbar**: Clean, minimal navbar at the page top (Logo, Links, Theme Toggle). Smooth animations with a rounded border, backdrop blur, and shadow.
- **Tech Stack Marquee**: Continuous animated marquee highlighting core technologies and tools.
- **Project Showcase & Load More**: Interactive project cards, categorized tags, live demo & GitHub links, and a "Load More" button to dynamically reveal additional projects.
- **Animated Skill Bars & Stats**: IntersectionObserver-powered skill progress indicators and animated statistics counters.
- **Fully Responsive**: Mobile menu with hamburger toggle, smooth scrolling, and accessible ARIA attributes.
- **Contact Form**: Built-in form validation and interactive notifications.

---

## 🛠️ Tech Stack

- **Markup & Styling**: HTML5, Tailwind CSS (via CDN with custom config), CSS Custom Properties (Design Tokens)
- **Interactivity**: Vanilla JavaScript (ES6+, RequestAnimationFrame throttling, Intersection Observer API)
- **Icons & Fonts**: FontAwesome, Space Grotesk, JetBrains Mono, Inter

---

## 📂 Project Structure

```text
edonis-osmani-portfolio/
├── index.html         # Main application markup
├── styles/
│   └── main.css       # Design tokens, themes, layout & component styles
├── scripts/
│   └── main.js        # Observers & animations
└── images/            # Asset storage
```

---

## ⚙️ Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/edonis175/edonis-osmani-portfolio.git
   ```
2. Open `index.html` directly in your browser or run a local development server (e.g., using Live Server in VS Code).

---

## ☁️ Deploy to Vercel

This is a fully static site (no build step, no backend), so it deploys to Vercel as-is.

### Option A — Vercel dashboard (recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repo.
3. Leave the framework preset as **Other** and the build/output settings **empty** — there is nothing to build.
4. Click **Deploy**. Vercel serves the repo root, so `/` resolves to `index.html`.

Every push to `main` then triggers an automatic production deploy, and every pull request gets a preview URL.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel          # deploy a preview
vercel --prod   # deploy to production
```

### Deploy configuration notes

- `vercel.json` sets `cleanUrls` (serves `/about` instead of `/about.html`), adds long-lived caching for `images/`, and applies basic security headers.
- `.vercelignore` keeps git metadata and docs out of the uploaded bundle.
- The markup is loaded from `index.html` — the lowercase name matters, because Vercel's Linux filesystem is case-sensitive.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
