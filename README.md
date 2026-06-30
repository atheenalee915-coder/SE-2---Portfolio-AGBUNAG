# Joana | Personal Portfolio

## Description

A creative personal portfolio website for a Computer Science student, originally built with vanilla HTML, CSS, and JavaScript with a **Winter Blue** color scheme. This branch (**feature/react-vercel-redesign**) completely reworks the design with a modern glassmorphism aesthetic and converts the entire project into a **React** application using **Vite**, ready for deployment on **Vercel**.

The redesign features floating gradient orbs, glassmorphism cards, animated gradient text, a scroll progress bar, real-time form validation, and a polished dark/light mode toggle — all while preserving the original blue (#5B9BD5) color identity.

## Purpose

- **Establish a professional online presence** showcasing academic background, skills, and projects.
- **Demonstrate front-end proficiency** through the portfolio's own creative design and React architecture.
- **Serve as a living document** of progression across multiple midterm activities.
- **Showcase cloud API integration** (Web3Forms) with secure environment variable management.

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | Component-based UI library |
| **Vite 6** | Build tool and dev server |
| **Web3Forms API** | Cloud email service for contact form |
| **Vercel** | Deployment and hosting platform |
| **GitHub** | Version control |
| **Google Fonts** | Inter + Outfit typography |

## Project Structure

```
SE-2---Portfolio-AGBUNAG/
├── src/
│   ├── components/
│   │   ├── About.jsx          # Bio section with decorative accent
│   │   ├── BackToTop.jsx      # Floating scroll-to-top button
│   │   ├── Contact.jsx        # Web3Forms form with validation
│   │   ├── Footer.jsx         # Site footer
│   │   ├── Hero.jsx           # Animated gradient hero with floating orbs
│   │   ├── Navbar.jsx         # Glassmorphism nav with theme toggle
│   │   ├── Projects.jsx       # Featured project card
│   │   ├── RevealOnScroll.jsx # Scroll reveal animation wrapper
│   │   ├── ScrollProgress.jsx # Top scroll progress bar
│   │   └── Skills.jsx         # Skill pill tags with glow hover
│   ├── App.jsx                # Root component with ThemeContext
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles (glassmorphism, themes, animations)
├── .env                       # Environment variables (GIT IGNORED)
├── .env.example               # Environment variable template
├── .gitignore                 # Git ignore rules
├── vercel.json                # Vercel build configuration
├── index.html                 # Vite HTML entry point
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## Design Highlights

- **Glassmorphism** cards and navigation with `backdrop-filter: blur`
- **Floating gradient orbs** in the hero section (CSS keyframe animations)
- **Animated gradient text** for the hero name
- **Scroll progress bar** — blue gradient indicator at the top
- **Dark/Light mode** with localStorage persistence
- **Real-time form validation** with visual success/error states
- **Scroll reveal animations** via Intersection Observer
- **Fully responsive** — desktop, tablet, and mobile layouts

## Environment Variables

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `VITE_WEB3FORMS_KEY` | Web3Forms access key from [web3forms.com](https://web3forms.com/) |

## Getting Started

```bash
git clone https://github.com/atheenalee915-coder/SE-2---Portfolio-AGBUNAG.git
cd SE-2---Portfolio-AGBUNAG
git checkout feature/react-vercel-redesign
npm install
cp .env.example .env
# Edit .env with your Web3Forms key
npm run dev
```

## Deployment on Vercel

1. Push this branch to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Vite (enforced by `vercel.json`)
4. Add `VITE_WEB3FORMS_KEY` in **Settings → Environment Variables**
5. Deploy

## Git Branching

| Branch | Description |
|--------|-------------|
| `main` | Original static HTML/CSS/JS portfolio |
| `feature/midterm-2-updates` | Web3Forms + UI improvements |
| `feature/react-vercel-redesign` | Full React + Vite redesign for Vercel |

## Author

**Joana** — Computer Science Student

## License

This project is for educational and portfolio purposes.