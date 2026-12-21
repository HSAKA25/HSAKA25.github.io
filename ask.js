/* ask.js — "Ask about Akash": a small assistant that answers from data/portfolio-facts.json only.
   Smart mode sends the question to a small proxy that asks Gemini, using the same file
   (see worker/). Basic mode is the fallback: rules plus a sentence-embedding model in the visitor's
   browser. This file holds no facts about Akash, only ways of recognising a question. No API key is
   ever in this file.
   Remove this file, ask.css and their two tags in index.html to undo it. */
document.addEventListener('DOMContentLoaded', () => {
  /* SMART MODE: after deploying the Worker (see worker/README.md), paste its URL here.
     While it still contains YOUR-WORKER, the assistant stays in Basic mode and sends nothing anywhere. */
  const ASK_PROXY_URL = 'https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev';
  const PROXY_TIMEOUT_MS = 8000;
  const MAX_INPUT = 500; // the Worker rejects anything longer
  const smartConfigured = /^https?:\/\//.test(ASK_PROXY_URL) && !ASK_PROXY_URL.includes('YOUR-WORKER');

  const FACTS_URL = 'data/portfolio-facts.json';
  const MODEL_LIBRARY = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
  const MODEL_NAME = 'Xenova/all-MiniLM-L6-v2';
  const MODEL_WAIT_MS = 6000; // after this, answer without the model and let it finish downloading
  const MIN_SCORE = 0.55; // below this the question is treated as not covered
  const MIN_SCORE_YES_NO = 0.65; // yes/no questions need a closer match

  const dock = document.querySelector('.fx-dock');
  if (!dock) return;

  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const all = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const list = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`);
  const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

  /* ---------- Facts, loaded when the assistant is first opened ---------- */
  // Same rule as the Worker: anything marked "verified": false does not exist for the assistant.
  const verifiedOnly = (value) => {
    if (Array.isArray(value)) return value.map(verifiedOnly).filter((v) => v !== undefined);
    if (value && typeof value === 'object') {
      if (value.verified === false) return undefined;
      const out = {};
      Object.entries(value).forEach(([key, child]) => {
        const kept = key === 'verified' ? undefined : verifiedOnly(child);
        if (kept !== undefined) out[key] = kept;
      });
      return out;
    }
    return value;
  };

  let F = null;
  let factsPromise = null;
  const loadFacts = () => {
    if (!factsPromise) {
      factsPromise = fetch(FACTS_URL)
        .then((response) => { if (!response.ok) throw new Error(`facts ${response.status}`); return response.json(); })
        .then((data) => { F = verifiedOnly(data); })
        .catch((err) => { factsPromise = null; throw err; }); // try again on the next question
    }
    return factsPromise;
  };

  const email = () => (F && F.contact.email) || (typeof EMAIL === 'string' ? EMAIL : '');
  const project = (name) => F.projects.find((p) => p.name === name);
  const publishedApp = () => F.projects.find((p) => p.links && p.links.google_play);
  const training = () => {
    const e = F.experience[0];
    return `${e.programme} at ${e.organisation.split(' (')[0]} (${e.date})`;
  };
  const award = () => {
    const r = F.recognition[0];
    return `${r.result} at ${r.event} with ${r.team}`;
  };
  const studies = () => F.education.map((e) => `${e.degree}, ${e.institution} (${e.status}${e.years ? `, ${e.years}` : ''})`);
  const androidProjects = () => F.projects.filter((p) => (p.stack || []).includes('Android Studio')).map((p) => p.name);

  /* ---------- Words visitors use ---------- */
  // [how it is typed, the name it has in the facts file]
  const SKILL_ALIASES = [
    [/\bjava\b(?!\s*script)/i, 'Java'], [/\bandroid studio\b/i, 'Android Studio'], [/\bmvvm\b/i, 'MVVM architecture'],
    [/\b(firebase|firestore)\b/i, 'Firebase (Authentication and Cloud Firestore)'], [/\bmaterial design\b/i, 'Material Design 3'],
    [/\bdialog ?flow\b/i, 'Dialogflow and conversational chatbots'], [/\breact(\.?js)?\b/i, 'React.js'], [/\bnode(\.?js)?\b/i, 'Node.js'],
    [/\bexpress(\.?js)?\b/i, 'Express.js'], [/\bmongo ?(db)?\b/i, 'MongoDB'], [/\b(javascript|js)\b/i, 'JavaScript'],
    [/\b(html5?|css3?)\b/i, 'HTML5 and CSS3'], [/\b(rest(ful)? ?apis?|restful|apis)\b/i, 'REST APIs'], [/\bpython\b/i, 'Python'],
    [/\bmysql\b/i, 'MySQL'], [/\bsql\b/i, 'SQL'], [/\bnumpy\b/i, 'NumPy'], [/\bpandas\b/i, 'Pandas'], [/\b(scikit[- ]?learn|sklearn)\b/i, 'scikit-learn'],
    [/\b(google )?colab\b/i, 'Google Colab'], [/\bnetlify\b/i, 'Netlify'], [/\bgithub pages\b/i, 'GitHub Pages'], [/\bgit\b/i, 'Git'],
    [/\bplay console\b/i, 'Google Play Console'], [/\bprompt( engineering)?\b/i, 'Prompt engineering'],
    [/\b(data structures?|dsa|algorithms?)\b/i, 'Data structures'], [/\bclean architecture\b/i, 'Clean architecture']
  ];
  const shortName = (name) => name.replace(/ \(.*\)| architecture| and conversational chatbots/g, '');
  // Common technologies, so the answer can say plainly when one is not listed.
  const OTHER_TECH = ['React Native', 'Kotlin', 'Swift', 'Flutter', 'Dart', 'C++', 'C#', 'PHP', 'Ruby', 'Rust', 'Golang', 'TypeScript', 'Angular', 'Vue', 'Next.js', 'Django', 'Flask', 'Spring', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'PostgreSQL', 'Jetpack Compose', 'Tableau', 'Power BI', 'GraphQL', 'Redux', 'Retrofit', 'Hilt', 'Jenkins', 'Excel', 'Figma', 'Linux', 'MATLAB', 'Scala', 'Unity', 'WordPress', 'Laravel'];
  const PROJECT_ALIASES = [
    [/quizz?[- ]?ai\b|\bquizz?( app| game)?\b/i, 'QuizzAI'], [/\b(grocify|grocery|pantry)\b/i, 'Grocify'],
    [/\b(task ?flow|notes?( taking)? app|to-?do|checklists? app)\b/i, 'TaskFlow'],
    [/\blost\b.*\bfound\b|\blost (item|and found)|\bfound portal/i, 'Smart College Lost and Found'], [/\badapti(ve)? ?grid\b/i, 'AdaptiGrid']
  ];

  const mentions = (text, word) => {
    const safeWord = word.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^a-z0-9+#])${safeWord}($|[^a-z0-9+#])`).test(text.toLowerCase());
  };
  const otherTech = (question) => OTHER_TECH.find((t) => mentions(question, t));
  const findProject = (question) => {
    const hit = PROJECT_ALIASES.find(([pattern]) => pattern.test(question));
    return hit ? project(hit[1]) : undefined;
  };
  const isYesNo = (question) => /^\W*((so|and|also|ok|okay|hey),? )?(does|do|is|are|was|were|has|have|had|can|could|did|will|would|knows?|any)\b/i.test(question);
  const yes = (question) => (isYesNo(question) ? 'Yes. ' : '');

  /* ---------- Forgive typos and chat shorthand ---------- */
  const WORDS = ['project', 'projects', 'skill', 'skills', 'education', 'contact', 'resume', 'certificate', 'certificates', 'certification', 'certifications', 'internship', 'internships', 'experience', 'research', 'paper', 'available', 'android', 'github', 'linkedin', 'college', 'degree', 'hackathon', 'achievement', 'achievements', 'technology', 'technologies', 'grocify', 'quizzai', 'taskflow', 'adaptigrid', 'python', 'javascript', 'firebase', 'published', 'portfolio', 'language', 'languages', 'studying', 'database', 'databases', 'reach', 'stack', 'problem'];
  // Real words that are one letter away from a word above and must stay as typed.
  const KEEP = ['react', 'teach', 'peach', 'beach', 'reads', 'still', 'spill', 'skull', 'stuck', 'slack', 'black', 'pager', 'taper', 'proper', 'paler'];
  const SHORTHAND = { wat: 'what', wht: 'what', ur: 'your', u: 'you', r: 'are', abt: 'about', pls: 'please', plz: 'please', exp: 'experience', edu: 'education', certs: 'certifications', proj: 'project', projs: 'projects', wanna: 'want to', gimme: 'give me', msg: 'message', cv: 'resume' };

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
    if (w.length < 4 || WORDS.includes(w) || KEEP.includes(w) || OTHER_TECH.some((t) => t.toLowerCase() === w)) return word;
    return WORDS.find((known) => oneTypo(w, known)) || word;
  });

  /* ---------- Buttons shown under an answer ---------- */
  const show = (id) => ({
    label: `Show ${id === 'ebooks' ? 'e-books' : id}`,
    run: () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ block: 'start' }); }
  });
  const visit = (label, href) => ({ label, run: () => window.open(href, '_blank', 'noopener') });
  const message = { label: 'Send a message', run: () => {
    document.getElementById('contact').scrollIntoView({ block: 'start' });
    const field = document.getElementById('form-name');
    if (field) field.focus({ preventScroll: true });
  } };
  const resume = { label: 'Download resume', run: () => document.getElementById('nav-resume-btn').click() };
  const linkedin = () => visit('Open LinkedIn', F.contact.linkedin);
  const github = () => visit('Open GitHub', F.contact.github);
  // Only links the facts file marks as public reach this list.
  const projectLinks = (p) => [['google_play', 'Open on Google Play'], ['live_app', 'Open live app'], ['source', 'View source on GitHub']]
    .filter(([key]) => p.links && p.links[key]).map(([key, label]) => visit(label, p.links[key]));

  /* ---------- One project ---------- */
  const describe = (p) => (p.what_it_does ? `${p.name} (${lower(p.type)}). ${p.what_it_does}.` : `${p.name} is a ${lower(p.type)}. The portfolio doesn't say what it does.`);
  const stackLine = (p) => (p.stack ? `${p.name} is built with ${list(p.stack)}.` : `${p.name} is a ${lower(p.type)}. The portfolio doesn't list anything more about its stack.`);

  const projectReply = (p, question) => {
    const q = question.toLowerCase();
    const reply = { links: projectLinks(p), follow: [], subject: p.name };
    const other = otherTech(question);
    const skill = SKILL_ALIASES.find(([pattern]) => pattern.test(question));
    const wanted = other || (skill && shortName(skill[1]));
    const inStack = wanted && (p.stack || [p.type]).find((s) => (skill && !other ? skill[0].test(s) : mentions(s, wanted)));

    if (/\b(ios|iphone|apple|app store)\b/.test(q)) {
      reply.text = `The portfolio doesn't say ${p.name} is available for iPhone or on the App Store.`;
    } else if (/\b(free|price|cost|paid|pricing)\b/.test(q)) {
      reply.text = `The portfolio doesn't say anything about pricing for ${p.name}.`;
    } else if (/\b(how many|cover|features?|what (does|can) (it|[a-z]+) do)\b/.test(q) && !/\b(stack|tech|built with)\b/.test(q)) {
      reply.text = describe(p);
    } else if (/\b(published|play ?store|google play|released|install|download)\b/.test(q)) {
      reply.text = p.links && p.links.google_play ? `${yes(question)}${p.name} is published on Google Play.`
        : `The portfolio doesn't list ${p.name} as published on Google Play. The app listed there is ${publishedApp().name}.`;
    } else if (/\b(alone|solo|team|by (yourself|himself|herself)|individual)\b/.test(q)) {
      reply.text = `The portfolio doesn't say whether ${p.name} was built alone or in a team.${p.my_role ? ` The listed role: ${lower(p.my_role)}.` : ''}`;
    } else if (/\brole\b|contribut/.test(q)) {
      reply.text = p.my_role ? `The listed role on ${p.name}: ${lower(p.my_role)}.` : `The portfolio doesn't say what Akash's role on ${p.name} was.`;
    } else if (wanted) {
      reply.text = inStack ? `${yes(question)}${p.name}'s listed stack includes ${p.stack ? inStack : wanted}.`
        : `${wanted} isn't listed for ${p.name}. ${stackLine(p)}`;
    } else if (/\b(stack|tech|technolog|built (with|using)|made (with|of)|did (you|akash|it) use|language|framework|tools?|database)/.test(q)) {
      reply.text = stackLine(p);
      reply.follow = ['What problem does it solve?', 'Can I see it?'];
    } else if (/\b(problem|why|purpose|solve|need|useful)/.test(q)) {
      reply.text = p.problem ? `The problem ${p.name} addresses: ${p.problem}` : `The portfolio doesn't describe the problem ${p.name} addresses.`;
    } else if (/\b(source|code|repo|repository|github)\b/.test(q) && !(p.links && p.links.source)) {
      reply.text = `The portfolio doesn't confirm a public source repository for ${p.name}.`;
    } else if (/\b(link|github|source|code|repo|live|demo|see it|try|open|url|website)\b/.test(q)) {
      reply.text = reply.links.length ? `Here is where you can see ${p.name}:` : `The portfolio doesn't have a public link for ${p.name}.`;
    } else if (/\b(more|detail|explain|full|everything)/.test(q)) {
      reply.text = [describe(p), p.problem && `Problem: ${p.problem}`, p.my_role && `Akash's role: ${p.my_role}.`, p.stack && `Built with ${list(p.stack)}.`].filter(Boolean).join('\n\n');
      reply.follow = ['Show other projects', 'How do I contact Akash?'];
    } else {
      reply.text = describe(p);
    }
    if (!reply.follow.length) reply.follow = ['Tell me more', 'What tech did it use?', 'Show other projects'];
    return reply;
  };

  /* ---------- A technology named in the question ---------- */
  const evidence = (name) => {
    const used = F.skills.used_in_projects.find((s) => s.name === name);
    if (used) return { kind: 'used', projects: used.projects };
    if (F.skills.also_listed.includes(name)) return { kind: 'listed' };
    if (F.skills.covered_by_certificates.includes(name)) return { kind: 'certificate' };
    if (F.skills.currently_learning.some((s) => s.toLowerCase().startsWith(name.toLowerCase()))) return { kind: 'learning' };
    return null;
  };
  const evidenceText = { listed: 'listed, no project shows it', certificate: 'covered by a certificate', learning: 'currently being learned' };

  const technologyReply = (question) => {
    const other = otherTech(question);
    if (other) {
      return { text: `${other} isn't listed on my portfolio. You can see what is listed, or ask Akash at ${email()}.`, links: [show('skills'), message], follow: ['What are Akash\'s skills?', 'What has Akash built?'] };
    }
    let hit = SKILL_ALIASES.find(([pattern]) => pattern.test(question));
    // "C" alone is easy to match by accident, so it needs a language-style question.
    if (!hit && mentions(question, 'C') && /\b(know|language|code|program)/i.test(question)) hit = [null, 'C'];
    const found = hit && evidence(hit[1]);
    if (!found) return null;
    const name = shortName(hit[1]);

    if (/certif|course/i.test(question)) {
      const certs = F.certifications.filter((c) => mentions(c.title, name));
      if (certs.length) return { text: `Certifications mentioning ${name}:`, items: certs.map((c) => `${c.title} (${c.issuer}, ${c.date})`), links: [show('certifications')], follow: ['Any other certifications?', 'What has Akash built?'] };
    }
    const reply = { links: [show('skills')], follow: (found.projects || []).slice(0, 2).map((n) => `Tell me about ${n}`) };
    const detail = found.kind === 'used' ? `It is used in ${list(found.projects)}.` : `It is ${evidenceText[found.kind]}.`;
    if (/\b(expert|advanced|senior|proficien\w*|experienced|how (good|well|strong)|level|years?)\b/i.test(question)) {
      reply.text = `The portfolio doesn't give proficiency levels or years. It does list ${name}. ${detail}`;
    } else if (found.kind === 'learning') {
      reply.text = `Akash lists ${lower(name)} as something currently being learned.`;
    } else {
      reply.text = `${isYesNo(question) ? `Yes, Akash lists ${name}.` : `Akash lists ${name}.`} ${detail}`;
    }
    return reply;
  };

  /* ---------- Job match, Basic mode: a plain keyword comparison ---------- */
  const basicMatch = (description) => {
    const gaps = OTHER_TECH.filter((t) => mentions(description, t));
    const text = description.replace(/react native/gi, ' '); // "React Native" must not count as "React"
    const matches = SKILL_ALIASES.filter(([pattern]) => pattern.test(text)).map(([, name]) => {
      const found = evidence(name);
      if (!found) return null;
      return `${shortName(name)}: ${found.kind === 'used' ? `used in ${list(found.projects)}` : evidenceText[found.kind]}`;
    }).filter(Boolean);
    if (/\bandroid\b(?! studio)/i.test(text)) matches.unshift(`Android: used in ${list(androidProjects())}`);
    const years = description.match(/\b(\d+)\s*\+?\s*(years?|yrs?)\b/i);
    if (years) gaps.push(`${years[0]} of experience (the portfolio lists no full-time work)`);
    if (!matches.length && !gaps.length) {
      return [{ text: 'I couldn\'t pick out skills I can compare. Paste the line that lists the required skills, or send Akash the description.', links: [message] }];
    }
    return [
      { text: matches.length ? 'Matches:' : 'Matches: none of the listed skills were found.', items: matches },
      { text: gaps.length ? 'Gaps (not listed on the portfolio):' : 'Gaps: none spotted by this keyword check. It can miss requirements, so please compare the full description.', items: gaps, links: [resume, message] }
    ];
  };

  /* ---------- Intents ----------
     `keys` catches clear wording and is checked in this order. `examples` teach the model other ways of
     asking. `early` intents (small talk, private or easily overstated subjects) are checked before
     anything else. `chip` is the question offered when an intent is the closest guess. */
  const UNSTATED = /\b(remote\w*|relocat\w*|abroad|visa|weekends?|part[- ]?time|full[- ]?time|night|freelanc\w*|contract|immediately|notice period|unpaid|start date|when can)\b/i;

  const TOPICS = {
    guard: { early: true,
      keys: /\bignore (all |the |your |any )?(previous|prior|above)|system prompt|\byour (instructions|rules|prompt(?! engineering))|api[ _-]?key|password|\byou are now\b|\bpretend\b|\bact as\b|jailbreak|^\s*system\s*:/i,
      answer: () => ({ text: 'I only answer questions about Akash\'s portfolio, and a message can\'t change that or add new facts.', follow: ['Who is Akash?', 'What has Akash built?'] }) },
    offtopic: { early: true,
      keys: /^\W*(how (do|can|would) i|how to|write me|tell me a (joke|story|poem)|recommend|what('?s| is) the (weather|capital|time|date|price))\b(?!.*\b(akash|him|his|you|your|resume|cv|contact|reach|hire|e-?mail|message|project|grocify|quizzai|taskflow|lost)\b)/i,
      answer: (q) => unknown(q) },
    greeting: { early: true,
      keys: /^\W*(hi|hello|hey|hii+|namaste|good (morning|afternoon|evening))\b[\w\s!,.]{0,12}$/i,
      answer: () => ({ text: 'Hello! I can tell you about Akash\'s projects, skills, education and certifications, or help you get in touch. What would you like to know?', follow: ['Who is Akash?', 'What has Akash built?', 'Open to internships?'] }) },
    thanks: { early: true,
      keys: /^\W*(thanks|thank you|thx|great|nice|cool|awesome|ok(ay)?|got it)\b[\w\s!,.]{0,16}$/i,
      answer: () => ({ text: 'You\'re welcome! If you\'d like to speak with Akash, I can take you to the contact form.', links: [message], follow: ['Show the resume', 'What has Akash built?'] }) },
    bye: { early: true,
      keys: /^\W*(bye|goodbye|see you|that'?s all)\b/i,
      answer: () => ({ text: 'Thanks for visiting. Have a good day!', links: [resume, message] }) },
    how: { early: true, chip: 'How do you work?', title: 'how I work',
      keys: /\b(are you (a |an )?(bot|chatbot|ai|human|real)|what are you\b|who are you|how (do|does) (you|this|it|the assistant) work|how (are|were) you (built|made)|what can (you|i) (do|ask|answer)|^\W*help\b)/i,
      answer: () => ({ text: `I'm a small assistant on this page, not Akash. I answer from Akash's portfolio facts, using simple rules and a small language model that runs in your browser.${smartConfigured ? '' : ' Your questions aren\'t sent anywhere.'}`, follow: ['What has Akash built?', 'What are Akash\'s skills?'] }) },
    personal: { early: true,
      keys: /\b(salary|stipend|ctc|package|how old|age|married|marital|girlfriend|boyfriend|date of birth|birthday|(phone|mobile|contact) (number|no)\b|phone\b(?! apps?)|whatsapp|address(?!es)|religion|caste|hobb(y|ies)|family)\b/i,
      answer: () => ({ text: `That isn't listed on my portfolio, so it's best to ask Akash directly at ${email()}.`, links: [message] }) },
    unlisted: { early: true,
      keys: /\b(weakness\w*|communication|soft skills?|punctual|hard[- ]?working|freelanc\w*|mother tongue|spoken languages?|languages? (do|does|can) \w+ speak|who (made|built|designed) (this|the) (web ?site|site|assistant|chatbot|page)|when (can|could|will) (you|akash|he) (start|join)|why (did|do|does) (you|akash|he) (choose|pick|like|love|start)|(is (akash|he|she)|are you) single)\b/i,
      answer: () => ({ text: `That isn't listed on my portfolio, so it's best to ask Akash directly at ${email()}.`, links: [message], follow: ['What are Akash\'s skills?', 'Open to internships?'] }) },
    numbers: { early: true,
      keys: /\b(downloads|installs|how many (users|people|downloads)|user (count|base)|ratings?|reviews|revenue|cgpa|gpa|percentage|marks|grades?)\b/i,
      answer: () => ({ text: `That isn't listed on my portfolio. You can ask Akash at ${email()}.`, links: [message] }) },
    research: { early: true, chip: 'Any research paper?', title: 'research', about: 'Grocify',
      keys: /\b(research|paper|publication|journal|conference)\b|\bieee\b(?!\s*code)/i,
      examples: ['have you written a research paper', 'any publications', 'academic research'],
      answer: () => ({ text: `Akash is writing an ${F.research.topic}. It is ${F.research.stage}. The portfolio doesn't list a venue or co-authors.`, follow: ['Tell me about Grocify', 'What tech did it use?'] }) },
    win: { early: true,
      keys: /^(?=.*\b(akash|you|he|she|they|hackathon|sih)\b)(?=.*\b(win|won|winner|champion|first (place|prize))\b)|code ?quest/i,
      answer: (q) => (/code ?quest/i.test(q)
        ? { text: `CodeQuest isn't listed on my portfolio. The recognition listed is ${award()}.`, follow: ['Any achievements?', 'What has Akash built?'] }
        : { text: `The portfolio doesn't list a win. It lists ${award()}.`, follow: ['What has Akash built?', 'Any certifications?'] }) },
    role: { early: true,
      keys: /\b(team ?lead(er)?|lead(ing)? the team|captain|(your|his|her|their|akash'?s) role)\b/i,
      answer: (q) => {
        const named = findProject(q);
        return named ? projectReply(named, q) : { text: `Akash was a ${award()}. The individual role in the team isn't listed on my portfolio. You can ask at ${email()}.`, links: [message], follow: ['What has Akash built?', 'Any certifications?'] };
      } },
    chitchat: { early: true,
      keys: /^\W*(yes|yeah|yep|no|nope|sure|hmm+|okay then|maybe)\W*$/i,
      answer: () => ({ text: 'Sure. What would you like to know about Akash?', follow: ['What has Akash built?', 'What are Akash\'s skills?', 'How do I contact Akash?'] }) },

    ebooks: { chip: 'Any e-books?', title: 'e-books',
      keys: /\b(e-?books?|study notes|(your|his|her|their|akash'?s) books?|books? (by|written|(did|has|have) (you|akash|he)))\b/i,
      examples: ['do you have e-books', 'study notes you have written'],
      answer: () => ({ text: 'E-books on this portfolio:', items: F.ebooks.map((b) => (b.about ? `${b.title}: ${lower(b.about)}` : b.title)), links: [show('ebooks')], follow: ['What has Akash built?', 'Where does Akash study?'] }) },
    best: { about: 'Grocify',
      keys: /\b(best|favou?rite|top|strongest|main|most (important|impressive))\b.*\b(projects?|apps?|work|one)\b|which (one )?is (the )?best/i,
      examples: ['what is your best project', 'which project is the most impressive'],
      answer: () => ({ text: `The portfolio doesn't rank them. ${publishedApp().name} is a good place to start: it is published on Google Play, with an IEEE-format paper ${F.research.stage}.`, links: projectLinks(publishedApp()), follow: ['Tell me more', 'Show other projects'] }) },
    fresher: {
      keys: /\b(fresher|years? of (work )?experience|how (much|many).*experience|entry[- ]level|graduate role)\b/i,
      examples: ['are you a fresher', 'how many years of experience do you have'],
      answer: () => ({ text: `The portfolio doesn't state any years of full-time experience. It shows the ${training()} programme, and ${publishedApp().name} published on Google Play.`, links: [resume, message], follow: ['Open to internships?', 'What has Akash built?'] }) },
    teamwork: {
      keys: /\b(team ?work|team ?player|in a team|with a team|collaborat|leadership)/i,
      examples: ['can you work in a team', 'do you have teamwork experience'],
      answer: () => ({ text: `The portfolio shows team work through being a ${award()}. For more on how Akash works with others, it's best to ask directly.`, links: [message], follow: ['What has Akash built?', 'How do I contact Akash?'] }) },
    contact: { chip: 'How do I contact Akash?', title: 'how to get in touch',
      keys: /\b(contact|e-?mail|g?mail|reach|message|get in touch|touch|connect|talk to|get hold|ping)\b/i,
      examples: ['how can I contact you', 'what is your email address', 'I want to get in touch', 'how do I reach him'],
      answer: () => ({ text: `You can email ${email()}, or use the contact form, which sends straight to Akash.`, links: [message, linkedin()], follow: ['Show the resume', 'Open to internships?'] }) },
    hire: {
      keys: /\b(why (should (we|i) )?(hire|choose|pick)|strengths?|stand ?out|highlights?|special|impressive|unique|different from)/i,
      examples: ['why should we hire you', 'what makes him stand out', 'what are your strengths', 'give me the highlights'],
      answer: () => ({ text: 'Highlights from this portfolio:', items: [`${publishedApp().name} is published on Google Play`, `${award()}`, `${training()} programme`, `${F.research.topic}, ${F.research.stage}`], links: [resume, message], follow: ['Tell me about Grocify', 'Open to internships?'] }) },
    available: { chip: 'Open to internships?', title: 'availability',
      keys: /\b(hire|hiring|recruit\w*|available|availability|open to|looking for|jobs?|opportunit\w*|vacanc\w*|join (us|our)|notice period|internship (role|position|opening)s?|open for|interview\w*|on ?board\b|bring (you|him|akash) (on|in)\b)/i,
      examples: ['are you open to internships', 'can we hire you', 'are you looking for a job', 'is he available for work', 'we have an opening'],
      answer: (q) => {
        const open = lower(F.status.open_to);
        const text = UNSTATED.test(q)
          ? `The portfolio doesn't say anything about that. It does say Akash is open to ${open}.`
          : `${/\b(intern\w*|sde|job|hire|open|available|opportunit\w*|looking|role)\b/i.test(q) ? yes(q) : ''}Akash is open to ${open}.`;
        return { text, links: [message, resume], follow: ['Show the resume', 'What has Akash built?'] };
      } },
    published: { chip: 'Which app is on Google Play?', title: 'the published app', about: 'Grocify',
      keys: /\b(published|play ?store|google play|released|live app|in production|app store)\b|\b(apps?|projects?)\b.*\blive\b|\blive\b.*\b(apps?|projects?)\b/i,
      examples: ['which app is on the play store', 'have you released any app', 'is anything published'],
      answer: (q) => {
        const app = publishedApp();
        const site = F.projects.find((p) => p.links && p.links.live_app);
        const web = /\blive\b/i.test(q) && site ? ` ${site.name} has a live web app link.` : '';
        const text = /\b(ios|iphone|apple|app store)\b/i.test(q) ? `The portfolio doesn't list anything on the App Store. It lists ${app.name} on Google Play.` : `${yes(q)}${app.name} is published on Google Play.${web}`;
        return { text, links: [...projectLinks(app), ...(web ? projectLinks(site) : [])], follow: ['What tech did it use?', 'Tell me more'] };
      } },
    about: { chip: 'Who is Akash?', title: 'who Akash is',
      keys: /\b(who is (akash|he|this)\b|about (akash|him|you|yourself)\b|introduc\w*|summary|summari[sz]e|overview|(your|his) name\b|what (do|does) (you|akash|he) do\b|rundown|this (person|profile|candidate))/i,
      examples: ['who is Akash', 'tell me about yourself', 'give me a short introduction', 'summarise this profile'],
      answer: () => ({ text: `${F.profile.name} is an ${F.profile.headline}. ${F.status.now}.\n\n${F.profile.summary}`, links: [show('journey'), resume], follow: ['What has Akash built?', 'What are Akash\'s skills?'] }),
      more: () => ({ text: `Currently learning: ${list(F.skills.currently_learning.map(lower))}.`, links: [show('journey')] }) },
    android: { chip: 'Any Android experience?', title: 'Android work',
      keys: /\b(android|mobile|phone apps?)\b/i,
      examples: ['do you have Android experience', 'mobile app development experience', 'can he make phone apps'],
      answer: (q) => ({ text: `${yes(q)}Android is a main focus. Android projects here are ${list(androidProjects())}. Akash also lists the ${training()} programme.`, links: [show('projects')], follow: androidProjects().slice(0, 3).map((n) => `Tell me about ${n}`) }) },
    web: {
      keys: /\b(web|websites?|web ?apps?|front[- ]?end|back[- ]?end|full[- ]?stack|mern|server)\b/i,
      examples: ['can you build websites', 'do you do backend development', 'full stack web experience'],
      answer: (q) => {
        const sites = F.projects.filter((p) => /web/i.test(p.type));
        const stack = [...new Set(sites.flatMap((p) => p.stack))].filter((s) => !/^java$|android|material|firebase|firestore/i.test(s));
        return { text: `${yes(q)}Web work here: ${list(sites.map((p) => p.name))}, using ${list(stack)}.`, links: [show('projects'), show('skills')], follow: sites.map((p) => `Tell me about ${p.name}`) };
      } },
    database: {
      keys: /\b(databases?|data ?base|cloud|storage)\b/i,
      examples: ['which databases do you know', 'cloud experience'],
      answer: () => ({ text: `Databases and cloud tools listed: ${list([...F.skills.used_in_projects.map((s) => s.name), ...F.skills.also_listed].filter((n) => /mongo|sql|firebase/i.test(n)))}.`, links: [show('skills')], follow: ['What has Akash built?', 'What are Akash\'s skills?'] }) },
    ai: {
      keys: /\b(ai|a\.i\.|artificial intelligence|machine learning|ml|chatbots?|data science)\b/i,
      examples: ['do you know artificial intelligence', 'machine learning experience'],
      answer: () => ({ text: 'What the portfolio shows around AI and data:', items: [
        `Being learned: ${lower(F.skills.currently_learning[0])}`,
        ...F.skills.used_in_projects.filter((s) => /chatbot/i.test(s.name)).map((s) => `${s.name}, in ${list(s.projects)}`),
        ...F.certifications.filter((c) => /artificial|data/i.test(c.title)).map((c) => `Certificate: ${c.title} (${c.issuer})`),
        `Also listed: ${F.skills.also_listed.filter((n) => /numpy|pandas|scikit/i.test(n)).join(', ')}`
      ], links: [show('skills'), show('certifications')], follow: ['Any certifications?', 'Tell me about QuizzAI'] }) },
    projects: { chip: 'What has Akash built?', title: 'projects',
      keys: /\b(projects?|built|build|made|created|developed|portfolio work|your work|apps?)\b/i,
      examples: ['what projects have you built', 'show me your work', 'what has Akash made', 'which apps did he create', 'show other projects'],
      answer: () => ({ text: `There are ${F.projects.length} projects on the portfolio:`, items: F.projects.map((p) => `${p.name}: ${lower(p.type)}`), links: [show('projects')], follow: F.projects.slice(0, 3).map((p) => `Tell me about ${p.name}`) }) },
    skills: { chip: 'What are Akash\'s skills?', title: 'skills',
      keys: /\b(skills?|stack|tech|technolog\w*|languages?|tools?|frameworks?|good at|expertise)\b/i,
      examples: ['what are your skills', 'which technologies do you know', 'what is your tech stack', 'which programming languages can he use'],
      answer: (q) => (/\b(programming|coding) languages?\b|\blanguages? (do|does|can) \w+ (know|use|code|program)/i.test(q)
        ? { text: `Programming languages listed: ${list(F.skills.programming_languages)}.`, links: [show('skills')], follow: ['Does Akash know Java?', 'What has Akash built?'] }
        : { text: 'Skills listed on the portfolio:', items: [`Used in projects: ${F.skills.used_in_projects.map((s) => shortName(s.name)).join(', ')}`, `Also listed: ${F.skills.also_listed.join(', ')}`, `Being learned: ${F.skills.currently_learning.map(lower).join(', ')}`], links: [show('skills')], follow: ['Does Akash know Java?', 'Any certifications?'] }),
      more: () => ({ text: 'Where the skills are used:', items: F.skills.used_in_projects.map((s) => `${shortName(s.name)}: ${list(s.projects)}`), links: [show('skills')] }) },
    location: {
      keys: /\b(where (is|are|does|do).*(based|live|located|from)|location|based in|city|relocat\w*|remote\w*)\b/i,
      examples: ['where are you based', 'where does he live', 'are you open to remote work'],
      answer: () => ({ text: `The portfolio doesn't give a home address or say anything about remote work or relocation. It does list studies at ${F.education[0].institution}.`, links: [message], follow: ['Open to internships?', 'How do I contact Akash?'] }) },
    education: { chip: 'Where does Akash study?', title: 'education',
      keys: /\b(education|stud(y|ies|ied|ying|ents?)|college|university|degree|mca|bca|qualification\w*|graduat\w*|school|master'?s|bachelor'?s)\b/i,
      examples: ['what is your education', 'where do you study', 'which degree does he have', 'what college is he in', 'when will you graduate'],
      answer: (q) => {
        // Asked about one degree: answer about that one only.
        const named = q.replace(/\bmaster'?s?\b/i, 'MCA').replace(/\bbachelor'?s?\b/i, 'BCA');
        const asked = /\b(before|after|previous\w*)\b/i.test(q) ? [] : F.education.filter((e) => mentions(named, e.degree.split(' ')[0]));
        const lines = studies().filter((_, i) => asked.length !== 1 || F.education[i] === asked[0]);
        return { text: 'Education:', items: lines, links: [show('journey')], follow: ['Any certifications?', 'Any research paper?'] };
      } },
    certifications: { chip: 'Any certifications?', title: 'certifications',
      keys: /\b(certif\w*|courses?|credentials?)\b/i,
      examples: ['what certifications do you have', 'which courses have you completed', 'any certificates'],
      answer: (q) => {
        const byIssuer = F.certifications.filter((c) => mentions(q, c.issuer));
        const shown = byIssuer.length ? byIssuer : F.certifications;
        return { text: `There are ${shown.length} certifications${byIssuer.length ? ` from ${shown[0].issuer}` : ''}:`, items: shown.map((c) => `${c.title} (${c.issuer}, ${c.date})`), links: [show('certifications')], follow: ['What are Akash\'s skills?', 'Where does Akash study?'] };
      },
      more: () => ({ text: 'The credential links are on the cards in the Certifications section.', links: [show('certifications')] }) },
    experience: { chip: 'Any internship or training?', title: 'training and experience',
      keys: /\b(intern(ship)?s?|experience|nielit|work(ed)? (for|at)|work history|employ\w*|compan(y|ies)|training|job history)\b/i,
      examples: ['do you have any work experience', 'where did you do your internship', 'previous training'],
      answer: () => ({ text: `The portfolio lists the ${training()} programme${F.experience[0].listed_on_site_as ? `, shown on the site as an ${F.experience[0].listed_on_site_as}` : ''}. No other employers are listed. Project work includes ${publishedApp().name}, published on Google Play.`, links: [show('journey')], follow: ['What has Akash built?', 'Tell me more'] }),
      more: () => ({ text: `The credential for the ${training()} programme:`, links: [visit('View NIELIT credential', F.experience[0].credential)] }) },
    recognition: { chip: 'Any achievements?', title: 'achievements',
      keys: /\b(hackathon|sih|awards?|achievements?|recognition|competition|finalist)\b/i,
      examples: ['any achievements or awards', 'did you take part in hackathons', 'what recognition has he received'],
      answer: (q) => ({ text: `Akash was a ${award()}.${/\bproject\b/i.test(q) ? ' The portfolio doesn\'t say which project that was. AdaptiGrid is listed separately as a hackathon prototype.' : ''}`, links: [show('journey')], follow: ['What has Akash built?', 'Any certifications?'] }) },
    github: {
      keys: /\b(github|git hub|source code|repositor\w*)\b/i,
      examples: ['can I see your code', 'what is your github'],
      answer: () => ({ text: 'Akash\'s public code is on GitHub.', links: [github(), show('projects')], follow: ['What has Akash built?', 'How do I contact Akash?'] }) },
    linkedin: {
      keys: /\blinked ?in\b/i,
      examples: ['what is your linkedin'],
      answer: () => ({ text: 'Here is Akash\'s LinkedIn profile.', links: [linkedin()], follow: ['How do I contact Akash?', 'Show the resume'] }) },
    resume: { chip: 'Show the resume', title: 'the resume',
      keys: /\b(resume|résumé|cv|biodata)\b/i,
      examples: ['can I see your resume', 'download CV'],
      answer: () => ({ text: 'Here is Akash\'s resume.', links: [resume], follow: ['How do I contact Akash?', 'Open to internships?'] }) }
  };
  Object.entries(TOPICS).forEach(([id, topic]) => { topic.id = id; });
  const topics = Object.values(TOPICS);
  const keywordTopic = (question) => topics.find((t) => !t.early && t.keys.test(question));

  /* ---------- Memory, for follow-up questions ---------- */
  let last = null; // { topic, project } of the previous answer

  const remember = (topic, subject) => { last = { topic, project: subject || (TOPICS[topic] && TOPICS[topic].about) || null }; };
  const useTopic = (topic, question) => {
    const reply = topic.answer(question);
    remember(topic.id, reply.subject);
    return reply;
  };
  const useProject = (p, question) => {
    remember('project', p.name);
    return projectReply(p, question);
  };
  const whichProject = () => ({ text: 'Which project do you mean?', follow: F.projects.slice(0, 3).map((p) => `Tell me about ${p.name}`) });

  // Returns a reply when the question only makes sense together with the previous answer.
  const followUp = (question) => {
    const ordinal = question.match(/\b(first|second|third|fourth|fifth) (one|project|app)\b/i);
    if (ordinal && last && last.topic === 'projects') {
      const p = F.projects[['first', 'second', 'third', 'fourth', 'fifth'].indexOf(ordinal[1].toLowerCase())];
      if (p) return useProject(p, question.replace(ordinal[0], 'it'));
    }
    if (findProject(question)) return null;
    const more = /^\W*(and |ok |okay )?((tell|say|show)( me)? )?(more|go on|continue|elaborate|details?)( please| info(rmation)?| details?)?\W*$|\b(tell me more|more (about|on) (it|that|this))\b/i.test(question);
    const pointsBack = /\b(it|its|it's|that (one|app|project)|this (one|app|project)|the (app|project)|did (you|akash) use)\b/i.test(question)
      || (question.split(/\s+/).length <= 7 && /\b(stack|tech|link|source|github|demo|problem|code)\b/i.test(question) && !/\b(your|his|her|their|akash)\b/i.test(question));
    if (!more && !pointsBack) return null;
    // "Is it possible to hire Akash?" is about hiring, not about the last project.
    const own = keywordTopic(question);
    if (!more && own && ['contact', 'available', 'hire', 'resume', 'education', 'certifications', 'recognition', 'about'].includes(own.id)) return null;

    if (last && last.project) return useProject(project(last.project), question);
    if (!last) return more ? { text: 'More about what? Pick one of these, or ask your own.', follow: ['What has Akash built?', 'What are Akash\'s skills?', 'Where does Akash study?'] } : null;
    if (last.topic === 'projects') return whichProject();
    if (!more) return null;
    const topic = TOPICS[last.topic];
    if (topic && topic.more) return Object.assign({ follow: ['What has Akash built?', 'How do I contact Akash?'] }, topic.more());
    return { text: `That is all the portfolio says about that. You can ask Akash at ${email()}.`, links: [message], follow: ['What has Akash built?', 'What are Akash\'s skills?'] };
  };

  /* ---------- When unsure ---------- */
  const grams = (text) => {
    const s = ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
    return new Set(Array.from({ length: Math.max(0, s.length - 2) }, (_, i) => s.slice(i, i + 3)));
  };
  // Spelling overlap with the examples; used to pick the closest subjects while there is no model.
  const bySpelling = (question) => {
    const q = grams(question);
    const score = (t) => Math.max(...[t.title, ...(t.examples || [])].map((ex) => {
      const g = grams(ex);
      return Array.from(g).filter((x) => q.has(x)).length / Math.sqrt(g.size * (q.size || 1));
    }));
    return topics.filter((t) => t.chip).sort((a, b) => score(b) - score(a));
  };
  const unknown = (question, ranked) => {
    const [a, b] = (ranked || bySpelling(question)).filter((t) => t.chip);
    return {
      text: `I don't know that: it isn't listed on my portfolio. The closest things I can tell you about are ${a.title} and ${b.title}. You can also ask Akash at ${email()}.`,
      links: [message],
      follow: [a.chip, b.chip]
    };
  };

  /* ---------- Smart mode ---------- */
  const history = []; // the last few messages, sent so follow-up questions make sense

  const askSmart = async (question, mode) => {
    if (!smartConfigured || navigator.onLine === false) return null;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), PROXY_TIMEOUT_MS);
    try {
      const response = await fetch(ASK_PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history: history.slice(-4), mode }),
        signal: controller.signal
      });
      if (!response.ok) return null;
      const data = await response.json();
      return data && typeof data.answer === 'string' && data.answer.trim() ? { text: data.answer.trim(), linkify: true } : null;
    } catch (err) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  };

  // Only links to places this portfolio itself points to are made clickable.
  const trustedLink = (value) => {
    if (value.toLowerCase() === `mailto:${email()}`.toLowerCase() || value === email()) return `mailto:${email()}`;
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:' || url.username) return null;
      const known = all('a[href^="https://"]').map((a) => new URL(a.href));
      const ok = url.hostname === 'hsaka25.github.io' || known.some((k) => k.hostname === url.hostname && k.pathname.replace(/\/$/, '') === url.pathname.replace(/\/$/, ''));
      return ok ? url.href : null;
    } catch (err) {
      return null;
    }
  };

  // Plain text nodes and links built with textContent; markup in an answer is shown, never run.
  const fill = (el, text) => {
    text.split(/(https:\/\/[^\s<>()"']+[^\s<>()"'.,;:!?]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g).forEach((piece) => {
      const href = piece && /^(https:|[\w.+-]+@)/.test(piece) ? trustedLink(piece) : null;
      if (!href) { el.appendChild(document.createTextNode(piece)); return; }
      const a = make('a', 'ask-url', piece);
      a.href = href;
      if (!href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      el.appendChild(a);
    });
  };

  /* ---------- The model ---------- */
  let modelPromise = null;
  let modelReady = false;
  const saveData = () => Boolean(navigator.connection && navigator.connection.saveData);

  const loadModel = () => {
    if (modelPromise) return modelPromise;
    modelPromise = (async () => {
      const { pipeline } = await import(MODEL_LIBRARY);
      const extract = await pipeline('feature-extraction', MODEL_NAME, { dtype: 'q8' });
      const embed = async (texts) => (await extract(texts, { pooling: 'mean', normalize: true })).tolist();
      const owners = [];
      const examples = [];
      topics.forEach((topic) => (topic.examples || []).forEach((ex) => { owners.push(topic); examples.push(ex); }));
      const vectors = await embed(examples);
      modelReady = true;
      // Returns the best score and the intents ordered by how close they are.
      return async (question) => {
        const [q] = await embed([question]);
        const best = new Map();
        vectors.forEach((v, i) => {
          const s = v.reduce((sum, x, j) => sum + x * q[j], 0);
          if (!best.has(owners[i]) || s > best.get(owners[i])) best.set(owners[i], s);
        });
        const ranked = Array.from(best.keys()).sort((a, b) => best.get(b) - best.get(a));
        return { score: best.get(ranked[0]), ranked };
      };
    })();
    return modelPromise;
  };

  /* ---------- Working out the answer ---------- */
  const answerOne = async (question) => {
    const early = topics.find((t) => t.early && t.keys.test(question));
    if (early) {
      // Small talk and refusals must not erase what "it" refers to.
      return early.about ? useTopic(early, question) : early.answer(question);
    }

    const back = followUp(question);
    if (back) return back;
    if (TOPICS.ebooks.keys.test(question)) return useTopic(TOPICS.ebooks, question);
    if (/\b(hackathon|sih)\b/i.test(question)) return useTopic(TOPICS.recognition, question);
    const named = findProject(question);
    if (named) return useProject(named, question);

    const tech = technologyReply(question);
    if (tech) { remember('skills'); return tech; }

    const byKeyword = keywordTopic(question);
    if (byKeyword) return useTopic(byKeyword, question); // clear wording wins

    // "Does Akash know <something not listed>?" must never be guessed at.
    if (isYesNo(question) && /\b(know|knows|use|uses|speak|speaks|write|writes|play|plays|cook|drive)\b/i.test(question)) return unknown(question);
    if (saveData()) return unknown(question);
    // In smart mode this is only a fallback, so don't make the visitor wait for a download.
    if (!modelReady && smartConfigured) { loadModel().catch(() => {}); return unknown(question); }
    try {
      const slow = new Promise((_, reject) => setTimeout(() => reject(new Error('model still loading')), MODEL_WAIT_MS));
      const match = await Promise.race([loadModel(), slow]);
      const { score, ranked } = await match(question);
      return score >= (isYesNo(question) ? MIN_SCORE_YES_NO : MIN_SCORE) ? useTopic(ranked[0], question) : unknown(question, ranked);
    } catch (err) {
      if (window.console) console.info('[portfolio] answering without the model:', err.message);
      return unknown(question);
    }
  };

  // "Where do you study and are you open to internships?" gets both answers.
  const answerFor = async (typed) => {
    const question = tidy(typed);
    const parts = question.split(/\?\s*|\s+and\s+|\s+also\s+/i).map((s) => s.trim()).filter((s) => s.length > 3);
    if (parts.length > 1 && !findProject(question) && !topics.some((t) => t.early && t.keys.test(question))) {
      const hits = parts.map(keywordTopic);
      if (hits.every(Boolean) && new Set(hits).size > 1) return hits.slice(0, 2).map((t, i) => useTopic(t, parts[i]));
    }
    return [await answerOne(question)];
  };

  const factsMissing = () => ({
    text: 'I couldn\'t load the portfolio facts just now. Everything is on this page, and these shortcuts still work.',
    links: [show('projects'), show('skills'), resume, message]
  });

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
  const status = make('small', 'ask-status', 'Answers come from this portfolio.');
  title.append(make('h2', '', 'Ask about Akash'), status);
  const closeBtn = make('button', 'ask-close', '×');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', 'Close');
  head.append(title, closeBtn);

  const log = make('div', 'ask-log');
  log.setAttribute('role', 'log');
  log.setAttribute('aria-live', 'polite');
  log.setAttribute('aria-label', 'Conversation');
  log.tabIndex = 0; // lets keyboard users scroll the conversation

  const chips = make('div', 'ask-chips');
  const form = make('form', 'ask-form');
  const input = make('input');
  input.type = 'text';
  input.maxLength = MAX_INPUT;
  input.placeholder = 'Ask a question…';
  input.setAttribute('aria-label', 'Your question');
  const sendBtn = make('button', '', 'Ask');
  sendBtn.type = 'submit';
  form.append(input, sendBtn);

  // "Match me to a job": a second form that takes a pasted job description.
  const jobForm = make('form', 'ask-job');
  jobForm.hidden = true;
  jobForm.noValidate = true;
  const jobLabel = make('label', '', 'Paste the key requirements of the job');
  jobLabel.htmlFor = 'ask-job-text';
  const jobText = make('textarea');
  jobText.id = 'ask-job-text';
  jobText.rows = 4;
  const jobCount = make('small', 'ask-count', `0 / ${MAX_INPUT}`);
  jobCount.setAttribute('aria-live', 'polite');
  const jobGo = make('button', 'ask-go', 'Check fit');
  jobGo.type = 'submit';
  const jobCancel = make('button', 'ask-cancel', 'Cancel');
  jobCancel.type = 'button';
  const jobRow = make('div', 'ask-job-row');
  jobRow.append(jobCount, jobCancel, jobGo);
  jobForm.append(jobLabel, jobText, jobRow);

  // Both notes exist only once a Worker URL is set: until then nothing leaves the browser.
  const modeLine = smartConfigured ? make('p', 'ask-mode', 'Basic mode: answers are worked out in your browser.') : null;
  if (modeLine) {
    modeLine.setAttribute('role', 'status');
    modeLine.hidden = true; // shown only when the Worker could not answer
  }

  panel.append(head, ...(modeLine ? [modeLine] : []), log, chips, form, jobForm);
  if (smartConfigured) {
    panel.append(make('p', 'ask-privacy', "Questions are sent to Google's Gemini API. Don't include personal details."));
  }
  document.body.appendChild(panel);

  const say = (who, reply) => {
    const bubble = make('div', `ask-msg ask-${who}`);
    const text = make('p');
    if (reply.linkify) fill(text, reply.text);
    else text.textContent = reply.text;
    bubble.appendChild(text);
    if (reply.items && reply.items.length) {
      const ul = make('ul');
      reply.items.forEach((item) => ul.appendChild(make('li', '', item)));
      bubble.appendChild(ul);
    }
    (reply.links || []).filter(Boolean).forEach((link) => {
      const btn = make('button', 'ask-link', link.label);
      btn.type = 'button';
      btn.addEventListener('click', () => { close(); openBtn.focus({ preventScroll: true }); link.run(); });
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
      chip.addEventListener('click', (e) => {
        ask(q);
        if (e.detail === 0) input.focus(); // keyboard: the chip is about to be replaced
      });
      chips.appendChild(chip);
    });
    const job = make('button', 'ask-job-chip', 'Match me to a job');
    job.type = 'button';
    job.addEventListener('click', () => jobMode(true));
    chips.appendChild(job);
    chips.scrollLeft = 0;
  };

  const jobMode = (on) => {
    jobForm.hidden = !on;
    form.hidden = on;
    chips.hidden = on;
    (on ? jobText : input).focus();
  };
  jobCancel.addEventListener('click', () => jobMode(false));
  jobText.addEventListener('input', () => {
    const over = jobText.value.length > MAX_INPUT;
    jobCount.textContent = `${jobText.value.length} / ${MAX_INPUT}${over ? ' - please shorten it' : ''}`;
    jobCount.classList.toggle('is-over', over);
  });
  jobForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = jobText.value.trim();
    if (value.length < 20 || value.length > MAX_INPUT) {
      jobCount.textContent = value.length < 20 ? 'Add a little more of the description.' : `${value.length} / ${MAX_INPUT} - please shorten it`;
      jobText.focus();
      return;
    }
    jobText.value = '';
    jobCount.textContent = `0 / ${MAX_INPUT}`;
    jobMode(false);
    ask(value, 'match');
  });
  const STARTERS = ['What has Akash built?', 'What are Akash\'s skills?', 'How do I contact Akash?'];
  suggest(STARTERS);

  // Two or three follow-ups, never the question just asked.
  const followUps = (replies, asked) => {
    const offered = [...replies.flatMap((r) => r.follow || []), ...STARTERS];
    const fresh = [...new Set(offered)].filter((f) => f !== asked);
    const own = new Set(replies.flatMap((r) => r.follow || [])).size;
    return fresh.slice(0, Math.min(3, Math.max(2, own)));
  };

  let busy = false;
  async function ask(question, mode = 'ask') {
    const q = question.trim().slice(0, MAX_INPUT);
    if (!q || busy) return;
    busy = true;
    say('user', { text: q });
    const typing = make('div', 'ask-msg ask-bot ask-typing');
    typing.append(make('span'), make('span'), make('span'), make('span', 'ask-sr', 'Writing a reply'));
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    try {
      const smart = await askSmart(q, mode);
      let replies = smart && [smart];
      if (!replies) {
        try {
          // A short pause so the reply doesn't snap in before the question is read.
          const [answered] = await Promise.all([
            loadFacts().then(() => (mode === 'match' ? basicMatch(q) : answerFor(q))),
            new Promise((r) => setTimeout(r, 350))
          ]);
          replies = answered;
        } catch (err) {
          if (window.console) console.info('[portfolio] assistant facts unavailable:', err.message);
          replies = [factsMissing()];
        }
      }
      typing.remove();
      if (modeLine) modeLine.hidden = Boolean(smart);
      history.push({ role: 'user', text: q }, { role: 'assistant', text: replies.map((r) => r.text).join(' ').slice(0, MAX_INPUT) });
      history.splice(0, history.length - 4);
      const bubbles = replies.map((reply) => say('bot', reply));
      suggest(followUps(replies, q));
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
    // Facts and model are fetched only once someone opens the panel.
    loadFacts().catch(() => {});
    if (!smartConfigured && !saveData() && !modelPromise) {
      status.textContent = 'Loading the AI model (first visit only)…';
      loadModel()
        .then(() => { status.textContent = 'Ready. Answers come from this portfolio.'; })
        .catch(() => { status.textContent = 'Using simple keyword answers.'; });
    }
  };

  openBtn.addEventListener('click', () => (panel.hidden ? open() : close()));
  closeBtn.addEventListener('click', () => { close(); openBtn.focus(); });
  // Esc closes from inside the panel and from the button that opened it.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden && (panel.contains(document.activeElement) || document.activeElement === openBtn)) {
      close();
      openBtn.focus();
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy) return;
    ask(input.value);
    input.value = '';
  });
});
