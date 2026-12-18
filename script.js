/* script.js — page logic for hsaka25.github.io: config block (EMAIL, LINKEDIN_URL, FORM_ENDPOINT, RESUME_PATH,
   Play Store and repo links), PROJECTS and SKILLS data, and all UI modules (config, projects, skills, theme, resume,
   navigation & drawer, copy/share, contact form, typewriter, scroll reveal). Loaded with defer from index.html. */
    /**
     * ==========================================================================
     * 1. SINGLE PORTFOLIO CONFIGURATION BLOCK
     * ==========================================================================
     */
    const EMAIL = "as524610@gmail.com";
    const LINKEDIN_URL = "https://www.linkedin.com/in/akash-singh-b32bb42b8/";
    const FORM_ENDPOINT = "https://formsubmit.co/ajax/as524610@gmail.com";
    const RESUME_PATH = "assets/resume.pdf";
    const PLAY_STORE = "https://play.google.com/store/apps/details?id=com.hsakacompany.grocify";
    const PLAY_STORE_GROCIFY_URL = PLAY_STORE;

    // Project Repository URLs
    const REPO_GROCIFY = "https://github.com/HSAKA25/Grocify";
    const REPO_QUIZZAI = "https://github.com/HSAKA25/QuizzAI";
    const REPO_ADAPTIGRID = "https://github.com/HSAKA25/AdaptiGrid";
    const REPO_TASKFLOW = "https://github.com/HSAKA25/TaskFlow";
    const REPO_LOST_FOUND = "https://github.com/HSAKA25/Lost-and-Found-Portal";

    // Live app URLs
    const LOSTFOUND_LIVE_URL = "https://hsaka25.github.io/smart-college-lost-and-found-portal/";

    // E-book URLs
    const EBOOK_COA = "https://akash-cod-project.netlify.app/";
    const EBOOK_SETS = "https://stately-malasada-53a019.netlify.app/";
    const EBOOK_DEVOPS = "https://hsaka25.github.io/DevOps-E-Book/";

    const GITHUB_URL = "https://github.com/HSAKA25";
    const PORTFOLIO_URL = "https://hsaka25.github.io/";

    /**
     * ==========================================================================
     * 2. PROJECT DATA (single source of truth for the project cards)
     *    rgb: two "r, g, b" accent colours for the generated cover.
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
        status: { label: 'Published on Google Play', tone: 'accent' },
        note: 'IEEE paper in progress',
        rgb: ['16, 185, 129', '132, 204, 22'],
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
          { id: 'playstore-grocify-link', href: PLAY_STORE_GROCIFY_URL, label: 'Get it on Google Play', icon: 'play', primary: true },
          { id: 'repo-grocify-link', href: REPO_GROCIFY, label: 'View Grocify Source', icon: 'github' }
        ]
      },
      {
        key: 'quizzai',
        name: 'QuizzAI',
        monogram: 'Qz',
        featured: true,
        categories: ['android'],
        domain: 'Native Android Application',
        status: { label: 'Android App', tone: 'info' },
        rgb: ['56, 189, 248', '99, 102, 241'],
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
          { id: 'repo-quizzai-link', href: REPO_QUIZZAI, label: 'View QuizzAI Source', icon: 'github' }
        ]
      },
      {
        key: 'taskflow',
        name: 'TaskFlow',
        monogram: 'TF',
        categories: ['android'],
        domain: 'Android Application',
        status: { label: 'Mobile Productivity', tone: 'info' },
        rgb: ['45, 212, 191', '14, 165, 233'],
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
          { id: 'repo-taskflow-link', href: REPO_TASKFLOW, label: 'View TaskFlow Source', icon: 'github' }
        ]
      },
      {
        key: 'lost-found',
        name: 'Smart College Lost & Found',
        monogram: 'LF',
        categories: ['web'],
        domain: 'Full-Stack Web Development',
        status: { label: 'Campus Utility', tone: 'info' },
        rgb: ['236, 72, 153', '251, 146, 60'],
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
          { id: 'live-lostfound-link', href: LOSTFOUND_LIVE_URL, label: 'Open live app', icon: 'external', primary: true },
          { id: 'repo-lostfound-link', href: REPO_LOST_FOUND, label: 'View Lost & Found Source', icon: 'github' }
        ]
      }
    ];

    /**
     * ==========================================================================
     * 2b. SKILLS DATA (single source of truth for the Core stack, Core languages,
     *     and domain cards). No proficiency levels by design.
     *     accent: emerald | cyan | amber (domain colour)
     * ==========================================================================
     */
    const SKILLS = {
      core: ['Java', 'Android Studio', 'MVVM', 'Firebase', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'SQL'],
      languages: ['Java', 'Python', 'JavaScript (ES6+)', 'C', 'SQL'],
      domains: [
        { title: 'Android Development', accent: 'emerald', icon: 'phone', tags: ['Java', 'Android Studio', 'MVVM Architecture', 'Material Design 3', 'Firebase Auth', 'Google Play Console'] },
        { title: 'Full-Stack & Web', accent: 'cyan', icon: 'code', tags: ['React.js', 'Node.js', 'Express.js', 'RESTful APIs', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Dialogflow Webhooks'] },
        { title: 'Prompt Engineering & AI Tools', accent: 'amber', icon: 'prompt', tags: ['Prompt Engineering', 'Dialogflow', 'Conversational Chatbots', 'NumPy', 'Pandas', 'scikit-learn'] },
        { title: 'Databases & Cloud', accent: 'cyan', icon: 'database', tags: ['MongoDB', 'Cloud Firestore', 'Firebase', 'MySQL'] },
        { title: 'Tools & Platforms', accent: 'emerald', icon: 'git', tags: ['Git', 'GitHub', 'Google Colab', 'Netlify', 'GitHub Pages'] }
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

      const isPlaceholderEndpoint = (url) => {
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
          'journey-lostfound-live-link': LOSTFOUND_LIVE_URL,
          'fallback-lostfound-live-link': LOSTFOUND_LIVE_URL,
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
      const ICONS = {
        github: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
        external: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
        play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.793 12 3.61 22.186a1.97 1.97 0 01-.61-1.428V3.242c0-.555.226-1.056.609-1.428zm11.602 11.604l2.259 2.259-11.832 6.832 9.573-9.091zm0-2.836L5.638 1.491l11.832 6.832-2.259 2.259zm1.414 1.418l3.966 2.29a1.503 1.503 0 010 2.604l-3.966 2.29-2.076-2.076 2.076-2.076z"/></svg>'
      };
      const TONE_CLASS = { accent: '', info: ' info', amber: ' amber' };

      const renderProjectCard = (p, index) => {
        const cats = p.categories.map((c) => CATEGORY_LABELS[c] || c).join(' · ');
        const kpis = p.kpis.map((k) => `<li class="cover-kpi"><strong>${esc(k.value)}</strong><span>${esc(k.label)}</span></li>`).join('');
        const stack = p.stack.map((s) => `<li class="stack-badge">${esc(s)}</li>`).join('');
        const links = p.links.map((l) => `
          <a href="${esc(l.href)}" id="${esc(l.id)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${l.primary ? 'btn-primary' : 'btn-secondary'}">
            ${ICONS[l.icon] || ''}<span>${esc(l.label)}</span><span class="visually-hidden"> (opens in a new tab)</span>
          </a>`).join('');
        const photo = p.image
          ? `<img class="project-photo" src="${esc(p.image)}" alt="${esc(p.imageAlt || p.name)}" width="1200" height="675" loading="lazy" decoding="async">`
          : '';
        const delay = (index % 2) * 90;

        return `
          <article class="project-card glass lift reveal${p.featured ? ' is-featured' : ''}" id="project-${esc(p.key)}" data-categories="${esc(p.categories.join(' '))}" style="--p1: ${esc(p.rgb[0])}; --p2: ${esc(p.rgb[1])}; --d: ${delay}ms;" aria-labelledby="project-${esc(p.key)}-title">
            <div class="project-cover">
              <div class="cover-art" aria-hidden="true">
                <div class="cover-top">
                  <span class="cover-index">${String(index + 1).padStart(2, '0')}</span>
                  <span class="cover-cats">${esc(cats)}</span>
                </div>
                <span class="cover-mono">${esc(p.monogram)}</span>
                <ul class="cover-kpis">${kpis}</ul>
              </div>
              ${photo}
            </div>
            <div class="project-body">
              <div class="project-meta">
                <span class="project-domain">${esc(p.domain)}</span>
                <span class="project-pills">
                  <span class="status-pill${TONE_CLASS[p.status.tone] || ''}">${esc(p.status.label)}</span>
                  ${p.note ? `<span class="status-pill quiet">${esc(p.note)}</span>` : ''}
                </span>
              </div>
              <h3 class="project-heading" id="project-${esc(p.key)}-title">${esc(p.name)}</h3>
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
          </article>`;
      };

      const projectsList = document.getElementById('projects-list');
      let applyProjectFilter = null; // set by the projects module; used by the skill highlight

      safe('projects', () => {
        if (!projectsList) return;
        projectsList.innerHTML = PROJECTS.map(renderProjectCard).join('');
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

        // Filter chips
        const filterChips = document.querySelectorAll('.filter-chip');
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
          projectsList.querySelectorAll('.project-card').forEach((card) => {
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
      const SKILL_ICONS = {
        phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
        code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
        prompt: '<path d="M6.5 3.5h11a2.5 2.5 0 012.5 2.5v8a2.5 2.5 0 01-2.5 2.5H11l-4.5 4v-4a2.5 2.5 0 01-2.5-2.5V6a2.5 2.5 0 012.5-2.5z"/><path d="M8.5 8l2.5 2-2.5 2M13 12h3"/>',
        database: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6"/><path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"/>',
        git: '<circle cx="6" cy="5.5" r="2.25"/><circle cx="6" cy="18.5" r="2.25"/><circle cx="18" cy="8" r="2.25"/><path d="M6 7.75v8.5"/><path d="M18 10.25c0 3.75-5.5 3.25-10.4 6.6"/>'
      };
      const svgIcon = (inner) => `<svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

      // Normalised comparison key: "React.js" ≈ "React", "MVVM Architecture" ≈ "MVVM", "JavaScript (ES6+)" ≈ "JavaScript"
      const skillKey = (name) => String(name).toLowerCase().replace(/\s*\([^)]*\)/g, '').replace(/\s+architecture$/, '').replace(/\.js$/, '').trim();

      const accentFor = (name) => {
        const key = skillKey(name);
        const domain = SKILLS.domains.find((d) => d.tags.some((t) => skillKey(t) === key));
        return domain ? domain.accent : 'emerald';
      };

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
            const acc = accentFor(name);
            if (!used.length) {
              return `<li class="core-item"><span class="core-chip acc-${acc} is-static">${esc(name)}</span></li>`;
            }
            const evId = `ev-${row}-${slug(name)}`;
            return `<li class="core-item">
                <button type="button" class="core-chip acc-${acc}" data-skill="${esc(name)}" aria-pressed="false" aria-describedby="${evId}">${esc(name)}</button>
                <span class="chip-evidence" id="${evId}"><span class="ev-label">Used in:</span> ${esc(used.map((p) => p.name).join(' · '))}</span>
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
              <p class="core-hint">Select a skill to highlight the projects that use it.</p>`;
          }

          if (grid) {
            grid.innerHTML = SKILLS.domains.map((d, i) => `
              <article class="skill-card glass lift acc-${d.accent}">
                <div class="skill-head">
                  <span class="skill-icon" aria-hidden="true">${svgIcon(SKILL_ICONS[d.icon] || '')}</span>
                  <h3 class="spec-domain"><span class="spec-domain-num">${String(i + 1).padStart(2, '0')}</span> ${esc(d.title)}</h3>
                </div>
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

        // Click a skill → highlight the project cards that use it, then scroll to Projects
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
            projectsList.querySelectorAll('.project-card').forEach((card) => {
              card.classList.remove('is-skill-match');
              const pill = card.querySelector('.match-pill');
              if (pill) pill.remove();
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

          projectsList.querySelectorAll('.project-card').forEach((card) => {
            const match = ids.has(card.id);
            card.classList.toggle('is-skill-match', match);
            const old = card.querySelector('.match-pill');
            if (old) old.remove();
            if (match) {
              const pills = card.querySelector('.project-pills');
              if (pills) pills.insertAdjacentHTML('afterbegin', `<span class="match-pill">Uses ${esc(skill)}</span>`);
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
            const pressedFilter = document.querySelector('.filter-chip[aria-pressed="true"]');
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
            metaThemeColor.setAttribute('content', theme === 'light' ? '#f6f6f2' : '#070a11');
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

        applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);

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
        const header = document.getElementById('site-header');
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
          if (header) header.classList.toggle('menu-open', open);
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

        // Active section highlighting, header state & scroll progress (rAF-throttled)
        const sections = Array.from(document.querySelectorAll('main section[id]'));
        const journeyList = document.querySelector('.journey-list');
        let ticking = false;

        const updateScrollState = () => {
          ticking = false;
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          const pct = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
          if (progressBar) progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
          if (header) header.classList.toggle('is-scrolled', scrollTop > 8);

          // Journey line fill follows the reader (skipped under reduced motion)
          if (journeyList && !reduceMotion.matches) {
            const jr = journeyList.getBoundingClientRect();
            const fill = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - jr.top) / Math.max(1, jr.height)));
            journeyList.style.setProperty('--journey-progress', fill.toFixed(4));
          }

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
        contactForm.action = FORM_ENDPOINT;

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
          const honeypot = contactForm.querySelector('input[name="_honey"]');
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

          const currentAction = contactForm.getAttribute('action') || FORM_ENDPOINT;

          // While the Formspree ID is still a placeholder, fall back to a prefilled mailto:
          if (isPlaceholderEndpoint(currentAction)) {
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
            const payload = Object.fromEntries(new FormData(contactForm));
            payload._subject = `Portfolio message: ${subjectVal}`;
            payload._template = 'table';
            const response = await fetch(currentAction, {
              method: 'POST',
              body: JSON.stringify(payload),
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' }
            });
            const data = await response.json().catch(() => null);

            // FormSubmit can answer 200 and still refuse the message, so check its success flag too.
            if (response.ok && data && String(data.success) === 'true') {
              contactForm.reset();
              validators.forEach((item) => {
                if (item.input) item.input.removeAttribute('aria-invalid');
                if (item.errorEl) item.errorEl.classList.remove('visible');
              });
              setStatus('success', ['Message sent! Thank you for reaching out.']);
              showToast('Message sent!');
            } else {
              setStatus('error', [
                'Could not send your message. Please email me directly at ',
                makeLink(`mailto:${EMAIL}?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(messageVal)}`, EMAIL),
                '.'
              ]);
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
       * 12. TYPEWRITER ROLE LINE (static under reduced motion / without JS)
       * ========================================================================
       */
      safe('typewriter', () => {
        const el = document.getElementById('rotator-text');
        if (!el || reduceMotion.matches) return;
        const roles = (el.getAttribute('data-roles') || '').split('|').map((r) => r.trim()).filter(Boolean);
        if (roles.length < 2) return;

        let roleIdx = 0;
        let charIdx = roles[0].length;
        let deleting = true;

        const tick = () => {
          let delay;
          if (document.hidden) {
            delay = 800;
          } else if (deleting) {
            charIdx -= 1;
            el.textContent = roles[roleIdx].slice(0, Math.max(0, charIdx));
            delay = 32;
            if (charIdx <= 0) {
              deleting = false;
              roleIdx = (roleIdx + 1) % roles.length;
              delay = 360;
            }
          } else {
            const word = roles[roleIdx];
            charIdx += 1;
            el.textContent = word.slice(0, charIdx);
            delay = 55 + Math.random() * 45;
            if (charIdx >= word.length) {
              deleting = true;
              delay = 2100;
            }
          }
          window.setTimeout(tick, delay);
        };

        window.setTimeout(tick, 2400);
      });

      /**
       * ========================================================================
       * 13. SCROLL REVEAL (IntersectionObserver; instant under reduced motion)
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
