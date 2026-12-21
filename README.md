# Akash Singh | Personal Portfolio

**Live site:** [https://akash-portfolio-hsaka.vercel.app/](https://akash-portfolio-hsaka.vercel.app/)

I'm **Akash Singh**, currently pursuing a **Master of Computer Applications (MCA) at CHRIST (Deemed to be University), Delhi NCR**, with a background in Computer Applications, Data Science, and Artificial Intelligence. This repository is the source of my portfolio website: my skills, projects, academic journey and achievements.

## Features

- Journey timeline, skills, certifications, filterable projects, e-books and contact sections
- Dark and light themes, following the system setting until you choose one
- **Ask AI** assistant that answers questions about the portfolio in the browser
- Quick menu (Cmd/Ctrl+K), back-to-top with scroll progress, share and copy-email buttons
- Contact form that sends without leaving the page, with an email link if sending fails
- Respects reduced-motion settings; projects, skills, resume and contact form still work without JavaScript

## Tech stack

- Plain HTML, CSS and JavaScript, with no framework and no build step
- [Transformers.js](https://github.com/huggingface/transformers.js) with the `Xenova/all-MiniLM-L6-v2` model, for the assistant
- [FormSubmit](https://formsubmit.co/) for the contact form
- Google Fonts (Plus Jakarta Sans, JetBrains Mono)
- Vercel for hosting, GitHub Actions for health checks

## Project structure

```text
.
├── index.html                  Page content, meta tags and structured data
├── style.css                   Design tokens, layout and both themes
├── script.js                   Project and skill data, theme, navigation, contact form
├── interactive.js              Card effects, quick menu, back-to-top
├── interactive.css             Styles for interactive.js
├── ask.js                      The Ask AI assistant
├── ask.css                     Styles for the assistant
├── robots.txt                  Crawler rules
├── sitemap.xml                 Sitemap
├── .gitignore                  Files kept out of Git
├── README.md                   This file
├── assets/
│   ├── avatar.jpg              Profile photo
│   ├── og-image.png            Preview image for shared links (1200x630)
│   └── resume.pdf              Resume
├── data/
│   └── portfolio-facts.json    The facts the assistant answers from
├── eval/
│   └── assistant-questions.json  Test questions and expected behaviour
├── scripts/
│   └── eval-assistant.mjs      Runs the test questions in headless Chrome
├── worker/                     Optional server-side proxy, not enabled
│   ├── README.md               Setup notes
│   ├── worker.js               Proxy code
│   └── wrangler.toml           Cloudflare Workers configuration
└── .github/workflows/
    └── portfolio-health.yml    Secret scan and site health checks
```

## How the Ask AI assistant works

1. Nothing extra loads with the page. When **Ask AI** is first opened, the browser fetches `data/portfolio-facts.json` and the `Xenova/all-MiniLM-L6-v2` sentence-embedding model (library from jsDelivr, model files from Hugging Face). On data-saver connections the model is skipped.
2. Rules handle clear questions first: greetings, projects, skills, education, certifications, experience, research, contact and resume. They also forgive common typos and chat shorthand.
3. Other phrasings are compared with example questions using the model.
4. Every fact comes from `data/portfolio-facts.json`. Entries marked `"verified": false` are ignored.
5. Follow-ups such as "tell me more" or "what tech did it use?" refer to the previous answer.
6. When it is not confident, it says it doesn't know, suggests the two closest topics and offers the contact form.

Questions are answered in the browser and are not sent to any server. "Match me to a job" is a keyword comparison between a pasted job description and the listed skills.

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly as a file will not let the assistant load its facts.

## Test the assistant

Needs Node 22+ and Chrome or Chromium (set `CHROME_PATH` if it is not in the usual place).

```bash
node scripts/eval-assistant.mjs              # rules only, no downloads
ASK_MODEL=1 node scripts/eval-assistant.mjs  # rules and the in-browser model (several minutes)
```

## Security

- No API keys or secrets are in the code; `.env` and `.dev.vars` are ignored by Git
- The workflow scans every push for Google API key patterns
- The contact form has a honeypot field against spam bots and offers a `mailto:` link if sending fails
- The assistant inserts text as plain text, so markup typed by a visitor is never run
- Links that open a new tab use `rel="noopener noreferrer"`

The contact form sends messages through FormSubmit, and the contact email address is public by design.

## Deployment

The site is hosted on Vercel. Every push to the `main` branch on GitHub is deployed automatically, and pushes to other branches get their own preview link. The project is plain static files, so there is no build command and the root directory is `./`.

The **Portfolio health** workflow runs after each deployment, weekly and on demand. It checks required files, placeholders, wording, key links, the sitemap date, broken links and Lighthouse scores, and reports into one GitHub issue.

## Maintenance

1. Edit page content in `index.html`, and project and skill data in `script.js`.
2. Make the same change in `data/portfolio-facts.json`, so the assistant stays in step with the page.
3. Add a question for anything new to `eval/assistant-questions.json`, then run the tests.
4. Update `lastmod` in `sitemap.xml`.
5. To update the resume, replace `assets/resume.pdf` and keep the same file name.
6. Commit and push to `main`; Vercel publishes the change.

---

## About Me

- **Education:** MCA at CHRIST University, Delhi NCR
- **Interests:** Full-Stack Development, Android Development, Data Science, and AI/ML
- **Current Focus:** Building practical applications and exploring AI/ML solutions
- **Open to:** Internships, collaborative projects, hackathons, and learning opportunities

## Technical Skills

- **Languages:** Python, JavaScript, HTML, CSS, Java
- **Frontend:** React.js, HTML5, CSS3
- **Backend:** Node.js, Express.js
- **Databases:** MySQL, MongoDB, Firebase
- **Data Science:** NumPy, Pandas, Matplotlib, Seaborn, scikit-learn
- **Android Development:** Android Studio, Firebase, MVVM
- **Tools and Platforms:** Git, GitHub, Google Colab, Netlify, Vercel, GitHub Pages

## Featured Projects

### 1. Grocify — Smart Grocery Management

A smart grocery management project designed to simplify pantry tracking, shopping lists, expense management, and AI-powered recipe recommendations.

- **Google Play:** [Grocify](https://play.google.com/store/apps/details?id=com.hsakacompany.grocify)
- **Repositories:** [Explore my GitHub projects](https://github.com/HSAKA25?tab=repositories)

### 2. QuizzAI — Android Quiz Application

An Android quiz application featuring an interactive user experience, Firebase integration, authentication, and MVVM architecture.

- **Repository:** [QuizzAI](https://github.com/HSAKA25/QuizzAI)

### 3. Smart College Lost and Found Portal

A web-based project designed to help users report and find lost items within a college community.

- **Live app:** [Open the portal](https://hsaka25.github.io/smart-college-lost-and-found-portal/)
- **Repository:** [smart-college-lost-and-found-portal](https://github.com/HSAKA25/smart-college-lost-and-found-portal)

## Achievements

- **Smart India Hackathon 2025:** Grand Finalist — Team UnderCover Coders
- **Android App Development:** NIELIT-certified training

## Current Learning Goals

- Strengthening Data Structures and Algorithms
- Improving full-stack development skills
- Exploring practical AI/ML applications
- Learning software engineering best practices and deployment workflows

## Contact

- **GitHub:** [@HSAKA25](https://github.com/HSAKA25)
- **Portfolio:** [https://akash-portfolio-hsaka.vercel.app/](https://akash-portfolio-hsaka.vercel.app/)
- **LinkedIn:** [akash-singh-b32bb42b8](https://www.linkedin.com/in/akash-singh-b32bb42b8/)

---

Thank you for visiting my portfolio. Feel free to explore my projects and share your feedback.

*Learning, building, and improving one project at a time.*
