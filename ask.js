/* ask.js — "Ask about Akash": a small assistant that answers from this page only.
   A sentence-embedding model runs in the visitor's browser (no API key, no server) and matches each
   question to the closest topic. Every answer is read from the page, so it cannot invent facts.
   Remove this file, ask.css and their two tags in index.html to undo it. */
document.addEventListener('DOMContentLoaded', () => {
  const MODEL_LIBRARY = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
  const MODEL_NAME = 'Xenova/all-MiniLM-L6-v2';
  const MIN_SCORE = 0.45; // below this the question is treated as not covered by the page

  const dock = document.querySelector('.fx-dock');
  if (!dock) return;

  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  // Visible text of an element, without icons and screen-reader extras.
  const textOf = (el) => {
    if (!el) return '';
    const copy = el.cloneNode(true);
    copy.querySelectorAll('.visually-hidden, [aria-hidden="true"]').forEach((n) => n.remove());
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };
  const all = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const email = typeof EMAIL === 'string' ? EMAIL : '';

  /* ---------- Facts, read from the page ---------- */
  const glance = (label) => {
    const row = all('.glance-row').find((r) => textOf(r.querySelector('.glance-label')) === label);
    if (!row) return [];
    const lines = all('.glance-line', row);
    return (lines.length ? lines : [row.querySelector('.glance-value')]).map(textOf).filter(Boolean);
  };

  const projects = () => all('#projects .project-card').map((card) => {
    const label = all('.case-label', card).find((l) => textOf(l).toLowerCase() === 'what i built');
    return {
      name: textOf(card.querySelector('.project-heading')),
      built: textOf(label && label.parentElement.querySelector('.case-paragraph')),
      stack: all('.stack-badge', card).map(textOf),
      android: (card.getAttribute('data-categories') || '').includes('android'),
      link: card.querySelector('.project-body a[href^="http"]')
    };
  });

  const skillGroups = () => (typeof SKILLS === 'object' ? SKILLS.domains : []);

  const scrollTo = (id) => ({
    label: `Show ${id === 'ebooks' ? 'e-books' : id}`,
    run: () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: 'start' }); }
  });
  const contactLink = { label: 'Send a message', run: () => {
    document.getElementById('contact').scrollIntoView({ block: 'start' });
    const field = document.getElementById('form-name');
    if (field) field.focus({ preventScroll: true });
  } };

  /* ---------- Topics ---------- */
  const TOPICS = [
    { keys: /^(hi|hello|hey|hii+|namaste)\b/i,
      examples: ['hi', 'hello there', 'hey'],
      answer: () => ({ text: 'Hi! Ask me about Akash\'s projects, skills, education, certifications or how to get in touch.' }) },
    { keys: /\b(who is (akash|he)|who are you|about (akash|him|you)|introduce|summary)\b/i,
      examples: ['who is Akash', 'tell me about yourself', 'give me a short introduction', 'summarise this profile'],
      answer: () => ({ text: `In Akash's words: “${textOf(document.querySelector('.hero-bio'))}”`, link: scrollTo('journey') }) },
    { keys: /\b(projects?|built|portfolio work|apps?)\b/i,
      examples: ['what projects have you built', 'show me your work', 'what has Akash made', 'which apps did he create'],
      answer: () => ({ text: 'Projects on this portfolio:', items: projects().map((p) => p.name), link: scrollTo('projects') }) },
    { keys: /\b(android|mobile)\b/i,
      examples: ['do you have Android experience', 'mobile app development experience', 'can he make phone apps'],
      answer: () => ({ text: 'Android work on this portfolio:', items: [...projects().filter((p) => p.android).map((p) => p.name), ...glance('Internship')], link: scrollTo('projects') }) },
    { keys: /\b(skills?|stack|technolog|languages?|tools?|frameworks?)/i,
      examples: ['what are your skills', 'which technologies do you know', 'what is your tech stack', 'which programming languages can he use'],
      answer: () => ({ text: 'Skills listed here:', items: skillGroups().map((g) => `${g.title}: ${g.tags.join(', ')}`), link: scrollTo('skills') }) },
    { keys: /\b(education|study|studying|college|university|degree|mca|bca|qualification)\b/i,
      examples: ['what is your education', 'where do you study', 'which degree does he have', 'what college is he in'],
      answer: () => ({ text: 'Education:', items: glance('Education'), link: scrollTo('journey') }) },
    { keys: /\b(intern(ship)? experience|experience|nielit|worked)\b/i,
      examples: ['do you have any work experience', 'where did you do your internship', 'previous training'],
      answer: () => ({ text: 'Experience listed here:', items: glance('Internship'), link: scrollTo('journey') }) },
    { keys: /\b(certif|course)/i,
      examples: ['what certifications do you have', 'which courses have you completed', 'any certificates'],
      answer: () => ({ text: 'Certifications:', items: all('.cert-card').map((c) => `${textOf(c.querySelector('.cert-title'))} (${textOf(c.querySelector('.cert-issuer'))})`), link: scrollTo('certifications') }) },
    { keys: /\b(research|paper|ieee|publication)\b/i,
      examples: ['have you written a research paper', 'any publications', 'academic research'],
      answer: () => ({ text: glance('Research').join(' ') }) },
    { keys: /\b(hackathon|sih|award|achievement|recognition)/i,
      examples: ['any achievements or awards', 'did you take part in hackathons', 'what recognition has he received'],
      answer: () => ({ text: `Recognition: ${glance('Recognition').join(' ')}` }) },
    { keys: /\b(e-?books?|notes)\b/i,
      examples: ['do you have e-books', 'study notes you have written'],
      answer: () => ({ text: 'E-books:', items: all('.ebook-card h3').map(textOf), link: scrollTo('ebooks') }) },
    { keys: /\b(hire|hiring|available|availability|open to|job|opportunit|internships?|sde|role)/i,
      examples: ['are you open to internships', 'can we hire you', 'are you looking for a job', 'is he available for work'],
      answer: () => ({ text: textOf(document.querySelector('.hero-status')), link: contactLink }) },
    { keys: /\b(contact|e-?mail|reach|message|touch|connect|linkedin|phone)\b/i,
      examples: ['how can I contact you', 'what is your email address', 'I want to get in touch', 'how do I reach him'],
      answer: () => ({ text: `You can email ${email}, or use the contact form on this page.`, link: contactLink }) },
    { keys: /\b(resume|cv)\b/i,
      examples: ['can I see your resume', 'download CV'],
      answer: () => ({ text: 'You can download the resume here.', link: { label: 'Download resume', run: () => document.getElementById('nav-resume-btn').click() } }) }
  ];

  const UNKNOWN = () => ({ text: 'I can only answer from what is on this portfolio, and I could not find that. You can ask Akash directly.', link: contactLink });

  /* ---------- Exact names first: a project or a skill named in the question ---------- */
  const squash = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
  const mentionsWord = (question, word) => {
    const safeWord = word.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z0-9+#])${safeWord}($|[^a-z0-9+#])`).test(question.toLowerCase());
  };

  const byName = (question) => {
    const q = squash(question);
    const project = projects().find((p) => q.includes(squash(p.name)) || (/lost.*found/.test(q) && /lost/i.test(p.name)));
    if (project) {
      return {
        text: `${project.name}: ${project.built}`,
        items: [`Built with ${project.stack.join(', ')}`],
        link: project.link && { label: textOf(project.link), run: () => window.open(project.link.href, '_blank', 'noopener') }
      };
    }

    const known = new Set();
    skillGroups().forEach((g) => g.tags.forEach((t) => known.add(t)));
    projects().forEach((p) => p.stack.forEach((t) => known.add(t)));
    ['React', 'MVVM', 'JavaScript', 'HTML', 'CSS', 'SQL', 'C', 'Express'].forEach((t) => known.add(t));
    // "C" alone is too easy to match by accident, so it needs a language-style question.
    const skill = Array.from(known).sort((a, b) => b.length - a.length)
      .find((t) => mentionsWord(question, t) && (t !== 'C' || /\b(know|language|code|program)/i.test(question)));
    if (!skill) return null;

    const used = projects().filter((p) => p.stack.some((s) => s.toLowerCase().includes(skill.toLowerCase()))).map((p) => p.name);
    return {
      text: used.length ? `Yes, ${skill} is listed. Projects that use it:` : `Yes, ${skill} is listed in Akash's skills.`,
      items: used,
      link: scrollTo('skills')
    };
  };

  /* ---------- The model ---------- */
  let modelPromise = null;
  let modelReady = false;

  const loadModel = () => {
    if (modelPromise) return modelPromise;
    modelPromise = (async () => {
      const { pipeline } = await import(MODEL_LIBRARY);
      const extract = await pipeline('feature-extraction', MODEL_NAME, { dtype: 'q8' });
      const embed = async (texts) => (await extract(texts, { pooling: 'mean', normalize: true })).tolist();
      const owners = [];
      const examples = [];
      TOPICS.forEach((topic) => topic.examples.forEach((ex) => { owners.push(topic); examples.push(ex); }));
      const vectors = await embed(examples);
      modelReady = true;
      return async (question) => {
        const [q] = await embed([question]);
        let best = null;
        let score = -1;
        vectors.forEach((v, i) => {
          const s = v.reduce((sum, x, j) => sum + x * q[j], 0);
          if (s > score) { score = s; best = owners[i]; }
        });
        return score >= MIN_SCORE ? best : null;
      };
    })();
    return modelPromise;
  };

  const answerFor = async (question) => {
    const named = byName(question);
    if (named) return named;
    const byKeyword = TOPICS.find((t) => t.keys.test(question));
    // While the model is still downloading, answer obvious questions straight away.
    if (!modelReady && byKeyword) return byKeyword.answer();
    try {
      const match = await loadModel();
      const topic = (await match(question)) || byKeyword;
      return topic ? topic.answer() : UNKNOWN();
    } catch (err) {
      if (window.console) console.warn('[portfolio] AI model unavailable:', err);
      return byKeyword ? byKeyword.answer() : UNKNOWN();
    }
  };

  /* ---------- Panel ---------- */
  const openBtn = make('button', 'ask-open', '✦ Ask AI');
  openBtn.type = 'button';
  openBtn.id = 'ask-open-btn';
  openBtn.setAttribute('aria-expanded', 'false');
  dock.insertBefore(openBtn, dock.lastElementChild);

  const panel = make('section', 'ask-panel');
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Ask about Akash');

  const head = make('div', 'ask-head');
  const title = make('div');
  const status = make('small', 'ask-status', 'Answers come from this portfolio. Your question stays in your browser.');
  title.append(make('h2', '', 'Ask about Akash'), status);
  const closeBtn = make('button', 'ask-close', '×');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Close');
  head.append(title, closeBtn);

  const log = make('div', 'ask-log');
  log.setAttribute('aria-live', 'polite');

  const chips = make('div', 'ask-chips');
  const form = make('form', 'ask-form');
  const input = make('input');
  input.type = 'text';
  input.maxLength = 200;
  input.placeholder = 'Ask a question…';
  input.setAttribute('aria-label', 'Your question');
  const sendBtn = make('button', '', 'Ask');
  sendBtn.type = 'submit';
  form.append(input, sendBtn);

  panel.append(head, log, chips, form);
  document.body.appendChild(panel);

  const say = (who, reply) => {
    const bubble = make('div', `ask-msg ask-${who}`);
    bubble.appendChild(make('p', '', reply.text));
    if (reply.items && reply.items.length) {
      const ul = make('ul');
      reply.items.forEach((item) => ul.appendChild(make('li', '', item)));
      bubble.appendChild(ul);
    }
    if (reply.link) {
      const btn = make('button', 'ask-link', reply.link.label);
      btn.type = 'button';
      btn.addEventListener('click', () => { close(); reply.link.run(); });
      bubble.appendChild(btn);
    }
    log.appendChild(bubble);
    log.scrollTop = who === 'bot' ? bubble.offsetTop - log.offsetTop - 8 : log.scrollHeight;
  };

  let busy = false;
  const ask = async (question) => {
    const q = question.trim();
    if (!q || busy) return;
    busy = true;
    say('user', { text: q });
    const thinking = make('div', 'ask-msg ask-bot ask-thinking', 'Thinking…');
    log.appendChild(thinking);
    try {
      const reply = await answerFor(q);
      thinking.remove();
      say('bot', reply);
    } finally {
      thinking.remove();
      busy = false;
    }
  };

  ['What has Akash built?', 'Does Akash know React?', 'Open to internships?', 'How do I contact Akash?'].forEach((q) => {
    const chip = make('button', '', q);
    chip.type = 'button';
    chip.addEventListener('click', () => ask(q));
    chips.appendChild(chip);
  });

  function close() {
    panel.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
  }

  const open = () => {
    panel.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    if (!log.childElementCount) say('bot', { text: 'Hi! Ask me anything about Akash\'s work, skills or education.' });
    input.focus();
    // Download the model only once someone opens the panel, and not on data-saver connections.
    if (!(navigator.connection && navigator.connection.saveData) && !modelPromise) {
      status.textContent = 'Loading the AI model (first visit only)…';
      loadModel()
        .then(() => { status.textContent = 'AI ready. Runs in your browser; answers come from this portfolio.'; })
        .catch(() => { status.textContent = 'AI model unavailable. Using simple keyword answers.'; });
    }
  };

  openBtn.addEventListener('click', () => (panel.hidden ? open() : close()));
  closeBtn.addEventListener('click', () => { close(); openBtn.focus(); });
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); openBtn.focus(); } });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy) return;
    ask(input.value);
    input.value = '';
  });
});
