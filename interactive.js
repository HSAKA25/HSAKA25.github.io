/* interactive.js — optional extras on top of script.js: card glow, card tilt, quick menu (Cmd/Ctrl+K)
   and a back-to-top button with scroll progress. Remove this file, interactive.css and their two tags
   in index.html to undo all of it. */
document.addEventListener('DOMContentLoaded', () => {
  const mq = (q) => (window.matchMedia ? window.matchMedia(q) : { matches: false });
  const reduceMotion = mq('(prefers-reduced-motion: reduce)');
  const finePointer = mq('(hover: hover) and (pointer: fine)');
  const byId = (id) => document.getElementById(id);
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const scrollToEl = (el) => el.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });

  /* ---------- Cursor glow and card tilt (mouse / trackpad only) ---------- */
  if (finePointer.matches) {
    const glow = make('span', 'fx-glow');
    glow.setAttribute('aria-hidden', 'true');
    const TILT = '.project-card, .cert-card, .ebook-card';
    let card = null;

    const release = () => {
      if (!card) return;
      card.style.transform = '';
      glow.remove();
      card = null;
    };

    document.addEventListener('pointermove', (e) => {
      const next = e.target instanceof Element ? e.target.closest('.glass') : null;
      if (next !== card) {
        release();
        card = next;
        if (!card) return;
        if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
        card.appendChild(glow);
      }
      if (!card) return;

      const box = card.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      glow.style.setProperty('--fx-x', `${x}px`);
      glow.style.setProperty('--fx-y', `${y}px`);

      if (!reduceMotion.matches && card.matches(TILT)) {
        // Large cards tilt less, so their edges never move far.
        const max = box.width > 480 ? 2.5 : 5;
        const rx = ((0.5 - y / box.height) * max).toFixed(2);
        const ry = ((x / box.width - 0.5) * max).toFixed(2);
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    }, { passive: true });

    document.documentElement.addEventListener('pointerleave', release);
  }

  /* ---------- Floating dock: quick menu + back to top ---------- */
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  const dock = make('div', 'fx-dock');

  const topBtn = make('button', 'fx-top');
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.appendChild(make('span', '', '↑'));
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' }));

  const menuBtn = make('button', 'fx-menu-btn');
  menuBtn.type = 'button';
  menuBtn.setAttribute('aria-haspopup', 'dialog');
  menuBtn.appendChild(make('span', '', 'Quick menu'));
  if (finePointer.matches) menuBtn.appendChild(make('kbd', '', isMac ? '⌘ K' : 'Ctrl K'));

  dock.append(topBtn, menuBtn);
  document.body.appendChild(dock);

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    topBtn.style.setProperty('--fx-progress', `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`);
    topBtn.classList.toggle('is-shown', window.scrollY > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Quick menu ---------- */
  const dialog = make('dialog', 'fx-palette');
  if (typeof dialog.showModal !== 'function') {
    menuBtn.remove();
    return;
  }
  dialog.setAttribute('aria-label', 'Quick menu');

  const input = make('input', 'fx-input');
  input.type = 'text';
  input.placeholder = 'Type to search: projects, resume, contact…';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-expanded', 'true');
  input.setAttribute('aria-controls', 'fx-options');
  input.setAttribute('aria-label', 'Search the quick menu');

  const list = make('ul', 'fx-options');
  list.id = 'fx-options';
  list.setAttribute('role', 'listbox');

  dialog.append(input, list);
  document.body.appendChild(dialog);

  const SECTION_NAMES = { hero: 'Home', journey: 'Journey', skills: 'Skills', certifications: 'Certifications', projects: 'Projects', ebooks: 'E-Books', contact: 'Contact' };
  const click = (id) => () => { const el = byId(id); if (el) el.click(); };
  const openLink = (href) => () => window.open(href, '_blank', 'noopener');

  // Built each time the menu opens, so it follows what is on the page (theme, project links).
  const buildItems = () => {
    const items = [];
    Object.entries(SECTION_NAMES).forEach(([id, name]) => {
      if (byId(id)) items.push({ label: name, group: 'Go to', run: () => scrollToEl(byId(id)) });
    });

    const light = document.documentElement.getAttribute('data-theme') === 'light';
    items.push(
      { label: 'Ask AI about Akash', group: 'Action', run: () => setTimeout(click('ask-open-btn'), 0) },
      { label: 'Download resume', group: 'Action', run: click('nav-resume-btn') },
      { label: 'Copy email address', group: 'Action', run: click('copy-email-btn') },
      { label: light ? 'Switch to dark theme' : 'Switch to light theme', group: 'Action', run: click('theme-toggle') },
      { label: 'Share this portfolio', group: 'Action', run: click('nav-share-btn') }
    );

    [['GitHub profile', 'github-channel-link'], ['LinkedIn profile', 'linkedin-link']].forEach(([label, id]) => {
      const el = byId(id);
      if (el) items.push({ label, group: 'Open', run: openLink(el.href) });
    });

    document.querySelectorAll('#projects .project-card').forEach((projectCard) => {
      const heading = projectCard.querySelector('.project-heading');
      if (!heading) return;
      const name = heading.textContent.trim();
      items.push({
        label: name,
        group: 'Project',
        run: () => {
          // The current filter may be hiding this card.
          const all = document.querySelector('.filter-chip[data-filter="all"]');
          if (all) all.click();
          scrollToEl(projectCard);
          projectCard.classList.add('fx-flash');
          setTimeout(() => projectCard.classList.remove('fx-flash'), 1800);
        }
      });
    });

    return items;
  };

  let items = [];
  let shown = [];
  let active = 0;

  const setActive = (index) => {
    active = shown.length ? (index + shown.length) % shown.length : 0;
    Array.from(list.children).forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
    const li = list.children[active];
    if (li && shown.length) {
      input.setAttribute('aria-activedescendant', li.id);
      li.scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  };

  const run = (item) => {
    dialog.close();
    // Runs in the same user gesture, which copying and sharing require.
    item.run();
  };

  const render = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    shown = items.filter((it) => words.every((w) => `${it.label} ${it.group}`.toLowerCase().includes(w)));
    list.textContent = '';
    shown.forEach((item, i) => {
      const li = make('li', 'fx-option');
      li.id = `fx-option-${i}`;
      li.setAttribute('role', 'option');
      li.append(make('span', '', item.label), make('small', '', item.group));
      li.addEventListener('pointermove', () => { if (active !== i) setActive(i); });
      li.addEventListener('click', () => run(item));
      list.appendChild(li);
    });
    if (!shown.length) list.appendChild(make('li', 'fx-empty', 'Nothing matches that.'));
    setActive(0);
  };

  const open = () => {
    if (dialog.open) return;
    items = buildItems();
    input.value = '';
    dialog.showModal();
    render();
    input.focus();
  };

  menuBtn.addEventListener('click', open);
  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
    } else if (e.key === 'Enter' && shown[active]) {
      e.preventDefault();
      run(shown[active]);
    }
  });
  // A click on the dimmed backdrop closes the menu.
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else open();
    }
  });
});
