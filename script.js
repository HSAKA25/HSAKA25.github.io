/* script.js — page logic for hsaka25.github.io: config block (EMAIL, LINKEDIN_URL, FORMSPREE_ENDPOINT, RESUME_PATH,
   Play Store and repo links), PROJECTS and SKILLS data, and all UI modules (config, projects, skills, theme, resume,
   navigation & drawer, copy/share, contact form, scroll reveal). Loaded with defer from index.html. */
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
     *    tone: colour family of the flat cover block (featured rows only; see .tone-* in style.css).
     *    image: optional screenshot; shown only if the file actually loads.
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
        tone: 'vermilion',
        kpis: [
          { value: 'Google Play', label: 'Published' },
          { value: 'IEEE Paper', label: 'In progress' }
        ],
        problem: 'Household food waste and grocery overspending occur because consumers lack real-time visibility into pantry stocks, expiration cycles, and recipe suggestions tailored to ingredients on hand.',
        built: 'Built an initial full-stack web application with the MERN stack (MongoDB, Express, React, Node.js), followed by a native Android rebuild in Java using Firebase Auth, Cloud Firestore, and Material Design 3—featuring inventory tracking, shopping lists, expense management, and AI-powered recipe suggestions. Currently writing an IEEE-format research paper on Grocify (in progress).',
        stack: ['Java', 'Android Studio', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Cloud Firestore', 'Material 3'],
        image: 'assets/projects/grocify.png',
        imageAlt: 'Grocify smart inventory management platform',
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
        tone: 'umber',
        kpis: [
          { value: '10 Tracks', label: 'Programming Languages' },
          { value: 'Firebase', label: 'Auth + Firestore' }
        ],
        problem: 'Computer science students and aspiring developers needed a streamlined, interactive mobile application to test programming proficiency across multiple languages with intelligent tutoring.',
        built: 'Engineered a native Android application covering 10 programming languages. Implemented Firebase Authentication, Cloud Firestore real-time persistence, flashcard revision mode, and an AI conversational chatbot powered by Dialogflow, following clean MVVM architecture and Material Design 3 guidelines.',
        stack: ['Java', 'Android Studio', 'Firebase Auth', 'Cloud Firestore', 'Dialogflow', 'MVVM', 'Material 3'],
        image: 'assets/projects/quizzai.png',
        imageAlt: 'QuizzAI Android application',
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
        kpis: [
          { value: 'Google Auth', label: 'One-Tap Sign-In' },
          { value: 'Firestore', label: 'Real-Time Cloud Sync' }
        ],
        problem: 'Users need an unencumbered, lightweight note-taking experience with instant cloud synchronization and zero visual clutter.',
        built: 'Created a Google Keep-inspired Android notes and checklists utility in Java. Integrates Google Sign-In with Firebase Authentication, real-time Cloud Firestore synchronization, fast text searching, and flexible color-categorized tags.',
        stack: ['Java', 'Android Studio', 'Firebase Auth', 'Google Sign-In', 'Cloud Firestore', 'Material 3'],
        image: 'assets/projects/taskflow.png',
        imageAlt: 'TaskFlow Android productivity application',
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
        kpis: [
          { value: '3 States', label: 'Lost · Found · Claimed' },
          { value: 'Location', label: 'Labs, Library, Blocks' }
        ],
        problem: 'Lost articles across large college campuses (identification badges, notebooks, calculators) are scattered across informal groups, leaving recovery rates low and uncoordinated.',
        built: 'Built a centralized web portal providing structured item reporting, category filtering, campus location tagging (laboratories, auditoriums, library), and a status lifecycle for claimed belongings.',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Full-Stack'],
        image: 'assets/projects/lost-found.png',
        imageAlt: 'Smart College Lost and Found web portal',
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

    document.addEventListener('DOMContentLoaded', () => {
      const root = document.documentElement;
      root.classList.add('js');

      const mq = (query) => (window.matchMedia ? window.matchMedia(query) : { matches: false, addEventListener: null });
      const reduceMotion = mq('(prefers-reduced-motion: reduce)');
      const finePointer = mq('(hover: hover) and (pointer: fine)');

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
      const toastEl = document.getElementById('toast-notification');
      const toastMsgEl = document.getElementById('toast-message');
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
        ['email-action', 'hero-email-link', 'drawer-email-link'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.href = mailtoHref;
        });
        const emailDisplay = document.getElementById('email-display');
        if (emailDisplay) emailDisplay.textContent = EMAIL;

        // LinkedIn: hidden while placeholder, shown & updated once a real URL is set
        const linkedinElements = document.querySelectorAll('.linkedin-element');
        const linkedinDisplay = document.getElementById('linkedin-display');
        const schemaScript = document.getElementById('person-schema');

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
          ['linkedin-link', 'hero-linkedin-link', 'drawer-linkedin-link', 'journey-linkedin-link'].forEach((id) => {
            const el = document.getElementById(id);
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
          const el = document.getElementById(id);
          if (el && url) el.href = url;
        });

        const yearEl = document.getElementById('current-year');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());
      });

      /**
       * ========================================================================
       * 5. PROJECTS: RENDER FROM DATA + GRACEFUL SCREENSHOTS + FILTER
       * ========================================================================
       */
      const CATEGORY_LABELS = { all: 'all', android: 'Android', web: 'Web' };

      const renderProjectRow = (p, index) => {
        const cats = p.categories.map((c) => CATEGORY_LABELS[c] || c).join(' · ');
        const facts = p.kpis.map((k) => `<li><strong>${esc(k.value)}</strong> <span>${esc(k.label)}</span></li>`).join('');
        const stack = p.stack.map((s) => `<li>${esc(s)}</li>`).join('');
        const links = p.links.map((l) => `
          <a href="${esc(l.href)}" id="${esc(l.id)}" target="_blank" rel="noopener noreferrer" class="text-link project-link${l.primary ? ' is-primary' : ''}">${esc(l.label)}<span class="visually-hidden"> (opens in a new tab)</span><span aria-hidden="true"> &nearr;</span></a>`).join('');
        const photo = p.image
          ? `<img class="project-photo" src="${esc(p.image)}" alt="${esc(p.imageAlt || p.name)}" width="1200" height="675"${p.featured ? ' loading="lazy"' : ''} decoding="async">`
          : '';
        const cover = p.featured
          ? `<div class="project-cover tone-${esc(p.tone || 'vermilion')}">
              <div class="cover-art">
                <span class="cover-mono" aria-hidden="true">${esc(p.monogram)}</span>
                <ul class="cover-facts" role="list">${facts}</ul>
              </div>
              ${photo}
            </div>`
          : `<div class="project-cover">${photo}</div>`;
        const delay = (index % 2) * 90;

        return `
          <article class="project-row reveal${p.featured ? ' is-featured' : ''}" id="project-${esc(p.key)}" data-categories="${esc(p.categories.join(' '))}" style="--d: ${delay}ms;" aria-labelledby="project-${esc(p.key)}-title">
            <span class="project-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <div class="project-main">
              <p class="project-meta">
                <span class="project-cats">${esc(cats)}</span>
                <span class="project-pills">
                  <span class="project-status">${esc(p.status)}</span>
                  ${p.note ? `<span class="project-note">${esc(p.note)}</span>` : ''}
                </span>
              </p>
              <h3 class="project-heading" id="project-${esc(p.key)}-title">${esc(p.name)}</h3>
              <p class="project-domain">${esc(p.domain)}</p>
              ${p.featured ? '' : `<ul class="project-facts" role="list">${facts}</ul>`}
              <dl class="project-case">
                <div>
                  <dt class="case-label">Problem</dt>
                  <dd class="case-paragraph">${esc(p.problem)}</dd>
                </div>
                <div>
                  <dt class="case-label">What I Built</dt>
                  <dd class="case-paragraph">${esc(p.built)}</dd>
                </div>
              </dl>
              <ul class="project-stack-list" role="list" aria-label="${esc(p.name)} tech stack">${stack}</ul>
              <div class="project-links">${links}</div>
            </div>
            ${cover}
          </article>`;
      };

      const projectsList = document.getElementById('projects-list');
      let applyProjectFilter = null; // set by the projects module; used by the skill highlight

      safe('projects', () => {
        if (!projectsList) return;
        projectsList.innerHTML = PROJECTS.map(renderProjectRow).join('');
        const fallback = document.getElementById('projects-fallback');
        if (fallback) fallback.remove();

        // Optional screenshots: overlay only if the file really loads; otherwise remove silently.
        projectsList.querySelectorAll('.project-photo').forEach((img) => {
          const settle = () => {
            if (img.naturalWidth > 0) img.classList.add('is-loaded');
            else img.remove();
          };
          img.addEventListener('load', settle, { once: true });
          img.addEventListener('error', () => img.remove(), { once: true });
          if (img.complete) settle();
        });

        // Filter tabs
        const filterChips = document.querySelectorAll('.filter-tab');
        const countStatusEl = document.getElementById('projects-count-status');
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
              if (animate) {
                card.classList.add('is-visible');
                if (!reduceMotion.matches) {
                  card.classList.remove('is-entering');
                  void card.offsetWidth; // restart the entrance animation
                  card.classList.add('is-entering');
                }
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
        const corePanel = document.getElementById('core-panel');
        const grid = document.getElementById('skills-grid');
        const fallback = document.getElementById('skills-fallback');

        try {
          const renderChip = (name, row) => {
            const used = projectsUsing(name);
            if (!used.length) {
              return `<li class="core-item"><span class="core-chip is-static">${esc(name)}</span></li>`;
            }
            const evId = `ev-${row}-${slug(name)}`;
            return `<li class="core-item">
                <button type="button" class="core-chip" data-skill="${esc(name)}" aria-pressed="false" aria-describedby="${evId}">${esc(name)}</button>
                <span class="chip-evidence" id="${evId}"><span class="ev-label">Used in:</span> ${esc(used.map((p) => p.name).join(' · '))}</span>
              </li>`;
          };

          if (corePanel) {
            corePanel.innerHTML = `
              <div class="core-row core-row-stack">
                <h3 class="core-label label" id="core-stack-label">Core stack</h3>
                <ul class="core-chips" role="list" aria-labelledby="core-stack-label">${SKILLS.core.map((s) => renderChip(s, 'stack')).join('')}</ul>
              </div>
              <div class="core-row core-row-lang">
                <h3 class="core-label label" id="core-lang-label">Core languages</h3>
                <ul class="core-chips" role="list" aria-labelledby="core-lang-label">${SKILLS.languages.map((s) => renderChip(s, 'lang')).join('')}</ul>
              </div>
              <p class="core-hint">Select a skill to highlight the projects that use it.</p>`;
          }

          if (grid) {
            grid.innerHTML = SKILLS.domains.map((d, i) => `
              <article class="skill-group">
                <h3 class="spec-domain"><span class="spec-domain-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>${esc(d.title)}</h3>
                <ul class="spec-tags" role="list">${d.tags.map((t) => `<li class="spec-tag">${esc(t)}</li>`).join('')}</ul>
              </article>`).join('');
          }

          if (fallback) fallback.remove();
        } catch (err) {
          if (fallback) fallback.classList.add('is-forced');
          throw err;
        }

        if (!corePanel) return;

        // Evidence popover (pointer devices): keep it inside the viewport; Esc dismisses it
        const placePopover = (item) => {
          if (!finePointer.matches || !item) return;
          const pop = item.querySelector('.chip-evidence');
          if (!pop) return;
          corePanel.classList.remove('ev-dismissed');
          pop.classList.remove('pop-start', 'pop-end');
          const rect = pop.getBoundingClientRect();
          const vw = document.documentElement.clientWidth;
          if (rect.right > vw - 8) pop.classList.add('pop-end');
          else if (rect.left < 8) pop.classList.add('pop-start');
        };
        const itemFrom = (target) => (target instanceof Element ? target.closest('.core-item') : null);
        corePanel.addEventListener('pointerover', (e) => placePopover(itemFrom(e.target)));
        corePanel.addEventListener('focusin', (e) => placePopover(itemFrom(e.target)));
        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') corePanel.classList.add('ev-dismissed');
        });

        // Click a skill → highlight the project rows that use it, then scroll to Projects
        const projectsSection = document.getElementById('projects');
        const matchBar = document.getElementById('skill-match-bar');
        const matchText = document.getElementById('skill-match-text');
        const matchLive = document.getElementById('skill-match-live');
        const clearBtn = document.getElementById('skill-match-clear');
        let activeSkill = null;

        const setChipState = (skill) => {
          document.querySelectorAll('button.core-chip').forEach((b) => {
            b.setAttribute('aria-pressed', skill && b.dataset.skill === skill ? 'true' : 'false');
          });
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
          setChipState(null);
          if (matchBar) matchBar.hidden = true;
          if (matchText) matchText.textContent = '';
          if (matchLive) matchLive.textContent = announce ? 'Skill highlight cleared' : '';
        };

        const highlightSkill = (skill) => {
          const used = projectsUsing(skill);
          if (!used.length || !projectsList) return; // no match: do nothing
          activeSkill = skill;
          const ids = new Set(used.map((p) => `project-${p.key}`));
          const hiddenMatch = used.some((p) => {
            const card = document.getElementById(`project-${p.key}`);
            return card && card.hidden;
          });
          if (hiddenMatch && applyProjectFilter) applyProjectFilter('all', false);

          projectsList.querySelectorAll('.project-row').forEach((card) => {
            const match = ids.has(card.id);
            card.classList.toggle('is-skill-match', match);
            const old = card.querySelector('.match-label');
            if (old) old.remove();
            if (match) {
              const pills = card.querySelector('.project-pills');
              if (pills) pills.insertAdjacentHTML('afterbegin', `<span class="match-label">Uses ${esc(skill)}</span>`);
            }
          });

          setChipState(skill);
          const msg = `Showing ${used.length} ${used.length === 1 ? 'project that uses' : 'projects that use'} ${skill}`;
          if (matchText) matchText.textContent = msg;
          if (matchBar) matchBar.hidden = false;
          if (matchLive) matchLive.textContent = msg;
          if (projectsSection) projectsSection.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
          if (clearBtn) clearBtn.focus({ preventScroll: true });
        };

        corePanel.addEventListener('click', (e) => {
          const chip = e.target instanceof Element ? e.target.closest('button.core-chip') : null;
          const skill = chip ? chip.dataset.skill : '';
          if (!skill) return;
          if (activeSkill === skill) clearHighlight(true);
          else highlightSkill(skill);
        });

        if (clearBtn) {
          clearBtn.addEventListener('click', () => {
            clearHighlight(true);
            const pressedFilter = document.querySelector('.filter-tab[aria-pressed="true"]');
            if (pressedFilter) pressedFilter.focus();
          });
        }
      });

      /**
       * ========================================================================
       * 6. THEME TOGGLE (System preference + localStorage + meta theme-color)
       * ========================================================================
       */
      safe('theme', () => {
        const themeToggleBtn = document.getElementById('theme-toggle');
        const metaThemeColor = document.getElementById('meta-theme-color');

        const applyTheme = (theme, persist = true) => {
          root.setAttribute('data-theme', theme);
          if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'light' ? '#F6F1E7' : '#14120F');
          }
          if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
          }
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
       * 9. NAVIGATION: MOBILE DRAWER, ACTIVE SECTION, SCROLL PROGRESS
       * ========================================================================
       */
      safe('navigation', () => {
        const mobileToggleBtn = document.getElementById('mobile-toggle');
        const drawer = document.getElementById('mobile-drawer');
        const drawerPanel = document.getElementById('drawer-panel');
        const mainEl = document.getElementById('main-content');
        const footerEl = document.getElementById('site-footer');
        const progressBar = document.getElementById('scroll-progress-bar');
        const navLinks = document.querySelectorAll('.nav-link, .drawer-link');

        const isMenuOpen = () => Boolean(drawer && drawer.classList.contains('open'));

        const setMobileMenuState = (open, restoreFocus = false) => {
          if (!mobileToggleBtn || !drawer) return;
          if (open === isMenuOpen()) return;
          drawer.classList.toggle('open', open);
          mobileToggleBtn.classList.toggle('open', open);
          mobileToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          mobileToggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
          root.classList.toggle('is-locked', open);
          // Page behind the drawer becomes non-interactive; Tab moves from the toggle straight into the drawer.
          [mainEl, footerEl].forEach((el) => {
            if (el) el.inert = open;
          });
          if (!open && restoreFocus) mobileToggleBtn.focus();
        };

        if (mobileToggleBtn && drawer) {
          mobileToggleBtn.addEventListener('click', () => setMobileMenuState(!isMenuOpen()));

          // Close on any in-page link inside the drawer
          drawer.querySelectorAll('a[href^="#"]').forEach((link) => {
            link.addEventListener('click', () => setMobileMenuState(false));
          });

          // Close on outside tap (scrim area or the header around the toggle)
          document.addEventListener('click', (e) => {
            if (!isMenuOpen()) return;
            const target = e.target;
            if (!(target instanceof Node)) return;
            if (drawerPanel && drawerPanel.contains(target)) return;
            if (mobileToggleBtn.contains(target)) return;
            setMobileMenuState(false);
          });

          document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isMenuOpen()) {
              setMobileMenuState(false, true);
            }
          });

          const desktopMq = mq('(min-width: 1280px)');
          if (desktopMq.addEventListener) {
            desktopMq.addEventListener('change', (e) => {
              if (e.matches) setMobileMenuState(false);
            });
          }
        }

        // Active section highlighting, scroll progress (rAF-throttled)
        const sections = Array.from(document.querySelectorAll('main section[id]'));
        let ticking = false;

        const updateScrollState = () => {
          ticking = false;
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const pct = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
          if (progressBar) progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;

          let currentSectionId = 'hero';
          const triggerLine = window.innerHeight * 0.35;
          sections.forEach((sec) => {
            if (sec.getBoundingClientRect().top <= triggerLine) currentSectionId = sec.id || currentSectionId;
          });
          if (maxScroll > 0 && scrollTop >= maxScroll - 2 && sections.length) {
            currentSectionId = sections[sections.length - 1].id;
          }

          navLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${currentSectionId}`;
            link.classList.toggle('active', isMatch);
            if (isMatch) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        };

        const requestUpdate = () => {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateScrollState);
          }
        };

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate, { passive: true });
        updateScrollState();
      });

      /**
       * ========================================================================
       * 10. COPY EMAIL & SHARE
       * ========================================================================
       */
      safe('copy-share', () => {
        const copyEmailBtn = document.getElementById('copy-email-btn');
        const copyTextSpan = document.getElementById('copy-text');

        if (copyEmailBtn && copyTextSpan) {
          copyEmailBtn.addEventListener('click', async () => {
            try {
              await copyTextToClipboard(EMAIL);
              copyTextSpan.textContent = 'Copied!';
              showToast(`Email copied: ${EMAIL}`);
              setTimeout(() => {
                copyTextSpan.textContent = 'Copy Email';
              }, 2400);
            } catch (err) {
              showToast(`Email: ${EMAIL}`);
            }
          });
        }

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

      /**
       * ========================================================================
       * 12. SCROLL REVEAL (IntersectionObserver; instant under reduced motion)
       * ========================================================================
       */
      safe('reveal', () => {
        const revealEls = document.querySelectorAll('.reveal');
        if (reduceMotion.matches || !('IntersectionObserver' in window)) {
          revealEls.forEach((el) => el.classList.add('is-visible'));
          return;
        }
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
        revealEls.forEach((el) => observer.observe(el));
      });

      root.setAttribute('data-ready', '');
    });
