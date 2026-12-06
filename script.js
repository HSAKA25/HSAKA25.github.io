/* script.js — page logic for hsaka25.github.io (the portfolio-as-an-Android-phone, version 3): config block (EMAIL,
   LINKEDIN_URL, FORMSPREE_ENDPOINT, RESUME_PATH, Play Store and repo links), PROJECTS and SKILLS data, and all UI modules
   (config, projects, skills, theme, wallpaper and style, launcher, resume, copy/share, clock and battery, ripples, router with
   container-transform transitions and predictive back, lock screen, heads-up, recents, all-apps drawer, folders, two-stage
   shade, shortcut popups, home search, gestures, snackbar, contact form). Loaded with defer from index.html. */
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
     * 2. PROJECT DATA (single source of truth for the project rows)
     *    ic: icon hue (blue, teal, indigo, violet, green, rose or slate; see .hue-* in style.css) for the monogram app icon.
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
        ic: 'green',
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
        ic: 'violet',
        kpis: [
          { value: '10 Tracks', label: 'Programming Languages' },
          { value: 'Firebase', label: 'Auth + Firestore' }
        ],
        problem: 'Computer science students and aspiring developers needed a streamlined, interactive mobile application to test programming proficiency across multiple languages with intelligent tutoring.',
        built: 'Engineered a native Android application covering 10 programming languages. Implemented Firebase Authentication, Cloud Firestore real-time persistence, flashcard revision mode, and an AI conversational chatbot powered by Dialogflow, following clean MVVM architecture and Material Design 3 guidelines.',
        stack: ['Java', 'Android Studio', 'Firebase Auth', 'Cloud Firestore', 'Dialogflow', 'MVVM', 'Material 3'],
        links: [
          { id: 'repo-quizzai-link', href: REPO_QUIZZAI, label: 'View QuizzAI Source', primary: true }
        ]
      },
      {
        key: 'taskflow',
        name: 'TaskFlow',
        monogram: 'TF',
        categories: ['android'],
        domain: 'Android Application',
        status: 'Mobile Productivity',
        ic: 'teal',
        kpis: [
          { value: 'Google Auth', label: 'One-Tap Sign-In' },
          { value: 'Firestore', label: 'Real-Time Cloud Sync' }
        ],
        problem: 'Users need an unencumbered, lightweight note-taking experience with instant cloud synchronization and zero visual clutter.',
        built: 'Created a Google Keep-inspired Android notes and checklists utility in Java. Integrates Google Sign-In with Firebase Authentication, real-time Cloud Firestore synchronization, fast text searching, and flexible color-categorized tags.',
        stack: ['Java', 'Android Studio', 'Firebase Auth', 'Google Sign-In', 'Cloud Firestore', 'Material 3'],
        links: [
          { id: 'repo-taskflow-link', href: REPO_TASKFLOW, label: 'View TaskFlow Source', primary: true }
        ]
      },
      {
        key: 'lost-found',
        name: 'Smart College Lost & Found',
        monogram: 'LF',
        categories: ['web'],
        domain: 'Full-Stack Web Development',
        status: 'Campus Utility',
        ic: 'indigo',
        kpis: [
          { value: '3 States', label: 'Lost · Found · Claimed' },
          { value: 'Location', label: 'Labs, Library, Blocks' }
        ],
        problem: 'Lost articles across large college campuses (identification badges, notebooks, calculators) are scattered across informal groups, leaving recovery rates low and uncoordinated.',
        built: 'Built a centralized web portal providing structured item reporting, category filtering, campus location tagging (laboratories, auditoriums, library), and a status lifecycle for claimed belongings.',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Full-Stack'],
        links: [
          { id: 'live-lostfound-link', href: LOSTFOUND_LIVE_URL, label: 'Open live app', primary: true },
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
        { title: 'Android Development', icon: 'phone', hue: 'green', tags: ['Java', 'Android Studio', 'MVVM Architecture', 'Material Design 3', 'Firebase Auth', 'Google Play Console'] },
        { title: 'Full-Stack & Web', icon: 'globe', hue: 'blue', tags: ['React.js', 'Node.js', 'Express.js', 'RESTful APIs', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Dialogflow Webhooks'] },
        { title: 'Prompt Engineering & AI Tools', icon: 'spark', hue: 'violet', tags: ['Prompt Engineering', 'Dialogflow', 'Conversational Chatbots', 'NumPy', 'Pandas', 'scikit-learn'] },
        { title: 'Databases & Cloud', icon: 'database', hue: 'teal', tags: ['MongoDB', 'Cloud Firestore', 'Firebase', 'MySQL'] },
        { title: 'Tools & Platforms', icon: 'tools', hue: 'indigo', tags: ['Git', 'GitHub', 'Google Colab', 'Netlify', 'GitHub Pages'] }
      ],
      // Project stacks list Firebase by product name, so these entries count as "Firebase" when matching.
      aliases: { firebase: ['Firebase Auth', 'Cloud Firestore'] }
    };

    /**
     * ==========================================================================
     * 2c. OTHER WORK (shown as an app on the phone; not part of the filters)
     * ==========================================================================
     */
    const OTHER_APPS = [
      {
        key: 'adaptigrid',
        name: 'AdaptiGrid',
        monogram: 'AG',
        ic: 'slate',
        domain: 'Hackathon prototype',
        tags: ['Hackathon prototype', 'Python'],
        links: [
          { id: 'repo-adaptigrid-detail-link', href: REPO_ADAPTIGRID, label: 'Repository', primary: true }
        ]
      }
    ];

    /**
     * ==========================================================================
     * 2d. SYSTEM APPS AND NOTIFICATIONS
     *     Notifications repeat REAL facts from this page only (nothing invented, no timestamps).
     * ==========================================================================
     */
    const SYSTEM_APPS = {
      skills: { name: 'Skills', icon: 'skills', hue: 'blue' },
      projects: { name: 'Projects', icon: 'projects', hue: 'indigo' },
      journey: { name: 'Journey', icon: 'journey', hue: 'green' },
      certificates: { name: 'Certificates', icon: 'cert', hue: 'teal' },
      books: { name: 'Books', icon: 'books', hue: 'violet' },
      resume: { name: 'Resume', icon: 'resume', hue: 'slate' },
      contact: { name: 'Contact', icon: 'contact', hue: 'rose' },
      about: { name: 'About phone', icon: 'phone', hue: 'slate' }
    };

    const NOTIFS = [
      { id: 'play', app: 'Grocify', text: 'Published on Google Play', route: 'projects/grocify', mono: 'Gr', hue: 'green', sb: 'play' },
      { id: 'ieee', app: 'Research', text: 'IEEE-format paper on Grocify is in progress', route: 'projects/grocify', icon: 'books', hue: 'violet', sb: 'books' },
      { id: 'mca', app: 'Education', text: 'Currently studying MCA at CHRIST (Deemed to be University)', route: 'journey', icon: 'journey', hue: 'green', sb: 'journey' }
    ];

    /**
     * ==========================================================================
     * 2e. FOLDERS (Home): the certificates and e-books, grouped like Android folders.
     *     Items repeat the issuers / titles that already exist on the Certificates and Books screens.
     * ==========================================================================
     */
    const FOLDERS = {
      certs: {
        title: 'Certificates', route: 'certificates', hue: 'teal',
        items: [
          { label: 'NIELIT', mono: 'NI', hue: 'teal' },
          { label: 'IBM', mono: 'IB', hue: 'indigo' },
          { label: 'Infosys', mono: 'IS', hue: 'blue' },
          { label: 'freeCodeCamp', mono: 'FC', hue: 'green' },
          { label: 'L&T EduTech', mono: 'LT', hue: 'violet' }
        ]
      },
      books: {
        title: 'E-books', route: 'books', hue: 'violet',
        items: [
          { label: 'Computer Organization', mono: 'COA', hue: 'blue' },
          { label: 'Sets', mono: 'SET', hue: 'violet' },
          { label: 'DevOps', mono: 'DEV', hue: 'teal' }
        ]
      }
    };

    // Wallpaper & style (Material You): the CSS defines each palette for light and dark
    const PALETTES = { blue: 'Blue', teal: 'Teal', violet: 'Violet', rose: 'Rose' };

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
      const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[ch]));

      const svg = (name, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

      // Short haptic tick where the device supports it
      const haptic = () => {
        try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {}
      };

      // The browser bar colour follows the page background of the current theme and wallpaper
      const syncMetaColor = () => {
        const meta = $('meta-theme-color');
        if (!meta) return;
        const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
        if (bg) meta.setAttribute('content', bg);
      };

      // One place that knows how every app looks (Home, drawer, search, recents, notifications, folders)
      const projectByKey = {};
      PROJECTS.concat(OTHER_APPS).forEach((p) => { projectByKey[p.key] = p; });
      const appMeta = (route) => {
        const [a, b] = String(route).split('/');
        if (a === 'projects' && b && projectByKey[b]) {
          const p = projectByKey[b];
          return { name: p.name, label: p.key === 'lost-found' ? 'Lost & Found' : p.name, mono: p.monogram, hue: p.ic, key: p.key, route: `projects/${p.key}` };
        }
        const sa = SYSTEM_APPS[a];
        if (sa && !b) return { name: sa.name, label: sa.name, icon: sa.icon, hue: sa.hue, route: a };
        return null;
      };
      const iconHtml = (m, cls = '') => (m.icon
        ? `<span class="app-icon hue-${esc(m.hue)} ${cls}" aria-hidden="true">${svg(m.icon)}</span>`
        : `<span class="app-icon hue-${esc(m.hue)} ${cls}" aria-hidden="true"><span class="app-mono">${esc(m.mono)}</span></span>`);

      // Snackbar (live region: text is set synchronously, cleared again when it hides)
      const snackEl = $('snackbar');
      const snackMsgEl = $('snackbar-message');
      let snackTimer = null;

      const hideToast = () => {
        if (snackTimer) clearTimeout(snackTimer);
        snackTimer = null;
        if (!snackEl || !snackMsgEl) return;
        snackEl.classList.remove('show');
        snackMsgEl.textContent = '';
      };

      const showToast = (message) => {
        if (!snackEl || !snackMsgEl) return;
        if (snackTimer) clearTimeout(snackTimer);
        // Same message twice in a row still needs a text change so assistive tech announces it again
        snackMsgEl.textContent = snackMsgEl.textContent === message ? `${message} ` : message;
        snackEl.classList.add('show');
        snackTimer = setTimeout(hideToast, 4200);
      };

      const dismissBtn = $('snackbar-dismiss');
      if (dismissBtn) dismissBtn.addEventListener('click', hideToast);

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
          'journey-lostfound-live-link': LOSTFOUND_LIVE_URL,
          'fallback-lostfound-live-link': LOSTFOUND_LIVE_URL,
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
       * 5. PROJECTS: LIST ROWS, PLAY STORE-STYLE DETAIL SCREENS, FILTER
       * ========================================================================
       */
      const CATEGORY_LABELS = { all: 'all', android: 'Android', web: 'Web' };

      const projectsList = $('projects-list');
      const screensEl = $('screens');
      let applyProjectFilter = null; // set by the projects module; used by the skill highlight

      const renderProjectRow = (p) => {
        const cats = p.categories.map((c) => CATEGORY_LABELS[c] || c).join(' · ');
        return `
          <article class="project-row${p.featured ? ' is-featured' : ''}" id="project-${esc(p.key)}" data-categories="${esc(p.categories.join(' '))}" aria-labelledby="project-${esc(p.key)}-row-title">
            <span class="app-icon hue-${esc(p.ic)}" aria-hidden="true"><span class="app-mono">${esc(p.monogram)}</span></span>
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
            ${svg('right', 'ico project-chevron')}
          </article>`;
      };

      const renderDetail = (p) => {
        const isListed = Array.isArray(p.categories);
        const tags = isListed
          ? [...p.categories.map((c) => CATEGORY_LABELS[c] || c), p.status, p.note].filter(Boolean)
          : p.tags;
        const stats = isListed
          ? [...p.kpis.slice(0, 2), { value: p.categories.map((c) => CATEGORY_LABELS[c] || c).join(' · '), label: 'Platform' }]
          : [{ value: 'Python', label: 'Language' }, { value: 'Prototype', label: 'Hackathon' }, { value: 'GitHub', label: 'Source code' }];
        const k = esc(p.key);
        const actions = p.links.map((l) => `
          <a href="${esc(l.href)}" id="${esc(l.id)}" target="_blank" rel="noopener noreferrer" class="btn btn-wide ${l.primary ? 'btn-primary' : 'btn-soft'}">${esc(l.label)}<span class="visually-hidden"> (opens in a new tab)</span><span aria-hidden="true"> &nearr;</span></a>`).join('');
        const about = isListed
          ? `<details class="expand-card" open>
               <summary class="expand-sum"><span>What I built</span>${svg('down', 'ico expand-chevron')}</summary>
               <p class="expand-body">${esc(p.built)}</p>
             </details>
             <details class="expand-card">
               <summary class="expand-sum"><span>Problem</span>${svg('down', 'ico expand-chevron')}</summary>
               <p class="expand-body">${esc(p.problem)}</p>
             </details>`
          : `<details class="expand-card" open>
               <summary class="expand-sum"><span>Overview</span>${svg('down', 'ico expand-chevron')}</summary>
               <p class="expand-body">${esc(p.domain)}. Built with ${esc(p.tags[p.tags.length - 1])}.</p>
             </details>`;
        const stackTags = isListed ? p.stack : p.tags;
        const linkRows = p.links.map((l) => `
          <li><a class="link-row" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer"><span class="link-ico" aria-hidden="true">${svg('link')}</span><span class="link-text">${esc(l.label)}<span class="visually-hidden"> (opens in a new tab)</span></span>${svg('right', 'ico link-arrow')}</a></li>`).join('');
        const tab = (id, label, selected) => `<button type="button" role="tab" class="seg-tab" id="app-${k}-tab-${id}" aria-selected="${selected}" aria-controls="app-${k}-panel-${id}" tabindex="${selected ? '0' : '-1'}">${label}</button>`;
        return `
          <section class="screen screen-detail hue-${esc(p.ic)}" id="app-${k}" data-route="projects/${k}" data-title="${esc(p.name)}" aria-labelledby="app-${k}-title">
            <header class="appbar">
              <button type="button" class="appbar-back" data-action="back" aria-label="Back">${svg('back')}</button>
              <span class="appbar-title" aria-hidden="true">${esc(p.name)}</span>
            </header>
            <div class="screen-body">
              <div class="store-hero">
                <span class="app-icon xl hue-${esc(p.ic)}" aria-hidden="true"><span class="app-mono">${esc(p.monogram)}</span></span>
                <div class="store-id">
                  <h2 class="large-title store-title" id="app-${k}-title" tabindex="-1">${esc(p.name)}</h2>
                  <p class="store-dev">Akash Singh</p>
                  <p class="store-domain">${esc(p.domain)}</p>
                </div>
              </div>
              <span class="title-sentinel" aria-hidden="true"></span>
              <ul class="store-stats" role="list">${stats.map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`).join('')}</ul>
              <div class="store-actions">${actions}</div>
              <div class="seg-tabs" role="tablist" aria-label="${esc(p.name)} details">
                ${tab('about', 'About', true)}${tab('stack', 'Stack', false)}${tab('links', 'Links', false)}
              </div>
              <div class="seg-panel" role="tabpanel" id="app-${k}-panel-about" aria-labelledby="app-${k}-tab-about">
                <ul class="tag-row" role="list" aria-label="${esc(p.name)} tags">${tags.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
                ${about}
              </div>
              <div class="seg-panel" role="tabpanel" id="app-${k}-panel-stack" aria-labelledby="app-${k}-tab-stack" hidden>
                <ul class="tag-row" role="list" aria-label="${esc(p.name)} tech stack">${stackTags.map((s) => `<li class="tag">${esc(s)}</li>`).join('')}</ul>
              </div>
              <div class="seg-panel" role="tabpanel" id="app-${k}-panel-links" aria-labelledby="app-${k}-tab-links" hidden>
                <ul class="link-list pref-card" role="list">${linkRows}</ul>
              </div>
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

          // Segmented tabs (About / Stack / Links)
          const selectTab = (tabEl, focus) => {
            const list = tabEl.closest('[role="tablist"]');
            if (!list) return;
            list.querySelectorAll('[role="tab"]').forEach((t) => {
              const on = t === tabEl;
              t.setAttribute('aria-selected', on ? 'true' : 'false');
              t.tabIndex = on ? 0 : -1;
              const panel = $(t.getAttribute('aria-controls'));
              if (panel) panel.hidden = !on;
            });
            if (focus) tabEl.focus();
          };
          screensEl.addEventListener('click', (e) => {
            const t = e.target instanceof Element ? e.target.closest('.seg-tab') : null;
            if (t) selectTab(t, false);
          });
          screensEl.addEventListener('keydown', (e) => {
            const t = e.target instanceof Element ? e.target.closest('.seg-tab') : null;
            if (!t || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
            const tabs = Array.from(t.closest('[role="tablist"]').querySelectorAll('[role="tab"]'));
            let i = tabs.indexOf(t);
            if (e.key === 'ArrowRight') i = (i + 1) % tabs.length;
            else if (e.key === 'ArrowLeft') i = (i - 1 + tabs.length) % tabs.length;
            else if (e.key === 'Home') i = 0;
            else i = tabs.length - 1;
            e.preventDefault();
            selectTab(tabs[i], true);
          });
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
       * 5a. LAUNCHER: Home favourites (apps + two folders) and the alphabetical All apps drawer
       * ========================================================================
       */
      const launcher = { renderDrawer: () => {}, reapply: () => {} };
      const HOME_ORDER = ['projects/grocify', 'projects/quizzai', 'projects/taskflow', 'projects/lost-found', 'projects/adaptigrid', 'folder:certs', 'folder:books', 'journey'];

      const appHtml = (route, i) => {
        const m = appMeta(route);
        if (!m) return '';
        const label = m.key === 'lost-found' ? '<span class="visually-hidden">Smart College </span>Lost &amp; Found' : esc(m.label);
        const badge = m.key ? '<span class="app-badge" hidden></span>' : '';
        const sr = m.key ? '<span class="visually-hidden app-badge-sr"></span>' : '';
        return `<a href="#/${esc(route)}" class="app" data-route="${esc(route)}"${m.key ? ` data-app="${esc(m.key)}"` : ''} style="--i:${i}"><span class="app-ico">${iconHtml(m)}${badge}</span><span class="app-label">${label}</span>${sr}</a>`;
      };

      const folderHtml = (id, i) => {
        const f = FOLDERS[id];
        const minis = f.items.slice(0, 4).map((it) => `<i class="hue-${esc(it.hue)}">${esc(it.mono.slice(0, 3))}</i>`).join('');
        return `<button type="button" class="app folder-app" data-folder="${esc(id)}" aria-haspopup="dialog" aria-expanded="false" style="--i:${i}"><span class="app-ico"><span class="folder-ico" aria-hidden="true">${minis}</span></span><span class="app-label">${esc(f.title)}<span class="visually-hidden"> folder</span></span></button>`;
      };

      safe('launcher', () => {
        const grid = $('home-grid');
        const drawerList = $('drawer-list');
        const drawerEmpty = $('drawer-empty');
        const drawerStatus = $('drawer-status');
        if (grid) {
          grid.innerHTML = HOME_ORDER.map((id, i) => `<li>${id.startsWith('folder:') ? folderHtml(id.slice(7), i) : appHtml(id, i)}</li>`).join('');
        }
        if (!drawerList) return;
        const everyRoute = PROJECTS.concat(OTHER_APPS).map((p) => `projects/${p.key}`).concat(Object.keys(SYSTEM_APPS));
        launcher.renderDrawer = (query) => {
          const q = String(query || '').trim().toLowerCase();
          const list = everyRoute
            .map((r) => appMeta(r))
            .filter((m) => m && (!q || m.name.toLowerCase().includes(q) || m.label.toLowerCase().includes(q)))
            .sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }));
          const groups = {};
          list.forEach((m) => { const L = m.label.charAt(0).toUpperCase(); (groups[L] = groups[L] || []).push(m); });
          drawerList.innerHTML = Object.keys(groups).map((L) => `
            <h3 class="drawer-letter">${esc(L)}</h3>
            <ul class="app-grid" role="list" aria-label="Apps starting with ${esc(L)}">${groups[L].map((m, i) => `<li>${appHtml(m.route, i)}</li>`).join('')}</ul>`).join('');
          if (drawerEmpty) drawerEmpty.hidden = list.length > 0;
          if (drawerStatus) drawerStatus.textContent = q ? `${list.length} app${list.length === 1 ? '' : 's'}` : '';
          launcher.reapply();
        };
        launcher.renderDrawer('');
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
              <h3 class="section-label" id="core-stack-label">Core stack</h3>
              <div class="pref-card">
                <ul class="core-chips" role="list" aria-labelledby="core-stack-label">${SKILLS.core.map((s) => renderChip(s, 'stack')).join('')}</ul>
              </div>
              <h3 class="section-label" id="core-lang-label">Core languages</h3>
              <div class="pref-card">
                <ul class="core-chips" role="list" aria-labelledby="core-lang-label">${SKILLS.languages.map((s) => renderChip(s, 'lang')).join('')}</ul>
              </div>
              <p class="core-hint" id="core-hint">${HINT}</p>`;
          }

          if (grid) {
            grid.innerHTML = `<h3 class="section-label">Domains</h3>` + SKILLS.domains.map((d) => `
              <article class="skill-group pref-card">
                <header class="skill-head">
                  <span class="skill-ico hue-${esc(d.hue)}" aria-hidden="true">${svg(d.icon)}</span>
                  <h3 class="spec-domain">${esc(d.title)}</h3>
                  <span class="skill-count">${d.tags.length}<span class="visually-hidden"> skills</span></span>
                </header>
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

        // Select a skill → highlight the project rows + app icons that use it
        const matchBars = Array.from(document.querySelectorAll('.action-bar'));
        const matchLive = $('skill-match-live');
        const appIcons = () => Array.from(document.querySelectorAll('.app[data-app]'));
        let activeSkill = null;

        const setChipState = (skill) => {
          document.querySelectorAll('button.core-chip').forEach((b) => {
            b.setAttribute('aria-pressed', skill && b.dataset.skill === skill ? 'true' : 'false');
          });
        };

        const setBadge = (appEl, count, skill, pulse = true) => {
          const badge = appEl.querySelector('.app-badge');
          const sr = appEl.querySelector('.app-badge-sr');
          if (!badge) return;
          badge.classList.remove('is-pulse');
          if (count > 0) {
            badge.textContent = String(count);
            badge.setAttribute('aria-hidden', 'true');
            badge.hidden = false;
            if (pulse && !reduceMotion.matches) {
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
          appIcons().forEach((a) => setBadge(a, 0, ''));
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
          appIcons().forEach((a) => {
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

        // Icons re-rendered later (All apps search) get their count badges back
        launcher.reapply = () => {
          if (!activeSkill) return;
          const used = projectsUsing(activeSkill);
          const keys = new Set(used.map((p) => p.key));
          appIcons().forEach((a) => {
            const key = a.getAttribute('data-app');
            if (key === 'projects') setBadge(a, used.length, activeSkill, false);
            else setBadge(a, keys.has(key) ? 1 : 0, activeSkill, false);
          });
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
        const switches = Array.from(document.querySelectorAll('[data-theme-switch]'));
        const themeState = $('theme-state');

        const applyTheme = (theme, persist = true) => {
          root.setAttribute('data-theme', theme);
          syncMetaColor();
          switches.forEach((b) => b.setAttribute('aria-checked', theme === 'dark' ? 'true' : 'false'));
          if (themeState) themeState.textContent = theme === 'dark' ? 'On' : 'Off';
          if (persist) {
            try {
              localStorage.setItem('akash_portfolio_theme', theme);
            } catch (e) {}
          }
        };

        applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

        switches.forEach((btn) => {
          btn.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            applyTheme(next, true);
            haptic();
            showToast(`Switched to ${next} theme`);
          });
        });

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
       * 7. WALLPAPER & STYLE (Material You): four wallpapers re-theme the whole phone through CSS variables;
       *    "themed icons" swaps the coloured app icons for the wallpaper's own tonal pair. Both persist in localStorage.
       * ========================================================================
       */
      const styleApi = { current: () => 'blue', themed: () => false, set: () => {}, setThemed: () => {} };
      safe('style', () => {
        const radios = Array.from(document.querySelectorAll('input[name="palette"]'));
        const themedBox = $('themed-toggle');
        const stateEl = $('qs-style-state');
        const current = () => (PALETTES[root.getAttribute('data-palette')] ? root.getAttribute('data-palette') : 'blue');
        const isThemed = () => root.getAttribute('data-themed') === '1';

        const reflect = () => {
          radios.forEach((r) => { r.checked = r.value === current(); });
          if (themedBox) themedBox.checked = isThemed();
          if (stateEl) stateEl.textContent = PALETTES[current()] + (isThemed() ? ' · themed icons' : '');
          syncMetaColor();
        };

        // The 300ms colour change is a cross-fade of the whole phone (opacity only), instant when motion is reduced
        const fade = (fn) => {
          if (reduceMotion.matches || typeof document.startViewTransition !== 'function' || root.dataset.nav) { fn(); return; }
          root.dataset.nav = 'style';
          root.classList.add('vt-run');
          const done = () => { if (root.dataset.nav === 'style') { delete root.dataset.nav; root.classList.remove('vt-run'); } };
          let vt = null;
          try { vt = document.startViewTransition(fn); } catch (e) { fn(); done(); return; }
          const quiet = () => {};
          vt.ready.catch(quiet);
          vt.updateCallbackDone.catch(quiet);
          vt.finished.then(done, done);
        };

        const setPalette = (name, announce) => {
          if (!PALETTES[name] || name === current()) { reflect(); return; }
          fade(() => {
            root.setAttribute('data-palette', name);
            try { localStorage.setItem('akash_portfolio_palette', name); } catch (e) {}
            reflect();
          });
          haptic();
          if (announce) showToast(`${PALETTES[name]} wallpaper applied`);
        };

        const setThemed = (on, announce) => {
          fade(() => {
            if (on) root.setAttribute('data-themed', '1'); else root.removeAttribute('data-themed');
            try { localStorage.setItem('akash_portfolio_themed', on ? '1' : '0'); } catch (e) {}
            reflect();
          });
          haptic();
          if (announce) showToast(on ? 'Themed icons on' : 'Themed icons off');
        };

        radios.forEach((r) => r.addEventListener('change', () => { if (r.checked) setPalette(r.value, true); }));
        if (themedBox) themedBox.addEventListener('change', () => setThemed(themedBox.checked, true));
        styleApi.current = current;
        styleApi.themed = isThemed;
        styleApi.set = setPalette;
        styleApi.setThemed = setThemed;
        reflect();
      });

      // Shortcut-popup actions that are not links (filled in by the modules below)
      const actions = { resume: () => {}, copyEmail: () => {} };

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
        actions.resume = () => handleResumeClick({ preventDefault() {} });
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

        actions.copyEmail = async () => {
          try {
            await copyTextToClipboard(EMAIL);
            showToast(`Email copied: ${EMAIL}`);
          } catch (err) {
            showToast(`Email: ${EMAIL}`);
          }
        };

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
       * 11. DEVICE CLOCK, DATE AND BATTERY (all from the visitor's own device)
       * ========================================================================
       */
      safe('clock', () => {
        const clocks = document.querySelectorAll('[data-clock]');
        const dates = document.querySelectorAll('[data-date]');
        const fmt = (d, opts, fallback) => {
          try {
            return d.toLocaleDateString(undefined, opts);
          } catch (e) {
            return fallback;
          }
        };
        const tick = () => {
          const d = new Date();
          const hhmm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
          clocks.forEach((el) => { el.textContent = hhmm; });
          const long = fmt(d, { weekday: 'long', day: 'numeric', month: 'long' }, d.toDateString());
          dates.forEach((el) => { el.textContent = long; });
          setTimeout(tick, 60000 - (Date.now() % 60000) + 40);
        };
        tick();
      });

      safe('battery', () => {
        const fills = document.querySelectorAll('[data-battery-fill]');
        const texts = document.querySelectorAll('[data-battery-text]');
        const set = (level) => {
          const pct = Math.max(0, Math.min(1, Number(level)));
          fills.forEach((f) => f.setAttribute('width', String(Math.max(1.6, 16 * pct).toFixed(1))));
          texts.forEach((t) => { t.textContent = `${Math.round(pct * 100)}%`; });
        };
        set(0.8); // fallback when the Battery Status API is unavailable
        if (typeof navigator.getBattery === 'function') {
          navigator.getBattery().then((b) => {
            set(b.level);
            b.addEventListener('levelchange', () => set(b.level));
          }).catch(() => {});
        }
      });

      // Below 900px the slim left column is hidden, so the name in the Home clock widget becomes the page's level-1 heading
      safe('heading', () => {
        const name = $('home-name');
        if (!name) return;
        const narrow = mq('(max-width: 899.98px)');
        const sync = () => {
          if (narrow.matches) { name.setAttribute('role', 'heading'); name.setAttribute('aria-level', '1'); }
          else { name.removeAttribute('role'); name.removeAttribute('aria-level'); }
        };
        sync();
        if (narrow.addEventListener) narrow.addEventListener('change', sync);
      });

      /**
       * ========================================================================
       * 12. MATERIAL RIPPLES (transform + opacity only, clipped to the host)
       * ========================================================================
       */
      safe('ripples', () => {
        const SEL = '.btn, .chip-link, .core-chip:not(.is-static), .filter-tab, .project-row, .result, .appbar-back, .icon-btn, .chip-btn, .qs-dot, .qs-tile, .noti-main, .noti-x, .snackbar-x, .search-clear, .sb-btn, .recent-open, .recent-x, .seg-tab, .menu-item, .link-row, .expand-sum, .app, .headsup-main, .headsup-link, .page-dot, .widget-link';
        document.addEventListener('pointerdown', (e) => {
          if (reduceMotion.matches || (e.pointerType === 'mouse' && e.button !== 0)) return;
          const t = e.target instanceof Element ? e.target.closest(SEL) : null;
          if (!t || t.disabled || t.getAttribute('aria-disabled') === 'true') return;
          const host = t.classList.contains('app') ? t.querySelector('.app-icon, .folder-ico') : t;
          if (!host) return;
          const r = host.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const size = Math.round(Math.max(r.width, r.height) * 2);
          const span = document.createElement('span');
          span.className = 'ripple';
          span.setAttribute('aria-hidden', 'true');
          span.style.width = `${size}px`;
          span.style.height = `${size}px`;
          span.style.left = `${Math.round(e.clientX - r.left - size / 2)}px`;
          span.style.top = `${Math.round(e.clientY - r.top - size / 2)}px`;
          host.appendChild(span);
          const remove = () => span.remove();
          span.addEventListener('animationend', remove, { once: true });
          setTimeout(remove, 900);
        }, { passive: true });
      });

      /**
       * ========================================================================
       * 13. THE PHONE: ROUTER, TRANSITIONS, OVERLAYS (lock, shade, drawer, recents,
       *     shortcut popups), SEARCH AND GESTURES
       * ========================================================================
       */
      const phone = { go: () => {}, back: () => {}, home: () => {}, current: 'home' };

      safe('phone', () => {
        const phoneEl = $('phone');
        const phoneScreen = $('phone-screen');
        const statusbar = $('statusbar');
        const middle = $('middle');
        const gesturebar = $('gesturebar');
        const pill = $('nav-pill');
        const announcer = $('route-announcer');
        const homeBody = $('home-body');
        const homePager = $('home-pager');
        const homeFoot = $('home-foot');
        const dock = $('dock');
        const openDrawerBtn = $('open-drawer');
        const drawer = $('drawer');
        const drawerClose = $('drawer-close');
        const drawerSearch = $('drawer-search');
        const drawerSearchForm = $('drawer-search-form');
        const drawerList = $('drawer-list');
        const recentsEl = $('recents');
        const recentsList = $('recents-list');
        const recentsEmpty = $('recents-empty');
        const recentsClear = $('recents-clear');
        const shade = $('shade');
        const scrim = $('shade-scrim');
        const shadeToggle = $('shade-toggle');
        const shadeExpand = $('shade-expand');
        const folderPop = $('folder-pop');
        const folderScrim = $('folder-scrim');
        const folderGrid = $('folder-grid');
        const folderTitle = $('folder-title');
        const sheet = $('style-sheet');
        const sheetScrim = $('sheet-scrim');
        const sheetDrag = $('sheet-drag');
        const headsup = $('headsup');
        const sbNotifs = $('sb-notifs');
        const lockEl = $('lock');
        const menu = $('shortcut-menu');
        if (!screensEl || !phoneScreen || !middle) return;

        const BASE_TITLE = 'Akash Singh | Android & Full-Stack (MERN) Developer';
        const ALIASES = { hero: 'home', certifications: 'certificates', ebooks: 'books', 'e-books': 'books' };
        const screens = {};
        screensEl.querySelectorAll('.screen').forEach((el) => { screens[el.dataset.route || el.id] = el; });

        const isVisible = (el) => Boolean(el) && el.getClientRects().length > 0;
        const now = () => (window.performance ? performance.now() : Date.now());

        // ---------- overlay bookkeeping ----------
        let overlay = null; // 'shade' | 'drawer' | 'recents' | 'folder' | 'sheet' | null
        let overlayOpener = null;
        let current = null;
        let menuTrigger = null;
        let folderTrigger = null;
        const timers = new WeakMap();

        const showEl = (el) => {
          clearTimeout(timers.get(el));
          el.hidden = false;
          void el.offsetWidth; // start the entrance transition from the hidden state
          el.classList.add('is-open');
        };
        const hideEl = (el, immediate) => {
          el.classList.remove('is-open');
          clearTimeout(timers.get(el));
          if (immediate || reduceMotion.matches) el.hidden = true;
          else timers.set(el, setTimeout(() => { el.hidden = true; }, 300));
        };

        const isLocked = () => root.classList.contains('locked');

        const syncInert = () => {
          const lock = isLocked();
          statusbar.inert = lock;
          middle.inert = lock;
          gesturebar.inert = lock;
          screensEl.inert = overlay === 'shade' || overlay === 'recents' || overlay === 'sheet';
          const homeBlocked = overlay === 'drawer' || overlay === 'folder';
          if (homeBody) homeBody.inert = homeBlocked;
          if (dock) dock.inert = homeBlocked;
          if (drawer) drawer.inert = overlay !== 'drawer';
          if (recentsEl) recentsEl.inert = overlay !== 'recents';
          if (shade) shade.inert = overlay !== 'shade';
          if (folderPop) folderPop.inert = overlay !== 'folder';
          if (sheet) sheet.inert = overlay !== 'sheet';
          phoneScreen.classList.toggle('shade-open', overlay === 'shade');
          phoneScreen.classList.toggle('sheet-open', overlay === 'sheet');
          if (shadeToggle) shadeToggle.setAttribute('aria-expanded', overlay === 'shade' ? 'true' : 'false');
          if (openDrawerBtn) openDrawerBtn.setAttribute('aria-expanded', overlay === 'drawer' ? 'true' : 'false');
        };

        const closeMenu = (restoreFocus) => {
          if (!menu || menu.hidden) return;
          menu.hidden = true;
          const trig = menuTrigger;
          menuTrigger = null;
          if (restoreFocus && trig && isVisible(trig)) trig.focus({ preventScroll: true });
        };

        const closeOverlays = (restoreFocus, immediate) => {
          closeMenu(false);
          if (!overlay) return;
          const was = overlay;
          const opener = overlayOpener;
          overlay = null;
          overlayOpener = null;
          if (was === 'shade') { hideEl(shade, immediate); hideEl(scrim, immediate); }
          if (was === 'drawer') {
            hideEl(drawer, immediate);
            if (drawerSearch && drawerSearch.value) { drawerSearch.value = ''; launcher.renderDrawer(''); }
          }
          if (was === 'recents') hideEl(recentsEl, immediate);
          if (was === 'folder') {
            hideEl(folderPop, immediate);
            hideEl(folderScrim, immediate);
            if (folderTrigger) folderTrigger.setAttribute('aria-expanded', 'false');
          }
          if (was === 'sheet') { hideEl(sheet, immediate); hideEl(sheetScrim, immediate); }
          syncInert();
          if (restoreFocus) {
            if (opener && isVisible(opener)) opener.focus({ preventScroll: true });
            else if (was === 'sheet' && shadeToggle) shadeToggle.focus({ preventScroll: true });
          }
        };

        const setStage = (n) => {
          if (!shade) return;
          shade.dataset.stage = String(n);
          if (shadeExpand) {
            shadeExpand.setAttribute('aria-expanded', n === 2 ? 'true' : 'false');
            shadeExpand.setAttribute('aria-label', n === 2 ? 'Show fewer quick settings' : 'Show more quick settings');
          }
        };

        const openShade = (opener, stage) => {
          if (isLocked() || !shade) return;
          if (overlay === 'shade') { if (stage) setStage(stage); return; }
          closeOverlays(false, true);
          hideHeadsup(false); // pulling the shade down replaces the heads-up banner
          overlay = 'shade';
          overlayOpener = opener || shadeToggle;
          setStage(stage || 1);
          showEl(shade);
          showEl(scrim);
          syncInert();
          const first = shade.querySelector('button:not([hidden]), a[href]');
          if (first) first.focus({ preventScroll: true });
        };

        const openDrawer = (opener) => {
          if (isLocked() || !drawer || current !== 'home' || overlay === 'drawer') return;
          closeOverlays(false, true);
          overlay = 'drawer';
          overlayOpener = opener || openDrawerBtn;
          launcher.renderDrawer('');
          showEl(drawer);
          syncInert();
          if (drawerSearch) drawerSearch.focus({ preventScroll: true });
        };

        const openFolder = (btn) => {
          const f = FOLDERS[btn.getAttribute('data-folder')];
          if (isLocked() || !f || !folderPop || current !== 'home') return;
          closeOverlays(false, true);
          overlay = 'folder';
          overlayOpener = btn;
          folderTrigger = btn;
          btn.setAttribute('aria-expanded', 'true');
          if (folderTitle) folderTitle.textContent = f.title;
          folderGrid.innerHTML = f.items.map((it) => `<li><a href="#/${esc(f.route)}" class="app" data-route="${esc(f.route)}"><span class="app-ico"><span class="app-icon hue-${esc(it.hue)}" aria-hidden="true"><span class="app-mono">${esc(it.mono.slice(0, 3))}</span></span></span><span class="app-label">${esc(it.label)}</span></a></li>`).join('');
          // grow from the folder icon
          const s = phoneScreen.getBoundingClientRect();
          const r = (btn.querySelector('.folder-ico') || btn).getBoundingClientRect();
          folderPop.hidden = false;
          const popTop = (s.height - folderPop.offsetHeight) / 2;
          folderPop.style.setProperty('--fox', `${Math.round(r.left + r.width / 2 - s.left - 18)}px`);
          folderPop.style.setProperty('--foy', `${Math.round(r.top + r.height / 2 - s.top - popTop)}px`);
          showEl(folderPop);
          showEl(folderScrim);
          syncInert();
          const first = folderGrid.querySelector('a');
          if (first) first.focus({ preventScroll: true });
        };

        const openSheet = (opener) => {
          if (isLocked() || !sheet) return;
          if (overlay === 'sheet') return;
          closeOverlays(false, true);
          overlay = 'sheet';
          overlayOpener = opener || null;
          showEl(sheet);
          showEl(sheetScrim);
          syncInert();
          phoneScreen.style.setProperty('--sheet-h', `${sheet.offsetHeight}px`);
          const checked = sheet.querySelector('input[name="palette"]:checked') || sheet.querySelector('input');
          if (checked) checked.focus({ preventScroll: true });
        };

        // ---------- recents (apps opened this session) ----------
        let recent = [];
        try {
          const saved = JSON.parse(sessionStorage.getItem('akash_portfolio_recents') || '[]');
          if (Array.isArray(saved)) recent = saved.filter((r) => typeof r === 'string' && appMeta(r)).slice(0, 6);
        } catch (e) {}
        const saveRecent = () => {
          try { sessionStorage.setItem('akash_portfolio_recents', JSON.stringify(recent)); } catch (e) {}
        };
        const track = (route) => {
          if (!route || route === 'home' || !appMeta(route)) return;
          recent = [route, ...recent.filter((r) => r !== route)].slice(0, 6);
          saveRecent();
        };

        const renderRecents = () => {
          if (!recentsList) return;
          recentsList.innerHTML = recent.map((route) => {
            const m = appMeta(route);
            if (!m) return '';
            return `<li class="recent-card hue-${esc(m.hue)}" data-route="${esc(route)}">
                <div class="recent-head">${iconHtml(m, 'sm')}<span class="recent-name">${esc(m.name)}</span><button type="button" class="recent-x" data-recent-x="${esc(route)}" aria-label="Dismiss ${esc(m.name)}">${svg('close')}</button></div>
                <button type="button" class="recent-open" data-recent-open="${esc(route)}" aria-label="Open ${esc(m.name)}"><span class="recent-hero">${iconHtml(m, 'xl')}</span><span class="recent-lines" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>
              </li>`;
          }).join('');
          if (recentsEmpty) recentsEmpty.hidden = recent.length > 0;
          if (recentsClear) recentsClear.hidden = recent.length === 0;
        };

        const openRecents = (opener) => {
          if (isLocked() || !recentsEl || overlay === 'recents') return;
          closeOverlays(false, true);
          overlay = 'recents';
          overlayOpener = opener || pill;
          renderRecents();
          showEl(recentsEl);
          syncInert();
          const first = recentsList.querySelector('.recent-open') || recentsClear;
          if (first && !first.hidden) first.focus({ preventScroll: true });
        };

        // ---------- router + container-transform transitions ----------
        const parentOf = (route) => (route.startsWith('projects/') ? 'projects' : 'home');
        const parseRoute = (hash) => {
          const clean = String(hash || '').replace(/^#\/?/, '').replace(/\/+$/, '');
          if (!clean) return 'home';
          const parts = clean.split('/');
          const first = ALIASES[parts[0]] || parts[0];
          const route = parts[1] ? `${first}/${parts[1]}` : first;
          return screens[route] ? route : 'home';
        };

        let histIdx = 0;
        let pending = null;       // { origin } for the next in-app navigation
        const openedBy = {};      // route → the element that opened it (focus returns there on Back)
        const scrollPos = {};
        const trail = [];         // screens visited before the current one (the screen Back reveals)
        let skipAnimOnce = false; // set by predictive back, which has already played its own animation
        let activeVT = null;
        let vtNamed = [];
        const supportsVT = typeof document.startViewTransition === 'function';

        const setScreenState = (el, active) => {
          el.classList.toggle('is-active', active);
          el.inert = !active;
          if (active) el.removeAttribute('aria-hidden');
          else el.setAttribute('aria-hidden', 'true');
        };
        const bodyOf = (el) => el.querySelector('.screen-body');

        const nameEl = (el) => {
          if (!el) return;
          el.style.viewTransitionName = 'app-surface';
          vtNamed.push(el);
        };
        const clearNames = () => {
          vtNamed.forEach((el) => { el.style.viewTransitionName = ''; });
          vtNamed = [];
        };

        // The icon (or list-row icon) that a link belongs to, when it is on screen
        const iconFor = (el) => {
          if (!(el instanceof Element)) return null;
          let ic = el.matches('.app-icon, .folder-ico') ? el : el.querySelector('.app-icon, .folder-ico');
          if (!ic) {
            const row = el.closest('.project-row');
            ic = row ? row.querySelector('.app-icon') : null;
          }
          return ic && isVisible(ic) ? ic : null;
        };
        const destIconFor = (route) => {
          const scope = screens[current];
          if (!scope) return null;
          let ic = scope.querySelector(`.app[data-route="${route}"] .app-icon`);
          if (!ic && route.startsWith('projects/')) {
            ic = scope.querySelector(`#project-${route.slice(9)} .app-icon`);
          }
          if (!ic && (route === 'certificates' || route === 'books')) {
            ic = scope.querySelector(`.folder-app[data-folder="${route === 'books' ? 'books' : 'certs'}"] .folder-ico`);
          }
          return ic && isVisible(ic) ? ic : null;
        };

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

        // ---------- Home pages ----------
        const pages = [$('home-page-1'), $('home-page-2')].filter(Boolean);
        const dots = [$('dot-1'), $('dot-2')].filter(Boolean);
        let pageIdx = 0;
        const updateHomeStatic = () => {
          const searching = homeBody && homeBody.classList.contains('is-searching');
          pages.forEach((p) => p.classList.toggle('is-static', !searching && p.scrollHeight <= p.clientHeight + 1));
        };
        const setPage = (i) => {
          pageIdx = i;
          dots.forEach((d, k) => { d.setAttribute('aria-selected', k === i ? 'true' : 'false'); d.tabIndex = k === i ? 0 : -1; });
          pages.forEach((p, k) => { p.inert = k !== i; });
          updateHomeStatic();
        };
        const goPage = (i, focus) => {
          if (!homePager || !pages[i]) return;
          setPage(i);
          homePager.scrollTo({ left: i * homePager.clientWidth, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
          if (focus && dots[i]) dots[i].focus({ preventScroll: true });
        };
        if (homePager && pages.length === 2) {
          let raf = 0;
          homePager.addEventListener('scroll', () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
              raf = 0;
              const i = Math.round(homePager.scrollLeft / Math.max(1, homePager.clientWidth));
              if (i !== pageIdx && pages[i]) setPage(i);
            });
          }, { passive: true });
          dots.forEach((d, i) => {
            d.addEventListener('click', () => goPage(i, false));
            d.addEventListener('keydown', (e) => {
              if (e.key === 'ArrowRight') { e.preventDefault(); goPage(Math.min(1, i + 1), true); }
              else if (e.key === 'ArrowLeft') { e.preventDefault(); goPage(Math.max(0, i - 1), true); }
              else if (e.key === 'Home') { e.preventDefault(); goPage(0, true); }
              else if (e.key === 'End') { e.preventDefault(); goPage(1, true); }
            });
          });
          setPage(0);
        }

        // ---------- predictive back: the screen scales down, rounds its corners and slides away over the previous screen ----------
        let pb = null; // { el, tgt, route }
        const backRoute = () => (trail.length ? trail[trail.length - 1] : parentOf(current));
        const pbCleanup = () => {
          if (!pb) return;
          pb.el.classList.remove('pb-active', 'pb-drag');
          pb.el.style.transform = '';
          pb.el.style.opacity = '';
          pb.tgt.classList.remove('is-peek');
          pb = null;
        };
        const pbBegin = () => {
          if (pb) return true;
          if (reduceMotion.matches || overlay || isLocked() || activeVT || !current || current === 'home') return false;
          const el = screens[current];
          const route = backRoute();
          const tgt = screens[route];
          if (!el || !tgt || tgt === el) return false;
          const tb = bodyOf(tgt);
          if (tb) tb.scrollTop = scrollPos[route] || 0;
          tgt.classList.add('is-peek');
          el.classList.add('pb-active', 'pb-drag');
          pb = { el, tgt, route };
          return true;
        };
        const pbMove = (dx, sign) => {
          if (!pb) return;
          const w = phoneScreen.clientWidth || 360;
          const p = Math.max(0, Math.min(1, dx / (w * 0.7)));
          pb.el.style.transform = `translateX(${Math.round(sign * dx * 0.3)}px) scale(${(1 - 0.09 * p).toFixed(4)})`;
        };
        const pbCommit = (sign, after) => {
          if (!pb) { after(); return; }
          const w = phoneScreen.clientWidth || 360;
          pb.el.classList.remove('pb-drag');
          pb.el.style.transform = `translateX(${Math.round(sign * w * 0.16)}px) scale(0.84)`;
          pb.el.style.opacity = '0';
          setTimeout(() => {
            skipAnimOnce = true;
            setTimeout(() => { skipAnimOnce = false; }, 800);
            after();
            setTimeout(pbCleanup, 900);
          }, 230);
        };
        const pbCancel = () => {
          if (!pb) return;
          pb.el.classList.remove('pb-drag');
          pb.el.style.transform = '';
          setTimeout(pbCleanup, 260);
        };

        const render = (route, { dir = 'forward', origin = null, initial = false } = {}) => {
          const prev = current;
          if (route === prev) return;
          const nextEl = screens[route];
          if (!nextEl) return;
          const prevEl = prev ? screens[prev] : null;
          const noAnim = skipAnimOnce;
          skipAnimOnce = false;

          const swap = () => {
            closeOverlays(false, true);
            pbCleanup();
            if (prev && screens[prev]) {
              const b = bodyOf(screens[prev]);
              if (b) scrollPos[prev] = b.scrollTop;
            }
            Object.keys(screens).forEach((key) => { screens[key].classList.remove('is-peek'); setScreenState(screens[key], key === route); });
            current = route;
            phone.current = route;
            if (!initial) {
              if (dir === 'back') trail.pop();
              else if (prev) trail.push(prev);
            }
            const nb = bodyOf(nextEl);
            if (nb) nb.scrollTop = dir === 'back' ? (scrollPos[route] || 0) : 0;
            track(route);

            document.title = route === 'home' ? BASE_TITLE : `${nextEl.dataset.title || route} | Akash Singh`;

            if (!initial) {
              const op = dir === 'back' && prev ? openedBy[prev] : null;
              if (op && nextEl.contains(op) && isVisible(op)) {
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
            root.dataset.screen = route === 'home' ? 'home' : 'app';
            if (route === 'home') {
              requestAnimationFrame(updateHomeStatic);
              armHeadsup();
            }
          };

          const animate = !initial && !reduceMotion.matches && !noAnim;
          if (animate) setOrigin(origin);

          if (animate && supportsVT) {
            if (activeVT) { try { activeVT.skipTransition(); } catch (e) {} }
            clearNames();
            const srcIcon = dir === 'forward' ? iconFor(origin) : null;
            if (srcIcon) root.style.setProperty('--morph', getComputedStyle(srcIcon).backgroundColor);
            root.dataset.nav = dir;
            root.classList.add('vt-run');
            if (dir === 'forward') nameEl(srcIcon);
            else nameEl(prevEl);

            const swapVT = () => {
              clearNames();
              swap();
              if (dir === 'forward') nameEl(nextEl);
              else nameEl(destIconFor(prev));
            };

            let vt = null;
            try {
              vt = document.startViewTransition(swapVT);
            } catch (e) {
              clearNames();
              swap();
            }
            if (vt) {
              activeVT = vt;
              const quiet = () => {};
              vt.ready.catch(quiet);
              vt.updateCallbackDone.catch(quiet);
              const done = () => {
                if (activeVT === vt) {
                  activeVT = null;
                  clearNames();
                  delete root.dataset.nav;
                  root.classList.remove('vt-run');
                }
              };
              vt.finished.then(done, done);
            } else {
              delete root.dataset.nav;
              root.classList.remove('vt-run');
            }
          } else {
            const srcIcon = dir === 'forward' ? iconFor(origin) : null;
            if (animate && srcIcon) root.style.setProperty('--morph', getComputedStyle(srcIcon).backgroundColor);
            else root.style.setProperty('--morph', 'var(--accent)');
            swap();
            if (animate) {
              const cls = dir === 'back' ? 'anim-back' : 'anim-in';
              nextEl.classList.remove('anim-back', 'anim-in');
              void nextEl.offsetWidth;
              nextEl.classList.add(cls);
              nextEl.addEventListener('animationend', (ev) => {
                if (ev.target === nextEl) nextEl.classList.remove('anim-back', 'anim-in');
              });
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
          if (route === current) { closeOverlays(false, true); return; }
          render(route, { dir, origin });
        };

        const go = (route, opts = {}) => {
          const target = screens[route] ? route : 'home';
          if (target === current) { closeOverlays(false); return; }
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

        const doBack = () => {
          if (histIdx > 0) history.back();
          else go(parentOf(current), { replace: true, dir: 'back' });
        };

        // animated = the Back button, Escape: play the predictive-back animation first (instant under reduced motion)
        const goBack = (animated) => {
          if (overlay) { closeOverlays(true); return; }
          if (current === 'home') return;
          if (animated && pbBegin()) {
            void pb.el.offsetWidth;
            pbCommit(1, doBack);
            return;
          }
          doBack();
        };

        // Gesture-pill / Home action: close whatever is open, otherwise return to the Home screen
        const goHome = (origin) => {
          const hadOverlay = Boolean(overlay) || (menu && !menu.hidden);
          if (current === 'home') { closeOverlays(false); if (!hadOverlay) closeMenu(false); return; }
          go('home', { origin });
        };

        phone.go = go;
        phone.back = goBack;
        phone.home = goHome;

        // ---------- notifications (lock screen, shade, status bar) ----------
        const dismissed = new Set();
        const notiHtml = (n, withX) => {
          const icon = n.mono
            ? `<span class="app-icon hue-${esc(n.hue)} sm" aria-hidden="true"><span class="app-mono">${esc(n.mono)}</span></span>`
            : `<span class="app-icon hue-${esc(n.hue)} sm" aria-hidden="true">${svg(n.icon)}</span>`;
          return `<li class="noti" data-noti="${esc(n.id)}">
              <button type="button" class="noti-main" data-noti-open="${esc(n.id)}">${icon}<span class="noti-text"><span class="noti-app">${esc(n.app)}</span><span class="noti-msg">${esc(n.text)}</span></span></button>
              ${withX ? `<button type="button" class="noti-x" data-noti-x="${esc(n.id)}" aria-label="Dismiss notification: ${esc(n.app)}, ${esc(n.text)}">${svg('close')}</button>` : ''}
            </li>`;
        };

        const lockNotis = $('lock-notis');
        const shadeNotis = $('shade-notis');
        const shadeNotiEmpty = $('shade-noti-empty');
        const renderNotis = () => {
          const live = NOTIFS.filter((n) => !dismissed.has(n.id));
          if (lockNotis) lockNotis.innerHTML = live.map((n) => notiHtml(n, false)).join('');
          if (shadeNotis) shadeNotis.innerHTML = live.map((n) => notiHtml(n, true)).join('');
          if (shadeNotiEmpty) shadeNotiEmpty.hidden = live.length > 0;
          if (sbNotifs) sbNotifs.innerHTML = live.slice(0, 3).map((n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${esc(n.sb)}"/></svg>`).join('');
        };
        renderNotis();

        // ---------- heads-up notification: once per session, two seconds after Home first appears ----------
        const headsupSeen = () => {
          try { return sessionStorage.getItem('akash_portfolio_headsup') === '1'; } catch (e) { return false; }
        };
        let headArmed = false;
        let headTimer = null;
        const hideHeadsup = (immediate) => {
          clearTimeout(headTimer);
          headTimer = null;
          if (!headsup || headsup.hidden) return;
          hideEl(headsup, immediate);
          headsup.style.transform = '';
          headsup.classList.remove('is-dragging');
        };
        const startHeadTimer = (ms) => {
          clearTimeout(headTimer);
          headTimer = setTimeout(() => hideHeadsup(false), ms);
        };
        const showHeadsup = () => {
          if (!headsup || headsupSeen() || isLocked()) return;
          try { sessionStorage.setItem('akash_portfolio_headsup', '1'); } catch (e) {}
          showEl(headsup);
          startHeadTimer(5000);
        };
        const armHeadsup = () => {
          if (!headsup || headArmed || headsupSeen() || isLocked()) return;
          headArmed = true;
          setTimeout(() => {
            headArmed = false;
            if (!isLocked() && current === 'home') showHeadsup();
          }, 2000);
        };
        if (headsup) {
          headsup.addEventListener('pointerenter', () => clearTimeout(headTimer));
          headsup.addEventListener('pointerleave', () => { if (!headsup.hidden) startHeadTimer(3000); });
          headsup.addEventListener('focusin', () => clearTimeout(headTimer));
          headsup.addEventListener('focusout', () => { if (!headsup.hidden) startHeadTimer(3000); });
          const hx = $('headsup-x');
          if (hx) hx.addEventListener('click', () => hideHeadsup(false));
          const ho = $('headsup-open');
          if (ho) ho.addEventListener('click', () => {
            hideHeadsup(true);
            openedBy['projects/grocify'] = ho;
            go('projects/grocify', { origin: ho });
          });
          const hp = $('headsup-play');
          if (hp) hp.addEventListener('click', () => hideHeadsup(false));
        }

        // ---------- lock screen ----------
        const unlock = (route) => {
          if (!isLocked()) return;
          try { sessionStorage.setItem('akash_portfolio_unlocked', '1'); } catch (e) {}
          const slide = !route && !reduceMotion.matches && lockEl;
          const finish = () => {
            root.classList.remove('locked');
            if (lockEl) { lockEl.classList.remove('is-leaving', 'is-dragging'); lockEl.style.transform = ''; }
            syncInert();
            if (!route) {
              const h = $('home-title');
              if (h) h.focus({ preventScroll: true });
              requestAnimationFrame(updateHomeStatic);
            }
            if (current === 'home') armHeadsup();
          };
          if (slide) {
            lockEl.classList.remove('is-dragging');
            lockEl.classList.add('is-leaving');
            lockEl.style.transform = '';
            setTimeout(finish, 290);
            return;
          }
          finish();
          if (route) go(route);
        };

        const initLock = () => {
          if (!lockEl || !isLocked()) { syncInert(); return; }
          syncInert();
          const skip = $('lock-skip');
          if (skip) requestAnimationFrame(() => skip.focus({ preventScroll: true }));
        };

        let lastSwipe = 0;
        let lastLong = 0;

        if (lockEl) {
          const skipBtn = $('lock-skip');
          if (skipBtn) skipBtn.addEventListener('click', () => unlock());
          lockEl.addEventListener('click', (e) => {
            const t = e.target instanceof Element ? e.target : null;
            if (!t || t.closest('button, a')) return;
            unlock();
          });
          // swipe up to unlock: the lock screen follows the finger, then slides away
          lockEl.addEventListener('pointerdown', (e) => {
            if (!isLocked() || (e.pointerType === 'mouse' && e.button !== 0)) return;
            const s = { id: e.pointerId, y: e.clientY, dy: 0, moved: false };
            const move = (ev) => {
              if (ev.pointerId !== s.id) return;
              s.dy = Math.min(0, ev.clientY - s.y);
              if (s.dy < -8) {
                s.moved = true;
                if (!reduceMotion.matches) {
                  lockEl.classList.add('is-dragging');
                  lockEl.style.transform = `translateY(${s.dy}px)`;
                }
              }
            };
            const end = (ev) => {
              if (ev.pointerId !== s.id) return;
              window.removeEventListener('pointermove', move);
              window.removeEventListener('pointerup', end);
              window.removeEventListener('pointercancel', end);
              if (s.moved) lastSwipe = now();
              if (ev.type === 'pointerup' && s.dy < -60) { unlock(); return; }
              lockEl.classList.remove('is-dragging');
              lockEl.style.transform = '';
            };
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', end);
            window.addEventListener('pointercancel', end);
          });
        }

        // ---------- delegated navigation clicks ----------
        document.addEventListener('click', (e) => {
          const t = e.target instanceof Element ? e.target : null;
          if (!t) return;

          // A click that ends a swipe or a long-press is not a tap
          if (phoneScreen.contains(t) && (now() - lastSwipe < 350 || now() - lastLong < 600)) {
            e.preventDefault();
            e.stopPropagation();
            return;
          }

          // Close the shortcut popup on any click outside it
          if (menu && !menu.hidden && !t.closest('#shortcut-menu')) closeMenu(false);

          const action = t.closest('[data-action]');
          if (action && phoneScreen.contains(action)) {
            e.preventDefault();
            const kind = action.getAttribute('data-action');
            if (kind === 'back') goBack(true);
            else if (kind === 'home') goHome(action);
            return;
          }

          const styleBtn = t.closest('[data-open-style]');
          if (styleBtn && phoneScreen.contains(styleBtn)) {
            e.preventDefault();
            openSheet(styleBtn);
            return;
          }

          const folderBtn = t.closest('button[data-folder]');
          if (folderBtn && phoneScreen.contains(folderBtn)) {
            e.preventDefault();
            if (overlay === 'folder' && folderTrigger === folderBtn) closeOverlays(true);
            else openFolder(folderBtn);
            return;
          }

          const noti = t.closest('[data-noti-open]');
          if (noti) {
            const n = NOTIFS.find((x) => x.id === noti.getAttribute('data-noti-open'));
            if (n) {
              openedBy[n.route] = noti;
              if (isLocked()) unlock(n.route);
              else go(n.route, { origin: noti });
            }
            return;
          }

          const link = t.closest('a[data-route]');
          if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          const route = link.getAttribute('data-route');
          if (!screens[route]) return;
          e.preventDefault();
          let origin = link;
          let focusBack = link;
          if (link.closest('#shortcut-menu') && menuTrigger) { origin = menuTrigger; focusBack = menuTrigger; }
          if (link.closest('#folder-pop') && folderTrigger) focusBack = folderTrigger;
          closeMenu(false);
          openedBy[route] = focusBack;
          go(route, { origin });
        }, true);

        const skip = $('skip-link');
        if (skip) {
          skip.addEventListener('click', (e) => {
            e.preventDefault();
            const active = screens[current];
            const h = active && active.querySelector('[tabindex="-1"]');
            if (h) h.focus();
          });
        }

        // ---------- shade controls ----------
        if (shadeToggle) shadeToggle.addEventListener('click', () => (overlay === 'shade' ? closeOverlays(true) : openShade(shadeToggle, 1)));
        if (shadeExpand) shadeExpand.addEventListener('click', () => setStage(shade.dataset.stage === '2' ? 1 : 2));
        if (scrim) scrim.addEventListener('click', () => closeOverlays(false));
        if (folderScrim) folderScrim.addEventListener('click', () => closeOverlays(true));
        if (sheetScrim) sheetScrim.addEventListener('click', () => closeOverlays(true));
        const sheetDone = $('sheet-done');
        if (sheetDone) sheetDone.addEventListener('click', () => closeOverlays(true));
        const shadeRecents = $('shade-recents');
        if (shadeRecents) shadeRecents.addEventListener('click', () => openRecents(shadeToggle));
        // the time and the notification icons open the shade too (the icon cluster is the keyboard-accessible button)
        statusbar.addEventListener('click', (e) => {
          const t = e.target instanceof Element ? e.target : null;
          if (!t || t.closest('.sb-btn') || isLocked() || now() - lastSwipe < 350) return;
          if (overlay === 'shade') closeOverlays(true); else openShade(shadeToggle, 1);
        });

        if (shadeNotis) {
          shadeNotis.addEventListener('click', (e) => {
            const x = e.target instanceof Element ? e.target.closest('[data-noti-x]') : null;
            if (!x) return;
            dismissed.add(x.getAttribute('data-noti-x'));
            const li = x.closest('.noti');
            const next = li && (li.nextElementSibling || li.previousElementSibling);
            renderNotis();
            const focusTo = next ? shadeNotis.querySelector(`[data-noti-open="${next.getAttribute('data-noti')}"]`) : null;
            (focusTo || shadeExpand).focus({ preventScroll: true });
          });
        }

        // ---------- drawer controls (button, swipe, search) ----------
        if (openDrawerBtn) openDrawerBtn.addEventListener('click', () => (overlay === 'drawer' ? closeOverlays(true) : openDrawer(openDrawerBtn)));
        if (drawerClose) drawerClose.addEventListener('click', () => closeOverlays(true));
        if (drawerSearch && drawerSearchForm) {
          drawerSearch.addEventListener('input', () => launcher.renderDrawer(drawerSearch.value));
          drawerSearchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const first = drawerList.querySelector('a.app');
            if (first) first.click();
          });
        }

        // ---------- recents controls ----------
        if (recentsClear) {
          recentsClear.addEventListener('click', () => {
            recent = [];
            saveRecent();
            renderRecents();
            showToast('Recent apps cleared');
            closeOverlays(false);
            go('home');
          });
        }
        if (recentsList) {
          recentsList.addEventListener('click', (e) => {
            const t = e.target instanceof Element ? e.target : null;
            if (!t) return;
            const open = t.closest('[data-recent-open]');
            const x = t.closest('[data-recent-x]');
            if (open) {
              const route = open.getAttribute('data-recent-open');
              closeOverlays(false);
              openedBy[route] = open;
              go(route, { origin: open.querySelector('.app-icon') || open });
              return;
            }
            if (x) {
              const route = x.getAttribute('data-recent-x');
              const li = x.closest('.recent-card');
              const next = li && (li.nextElementSibling || li.previousElementSibling);
              recent = recent.filter((r) => r !== route);
              saveRecent();
              renderRecents();
              const target = next ? recentsList.querySelector(`[data-recent-open="${next.getAttribute('data-route')}"]`) : recentsClear;
              if (target && !target.hidden) target.focus({ preventScroll: true });
            }
          });

          // Swipe a card up to dismiss it
          let drag = null;
          recentsList.addEventListener('pointerdown', (e) => {
            const card = e.target instanceof Element ? e.target.closest('.recent-card') : null;
            if (!card || (e.pointerType === 'mouse' && e.button !== 0)) return;
            drag = { card, id: e.pointerId, y: e.clientY, x: e.clientX, dy: 0, moved: false };
            const move = (ev) => {
              if (!drag || ev.pointerId !== drag.id) return;
              const dy = Math.min(0, ev.clientY - drag.y);
              if (Math.abs(ev.clientX - drag.x) > 24 && Math.abs(dy) < 12) return;
              drag.dy = dy;
              if (dy < -8) {
                drag.moved = true;
                drag.card.classList.add('is-dragging');
                drag.card.style.transform = `translateY(${dy}px)`;
                drag.card.style.opacity = String(Math.max(0.3, 1 + dy / 260));
              }
            };
            const end = (ev) => {
              window.removeEventListener('pointermove', move);
              window.removeEventListener('pointerup', end);
              window.removeEventListener('pointercancel', end);
              if (!drag || ev.pointerId !== drag.id) return;
              const d = drag;
              drag = null;
              d.card.classList.remove('is-dragging');
              if (d.moved) lastSwipe = now();
              if (d.dy < -80 && ev.type === 'pointerup') {
                const route = d.card.getAttribute('data-route');
                d.card.classList.add('is-gone');
                const finish = () => {
                  recent = recent.filter((r) => r !== route);
                  saveRecent();
                  renderRecents();
                };
                if (reduceMotion.matches) finish();
                else setTimeout(finish, 200);
              } else {
                d.card.style.transform = '';
                d.card.style.opacity = '';
              }
            };
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', end);
            window.addEventListener('pointercancel', end);
          });
        }

        // Links and images inside the phone are never dragged (a native drag would cancel the swipe gestures)
        phoneScreen.addEventListener('dragstart', (e) => e.preventDefault());

        // ---------- generic swipe helper (pointer events; click is suppressed after a swipe) ----------
        const onSwipe = (el, handlers, min = 44) => {
          if (!el) return;
          el.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const s = { id: e.pointerId, x: e.clientX, y: e.clientY };
            const end = (ev) => {
              window.removeEventListener('pointerup', end);
              window.removeEventListener('pointercancel', end);
              if (ev.pointerId !== s.id || ev.type !== 'pointerup') return;
              const dx = ev.clientX - s.x;
              const dy = ev.clientY - s.y;
              if (Math.abs(dy) >= min && Math.abs(dy) > Math.abs(dx) * 1.2) {
                const fn = dy < 0 ? handlers.up : handlers.down;
                if (fn) { lastSwipe = now(); fn(ev); }
              }
            };
            window.addEventListener('pointerup', end);
            window.addEventListener('pointercancel', end);
          });
        };

        const currentPageStatic = () => Boolean(pages[pageIdx]) && pages[pageIdx].classList.contains('is-static');
        // Swipe up on the dock, the search pill row or a non-scrolling Home page opens the All apps drawer
        onSwipe(dock, { up: () => openDrawer(openDrawerBtn) });
        onSwipe(homeFoot, { up: () => openDrawer(openDrawerBtn) });
        onSwipe(homePager, { up: () => { if (currentPageStatic()) openDrawer(openDrawerBtn); } });
        onSwipe(document.querySelector('.drawer-head'), { down: () => closeOverlays(true) });
        // Pull down from the status bar: shade stage 1, then stage 2
        onSwipe(statusbar, { down: () => (overlay === 'shade' ? setStage(2) : openShade(shadeToggle, 1)) });
        onSwipe(document.querySelector('.shade-head'), { down: () => setStage(2), up: () => (shade.dataset.stage === '2' ? setStage(1) : closeOverlays(true)) });
        onSwipe(document.querySelector('.shade-grabber'), { up: () => (shade.dataset.stage === '2' ? setStage(1) : closeOverlays(true)) });
        onSwipe(sheetDrag, { down: () => closeOverlays(true) }, 36);
        onSwipe(headsup, { up: () => hideHeadsup(false) }, 24);

        // ---------- gesture pill ----------
        if (pill) {
          pill.addEventListener('click', (e) => {
            e.preventDefault();
            if (now() - lastSwipe < 350) return;
            goHome(pill);
          });
          pill.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const g = { id: e.pointerId, y: e.clientY, swiped: false, held: false, timer: null };
            const move = (ev) => {
              if (ev.pointerId !== g.id || g.swiped) return;
              if (ev.clientY - g.y < -24) {
                g.swiped = true;
                g.timer = setTimeout(() => { g.held = true; openRecents(pill); }, 380);
              }
            };
            const end = (ev) => {
              if (ev.pointerId !== g.id) return;
              window.removeEventListener('pointermove', move);
              window.removeEventListener('pointerup', end);
              window.removeEventListener('pointercancel', end);
              clearTimeout(g.timer);
              if (g.swiped) {
                lastSwipe = now();
                if (!g.held && ev.type === 'pointerup') goHome(pill);
              }
            };
            window.addEventListener('pointermove', move);
            window.addEventListener('pointerup', end);
            window.addEventListener('pointercancel', end);
          });
        }

        // ---------- edge swipes = Back (with the predictive-back drag) ----------
        phoneScreen.addEventListener('pointerdown', (e) => {
          if (isLocked() || (e.pointerType === 'mouse' && e.button !== 0)) return;
          if (e.target instanceof Element && e.target.closest('input, textarea, #nav-pill')) return;
          const r = phoneScreen.getBoundingClientRect();
          const x = e.clientX - r.left;
          const sign = x < 24 ? 1 : (x > r.width - 24 ? -1 : 0);
          if (!sign) return;
          const s = { id: e.pointerId, x: e.clientX, y: e.clientY, started: false };
          const move = (ev) => {
            if (ev.pointerId !== s.id) return;
            const dx = (ev.clientX - s.x) * sign;
            const dy = ev.clientY - s.y;
            if (!s.started && dx > 10 && Math.abs(dy) < dx * 0.8) s.started = pbBegin();
            if (s.started) pbMove(Math.max(0, dx), sign);
          };
          const end = (ev) => {
            if (ev.pointerId !== s.id) return;
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', end);
            window.removeEventListener('pointercancel', end);
            const dx = (ev.clientX - s.x) * sign;
            const dy = ev.clientY - s.y;
            const ok = ev.type === 'pointerup' && dx > 56 && Math.abs(dy) < dx * 0.7;
            if (s.started) {
              lastSwipe = now();
              if (ok) pbCommit(sign, doBack); else pbCancel();
              return;
            }
            if (ok) { lastSwipe = now(); goBack(false); }
          };
          window.addEventListener('pointermove', move);
          window.addEventListener('pointerup', end);
          window.addEventListener('pointercancel', end);
        });

        // ---------- shortcut popup (long-press, right-click, Shift+F10): real actions, a short haptic tick ----------
        const buildMenuItems = (appEl) => {
          const route = appEl.getAttribute('data-route');
          const items = [{ label: 'Open', route }];
          const p = projectByKey[appEl.getAttribute('data-app')];
          if (p && p.links) {
            p.links.forEach((l) => {
              items.push({ label: l.href === PLAY_STORE ? 'Get it on Google Play' : (l.href === LOSTFOUND_LIVE_URL ? 'Open live app' : 'View source'), href: l.href });
            });
          }
          if (route === 'resume') items.push({ label: 'Download resume', act: 'resume' });
          if (route === 'contact') {
            items.push({ label: 'Copy email', act: 'copy-email' });
            items.push({ label: 'Email me', href: `mailto:${EMAIL}?subject=Portfolio%20Inquiry`, same: true });
          }
          return items;
        };

        const openMenu = (appEl) => {
          if (!menu || isLocked()) return;
          if (menuTrigger === appEl && !menu.hidden) return;
          closeOverlays(false, true);
          menuTrigger = appEl;
          menu.innerHTML = buildMenuItems(appEl).map((it) => {
            if (it.route) return `<a class="menu-item" role="menuitem" tabindex="-1" href="#/${esc(it.route)}" data-route="${esc(it.route)}">${svg('right')}<span>${esc(it.label)}</span></a>`;
            if (it.act) return `<button type="button" class="menu-item" role="menuitem" tabindex="-1" data-act="${esc(it.act)}">${svg(it.act === 'resume' ? 'download' : 'copy')}<span>${esc(it.label)}</span></button>`;
            if (it.same) return `<a class="menu-item" role="menuitem" tabindex="-1" href="${esc(it.href)}">${svg('send')}<span>${esc(it.label)}</span></a>`;
            return `<a class="menu-item" role="menuitem" tabindex="-1" href="${esc(it.href)}" target="_blank" rel="noopener noreferrer">${svg('link')}<span>${esc(it.label)}<span class="visually-hidden"> (opens in a new tab)</span></span></a>`;
          }).join('');
          menu.hidden = false;
          haptic();
          const s = phoneScreen.getBoundingClientRect();
          const r = (appEl.querySelector('.app-icon') || appEl).getBoundingClientRect();
          const w = menu.offsetWidth || 220;
          const h = menu.offsetHeight || 120;
          let left = r.left - s.left + r.width / 2 - w / 2;
          left = Math.max(10, Math.min(s.width - w - 10, left));
          let top = r.bottom - s.top + 8;
          if (top + h > s.height - 40) top = r.top - s.top - h - 8;
          top = Math.max(48, top);
          menu.style.left = `${Math.round(left)}px`;
          menu.style.top = `${Math.round(top)}px`;
          const first = menu.querySelector('.menu-item');
          if (first) first.focus({ preventScroll: true });
        };

        // an empty spot on Home opens Wallpaper & style (the long-press of a real launcher)
        const emptyHomeSpot = (t) => Boolean(t) && Boolean(t.closest('.home-page')) && !t.closest('a, button, input, .widget, .glance-line, .glance-date, .glance-next');

        phoneScreen.addEventListener('contextmenu', (e) => {
          const t = e.target instanceof Element ? e.target : null;
          const a = t ? t.closest('a.app[data-route]') : null;
          if (a) { e.preventDefault(); openMenu(a); return; }
          if (emptyHomeSpot(t) && current === 'home' && !overlay) { e.preventDefault(); haptic(); openSheet(null); }
        });

        // Long-press (touch and pen) on any app icon, or on an empty spot of Home
        phoneScreen.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse') return;
          const t = e.target instanceof Element ? e.target : null;
          const a = t ? t.closest('a.app[data-route]') : null;
          const empty = !a && emptyHomeSpot(t) && current === 'home';
          if (!a && !empty) return;
          const s = { id: e.pointerId, x: e.clientX, y: e.clientY };
          const timer = setTimeout(() => {
            lastLong = now();
            if (a) openMenu(a);
            else if (!overlay) { haptic(); openSheet(null); }
          }, a ? 480 : 650);
          const move = (ev) => {
            if (ev.pointerId === s.id && Math.hypot(ev.clientX - s.x, ev.clientY - s.y) > 10) stop();
          };
          const stop = () => {
            clearTimeout(timer);
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', stop);
            window.removeEventListener('pointercancel', stop);
          };
          window.addEventListener('pointermove', move);
          window.addEventListener('pointerup', stop);
          window.addEventListener('pointercancel', stop);
        });

        if (menu) {
          menu.addEventListener('keydown', (e) => {
            const items = Array.from(menu.querySelectorAll('.menu-item'));
            const i = items.indexOf(document.activeElement);
            if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
            else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
            else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
            else if (e.key === 'Tab') closeMenu(true);
          });
          menu.addEventListener('click', (e) => {
            const b = e.target instanceof Element ? e.target.closest('[data-act]') : null;
            if (!b) return;
            const act = b.getAttribute('data-act');
            closeMenu(true);
            haptic();
            if (act === 'resume') actions.resume();
            else if (act === 'copy-email') actions.copyEmail();
          });
        }
        document.addEventListener('pointerdown', (e) => {
          if (menu && !menu.hidden && e.target instanceof Element && !e.target.closest('#shortcut-menu')) closeMenu(false);
        }, true);

        // ---------- keyboard ----------
        const homeSearchInput = $('home-search');
        document.addEventListener('keydown', (e) => {
          const t = e.target instanceof Element ? e.target : null;
          // Shift+F10 / the Menu key on a focused app icon opens its shortcut popup
          if ((e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) && !isLocked()) {
            const a = t ? t.closest('a.app[data-route]') : null;
            if (a) { e.preventDefault(); openMenu(a); return; }
          }
          if (isLocked()) {
            if (e.key === 'Escape') { e.preventDefault(); unlock(); }
            else if (e.key === 'Enter' && !(t && t.closest('button, a'))) { e.preventDefault(); unlock(); }
            return;
          }
          if (e.key !== 'Escape' || e.defaultPrevented) return;
          if (menu && !menu.hidden) { e.preventDefault(); closeMenu(true); return; }
          if (t === homeSearchInput && homeSearchInput.value) { e.preventDefault(); clearSearch(true); return; }
          if (t === drawerSearch && drawerSearch.value) { e.preventDefault(); drawerSearch.value = ''; launcher.renderDrawer(''); return; }
          if (headsup && !headsup.hidden && !overlay && current === 'home') { e.preventDefault(); hideHeadsup(false); return; }
          if (overlay) { e.preventDefault(); closeOverlays(true); return; }
          if (current && current !== 'home') { e.preventDefault(); goBack(true); }
        });

        // ---------- home search (apps, skills, certificates, projects, books) ----------
        const searchForm = $('search-form');
        const searchInput = homeSearchInput;
        const searchClear = $('search-clear');
        const searchResults = $('search-results');
        const searchList = $('search-list');
        const searchStatus = $('search-status');
        let searchIndex = null;

        const buildIndex = () => {
          const items = [];
          const add = (label, sub, kind, route, extra) => items.push({
            label, sub, kind, route, hay: `${label} ${sub} ${extra || ''}`.toLowerCase()
          });
          Object.keys(SYSTEM_APPS).forEach((r) => add(SYSTEM_APPS[r].name, 'App', 'App', r));
          PROJECTS.concat(OTHER_APPS).forEach((p) => add(p.name, p.domain, 'Project', `projects/${p.key}`, [...(p.stack || p.tags || []), p.status, p.note, ...(p.categories || []).map((c) => CATEGORY_LABELS[c] || c)].filter(Boolean).join(' ')));
          const seen = new Set();
          SKILLS.core.concat(SKILLS.languages, ...SKILLS.domains.map((d) => d.tags)).forEach((s) => {
            const k = skillKey(s);
            if (seen.has(k)) return;
            seen.add(k);
            add(s, 'Skills', 'Skill', 'skills');
          });
          document.querySelectorAll('#certificates .cert-row').forEach((row) => {
            const title = row.querySelector('.cert-title');
            const issuer = row.querySelector('.cert-issuer');
            if (title) add(title.textContent.trim(), issuer ? issuer.textContent.trim() : '', 'Certificate', 'certificates');
          });
          document.querySelectorAll('#books .ebook-title').forEach((h) => add(h.textContent.trim(), 'E-book', 'Book', 'books'));
          return items;
        };

        const resultIcon = (it) => {
          if (it.kind === 'Project' || it.kind === 'App') {
            const m = appMeta(it.route);
            if (m) return iconHtml(m, 'sm');
          }
          const map = { Skill: ['skills', 'blue'], Certificate: ['cert', 'teal'], Book: ['books', 'violet'] };
          const [icon, hue] = map[it.kind] || ['search', 'slate'];
          return `<span class="app-icon hue-${hue} sm" aria-hidden="true">${svg(icon)}</span>`;
        };

        const runSearch = () => {
          if (!searchInput || !searchList) return;
          const q = searchInput.value.trim().toLowerCase();
          if (searchClear) searchClear.hidden = !q;
          const active = Boolean(q);
          if (homeBody) homeBody.classList.toggle('is-searching', active);
          if (homePager) homePager.hidden = active;
          if (searchResults) searchResults.hidden = !active;
          if (!active) {
            searchList.innerHTML = '';
            if (searchStatus) searchStatus.textContent = '';
            requestAnimationFrame(updateHomeStatic);
            return;
          }
          if (!searchIndex) searchIndex = buildIndex();
          const tokens = q.split(/\s+/);
          const hits = searchIndex
            .filter((it) => tokens.every((tk) => it.hay.includes(tk)))
            .map((it) => ({ it, score: it.label.toLowerCase().startsWith(q) ? 0 : (it.label.toLowerCase().includes(q) ? 1 : 2) }))
            .sort((a, b) => a.score - b.score)
            .slice(0, 10)
            .map((h) => h.it);
          if (!hits.length) {
            searchList.innerHTML = '<li class="result-empty">No match</li>';
            if (searchStatus) searchStatus.textContent = 'No match';
          } else {
            searchList.innerHTML = hits.map((it) => `<li><a class="result" href="#/${esc(it.route)}" data-route="${esc(it.route)}">${resultIcon(it)}<span class="result-text"><span class="result-label">${esc(it.label)}</span><span class="result-sub">${esc(it.kind)}${it.sub && it.sub !== it.kind ? ` · ${esc(it.sub)}` : ''}</span></span></a></li>`).join('');
            if (searchStatus) searchStatus.textContent = `${hits.length} result${hits.length === 1 ? '' : 's'}`;
          }
        };

        function clearSearch(focus) {
          if (!searchInput) return;
          searchInput.value = '';
          runSearch();
          if (focus) searchInput.focus({ preventScroll: true });
        }

        if (searchInput && searchForm) {
          searchInput.addEventListener('input', runSearch);
          searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!searchInput.value.trim()) return;
            runSearch();
            const first = searchList.querySelector('a.result');
            if (first) first.click();
            else if (searchStatus) searchStatus.textContent = 'No match';
          });
          if (searchClear) searchClear.addEventListener('click', () => clearSearch(true));
          // opening a result leaves the launcher: reset the query so Home is whole again on return
          searchList.addEventListener('click', (e) => {
            if (e.target.closest('a.result')) setTimeout(() => clearSearch(false), 450);
          });
        }

        // ---------- cursor tilt + wallpaper parallax (desktop pointer only, never under reduced motion) ----------
        safe('tilt', () => {
          const fine = mq('(hover: hover) and (pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)');
          let raf = 0;
          let nx = 0;
          let ny = 0;
          const apply = () => {
            raf = 0;
            phoneEl.style.setProperty('--ry', `${(nx * 4).toFixed(2)}deg`);
            phoneEl.style.setProperty('--rx', `${(-ny * 4).toFixed(2)}deg`);
            phoneScreen.style.setProperty('--px', `${(nx * 6).toFixed(1)}px`);
            phoneScreen.style.setProperty('--py', `${(ny * 6).toFixed(1)}px`);
          };
          const schedule = () => { if (!raf) raf = requestAnimationFrame(apply); };
          document.addEventListener('pointermove', (e) => {
            if (e.pointerType !== 'mouse' || !fine.matches || root.classList.contains('vt-run')) return;
            nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
            ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
            schedule();
          }, { passive: true });
          document.documentElement.addEventListener('mouseleave', () => { nx = 0; ny = 0; schedule(); });
          const reset = () => { nx = 0; ny = 0; schedule(); };
          if (fine.addEventListener) fine.addEventListener('change', () => { if (!fine.matches) reset(); });
        });

        // ---------- start ----------
        window.addEventListener('hashchange', onHashChange);
        window.addEventListener('resize', () => requestAnimationFrame(updateHomeStatic), { passive: true });
        window.addEventListener('load', () => requestAnimationFrame(updateHomeStatic));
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
        initLock();
        requestAnimationFrame(updateHomeStatic);
        syncMetaColor();
        if (startRoute === 'home') armHeadsup();

        // Collapsing large titles: a sentinel under each big title; only a class is toggled (no layout reads).
        // The observer root is the scrolling body, with the app bar's height cut off the top.
        safe('large-titles', () => {
          if (!('IntersectionObserver' in window)) return;
          screensEl.querySelectorAll('.screen').forEach((screen) => {
            const sentinel = screen.querySelector('.title-sentinel');
            const body = bodyOf(screen);
            if (!sentinel || !body) return;
            new IntersectionObserver((entries) => {
              entries.forEach((en) => {
                if (!en.rootBounds) return;
                screen.classList.toggle('is-scrolled', !en.isIntersecting && en.boundingClientRect.top < en.rootBounds.top + 8);
              });
            }, { root: body, rootMargin: '-100px 0px 0px 0px' }).observe(sentinel);
          });
        });
      });

      // One-time icon pop-in finishes; afterwards screens never replay it
      safe('intro', () => {
        if (!root.classList.contains('intro')) return;
        setTimeout(() => root.classList.remove('intro'), 900);
      });

      /**
       * ========================================================================
       * 14. INLINE-VALIDATED CONTACT FORM (Mailto Fallback + Fetch POST)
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

      // reveal the large lock-screen clock once the web font has swapped in (or after 1.2s), so the swap never shifts layout
      const fontsReady = () => root.classList.add('fonts-ready');
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(fontsReady, fontsReady);
        setTimeout(fontsReady, 1200);
      } else {
        fontsReady();
      }
    });
