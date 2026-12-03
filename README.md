# Rishita Saladi - Developer Portfolio

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://html.com/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://www.w3schools.com/css/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://www.javascript.com/)

A modern, responsive personal developer portfolio built around an editorial **Midnight Copper / Research Atelier** design system. Designed to showcase my academic background, AI/ML research, full-stack engineering projects, and internship experience.

## ✨ Features
- **Midnight Copper Design System:** Warm charcoal dark mode (`#171613`) and warm parchment light mode (`#F3EFE7`) with copper/terracotta accents (`#C58A62` / `#A65F3D`), crisp `1px` borders, and restrained hover elevations.
- **Flicker-Free Dark/Light Theme:** Automatic system preference detection (`prefers-color-scheme`) on first visit, `localStorage` persistence, and an inline `<head>` script to prevent theme flickering on load.
- **Two-Column Editorial Hero & Quick Highlights:** Balanced hero layout featuring a live availability indicator, `Typed.js` role animation, profile portrait with floating info badges, and a horizontal Quick Highlights strip.
- **Dynamic Animations:** Scroll-triggered reveal animations via `IntersectionObserver` and smooth `200ms` micro-interactions.
- **Experience & Projects Showcase:** Vertical timeline covering internships (IDRP, InAmigos Foundation, Vocab.AI) and a 7-project catalog spanning NLP, speech intelligence, multi-agent systems, and full-stack web apps.
- **SEO & Accessibility:** Semantic HTML5 (`<main>`, `<nav>`), `:focus-visible` states, ARIA attributes, Open Graph meta tags, Twitter Cards, and canonical URLs.
- **Responsive Layout:** Optimized for desktop, tablet, and mobile viewports with a slide-out navigation drawer.
- **Functional Contact Form:** Powered by the **Web3Forms API** to route messages directly to an email inbox with toast notifications.
- **CI Validation:** Automated GitHub Actions workflow running `HTMLHint` on pushes and pull requests to `main`.
- **Native PDF Download:** One-click resume download (`Saladi_Rishita_Resume.pdf`).

## 🛠 Tech Stack
- **HTML5:** Semantic and accessible structure.
- **CSS3:** Design-token architecture with CSS custom properties, Flexbox/Grid layouts, and responsive breakpoints.
- **JavaScript (Vanilla):** Theme management, mobile navigation, scroll-spy active links, `IntersectionObserver` reveals, and Web3Forms `fetch` integration.
- **Google Fonts:** `DM Serif Display` (headings), `Manrope` (body & UI), and `IBM Plex Mono` (metadata, tags, and technical labels).
- **Font Awesome:** Scalable vector icons loaded via jsDelivr with an unpkg fallback.
- **Typed.js:** Dynamic typewriter role animation.
- **Web3Forms API:** Serverless contact form submission.
- **GitHub Actions & Vercel:** Automated HTML validation (`HTMLHint`) via GitHub Actions and automatic production deployments via Vercel's native GitHub integration.

## 📂 Folder Structure
```text
Portfolio/
├── .github/workflows/
│   └── ci-cd.yml                # GitHub Actions CI pipeline (HTMLHint validation)
├── index.html                   # Main HTML structure, SEO metadata, and anti-flicker theme script
├── stylesheet.css               # Midnight Copper design tokens, layout, and responsive rules
├── main.js                      # Typed.js, theme toggle, navigation, scroll reveals, Web3Forms
├── Me.jpeg                      # Profile photograph asset
├── Saladi_Rishita_Resume.pdf    # Downloadable CV/Resume
└── README.md                    # Project documentation
```

## ⚙️ Installation & Setup

To run this project locally, clone the repository and open `index.html`. No build tools or package managers are required.

1. **Clone the repository**
   ```bash
   git clone https://github.com/rishita7558/Portfolio.git
   cd Portfolio
   ```

2. **Run the project**
   - Double-click `index.html` to open it in your browser.
   - *Alternatively*, in VS Code, use the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for hot-reloading.

## 🎨 Customization
- **Theme Tokens:** Open `stylesheet.css` and edit the CSS variables under `:root` (dark mode) and `[data-theme="light"]` (light mode):
  ```css
  :root {
    --bg-primary: #171613;
    --bg-surface: #211F1B;
    --accent: #C58A62;
    --accent-hover: #D9A17A;
  }
  ```
- **Profile Picture:** Replace `Me.jpeg` in the root directory with your own image.
- **Resume File:** Replace `Saladi_Rishita_Resume.pdf` or update the `href` and `download` attributes on the resume links (`#downloadCV` and `#downloadCVAbout`) in `index.html`.
- **Typing Animation:** Edit the `strings` array in `main.js` under the `Typed` initialization.
- **Contact Form Emails:** Update the `access_key` in `main.js` with your own key from [Web3Forms](https://web3forms.com/).

## 🌐 Deployment & CI/CD
- **CI Validation:** `.github/workflows/ci-cd.yml` runs `HTMLHint` on every push and pull request targeting `main` to verify HTML syntax.
- **Vercel Deployment:** Production deployments are handled automatically by Vercel's native GitHub integration whenever changes are pushed to `main`.

**To deploy to GitHub Pages instead:**
1. Push your code to a public GitHub repository.
2. Go to **Settings > Pages** in your repository.
3. Under **Source**, select the `main` branch and save.

## 📫 Contact Info
- **LinkedIn:** [Rishita Saladi](https://linkedin.com/in/rishita-saladi-397319324)
- **GitHub:** [@rishita7558](https://github.com/rishita7558)
- **Email:** rishitasaladi2007@gmail.com

---
*Designed & Developed with ❤️ by Rishita Saladi*
