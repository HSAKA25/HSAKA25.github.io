/* script.js — page logic for hsaka25.github.io (the portfolio-as-an-Android-phone): config block (EMAIL, LINKEDIN_URL,
   FORMSPREE_ENDPOINT, RESUME_PATH, Play Store and repo links), PROJECTS and SKILLS data, and all UI modules (config,
   projects, skills, theme, resume, copy/share, clock, router and screen transitions, quick-settings shade, gestures,
   contact form). Loaded with defer from index.html. */
    /**
     * ==========================================================================
     * 1. SINGLE PORTFOLIO CONFIGURATION BLOCK
     * ==========================================================================
     */
    const EMAIL = "as524610@gmail.com";
    const LINKEDIN_URL = "https://www.linkedin.com/in/akash-singh-b32bb42b8/";
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
    const RESUME_PATH = "assets/resume.pdf";
    const PLAY_STORE = "https://play.google.com/store/apps/details?id=com.hsakacompany.grocify";
    const PLAY_STORE_GROCIFY_URL = PLAY_STORE;

    // Project Repository URLs
    const REPO_GROCIFY = "https://github.com/HSAKA25/Grocify";
    const REPO_QUIZZAI = "https://github.com/HSAKA25/QuizzAI";
    const REPO_ADAPTIGRID = "https://github.com/HSAKA25/AdaptiGrid";
    const REPO_TASKFLOW = "https://github.com/HSAKA25/TaskFlow";
    const REPO_LOST_FOUND = "https://github.com/HSAKA25/Lost-and-Found-Portal";

    // E-book URLs
    const EBOOK_COA = "https://akash-cod-project.netlify.app/";
    const EBOOK_SETS = "https://stately-malasada-53a019.netlify.app/";
    const EBOOK_DEVOPS = "https://hsaka25.github.io/DevOps-E-Book/";

    const GITHUB_URL = "https://github.com/HSAKA25";
    const PORTFOLIO_URL = "https://hsaka25.github.io/";

    /**
     * ==========================================================================
     * 2. PROJECT DATA (single source of truth for the project rows)
     *    ic: icon colour (blue, navy, slate, steel or ink; see .ic-* in style.css) for the monogram app icon.
     * ==========================================================================
     */
    const PROJECTS = [
      {
        key: 'grocify',
        name: 'Grocify',
        monogram: 'Gr',
        featured: true,
        categories: ['android', 'web'],
        domain: 'Full-Stack Web & Native Android Rebuild',
        status: 'Published on Google Play',
        note: 'IEEE paper in progress',
        ic: 'blue',
        kpis: [
          { value: 'Google Play', label: 'Published' },
          { value: 'IEEE Paper', label: 'In progress' }
        ],
        problem: 'Household food waste and grocery overspending occur because consumers lack real-time visibility into pantry stocks, expiration cycles, and recipe suggestions tailored to ingredients on hand.',
        built: 'Built an initial full-stack web application with the MERN stack (MongoDB, Express, React, Node.js), followed by a native Android rebuild in Java using Firebase Auth, Cloud Firestore, and Material Design 3—featuring inventory tracking, shopping lists, expense management, and AI-powered recipe suggestions. Currently writing an IEEE-format research paper on Grocify (in progress).',
        stack: ['Java', 'Android Studio', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Cloud Firestore', 'Material 3'],
        links: [
          { id: 'playstore-grocify-link', href: PLAY_STORE_GROCIFY_URL, label: 'Get it on Google Play', primary: true },
          { id: 'repo-grocify-link', href: REPO_GROCIFY, label: 'View Grocify Source' }
        ]
      },
      {
        key: 'quizzai',
        name: 'QuizzAI',
        monogram: 'Qz',
        featured: true,
        categories: ['android'],
        domain: 'Native Android Application',
        status: 'Android App',
        ic: 'navy',
        kpis: [
          { value: '10 Tracks', label: 'Programming Languages' },
          { value: 'Firebase', label: 'Auth + Firestore' }
        ],
        problem: 'Computer science students and aspiring developers needed a streamlined, interactive mobile application to test programming proficiency across multiple languages with intelligent tutoring.',
        built: 'Engineered a native Android application covering 10 programming languages. Implemented Firebase Authentication, Cloud Firestore real-time persistence, flashcard revision mode, and an AI conversational chatbot powered by Dialogflow, following clean MVVM architecture and Material Design 3 guidelines.',
        stack: ['Java', 'Android Studio', 'Firebase Auth', 'Cloud Firestore', 'Dialogflow', 'MVVM', 'Material 3'],
        links: [
          { id: 'repo-quizzai-link', href: REPO_QUIZZAI, label: 'View QuizzAI Source' }
        ]
      },
      {
        key: 'taskflow',
        name: 'TaskFlow',
        monogram: 'TF',
        categories: ['android'],
        domain: 'Android Application',
        status: 'Mobile Productivity',
        ic: 'slate',
        kpis: [
          { value: 'Google Auth', label: 'One-Tap Sign-In' },
          { value: 'Firestore', label: 'Real-Time Cloud Sync' }
        ],
        problem: 'Users need an unencumbered, lightweight note-taking experience with instant cloud synchronization and zero visual clutter.',
        built: 'Created a Google Keep-inspired Android notes and checklists utility in Java. Integrates Google Sign-In with Firebase Authentication, real-time Cloud Firestore synchronization, fast text searching, and flexible color-categorized tags.',
        stack: ['Java', 'Android Studio', 'Firebase Auth', 'Google Sign-In', 'Cloud Firestore', 'Material 3'],
        links: [
          { id: 'repo-taskflow-link', href: REPO_TASKFLOW, label: 'View TaskFlow Source' }
        ]
      },
      {
        key: 'lost-found',
        name: 'Smart College Lost & Found',
        monogram: 'LF',
        categories: ['web'],
        domain: 'Full-Stack Web Development',
        status: 'Campus Utility',
        ic: 'steel',
        kpis: [
          { value: '3 States', label: 'Lost · Found · Claimed' },
          { value: 'Location', label: 'Labs, Library, Blocks' }
        ],
        problem: 'Lost articles across large college campuses (identification badges, notebooks, calculators) are scattered across informal groups, leaving recovery rates low and uncoordinated.',
        built: 'Built a centralized web portal providing structured item reporting, category filtering, campus location tagging (laboratories, auditoriums, library), and a status lifecycle for claimed belongings.',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Full-Stack'],
        links: [
          { id: 'repo-lostfound-link', href: REPO_LOST_FOUND, label: 'View Lost & Found Source' }
        ]
      }
    ];

    /**
     * ==========================================================================
     * 2b. SKILLS DATA (single source of truth for the Core stack, Core languages,
     *     and domain groups). No proficiency levels by design.
     * ==========================================================================
     */
    const SKILLS = {
      core: ['Java', 'Android Studio', 'MVVM', 'Firebase', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'SQL'],
      languages: ['Java', 'Python', 'JavaScript (ES6+)', 'C', 'SQL'],
      domains: [
        { title: 'Android Development', tags: ['Java', 'Android Studio', 'MVVM Architecture', 'Material Design 3', 'Firebase Auth', 'Google Play Console'] },
        { title: 'Full-Stack & Web', tags: ['React.js', 'Node.js', 'Express.js', 'RESTful APIs', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Dialogflow Webhooks'] },
        { title: 'Prompt Engineering & AI Tools', tags: ['Prompt Engineering', 'Dialogflow', 'Conversational Chatbots', 'NumPy', 'Pandas', 'scikit-learn'] },
        { title: 'Databases & Cloud', tags: ['MongoDB', 'Cloud Firestore', 'Firebase', 'MySQL'] },
        { title: 'Tools & Platforms', tags: ['Git', 'GitHub', 'Google Colab', 'Netlify', 'GitHub Pages'] }
      ],
      // Project stacks list Firebase by product name, so these entries count as "Firebase" when matching.
      aliases: { firebase: ['Firebase Auth', 'Cloud Firestore'] }
    };


    /**
     * ==========================================================================
     * 2c. OTHER WORK (shown as an app on the Home screen; not part of the filters)
     * ==========================================================================
     */
    const OTHER_APPS = [
      {
        key: 'adaptigrid',
        name: 'AdaptiGrid',
        monogram: 'AG',
        ic: 'ink',
        domain: 'Hackathon prototype',
        tags: ['Hackathon prototype', 'Python'],
        links: [
          { id: 'repo-adaptigrid-detail-link', href: REPO_ADAPTIGRID, label: 'Repository' }
        ]
      }
    ];

    document.addEventListener('DOMContentLoaded', () => {
      const root = document.documentElement;
      root.classList.add('js');

      const mq = (query) => (window.matchMedia ? window.matchMedia(query) : { matches: false, addEventListener: null });
      const reduceMotion = mq('(prefers-reduced-motion: reduce)');

      const $ = (id) => document.getElementById(id);

      // Each feature is isolated: one failure never takes down the rest of the page.
      const safe = (name, fn) => {
        try {
          fn();
        } catch (err) {
          if (window.console && console.warn) console.warn(`[portfolio] ${name} failed:`, err);
        }
      };

      /**
       * ========================================================================
       * 3. HELPER FUNCTIONS
       * ========================================================================
       */
      const toastEl = $('toast-notification');
      const toastMsgEl = $('toast-message');
      let toastTimer = null;

      const showToast = (message) => {
        if (!toastEl || !toastMsgEl) return;
        toastMsgEl.textContent = message;
        toastEl.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toastEl.classList.remove('show');
        }, 3500);
      };

      const copyTextToClipboard = async (text) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          return true;
        }
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!ok) throw new Error('Copy command was rejected');
        return ok;
      };

      const isPlaceholderLinkedIn = (url) => {
        if (!url || typeof url !== 'string') return true;
        const trimmed = url.trim();
        return trimmed === '' || trimmed.includes('YOUR_') || trimmed.endsWith('/in/');
      };

      const isPlaceholderFormspree = (url) => {
        if (!url || typeof url !== 'string') return true;
        const trimmed = url.trim();
        return trimmed === '' || trimmed.includes('YOUR_FORM_ID');
      };

      const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[ch]));

      /**
       * ========================================================================
       * 4. APPLY CONFIGURATION & LINKEDIN PLACEHOLDER DETECTION
       * ========================================================================
       */
      safe('config', () => {
        const mailtoHref = `mailto:${EMAIL}?subject=Portfolio%20Inquiry`;
        ['email-action', 'hero-email-link'].forEach((id) => {
          const el = $(id);
          if (el) el.href = mailtoHref;
        });
        const emailDisplay = $('email-display');
        if (emailDisplay) emailDisplay.textContent = EMAIL;

        // LinkedIn: hidden while placeholder, shown & updated once a real URL is set
        const linkedinElements = document.querySelectorAll('.linkedin-element');
        const linkedinDisplay = $('linkedin-display');
        const schemaScript = $('person-schema');

        if (isPlaceholderLinkedIn(LINKEDIN_URL)) {
          linkedinElements.forEach((el) => el.setAttribute('hidden', ''));
          if (schemaScript) {
            try {
              const schemaData = JSON.parse(schemaScript.textContent);
              if (Array.isArray(schemaData.sameAs)) {
                schemaData.sameAs = schemaData.sameAs.filter((u) => !isPlaceholderLinkedIn(u));
                schemaScript.textContent = JSON.stringify(schemaData, null, 2);
              }
            } catch (e) {}
          }
        } else {
          linkedinElements.forEach((el) => el.removeAttribute('hidden'));
          ['linkedin-link', 'hero-linkedin-link', 'side-linkedin-link', 'qs-linkedin-link', 'journey-linkedin-link'].forEach((id) => {
            const el = $(id);
            if (el) el.href = LINKEDIN_URL;
          });
          const linkedinText = LINKEDIN_URL.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
          if (linkedinDisplay) linkedinDisplay.textContent = linkedinText;
          document.querySelectorAll('.linkedin-text').forEach((el) => { el.textContent = linkedinText; });
          if (schemaScript) {
            try {
              const schemaData = JSON.parse(schemaScript.textContent);
              const sameAs = Array.isArray(schemaData.sameAs) ? schemaData.sameAs.filter((u) => !isPlaceholderLinkedIn(u)) : [];
              if (!sameAs.includes(LINKEDIN_URL)) sameAs.push(LINKEDIN_URL);
              schemaData.sameAs = sameAs;
              schemaScript.textContent = JSON.stringify(schemaData, null, 2);
            } catch (e) {}
          }
        }

        // Static links bound to the config block
        const linkMap = {
          'github-channel-link': GITHUB_URL,
          'glance-play-link': PLAY_STORE_GROCIFY_URL,
          'journey-quizzai-link': REPO_QUIZZAI,
          'journey-taskflow-link': REPO_TASKFLOW,
          'journey-play-link': PLAY_STORE_GROCIFY_URL,
          'journey-grocify-link': REPO_GROCIFY,
          'journey-lostfound-link': REPO_LOST_FOUND,
          'ebook-coa-link': EBOOK_COA,
          'ebook-sets-link': EBOOK_SETS,
          'ebook-devops-link': EBOOK_DEVOPS,
          'repo-adaptigrid-link': REPO_ADAPTIGRID
        };
        Object.entries(linkMap).forEach(([id, url]) => {
          const el = $(id);
          if (el && url) el.href = url;
        });

        const year = String(new Date().getFullYear());
        document.querySelectorAll('.current-year').forEach((el) => { el.textContent = year; });
      });

      /**
       * ========================================================================
       * 5. PROJECTS: LIST ROWS, STORE-STYLE DETAIL SCREENS, FILTER
       * ========================================================================
       */
      const CATEGORY_LABELS = { all: 'all', android: 'Android', web: 'Web' };

      const projectsList = $('projects-list');
      const screensEl = $('screens');
      let applyProjectFilter = null; // set by the projects module; used by the skill highlight

      const renderProjectRow = (p, index) => {
        const cats = p.categories.map((c) => CATEGORY_LABELS[c] || c).join(' · ');
        return `
          <article class="project-row${p.featured ? ' is-featured' : ''}" id="project-${esc(p.key)}" data-categories="${esc(p.categories.join(' '))}" aria-labelledby="project-${esc(p.key)}-row-title">
            <span class="app-icon ic-${esc(p.ic)}" aria-hidden="true"><span class="app-mono">${esc(p.monogram)}</span></span>
            <div class="project-main">
              <h3 class="project-heading" id="project-${esc(p.key)}-row-title"><a href="#projects/${esc(p.key)}" class="project-open" data-route="projects/${esc(p.key)}">${esc(p.name)}</a></h3>
              <p class="project-domain">${esc(p.domain)}</p>
              <p class="project-meta">
                <span class="project-cats">${esc(cats)}</span>
                <span class="project-pills">
                  <span class="project-status">${esc(p.status)}</span>
                  ${p.note ? `<span class="project-note">${esc(p.note)}</span>` : ''}
                </span>
              </p>
            </div>
            <svg class="ico project-chevron" aria-hidden="true"><use href="#i-chevron"/></svg>
          </article>`;
      };

      const renderDetail = (p) => {
        const isListed = Array.isArray(p.categories);
        const tags = isListed
          ? [...p.categories.map((c) => CATEGORY_LABELS[c] || c), p.status, p.note].filter(Boolean)
          : p.tags;
        const links = p.links.map((l) => `
          <a href="${esc(l.href)}" id="${esc(l.id)}" target="_blank" rel="noopener noreferrer" class="btn ${l.primary ? 'btn-primary' : 'btn-soft'}">${esc(l.label)}<span class="visually-hidden"> (opens in a new tab)</span><span aria-hidden="true"> &nearr;</span></a>`).join('');
        const stats = isListed && p.kpis
          ? `<ul class="store-stats" role="list">${p.kpis.map((k) => `<li><strong>${esc(k.value)}</strong><span>${esc(k.label)}</span></li>`).join('')}</ul>`
          : '';
        const about = isListed
          ? `<section class="store-block" aria-labelledby="app-${esc(p.key)}-problem"><h3 class="store-h" id="app-${esc(p.key)}-problem">Problem</h3><p>${esc(p.problem)}</p></section>
             <section class="store-block" aria-labelledby="app-${esc(p.key)}-built"><h3 class="store-h" id="app-${esc(p.key)}-built">What I Built</h3><p>${esc(p.built)}</p></section>
             <section class="store-block" aria-labelledby="app-${esc(p.key)}-stack"><h3 class="store-h" id="app-${esc(p.key)}-stack">Tech stack</h3><ul class="tag-row" role="list" aria-label="${esc(p.name)} tech stack">${p.stack.map((s) => `<li class="tag">${esc(s)}</li>`).join('')}</ul></section>`
          : '';
        return `
          <section class="screen screen-detail" id="app-${esc(p.key)}" data-route="projects/${esc(p.key)}" data-title="${esc(p.name)}" aria-labelledby="app-${esc(p.key)}-title">
            <header class="appbar">
              <button type="button" class="appbar-back" data-action="back" aria-label="Back"><svg class="ico" aria-hidden="true"><use href="#i-back"/></svg></button>
              <h2 class="appbar-title" id="app-${esc(p.key)}-title" tabindex="-1">${esc(p.name)}</h2>
            </header>
            <div class="screen-body">
              <div class="store-head">
                <span class="app-icon lg ic-${esc(p.ic)}" aria-hidden="true"><span class="app-mono">${esc(p.monogram)}</span></span>
                <div class="store-id">
                  <p class="store-name">${esc(p.name)}</p>
                  <p class="store-domain">${esc(p.domain)}</p>
                  <p class="store-dev">Akash Singh</p>
                </div>
              </div>
              <ul class="tag-row" role="list" aria-label="${esc(p.name)} tags">${tags.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
              <div class="store-actions">${links}</div>
              ${stats}
              ${about}
            </div>
          </section>`;
      };

      safe('projects', () => {
        if (projectsList) {
          projectsList.innerHTML = PROJECTS.map(renderProjectRow).join('');
          const fallback = $('projects-fallback');
          if (fallback) fallback.remove();
        }
        if (screensEl) {
          screensEl.insertAdjacentHTML('beforeend', PROJECTS.concat(OTHER_APPS).map(renderDetail).join(''));
        }
        if (!projectsList) return;

        // Filter tabs
        const filterChips = document.querySelectorAll('.filter-tab');
        const countStatusEl = $('projects-count-status');
        const counts = { all: PROJECTS.length };
        PROJECTS.forEach((p) => p.categories.forEach((c) => { counts[c] = (counts[c] || 0) + 1; }));

        filterChips.forEach((chip) => {
          const countEl = chip.querySelector('.filter-count');
          const key = chip.getAttribute('data-filter') || 'all';
          if (countEl) countEl.textContent = String(counts[key] || 0);
        });

        const applyFilter = (selected, animate) => {
          filterChips.forEach((c) => {
            c.setAttribute('aria-pressed', c.getAttribute('data-filter') === selected ? 'true' : 'false');
          });
          projectsList.dataset.view = selected === 'all' ? 'all' : 'filtered';

          let visibleCount = 0;
          projectsList.querySelectorAll('.project-row').forEach((card) => {
            const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
            const matches = selected === 'all' || cats.includes(selected);
            card.hidden = !matches;
            if (matches) {
              visibleCount++;
              if (animate && !reduceMotion.matches) {
                card.classList.remove('is-entering');
                void card.offsetWidth; // restart the entrance animation
                card.classList.add('is-entering');
              }
            }
          });

          if (countStatusEl) {
            const catLabel = CATEGORY_LABELS[selected] || selected;
            countStatusEl.textContent = selected === 'all'
              ? `Showing all ${visibleCount} projects`
              : `Showing ${visibleCount} ${catLabel} project${visibleCount === 1 ? '' : 's'}`;
          }
        };

        filterChips.forEach((chip) => {
          chip.addEventListener('click', () => applyFilter(chip.getAttribute('data-filter') || 'all', true));
        });
        applyProjectFilter = applyFilter;

        projectsList.addEventListener('animationend', (e) => {
          if (e.target instanceof Element && e.target.classList.contains('is-entering')) {
            e.target.classList.remove('is-entering');
          }
        });

        applyFilter('all', false);
      });

      /**
       * ========================================================================
       * 5b. SKILLS: CORE STACK, DOMAIN CARDS, EVIDENCE & PROJECT HIGHLIGHT
       * ========================================================================
       */
      // Normalised comparison key: "React.js" ≈ "React", "MVVM Architecture" ≈ "MVVM", "JavaScript (ES6+)" ≈ "JavaScript"
      const skillKey = (name) => String(name).toLowerCase().replace(/\s*\([^)]*\)/g, '').replace(/\s+architecture$/, '').replace(/\.js$/, '').trim();

      // Evidence comes ONLY from PROJECTS[].stack (plus the Firebase product aliases in SKILLS).
      const projectsUsing = (name) => {
        const key = skillKey(name);
        const aliases = (SKILLS.aliases && SKILLS.aliases[key]) || [];
        const targets = new Set([key, ...aliases.map(skillKey)]);
        return PROJECTS.filter((p) => Array.isArray(p.stack) && p.stack.some((s) => targets.has(skillKey(s))));
      };

      const slug = (name) => skillKey(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'skill';

      safe('skills', () => {
        const corePanel = $('core-panel');
        const grid = $('skills-grid');
        const fallback = $('skills-fallback');
        const HINT = 'Select a skill to highlight the projects that use it.';

        try {
          const renderChip = (name, row) => {
            const used = projectsUsing(name);
            if (!used.length) {
              return `<li class="core-item"><span class="core-chip is-static">${esc(name)}</span></li>`;
            }
            const evId = `ev-${row}-${slug(name)}`;
            return `<li class="core-item">
                <button type="button" class="core-chip" data-skill="${esc(name)}" data-evidence="${esc(used.map((p) => p.name).join(' · '))}" aria-pressed="false" aria-describedby="${evId}">${esc(name)}</button>
                <span class="visually-hidden" id="${evId}">Used in: ${esc(used.map((p) => p.name).join(' · '))}</span>
              </li>`;
          };

          if (corePanel) {
            corePanel.innerHTML = `
              <div class="core-row">
                <h3 class="core-label" id="core-stack-label">Core stack</h3>
                <ul class="core-chips" role="list" aria-labelledby="core-stack-label">${SKILLS.core.map((s) => renderChip(s, 'stack')).join('')}</ul>
              </div>
              <div class="core-row">
                <h3 class="core-label" id="core-lang-label">Core languages</h3>
                <ul class="core-chips" role="list" aria-labelledby="core-lang-label">${SKILLS.languages.map((s) => renderChip(s, 'lang')).join('')}</ul>
              </div>
              <p class="core-hint" id="core-hint">${HINT}</p>`;
          }

          if (grid) {
            grid.innerHTML = SKILLS.domains.map((d) => `
              <article class="skill-group">
                <h3 class="spec-domain">${esc(d.title)}</h3>
                <ul class="spec-tags" role="list">${d.tags.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
              </article>`).join('');
          }

          if (fallback) fallback.remove();
        } catch (err) {
          if (fallback) fallback.classList.add('is-forced');
          throw err;
        }

        if (!corePanel) return;

        // Evidence line (pointer hover / keyboard focus): "Used in: …" for the skill under the pointer or focus
        const hintEl = $('core-hint');
        const showEvidence = (target) => {
          if (!hintEl) return;
          const chip = target instanceof Element ? target.closest('button.core-chip') : null;
          hintEl.textContent = chip ? `${chip.dataset.skill} — used in: ${chip.dataset.evidence}` : HINT;
        };
        corePanel.addEventListener('pointerover', (e) => showEvidence(e.target));
        corePanel.addEventListener('pointerout', () => showEvidence(null));
        corePanel.addEventListener('focusin', (e) => showEvidence(e.target));
        corePanel.addEventListener('focusout', () => showEvidence(null));

        // Select a skill → highlight the project rows + Home app icons that use it
        const matchBars = Array.from(document.querySelectorAll('.skill-match-bar'));
        const matchLive = $('skill-match-live');
        const appIcons = Array.from(document.querySelectorAll('.app[data-app]'));
        let activeSkill = null;

        const setChipState = (skill) => {
          document.querySelectorAll('button.core-chip').forEach((b) => {
            b.setAttribute('aria-pressed', skill && b.dataset.skill === skill ? 'true' : 'false');
          });
        };

        const setBadge = (appEl, count, skill) => {
          const badge = appEl.querySelector('.app-badge');
          const sr = appEl.querySelector('.app-badge-sr');
          if (!badge) return;
          badge.classList.remove('is-pulse');
          if (count > 0) {
            badge.textContent = String(count);
            badge.hidden = false;
            if (!reduceMotion.matches) {
              void badge.offsetWidth;
              badge.classList.add('is-pulse'); // pulses once
            }
            if (sr) sr.textContent = ` ${count} ${count === 1 ? 'project uses' : 'projects use'} ${skill}`;
          } else {
            badge.hidden = true;
            badge.textContent = '';
            if (sr) sr.textContent = '';
          }
        };

        const clearHighlight = (announce) => {
          activeSkill = null;
          if (projectsList) {
            projectsList.querySelectorAll('.project-row').forEach((card) => {
              card.classList.remove('is-skill-match');
              const label = card.querySelector('.match-label');
              if (label) label.remove();
            });
          }
          appIcons.forEach((a) => setBadge(a, 0, ''));
          setChipState(null);
          matchBars.forEach((bar) => {
            bar.hidden = true;
            const t = bar.querySelector('[data-match-text]');
            if (t) t.textContent = '';
          });
          if (matchLive) matchLive.textContent = announce ? 'Skill highlight cleared' : '';
        };

        const highlightSkill = (skill) => {
          const used = projectsUsing(skill);
          if (!used.length || !projectsList) return; // no match: do nothing
          activeSkill = skill;
          const keys = new Set(used.map((p) => p.key));
          const hiddenMatch = used.some((p) => {
            const card = $(`project-${p.key}`);
            return card && card.hidden;
          });
          if (hiddenMatch && applyProjectFilter) applyProjectFilter('all', false);

          projectsList.querySelectorAll('.project-row').forEach((card) => {
            const match = keys.has(card.id.replace(/^project-/, ''));
            card.classList.toggle('is-skill-match', match);
            const old = card.querySelector('.match-label');
            if (old) old.remove();
            if (match) {
              const pills = card.querySelector('.project-pills');
              if (pills) pills.insertAdjacentHTML('afterbegin', `<span class="match-label">Uses ${esc(skill)}</span>`);
            }
          });

          // Unread-style count badges: 1 on each matching project app, the match total on the Projects app
          appIcons.forEach((a) => {
            const key = a.getAttribute('data-app');
            if (key === 'projects') setBadge(a, used.length, skill);
            else setBadge(a, keys.has(key) ? 1 : 0, skill);
          });

          setChipState(skill);
          const msg = `Showing ${used.length} ${used.length === 1 ? 'project that uses' : 'projects that use'} ${skill}`;
          matchBars.forEach((bar) => {
            const t = bar.querySelector('[data-match-text]');
            if (t) t.textContent = msg;
            bar.hidden = false;
          });
          if (matchLive) matchLive.textContent = msg;
        };

        corePanel.addEventListener('click', (e) => {
          const chip = e.target instanceof Element ? e.target.closest('button.core-chip') : null;
          const skill = chip ? chip.dataset.skill : '';
          if (!skill) return;
          if (activeSkill === skill) clearHighlight(true);
          else highlightSkill(skill);
        });

        document.querySelectorAll('[data-match-clear]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const skill = activeSkill;
            const inSkills = Boolean(btn.closest('#skills'));
            clearHighlight(true);
            const target = inSkills
              ? (skill ? Array.from(corePanel.querySelectorAll('button.core-chip')).find((b) => b.dataset.skill === skill) : null)
              : document.querySelector('.filter-tab[aria-pressed="true"]');
            if (target) target.focus();
          });
        });
      });

      /**
       * ========================================================================
       * 6. THEME TOGGLE (System preference + localStorage + meta theme-color)
       * ========================================================================
       */
      safe('theme', () => {
        const themeToggleBtn = $('theme-toggle');
        const themeState = $('theme-state');
        const metaThemeColor = $('meta-theme-color');

        const applyTheme = (theme, persist = true) => {
          root.setAttribute('data-theme', theme);
          if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'light' ? '#F4F6FA' : '#0A0F1C');
          }
          if (themeToggleBtn) themeToggleBtn.setAttribute('aria-checked', theme === 'dark' ? 'true' : 'false');
          if (themeState) themeState.textContent = theme === 'dark' ? 'On' : 'Off';
          if (persist) {
            try {
              localStorage.setItem('akash_portfolio_theme', theme);
            } catch (e) {}
          }
        };

        applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

        if (themeToggleBtn) {
          themeToggleBtn.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(next, true);
            showToast(`Switched to ${next} theme`);
          });
        }

        const schemeMq = mq('(prefers-color-scheme: dark)');
        if (schemeMq.addEventListener) {
          schemeMq.addEventListener('change', (e) => {
            let hasStored = false;
            try {
              hasStored = Boolean(localStorage.getItem('akash_portfolio_theme'));
            } catch (err) {}
            if (!hasStored) applyTheme(e.matches ? 'dark' : 'light', false);
          });
        }
      });

      /**
       * ========================================================================
       * 8. RESUME EXISTENCE CHECK & DOWNLOAD HANDLER
       * ========================================================================
       */
      safe('resume', () => {
        const missingMsg = "Resume isn't uploaded yet, email me and I'll send it";
        const handleResumeClick = async (e) => {
          e.preventDefault();
          if (window.location.protocol === 'file:') {
            showToast(missingMsg);
            return;
          }
          try {
            const response = await fetch(RESUME_PATH, { method: 'HEAD', cache: 'no-store' });
            const contentType = (response.headers.get('content-type') || '').toLowerCase();
            const isValidFile = response.ok && !contentType.includes('text/html');

            if (isValidFile) {
              const tempLink = document.createElement('a');
              tempLink.href = RESUME_PATH;
              tempLink.download = 'Akash_Singh_Resume.pdf';
              document.body.appendChild(tempLink);
              tempLink.click();
              document.body.removeChild(tempLink);
              showToast('Downloading resume...');
            } else {
              showToast(missingMsg);
            }
          } catch (err) {
            showToast(missingMsg);
          }
        };

        document.querySelectorAll('.resume-btn').forEach((btn) => {
          btn.href = RESUME_PATH;
          btn.addEventListener('click', handleResumeClick);
        });
      });

      /**
       * ========================================================================
       * 10. COPY EMAIL & SHARE
       * ========================================================================
       */
      safe('copy-share', () => {
        document.querySelectorAll('.copy-email-btn').forEach((btn) => {
          const label = btn.querySelector('[data-copy-label]');
          const state = btn.querySelector('[data-copy-state]');
          const labelText = label ? label.textContent : '';
          const stateText = state ? state.textContent : '';
          btn.addEventListener('click', async () => {
            try {
              await copyTextToClipboard(EMAIL);
              if (label) label.textContent = 'Copied!';
              if (state) state.textContent = 'Copied!';
              showToast(`Email copied: ${EMAIL}`);
              setTimeout(() => {
                if (label) label.textContent = labelText;
                if (state) state.textContent = stateText;
              }, 2400);
            } catch (err) {
              showToast(`Email: ${EMAIL}`);
            }
          });
        });

        const handleSharePortfolio = async () => {
          const shareData = {
            title: 'Akash Singh | Android & Full-Stack (MERN) Developer',
            text: 'Explore the developer portfolio of Akash Singh — MCA student at CHRIST (Deemed to be University):',
            url: PORTFOLIO_URL
          };

          if (navigator.share) {
            try {
              await navigator.share(shareData);
              showToast('Portfolio shared!');
              return;
            } catch (err) {
              if (err && err.name === 'AbortError') return;
            }
          }

          try {
            await copyTextToClipboard(PORTFOLIO_URL);
            showToast('Portfolio link copied to clipboard!');
          } catch (err) {
            showToast(`Portfolio URL: ${PORTFOLIO_URL}`);
          }
        };

        document.querySelectorAll('.share-portfolio-btn').forEach((btn) => {
          btn.addEventListener('click', handleSharePortfolio);
        });
      });

      /**
       * ========================================================================
       * 11. PHONE: CLOCK, PROFILE PLACEMENT, ROUTER, SCREEN TRANSITIONS,
       *     QUICK-SETTINGS SHADE, BACK/HOME GESTURES
       * ========================================================================
       */
      // Live clock (visitor's own device time, refreshed every minute)
      safe('clock', () => {
        const timeEls = [$('sb-time'), $('home-time')].filter(Boolean);
        const dateEl = $('home-date');
        const tick = () => {
          const d = new Date();
          const hhmm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
          timeEls.forEach((el) => { el.textContent = hhmm; });
          if (dateEl) {
            try {
              dateEl.textContent = d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
            } catch (e) {
              dateEl.textContent = d.toDateString();
            }
          }
          setTimeout(tick, 60000 - (Date.now() % 60000) + 40);
        };
        tick();
      });

      // Below 900px the left-column profile becomes the top widgets of the Home screen (one DOM node, moved)
      safe('profile-placement', () => {
        const profile = $('profile');
        const slot = $('profile-slot');
        const side = $('side');
        const footer = $('site-footer');
        if (!profile || !slot || !side) return;
        const narrow = mq('(max-width: 899.98px)');
        const place = () => {
          if (narrow.matches) slot.appendChild(profile);
          else side.insertBefore(profile, footer || null);
        };
        place();
        if (narrow.addEventListener) narrow.addEventListener('change', place);
      });

      // Router + transitions
      const phone = { go: () => {}, back: () => {}, home: () => {}, current: 'home' };

      safe('router', () => {
        const phoneScreen = $('phone-screen');
        const announcer = $('route-announcer');
        const navBack = $('nav-back');
        const navHome = $('nav-home');
        const navQuick = $('nav-quick');
        const shade = $('shade');
        const scrim = $('shade-scrim');
        const shadeToggle = $('shade-toggle');
        const shadeClose = $('shade-close');
        if (!screensEl || !phoneScreen) return;

        const BASE_TITLE = 'Akash Singh | Android & Full-Stack (MERN) Developer';
        const ALIASES = { hero: 'home', certifications: 'certificates', ebooks: 'books', 'e-books': 'books' };
        const screens = {};
        screensEl.querySelectorAll('.screen').forEach((el) => { screens[el.dataset.route || el.id] = el; });

        const parseRoute = (hash) => {
          const clean = String(hash || '').replace(/^#\/?/, '').replace(/\/+$/, '');
          if (!clean) return 'home';
          const parts = clean.split('/');
          const first = ALIASES[parts[0]] || parts[0];
          const route = parts[1] ? `${first}/${parts[1]}` : first;
          return screens[route] ? route : 'home';
        };
        const parentOf = (route) => (route.startsWith('projects/') ? 'projects' : 'home');

        let current = null;
        let histIdx = 0;
        let pending = null;       // { origin } for the next in-app navigation
        const openedBy = {};      // route → the element that opened it (focus returns there on Back)
        const scrollPos = {};
        let activeVT = null;

        const supportsVT = typeof document.startViewTransition === 'function';

        const setScreenState = (el, active) => {
          el.classList.toggle('is-active', active);
          el.inert = !active;
          if (active) el.removeAttribute('aria-hidden');
          else el.setAttribute('aria-hidden', 'true');
        };

        const bodyOf = (el) => el.querySelector('.screen-body');

        const setOrigin = (origin) => {
          let x = '50%';
          let y = '85%';
          if (origin && origin.getBoundingClientRect) {
            const o = origin.getBoundingClientRect();
            const s = screensEl.getBoundingClientRect();
            if (o.width > 0 && s.width > 0) {
              x = `${Math.round(o.left + o.width / 2 - s.left)}px`;
              y = `${Math.round(o.top + o.height / 2 - s.top)}px`;
            }
          }
          root.style.setProperty('--ox', x);
          root.style.setProperty('--oy', y);
        };

        const render = (route, { dir = 'forward', origin = null, initial = false } = {}) => {
          const prev = current;
          if (route === prev) return;
          const nextEl = screens[route];
          if (!nextEl) return;

          const swap = () => {
            if (prev && screens[prev]) {
              const b = bodyOf(screens[prev]);
              if (b) scrollPos[prev] = b.scrollTop;
            }
            Object.keys(screens).forEach((key) => setScreenState(screens[key], key === route));
            current = route;
            phone.current = route;
            const nb = bodyOf(nextEl);
            if (nb) nb.scrollTop = dir === 'back' ? (scrollPos[route] || 0) : 0;

            const title = route === 'home' ? BASE_TITLE : `${nextEl.dataset.title || route} | Akash Singh`;
            document.title = title;

            if (!initial) {
              const op = dir === 'back' && prev ? openedBy[prev] : null;
              if (op && nextEl.contains(op) && op.getClientRects().length) {
                op.focus({ preventScroll: true });
              } else {
                const h = nextEl.querySelector('[tabindex="-1"]');
                if (h) h.focus({ preventScroll: true });
              }
              if (announcer) {
                announcer.textContent = '';
                announcer.textContent = `${nextEl.dataset.title || 'Home'} screen`;
              }
            }
            if (navBack) navBack.disabled = route === 'home';
            root.dataset.screen = route === 'home' ? 'home' : 'app';
          };

          const animate = !initial && !reduceMotion.matches;
          if (animate) setOrigin(origin);

          if (animate && supportsVT) {
            if (activeVT) { try { activeVT.skipTransition(); } catch (e) {} }
            root.dataset.nav = dir;
            let vt = null;
            try {
              vt = document.startViewTransition(swap);
            } catch (e) {
              swap();
            }
            if (vt) {
              activeVT = vt;
              const done = () => { if (activeVT === vt) { activeVT = null; delete root.dataset.nav; } };
              vt.finished.then(done, done);
            }
          } else {
            swap();
            if (animate) {
              const cls = dir === 'back' ? 'anim-back' : 'anim-in';
              nextEl.classList.remove('anim-back', 'anim-in');
              void nextEl.offsetWidth;
              nextEl.classList.add(cls);
              nextEl.addEventListener('animationend', () => nextEl.classList.remove('anim-back', 'anim-in'), { once: true });
            }
          }
        };

        const onHashChange = () => {
          if (location.hash === '#screens') return; // skip link
          const route = parseRoute(location.hash);
          let dir = 'forward';
          const st = history.state;
          if (st && typeof st.idx === 'number') {
            dir = st.idx < histIdx ? 'back' : 'forward';
            histIdx = st.idx;
          } else {
            histIdx += 1;
            try { history.replaceState({ idx: histIdx }, ''); } catch (e) {}
          }
          const want = `#/${route}`;
          if (location.hash && location.hash !== want) {
            try { history.replaceState(history.state, '', want); } catch (e) {}
          }
          const origin = pending ? pending.origin : null;
          pending = null;
          render(route, { dir, origin });
        };

        const go = (route, opts = {}) => {
          const target = screens[route] ? route : 'home';
          if (target === current) return;
          pending = { origin: opts.origin || null };
          if (opts.replace) {
            try { history.replaceState(history.state, '', `#/${target}`); } catch (e) {}
            const dir = opts.dir || 'forward';
            pending = null;
            render(target, { dir, origin: opts.origin || null });
          } else {
            location.hash = `#/${target}`;
          }
        };

        const goBack = () => {
          if (current === 'home') return;
          if (histIdx > 0) history.back();
          else go(parentOf(current), { replace: true, dir: 'back' });
        };
        const goHome = (origin) => go('home', { origin });

        phone.go = go;
        phone.back = goBack;
        phone.home = goHome;

        // --- Quick-settings shade ---
        let shadeOpen = false;
        let shadeOpener = null;
        let shadeTimer = null;
        const mainEl = screensEl;

        const setShade = (open, opener) => {
          if (!shade || !scrim || open === shadeOpen) return;
          shadeOpen = open;
          [shadeToggle, navQuick].forEach((b) => { if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
          if (shadeTimer) { clearTimeout(shadeTimer); shadeTimer = null; }
          if (open) {
            shadeOpener = opener || shadeToggle;
            shade.hidden = false;
            scrim.hidden = false;
            shade.inert = false;
            mainEl.inert = true;
            void shade.offsetWidth;
            shade.classList.add('is-open');
            scrim.classList.add('is-open');
            const first = shade.querySelector('button, a[href]');
            if (first) first.focus({ preventScroll: true });
          } else {
            shade.classList.remove('is-open');
            scrim.classList.remove('is-open');
            shade.inert = true;
            mainEl.inert = false;
            const finish = () => { shade.hidden = true; scrim.hidden = true; };
            if (reduceMotion.matches) finish();
            else shadeTimer = setTimeout(finish, 240);
          }
        };

        const closeShade = (restoreFocus = true) => {
          if (!shadeOpen) return;
          const opener = shadeOpener;
          setShade(false);
          if (restoreFocus && opener) opener.focus({ preventScroll: true });
        };

        if (shadeToggle) shadeToggle.addEventListener('click', () => (shadeOpen ? closeShade() : setShade(true, shadeToggle)));
        if (navQuick) navQuick.addEventListener('click', () => (shadeOpen ? closeShade() : setShade(true, navQuick)));
        if (shadeClose) shadeClose.addEventListener('click', () => closeShade());
        if (scrim) scrim.addEventListener('click', () => closeShade(false));

        // --- Delegated navigation clicks ---
        document.addEventListener('click', (e) => {
          const t = e.target instanceof Element ? e.target : null;
          if (!t) return;

          const action = t.closest('[data-action]');
          if (action && phoneScreen.contains(action)) {
            e.preventDefault();
            const kind = action.getAttribute('data-action');
            if (shadeOpen) closeShade(false);
            if (kind === 'back') goBack();
            else if (kind === 'home') goHome(action);
            return;
          }

          const link = t.closest('a[data-route]');
          if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          const route = link.getAttribute('data-route');
          if (!screens[route]) return;
          e.preventDefault();
          if (shadeOpen) closeShade(false);
          openedBy[route] = link;
          go(route, { origin: link });
        });

        const skip = $('skip-link');
        if (skip) {
          skip.addEventListener('click', (e) => {
            e.preventDefault();
            const active = screens[current];
            const h = active && active.querySelector('[tabindex="-1"]');
            if (h) h.focus();
          });
        }

        // Escape: close the shade first, otherwise behave like Back
        document.addEventListener('keydown', (e) => {
          if (e.key !== 'Escape' || e.defaultPrevented) return;
          if (shadeOpen) { e.preventDefault(); closeShade(); return; }
          if (current && current !== 'home') { e.preventDefault(); goBack(); }
        });

        // --- Touch gestures (optional extras; every action also has a visible button) ---
        let touch = null;
        phoneScreen.addEventListener('touchstart', (e) => {
          if (e.touches.length !== 1) { touch = null; return; }
          const p = e.touches[0];
          const r = phoneScreen.getBoundingClientRect();
          const t = e.target instanceof Element ? e.target : null;
          touch = {
            x: p.clientX,
            y: p.clientY,
            edge: p.clientX - r.left < 28,
            bar: Boolean(t && t.closest('#navbar')),
            field: Boolean(t && t.closest('input, textarea, select'))
          };
        }, { passive: true });
        phoneScreen.addEventListener('touchend', (e) => {
          if (!touch || !e.changedTouches.length) return;
          const p = e.changedTouches[0];
          const dx = p.clientX - touch.x;
          const dy = p.clientY - touch.y;
          const g = touch;
          touch = null;
          if (g.field) return;
          if (shadeOpen) {
            if (dy < -60 && Math.abs(dx) < 50) closeShade();
            return;
          }
          if (g.bar && dy < -40 && Math.abs(dx) < 60) { goHome(null); return; }
          const need = g.edge ? 56 : 96;
          if (dx > need && Math.abs(dy) < Math.abs(dx) * 0.5) goBack();
        }, { passive: true });
        phoneScreen.addEventListener('touchcancel', () => { touch = null; }, { passive: true });

        // --- Start ---
        window.addEventListener('hashchange', onHashChange);
        const st = history.state;
        histIdx = st && typeof st.idx === 'number' ? st.idx : 0;
        if (!(st && typeof st.idx === 'number')) {
          try { history.replaceState({ idx: 0 }, ''); } catch (e) {}
        }
        const startRoute = parseRoute(location.hash);
        if (location.hash && location.hash !== '#screens' && location.hash !== `#/${startRoute}`) {
          try { history.replaceState(history.state, '', `#/${startRoute}`); } catch (e) {}
        }
        render(startRoute, { initial: true });
        if (navHome) navHome.disabled = false;
      });

      // One-time icon pop-in finishes; afterwards screens never replay it
      safe('intro', () => {
        if (!root.classList.contains('intro')) return;
        setTimeout(() => root.classList.remove('intro'), 800);
      });

      /**
       * ========================================================================
       * 11. INLINE-VALIDATED CONTACT FORM (Mailto Fallback + Fetch POST)
       * ========================================================================
       */
      safe('contact-form', () => {
        const contactForm = document.getElementById('contact-form');
        if (!contactForm) return;
        contactForm.action = FORMSPREE_ENDPOINT;

        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const subjectInput = document.getElementById('form-subject');
        const messageInput = document.getElementById('form-message');
        const submitBtn = document.getElementById('form-submit-btn');
        const submitLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;
        const formStatus = document.getElementById('form-status');

        const validators = [
          {
            input: nameInput,
            errorEl: document.getElementById('error-form-name'),
            validate: (val) => val.trim().length >= 2
          },
          {
            input: emailInput,
            errorEl: document.getElementById('error-form-email'),
            validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
          },
          {
            input: subjectInput,
            errorEl: document.getElementById('error-form-subject'),
            validate: (val) => val.trim().length >= 2
          },
          {
            input: messageInput,
            errorEl: document.getElementById('error-form-message'),
            validate: (val) => val.trim().length >= 10
          }
        ];

        const setStatus = (type, parts) => {
          if (!formStatus) return;
          formStatus.className = type ? `form-status ${type}` : 'form-status';
          formStatus.textContent = '';
          parts.forEach((part) => {
            formStatus.append(typeof part === 'string' ? document.createTextNode(part) : part);
          });
        };

        const makeLink = (href, text) => {
          const a = document.createElement('a');
          a.href = href;
          a.textContent = text;
          return a;
        };

        const setFieldValidity = (item, showError) => {
          if (!item.input || !item.errorEl) return true;
          const isValid = item.validate(item.input.value);
          if (!isValid && showError) {
            item.input.setAttribute('aria-invalid', 'true');
            item.errorEl.classList.add('visible');
          } else if (isValid) {
            item.input.removeAttribute('aria-invalid');
            item.errorEl.classList.remove('visible');
          }
          return isValid;
        };

        validators.forEach((item) => {
          if (!item.input) return;
          item.input.addEventListener('blur', () => {
            if (item.input.value.trim() !== '') setFieldValidity(item, true);
          });
          item.input.addEventListener('input', () => {
            if (item.input.getAttribute('aria-invalid') === 'true') setFieldValidity(item, true);
          });
        });

        contactForm.addEventListener('submit', async (e) => {
          e.preventDefault();

          // Honeypot check
          const honeypot = contactForm.querySelector('input[name="_gotcha"]');
          if (honeypot && honeypot.value.trim() !== '') return;

          let firstInvalid = null;
          let allValid = true;
          validators.forEach((item) => {
            const valid = setFieldValidity(item, true);
            if (!valid) {
              allValid = false;
              if (!firstInvalid) firstInvalid = item.input;
            }
          });

          if (!allValid) {
            setStatus('error', ['Please fix the highlighted fields above before sending.']);
            if (firstInvalid) firstInvalid.focus();
            return;
          }

          const nameVal = nameInput.value.trim();
          const emailVal = emailInput.value.trim();
          const subjectVal = subjectInput.value.trim();
          const messageVal = messageInput.value.trim();

          const currentAction = contactForm.getAttribute('action') || FORMSPREE_ENDPOINT;

          // While the Formspree ID is still a placeholder, fall back to a prefilled mailto:
          if (isPlaceholderFormspree(currentAction)) {
            const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(`From: ${nameVal} (${emailVal})\n\n${messageVal}`)}`;
            setStatus('info', [
              'Opening your email client with your message pre-filled. You can also ',
              makeLink(mailtoHref, `click here to send via ${EMAIL}`),
              '.'
            ]);
            showToast('Opening your email client...');
            window.location.href = mailtoHref;
            return;
          }

          // Real endpoint path: POST via fetch
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.setAttribute('aria-busy', 'true');
          }
          if (submitLabel) submitLabel.textContent = 'Sending...';
          setStatus('', []);

          try {
            const formData = new FormData(contactForm);
            const response = await fetch(currentAction, {
              method: 'POST',
              body: formData,
              headers: { Accept: 'application/json' }
            });

            if (response.ok) {
              contactForm.reset();
              validators.forEach((item) => {
                if (item.input) item.input.removeAttribute('aria-invalid');
                if (item.errorEl) item.errorEl.classList.remove('visible');
              });
              setStatus('success', ['Message sent! Thank you for reaching out.']);
              showToast('Message sent!');
            } else {
              const data = await response.json().catch(() => null);
              const errMsg = data && Array.isArray(data.errors)
                ? data.errors.map((err) => err.message).join(', ')
                : `Could not send message. Please email ${EMAIL} directly.`;
              setStatus('error', [errMsg]);
              showToast('Submission failed.');
            }
          } catch (err) {
            setStatus('error', [
              'Network error. Please email me directly at ',
              makeLink(`mailto:${EMAIL}?subject=${encodeURIComponent(subjectVal)}`, EMAIL),
              '.'
            ]);
            showToast('Network error while sending.');
          } finally {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.removeAttribute('aria-busy');
            }
            if (submitLabel) submitLabel.textContent = 'Send Message';
          }
        });
      });

      root.setAttribute('data-ready', '');
    });
