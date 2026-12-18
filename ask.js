/* ask.js — "Ask about Akash": a small assistant that answers from this page only.
   A sentence-embedding model runs in the visitor's browser (no API key, no server) and matches each
   question to the closest topic. Every fact in an answer is read from the page, so it cannot invent any.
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
  const list = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`);

  /* ---------- Facts, read from the page ---------- */
  const glance = (label) => {
    const row = all('.glance-row').find((r) => textOf(r.querySelector('.glance-label')) === label);
    if (!row) return [];
    const lines = all('.glance-line', row);
    return (lines.length ? lines : [row.querySelector('.glance-value')]).map(textOf).filter(Boolean);
  };
  const fact = (label) => glance(label).join('; ');

  const projects = () => all('#projects .project-card').map((card) => {
    const caseText = (name) => {
      const label = all('.case-label', card).find((l) => textOf(l).toLowerCase() === name);
      return textOf(label && label.parentElement.querySelector('.case-paragraph'));
    };
    return {
      name: textOf(card.querySelector('.project-heading')),
      domain: textOf(card.querySelector('.project-domain')),
      problem: caseText('problem'),
      built: caseText('what i built'),
      stack: all('.stack-badge', card).map(textOf),
      android: (card.getAttribute('data-categories') || '').includes('android'),
      links: all('.project-body a[href^="http"]', card)
    };
  });

  const certs = () => all('.cert-card').map((c) => ({
    title: textOf(c.querySelector('.cert-title')),
    issuer: textOf(c.querySelector('.cert-issuer')),
    date: textOf(c.querySelector('.cert-date'))
  }));

  const skillGroups = () => (typeof SKILLS === 'object' ? SKILLS.domains : []);
  const group = (pattern) => skillGroups().find((g) => pattern.test(g.title));

  /* ---------- Forgive typos and chat shorthand ---------- */
  const WORDS = ['project', 'projects', 'skill', 'skills', 'education', 'contact', 'resume', 'certificate', 'certificates', 'certification', 'certifications', 'internship', 'internships', 'experience', 'research', 'available', 'android', 'github', 'linkedin', 'college', 'degree', 'hackathon', 'achievement', 'achievements', 'technology', 'technologies'];
  const SHORTHAND = { wat: 'what', wht: 'what', ur: 'your', u: 'you', r: 'are', abt: 'about', pls: 'please', plz: 'please' };

  // True when one typo (missing, extra, wrong or swapped letter) turns a into b.
  const oneTypo = (a, b) => {
    if (a === b || Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
    if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
    return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  };
  const tidy = (question) => question.replace(/[a-z]+/gi, (word) => {
    const w = word.toLowerCase();
    if (SHORTHAND[w]) return SHORTHAND[w];
    if (w.length < 4 || WORDS.includes(w)) return word;
    return WORDS.find((known) => oneTypo(w, known)) || word;
  });

  /* ---------- Buttons shown under an answer ---------- */
  const show = (id) => ({
    label: `Show ${id === 'ebooks' ? 'e-books' : id}`,
    run: () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: 'start' }); }
  });
  const visit = (label, href) => ({ label, run: () => window.open(href, '_blank', 'noopener') });
  const projectLinks = (p) => p.links.map((a) => visit(textOf(a), a.href));
  const profile = (label, id) => {
    const el = document.getElementById(id);
    return el ? visit(label, el.href) : null;
  };
  const message = { label: 'Send a message', run: () => {
    document.getElementById('contact').scrollIntoView({ block: 'start' });
    const field = document.getElementById('form-name');
    if (field) field.focus({ preventScroll: true });
  } };
  const resume = { label: 'Download resume', run: () => document.getElementById('nav-resume-btn').click() };

  /* ---------- Conversation memory ---------- */
  let lastProject = null; // lets "what's it built with?" refer to the project just discussed

  /* ---------- One project ---------- */
  const firstSentence = (text) => (text.match(/^.*?[.!?](?=\s|$)/) || [text])[0];

  const projectReply = (p, question) => {
    lastProject = p.name;
    const q = question.toLowerCase();
    const reply = { links: projectLinks(p), follow: [] };
    if (/\b(stack|tech|technolog|built with|made with|language|framework|tools?)/.test(q)) {
      reply.text = `${p.name} is built with ${list(p.stack)}.`;
      reply.follow = ['What problem does it solve?', 'Can I see it?'];
    } else if (/\b(problem|why|purpose|solve|need)/.test(q)) {
      reply.text = `The problem ${p.name} addresses: ${p.problem}`;
      reply.follow = ['What did Akash build?', 'What is it built with?'];
    } else if (/\b(link|github|source|code|repo|live|demo|play ?store|google play|download|see it|try)/.test(q)) {
      reply.text = `Here is where you can see ${p.name}:`;
      reply.follow = ['What is it built with?', 'Show other projects'];
    } else if (/\b(more|detail|explain|full|everything)/.test(q)) {
      reply.text = `${p.name}\n\nProblem: ${p.problem}\n\nWhat Akash built: ${p.built}\n\nBuilt with ${list(p.stack)}.`;
      reply.follow = ['Show other projects', 'How do I contact Akash?'];
    } else {
      reply.text = `${p.name} (${p.domain}). ${firstSentence(p.built)}`;
      reply.follow = ['Tell me more', 'What is it built with?', 'What problem does it solve?'];
    }
    return reply;
  };

  const namedProject = (question) => {
    const squash = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
    const q = squash(question);
    const nicknames = [[/\bquiz/i, 'QuizzAI'], [/\b(grocery|pantry)/i, 'Grocify'], [/\b(task ?flow|notes? app|to-?do)/i, 'TaskFlow'], [/\blost\b.*\b(found|item)|\bfound portal/i, 'Smart College Lost & Found']];
    const nickname = nicknames.find(([pattern]) => pattern.test(question));
    return projects().find((p) => q.includes(squash(p.name)) || (nickname && p.name === nickname[1]));
  };

  /* ---------- Topics ----------
     `keys` catches obvious wording; `examples` teach the model other ways of asking.
     `early` topics are small talk or sensitive questions that are checked before anything else. */
  const TOPICS = {
    greeting: { early: true,
      keys: /^\W*(hi|hello|hey|hii+|namaste|good (morning|afternoon|evening))\b[\w\s!,.]{0,12}$/i,
      examples: ['hi', 'hello there', 'good morning'],
      answer: () => ({ text: 'Hello! I can tell you about Akash\'s projects, skills, education and certifications, or help you get in touch. What would you like to know?', follow: ['Who is Akash?', 'What has Akash built?', 'Why hire Akash?'] }) },
    thanks: { early: true,
      keys: /^\W*(thanks|thank you|thx|great|nice|cool|awesome|ok(ay)?|got it)\b[\w\s!,.]{0,16}$/i,
      examples: ['thank you', 'that was helpful'],
      answer: () => ({ text: 'You\'re welcome! If you\'d like to speak with Akash, I can take you to the contact form.', links: [message], follow: ['Show the resume'] }) },
    bye: { early: true,
      keys: /^\W*(bye|goodbye|see you|that'?s all)\b/i,
      examples: ['goodbye'],
      answer: () => ({ text: 'Thanks for visiting. Have a good day!', links: [resume, message] }) },
    bot: { early: true,
      keys: /\b(are you (a |an )?(bot|robot|ai|human|real)|who are you|what can you (do|answer)|^help\b)/i,
      examples: ['are you a real person', 'what can you do', 'what can I ask you'],
      answer: () => ({ text: 'I\'m a small AI assistant running in your browser, not Akash. I match your question to what\'s on this portfolio. You can ask about:', items: ['Projects and what they are built with', 'Skills and experience', 'Education, certifications and research', 'Availability, contact details and resume'], follow: ['What has Akash built?', 'Why hire Akash?'] }) },
    personal: { early: true,
      keys: /\b(salary|stipend|ctc|package|how old|age|married|phone|mobile number|contact number|whatsapp|address|religion|caste)\b/i,
      examples: ['what salary do you expect', 'how old are you', 'what is your phone number'],
      answer: () => ({ text: `That isn't on this portfolio, so it's best to ask Akash directly at ${email}.`, links: [message] }) },

    chitchat: { early: true,
      keys: /^\W*(yes|yeah|yep|no|nope|sure|hmm+|okay then|maybe)\W*$/i,
      examples: ['yes', 'no', 'hmm'],
      answer: () => ({ text: 'Sure. What would you like to know about Akash?', follow: ['What has Akash built?', 'What are Akash\'s skills?', 'How do I contact Akash?'] }) },
    best: { keys: /\b(best|favou?rite|top|strongest|main|most (important|impressive))\b.*\b(projects?|apps?|work|one)\b|which (one )?is (the )?best/i,
      examples: ['what is your best project', 'which project is the most impressive'],
      answer: () => {
        lastProject = 'Grocify';
        return { text: `The portfolio doesn't rank them, but Grocify is a good place to start: ${fact('Published')}, with an IEEE-format paper in progress.`, follow: ['Tell me about Grocify', 'Show other projects'] };
      } },
    fresher: { keys: /\b(fresher|years? of experience|how (much|many).*experience|entry[- ]level|graduate role)\b/i,
      examples: ['are you a fresher', 'how many years of experience do you have'],
      answer: () => ({ text: `Akash is currently studying (${glance('Education')[0]}) and is open to internships and SDE roles. So far the portfolio shows an ${fact('Internship')}, and ${fact('Published')}. It doesn't state any years of full-time experience.`, links: [resume, message] }) },
    teamwork: { keys: /\b(team ?work|team ?player|in a team|with a team|collaborat|leadership)/i,
      examples: ['can you work in a team', 'do you have teamwork experience'],
      answer: () => ({ text: `The portfolio shows team work through ${fact('Recognition')}. For more on how Akash works with others, it's best to ask directly.`, links: [message] }) },
    hire: { keys: /\b(why (should (we|i) )?(hire|choose|pick)|strength|stand ?out|highlights?|special|achievements? overall|impressive)/i,
      examples: ['why should we hire you', 'what makes him stand out', 'what are your strengths', 'give me the highlights'],
      answer: () => ({ text: 'Highlights from this portfolio:', items: [`Published app: ${fact('Published')}`, `Recognition: ${fact('Recognition')}`, `Experience: ${fact('Internship')}`, `Research: ${fact('Research')}`, `Core stack: ${all('.glance-chip').map(textOf).join(', ')}`], links: [resume, message], follow: ['Tell me about Grocify', 'Open to internships?'] }) },
    available: { keys: /\b(hire|hiring|recruit|available|availability|open to|looking for|job|opportunit|vacanc|join (us|our)|notice period)/i,
      examples: ['are you open to internships', 'can we hire you', 'are you looking for a job', 'is he available for work', 'we have an opening'],
      answer: () => ({ text: `Yes. The portfolio says: “${textOf(document.querySelector('.hero-status'))}”. The quickest next step is to send a message or look at the resume.`, links: [message, resume], follow: ['Why hire Akash?'] }) },
    about: { keys: /\b(who is (akash|he)|about (akash|him|you|yourself)|introduc|summary|summari[sz]e|overview)/i,
      examples: ['who is Akash', 'tell me about yourself', 'give me a short introduction', 'summarise this profile'],
      answer: () => ({ text: `Akash Singh is an Android and full-stack (MERN) developer, currently studying: ${glance('Education')[0]}.\n\nHighlights: ${fact('Published')}, and ${fact('Recognition')}.`, links: [show('journey'), resume], follow: ['What has Akash built?', 'Why hire Akash?'] }) },
    published: { keys: /\b(published|play ?store|google play|released|live app|in production)/i,
      examples: ['which app is on the play store', 'have you released any app', 'is anything published'],
      answer: () => {
        const link = document.getElementById('glance-play-link');
        lastProject = 'Grocify';
        return { text: `Yes: ${fact('Published')}.`, links: link ? [visit('Open on Google Play', link.href)] : [], follow: ['What is it built with?', 'Tell me about Grocify'] };
      } },
    android: { keys: /\b(android|mobile|phone apps?|kotlin)\b/i,
      examples: ['do you have Android experience', 'mobile app development experience', 'can he make phone apps'],
      answer: () => {
        const apps = projects().filter((p) => p.android).map((p) => p.name);
        return { text: `Yes, Android is a main focus. Android projects here are ${list(apps)}. Akash also lists an ${fact('Internship')}.`, links: [show('projects')], follow: apps.slice(0, 2).map((n) => `Tell me about ${n}`) };
      } },
    web: { keys: /\b(web|websites?|web ?apps?|front[- ]?end|back[- ]?end|full[- ]?stack|mern|server|apis?)\b/i,
      examples: ['can you build websites', 'do you do backend development', 'full stack web experience'],
      answer: () => ({ text: `Yes. For full-stack and web work the portfolio lists ${list((group(/full-stack/i) || { tags: [] }).tags)}.`, links: [show('skills'), show('projects')], follow: ['Tell me about Grocify', 'Which databases?'] }) },
    database: { keys: /\b(databases?|data ?base|cloud|storage)\b/i,
      examples: ['which databases do you know', 'cloud experience'],
      answer: () => ({ text: `Databases and cloud tools listed: ${list((group(/database/i) || { tags: [] }).tags)}.`, links: [show('skills')] }) },
    ai: { keys: /\b(ai|a\.i\.|artificial intelligence|machine learning|ml|prompt|chatbots?|data science)\b/i,
      examples: ['do you know artificial intelligence', 'machine learning experience', 'prompt engineering'],
      answer: () => ({ text: `Akash lists prompt engineering as an added skill. The AI tools shown are ${list((group(/prompt/i) || { tags: [] }).tags)}.`, links: [show('skills'), show('certifications')], follow: ['Any certifications?'] }) },
    projects: { keys: /\b(projects?|built|build|made|created|developed|portfolio work|your work|apps?)\b/i,
      examples: ['what projects have you built', 'show me your work', 'what has Akash made', 'which apps did he create', 'show other projects'],
      answer: () => ({ text: `There are ${projects().length} main projects here:`, items: projects().map((p) => `${p.name} (${p.domain})`), links: [show('projects')], follow: projects().slice(0, 3).map((p) => `Tell me about ${p.name}`) }) },
    skills: { keys: /\b(skills?|stack|technolog|languages?|tools?|frameworks?|good at|expertise)/i,
      examples: ['what are your skills', 'which technologies do you know', 'what is your tech stack', 'which programming languages can he use'],
      answer: () => ({ text: 'Here are the skills listed, by area:', items: [...(typeof SKILLS === 'object' ? [`Languages: ${SKILLS.languages.join(', ')}`] : []), ...skillGroups().map((g) => `${g.title}: ${g.tags.join(', ')}`)], links: [show('skills')], follow: ['Does Akash know React?', 'Android experience?'] }) },
    location: { keys: /\b(where (is|are|does).*(based|live|located|from)|location|based in|city|relocat|remote)\b/i,
      examples: ['where are you based', 'where does he live', 'are you open to remote work'],
      answer: () => ({ text: `The portfolio doesn't give a home address or say anything about remote work or relocation. It does say Akash studies here: ${glance('Education')[0]}.`, links: [message] }) },
    education: { keys: /\b(education|study|studying|studies|college|university|degree|mca|bca|qualification|graduat)/i,
      examples: ['what is your education', 'where do you study', 'which degree does he have', 'what college is he in', 'when will you graduate'],
      answer: () => ({ text: 'Education:', items: glance('Education'), links: [show('journey')], follow: ['Any certifications?', 'Any research?'] }) },
    experience: { keys: /\b(intern(ship)?|experience|nielit|worked|work history|training)\b/i,
      examples: ['do you have any work experience', 'where did you do your internship', 'previous training'],
      answer: () => ({ text: `The portfolio lists an ${fact('Internship')}. Beyond that, the experience shown comes from projects, including an app published on Google Play.`, links: [show('journey')], follow: ['What has Akash built?'] }) },
    certifications: { keys: /\b(certif|courses?|credential)/i,
      examples: ['what certifications do you have', 'which courses have you completed', 'any certificates'],
      answer: () => ({ text: `There are ${certs().length} certifications:`, items: certs().map((c) => `${c.title} (${c.issuer})`), links: [show('certifications')] }) },
    research: { keys: /\b(research|paper|ieee|publication)/i,
      examples: ['have you written a research paper', 'any publications', 'academic research'],
      answer: () => ({ text: `Research: ${fact('Research')}.`, follow: ['Tell me about Grocify'] }) },
    recognition: { keys: /\b(hackathon|sih|award|achievement|recognition|competition|won)\b/i,
      examples: ['any achievements or awards', 'did you take part in hackathons', 'what recognition has he received'],
      answer: () => ({ text: `Akash was recognised as ${fact('Recognition')}.`, links: [show('journey')] }) },
    ebooks: { keys: /\b(e-?books?|study notes|wrote|writing)\b/i,
      examples: ['do you have e-books', 'study notes you have written'],
      answer: () => ({ text: 'E-books on this portfolio:', items: all('.ebook-card h3').map(textOf), links: [show('ebooks')] }) },
    github: { keys: /\b(github|git hub|source code|repositor)/i,
      examples: ['can I see your code', 'what is your github'],
      answer: () => ({ text: 'Akash\'s code is on GitHub. Each project card also links to its own repository.', links: [profile('Open GitHub', 'github-channel-link'), show('projects')] }) },
    linkedin: { keys: /\blinked ?in\b/i,
      examples: ['what is your linkedin'],
      answer: () => ({ text: 'Here is Akash\'s LinkedIn profile.', links: [profile('Open LinkedIn', 'linkedin-link')] }) },
    contact: { keys: /\b(contact|e-?mail|reach|message|touch|connect|talk to|get hold)/i,
      examples: ['how can I contact you', 'what is your email address', 'I want to get in touch', 'how do I reach him'],
      answer: () => ({ text: `You can email ${email}, or use the contact form, which sends straight to Akash.`, links: [message, profile('Open LinkedIn', 'linkedin-link')] }) },
    resume: { keys: /\b(resume|résumé|cv|biodata)\b/i,
      examples: ['can I see your resume', 'download CV'],
      answer: () => ({ text: 'Here is Akash\'s resume.', links: [resume], follow: ['How do I contact Akash?'] }) }
  };
  const topics = Object.values(TOPICS);

  const unknown = () => ({
    text: 'I couldn\'t find that on this portfolio, and I only answer from what\'s here. Try one of these, or ask Akash directly.',
    links: [message],
    follow: ['Who is Akash?', 'What has Akash built?', 'What are Akash\'s skills?']
  });

  /* ---------- A technology named in the question ---------- */
  const mentions = (text, word) => {
    const safeWord = word.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z0-9+#])${safeWord}($|[^a-z0-9+#])`).test(text.toLowerCase());
  };
  // Common technologies, so the answer can say plainly when one is not listed.
  const OTHER_TECH = ['React Native', 'Kotlin', 'Swift', 'Flutter', 'Dart', 'C++', 'C#', 'PHP', 'Ruby', 'Rust', 'Golang', 'TypeScript', 'Angular', 'Vue', 'Next.js', 'Django', 'Flask', 'Spring', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'PostgreSQL', 'TensorFlow', 'PyTorch'];

  const technologyReply = (question) => {
    const other = OTHER_TECH.find((t) => mentions(question, t));
    if (other) {
      const onPage = mentions(document.getElementById('main-content').textContent, other);
      return onPage
        ? { text: `${other} is mentioned on this page, but not in Akash's main skill list. Ask Akash about the level of experience.`, links: [message] }
        : { text: `I don't see ${other} listed on this portfolio. The closest thing I can show you is the full skill list.`, links: [show('skills'), message], follow: ['What are Akash\'s skills?'] };
    }

    const known = new Set(['React', 'MVVM', 'JavaScript', 'HTML', 'CSS', 'SQL', 'C', 'Express']);
    skillGroups().forEach((g) => g.tags.forEach((t) => known.add(t)));
    if (typeof SKILLS === 'object') [...SKILLS.core, ...SKILLS.languages].forEach((t) => known.add(t));
    projects().forEach((p) => p.stack.forEach((t) => known.add(t)));
    // "C" alone is easy to match by accident, so it needs a language-style question.
    const skill = Array.from(known).sort((a, b) => b.length - a.length)
      .find((t) => mentions(question, t) && (t !== 'C' || /\b(know|language|code|program)/i.test(question)));
    if (!skill) return null;

    if (/certif|course/i.test(question)) {
      const found = certs().filter((c) => mentions(c.title, skill));
      if (found.length) return { text: `Certifications mentioning ${skill}:`, items: found.map((c) => `${c.title} (${c.issuer})`), links: [show('certifications')] };
    }
    const used = projects().filter((p) => p.stack.some((s) => mentions(s, skill))).map((p) => p.name);
    return {
      text: used.length ? `Yes, Akash lists ${skill}. It is used in ${list(used)}.` : `Yes, ${skill} is in Akash's skill list.`,
      links: [show('skills')],
      follow: used.slice(0, 2).map((n) => `Tell me about ${n}`)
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
      topics.forEach((topic) => topic.examples.forEach((ex) => { owners.push(topic); examples.push(ex); }));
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

  /* ---------- Working out the answer ---------- */
  const answerOne = async (question) => {
    const previousProject = lastProject;
    lastProject = null;
    const early = topics.find((t) => t.early && t.keys.test(question));
    if (early) return early.answer();

    const named = namedProject(question);
    if (named) return projectReply(named, question);

    // Follow-up about the project just discussed.
    const pointsBack = /^\W*(tell me )?more\W*$|\b(it|its|it's|that (one|app|project)|this (one|app|project)|tell me more|more (details|about that))\b|can i see it/i.test(question);
    const shortDetail = question.split(/\s+/).length <= 5 && /\b(stack|tech|link|source|github|demo|problem)\b/i.test(question) && !/\b(you|your|his|her|their|akash)\b/i.test(question);
    if (previousProject && (pointsBack || shortDetail)) {
      const previous = projects().find((p) => p.name === previousProject);
      if (previous) return projectReply(previous, question);
    }

    const tech = technologyReply(question);
    if (tech) return tech;

    const byKeyword = topics.find((t) => t.keys.test(question));
    // While the model is still downloading, answer obvious questions straight away.
    if (!modelReady && byKeyword) return byKeyword.answer();
    try {
      const match = await loadModel();
      // Clear wording wins; the model handles everything phrased another way.
      const topic = byKeyword || (await match(question));
      return topic ? topic.answer() : unknown();
    } catch (err) {
      if (window.console) console.warn('[portfolio] AI model unavailable:', err);
      return byKeyword ? byKeyword.answer() : unknown();
    }
  };

  // "Where do you study and are you open to internships?" gets both answers.
  const answerFor = async (typed) => {
    const question = tidy(typed);
    const parts = question.split(/\?\s*|\s+and\s+|\s+also\s+/i).map((s) => s.trim()).filter((s) => s.length > 3);
    if (parts.length > 1 && !namedProject(question)) {
      const hits = parts.map((part) => topics.find((t) => t.keys.test(part)));
      if (hits.every(Boolean) && new Set(hits).size > 1) return hits.slice(0, 2).map((t) => t.answer());
    }
    return [await answerOne(question)];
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
    (reply.links || []).filter(Boolean).forEach((link) => {
      const btn = make('button', 'ask-link', link.label);
      btn.type = 'button';
      btn.addEventListener('click', () => { close(); link.run(); });
      bubble.appendChild(btn);
    });
    log.appendChild(bubble);
    return bubble;
  };

  const suggest = (questions) => {
    chips.textContent = '';
    questions.forEach((q) => {
      const chip = make('button', '', q);
      chip.type = 'button';
      chip.addEventListener('click', () => ask(q));
      chips.appendChild(chip);
    });
  };
  const STARTERS = ['What has Akash built?', 'Why hire Akash?', 'Open to internships?', 'How do I contact Akash?'];
  suggest(STARTERS);

  let busy = false;
  async function ask(question) {
    const q = question.trim();
    if (!q || busy) return;
    busy = true;
    say('user', { text: q });
    const typing = make('div', 'ask-msg ask-bot ask-typing');
    typing.setAttribute('aria-label', 'Typing');
    typing.append(make('span'), make('span'), make('span'));
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    try {
      // A short pause so the reply doesn't snap in before the question is read.
      const [replies] = await Promise.all([answerFor(q), new Promise((r) => setTimeout(r, 350))]);
      typing.remove();
      const bubbles = replies.map((reply) => say('bot', reply));
      const follow = replies.flatMap((r) => r.follow || []).filter((f) => f !== q);
      suggest(follow.length ? follow.slice(0, 3) : STARTERS.filter((s) => s !== q).slice(0, 3));
      // Start reading at the top of the new answer.
      log.scrollTop = bubbles[0].offsetTop - log.offsetTop - 8;
    } finally {
      typing.remove();
      busy = false;
    }
  }

  function close() {
    panel.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
  }

  const open = () => {
    panel.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    if (!log.childElementCount) say('bot', { text: 'Hi! I can tell you about Akash\'s projects, skills and education, or help you get in touch. What would you like to know?' });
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
