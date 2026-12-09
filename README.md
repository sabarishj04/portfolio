# Sabarish J — Personal Developer Portfolio

Personal portfolio website for **Sabarish J**, a first-year B.Tech Artificial Intelligence and Data Science student at **KPR Institute of Engineering and Technology**.

## Project Structure

- `index.html` — Semantic HTML5 page structure and section containers
- `styles.css` — Dark charcoal theme with emerald green & subtle blue accents, responsive layout, and accessible focus styles
- `data.js` — **All personal details, education, skills, projects, certifications, achievements, interests, and contact links**
- `script.js` — Renders sections dynamically from `data.js` and handles navigation, typewriter effect, expandable project cards, and the contact form
- `profile.jpg` — Profile photograph

## Where to Edit Details

All portfolio content is centralized in **`data.js`** (`window.PORTFOLIO_DATA`), including:
- Profile info, tagline, bio, location, and resume PDF path (`profile.resumeUrl`)
- About Me (`whatIBuild`, `howIWork`, `myGoals`, `summaryParagraphs`)
- Education (`education` — update your expected graduation year here)
- Technical Skills (`skillCategories`)
- Featured Projects (`projects` — EcoTransform AI, FlowGuard AI, SeatSmart AI, Waste-to-Wealth)
- Certifications, Workshops & Achievements (`certifications`, `achievements`)
- Areas of Interest & Additional Experience (`interests`, `additionalExperience`)
- Contact email and social links (`contact`)

## Run Locally

Start a local static server from the project directory:

```powershell
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

## Deployment (GitHub Pages)

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose **`main`** and **`/ (root)`**, then click **Save**.
