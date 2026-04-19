// Which Houseplant Are You Killing — three taps, one verdict, deterministic.
// All results are deterministic from the answer combo. URL fragment encodes answers
// so opening the link re-renders the same verdict.

// ----- questions -----
const QUESTIONS = [
  {
    id: 'light',
    prompt: 'The light in the room where this plant will live is, honestly:',
    options: [
      { key: 'L1', label: 'a north-facing dusk all day' },
      { key: 'L2', label: 'one good window, gently filtered' },
      { key: 'L3', label: 'sun that bleaches the couch by 2pm' }
    ]
  },
  {
    id: 'water',
    prompt: 'Your watering rhythm is most accurately described as:',
    options: [
      { key: 'W1', label: 'I water when I remember it exists' },
      { key: 'W2', label: 'I have a calendar reminder I sometimes obey' },
      { key: 'W3', label: 'I check the soil daily, often with my finger' }
    ]
  },
  {
    id: 'schedule',
    prompt: 'In a normal week you are:',
    options: [
      { key: 'S1', label: 'home a lot, blissfully sedentary' },
      { key: 'S2', label: 'in and out — gym, errands, the occasional evening' },
      { key: 'S3', label: 'often traveling or sleeping somewhere else' }
    ]
  }
];

// ----- result banks -----
// Plants tagged by who-tends-to-kill-them. Tags are loose hints, not rigid rules.
const PLANTS = [
  { name: 'a fiddle leaf fig',          tags: ['dramatic', 'overwater', 'underwater', 'low-light', 'bright-light'] },
  { name: 'a monstera deliciosa',       tags: ['overwater', 'bright-light', 'medium-light'] },
  { name: 'a calathea orbifolia',       tags: ['overwater', 'underwater', 'humidity', 'medium-light', 'low-light'] },
  { name: 'a ZZ plant',                 tags: ['overwater', 'low-light'] },
  { name: 'a peace lily',               tags: ['underwater', 'low-light', 'medium-light'] },
  { name: 'a snake plant',              tags: ['overwater', 'low-light', 'medium-light'] },
  { name: 'a fern (the ill-advised one)', tags: ['underwater', 'humidity', 'low-light', 'medium-light'] },
  { name: 'a string of pearls',         tags: ['overwater', 'underwater', 'bright-light'] },
  { name: 'a pothos that you swear was unkillable', tags: ['underwater', 'overwater', 'low-light', 'medium-light', 'bright-light'] },
  { name: 'a bird of paradise',         tags: ['underwater', 'bright-light', 'humidity'] },
  { name: 'an air plant (somehow)',     tags: ['underwater', 'humidity'] },
  { name: 'a maidenhair fern',          tags: ['underwater', 'humidity', 'medium-light', 'low-light'] },
  { name: 'a philodendron pink princess', tags: ['overwater', 'medium-light', 'bright-light'] },
  { name: 'an alocasia polly',          tags: ['underwater', 'overwater', 'humidity', 'medium-light'] },
  { name: 'a succulent of indeterminate species', tags: ['overwater', 'underwater', 'bright-light'] },
  { name: 'an orchid that bloomed exactly once', tags: ['overwater', 'underwater', 'medium-light', 'bright-light'] }
];

// Archetypes — every one is flattering. The vibe is "you have a *style* of murder."
// Each archetype declares which combo dimensions it celebrates.
const ARCHETYPES = [
  // Overwaterers
  { name: 'The Overwaterer of Monstera',          tags: ['overwater', 'home'] },
  { name: 'The Devoted Drowner',                  tags: ['overwater', 'home', 'busy'] },
  { name: 'The Daily-Mister Romantic',            tags: ['overwater', 'home', 'humidity'] },
  { name: 'The Anxious Soil-Toucher',             tags: ['overwater', 'home', 'busy'] },
  // Underwaterers
  { name: 'The Dry-Spell Aristocrat',             tags: ['underwater', 'travel', 'busy'] },
  { name: 'The Out-of-Sight, Out-of-Watering Mystic', tags: ['underwater', 'travel'] },
  { name: 'The Romantic Forgetter',               tags: ['underwater', 'busy', 'travel'] },
  { name: 'The Schedule-Collapse Specialist',     tags: ['underwater', 'travel', 'busy'] },
  // Light-related
  { name: 'The Curator of Artistic Gloom',        tags: ['low-light'] },
  { name: 'The Sun-Scorched Optimist',            tags: ['bright-light'] },
  { name: 'The Sheer-Curtain Idealist',           tags: ['medium-light'] },
  // Schedule-related
  { name: 'The Departures-Lounge Patron',         tags: ['travel'] },
  { name: 'The Errands-Era Caretaker',            tags: ['busy'] },
  { name: 'The Home-Bound Devotee',               tags: ['home'] },
  // Vibe
  { name: 'The Gentle Tragedian',                 tags: ['dramatic'] },
  { name: 'The Silent Witness',                   tags: ['low-light', 'travel'] }
];

// Death sentence templates — composed from small banks so every combo has a unique-feeling line.
// Each entry: { tags: [...required moods this fits], text: "...{plant}..." }
// {plant} is filled with the bare plant noun (no leading article).
const DEATHS = [
  // overwater + low-light
  { tags: ['overwater', 'low-light'], text: 'Its roots will quietly go to soup over six unobserved weeks while you keep meaning to "let it dry out next time."' },
  { tags: ['overwater', 'low-light'], text: 'A soft black spot will appear at the base of one stem on a Tuesday, and by the weekend the whole plant will have folded like wet origami.' },
  { tags: ['overwater', 'low-light'], text: 'The leaves will yellow from the inside out in a slow, polite collapse you only notice during a video call.' },

  // overwater + medium-light
  { tags: ['overwater', 'medium-light'], text: 'It will throw one beautiful new leaf, drop two old ones in protest, and dissolve into the saucer over a long, generous month.' },
  { tags: ['overwater', 'medium-light'], text: 'You will keep adding water "just to be safe" and it will rot from the bottom up in near-total silence.' },
  { tags: ['overwater', 'medium-light'], text: 'A faint smell will arrive before the visible damage does — by the time you investigate, it is already a memorial.' },

  // overwater + bright-light
  { tags: ['overwater', 'bright-light'], text: 'It will look magnificent for eleven days and then collapse all at once, like a soufflé you opened the oven on.' },
  { tags: ['overwater', 'bright-light'], text: 'The roots will boil in their own kindness — bright sun, wet soil, a closed pot, a closed case.' },
  { tags: ['overwater', 'bright-light'], text: 'You will overwater it on a sunny Sunday and discover the consequences on a sunny Saturday.' },

  // underwater + low-light
  { tags: ['underwater', 'low-light'], text: 'Its leaves will brown from the tips inward over nine silent weeks while you remain almost certain you watered it last Thursday.' },
  { tags: ['underwater', 'low-light'], text: 'It will desiccate in slow, dignified shifts of beige until even the stem is a polite suggestion of itself.' },
  { tags: ['underwater', 'low-light'], text: 'You will return to it after a long absence and find a perfectly preserved silhouette of the plant it used to be.' },

  // underwater + medium-light
  { tags: ['underwater', 'medium-light'], text: 'It will crisp at the edges, then drop one leaf per week in mild reproach until there is only the stem and your guilt.' },
  { tags: ['underwater', 'medium-light'], text: 'You will mean to water it tomorrow for forty-seven consecutive tomorrows.' },
  { tags: ['underwater', 'medium-light'], text: 'It will go from "I should water that" to "I cannot save that" in approximately one weekend trip.' },

  // underwater + bright-light
  { tags: ['underwater', 'bright-light'], text: 'The afternoon sun will finish what your travel schedule started, and it will go to brittle hay in under a fortnight.' },
  { tags: ['underwater', 'bright-light'], text: 'You will witness, in real time, a plant deciding it would rather be a dried arrangement.' },
  { tags: ['underwater', 'bright-light'], text: 'It will roast gently in the windowsill while your watering can sits in the sink, full and accusatory.' },

  // humidity-related (pairs with underwater for ferns/calatheas)
  { tags: ['humidity'], text: 'It will spend its short life staging tiny humidity protests — crispy edges, dropped fronds, a steady papery crackle whenever you walk past.' },
  { tags: ['humidity'], text: 'Every leaf will curl inward like it is keeping a secret, and within weeks the secret turns out to be that it is dead.' },

  // travel/schedule fallback
  { tags: ['travel'], text: 'It will perish in the gap between two trips, in the exact week you forgot to ask anyone to check on it.' },
  { tags: ['busy'],   text: 'It will not survive the week you have "too much going on," and the week you have too much going on is, generously, every week.' },
  { tags: ['home'],   text: 'You will love it to death from approximately three feet away, attentively, daily, and far too generously.' },

  // ZZ / snake plant style — the "I literally tried to kill the unkillable"
  { tags: ['overwater', 'home'], text: 'It will be the first ZZ plant in recorded history to be truly, conclusively over-loved.' },
  { tags: ['underwater', 'travel'], text: 'It will be discovered, mid-mummification, by whoever house-sits for you next.' }
];

// ----- helpers -----
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function pickBy(arr, tags, seed) {
  // Score each item by how many tags it shares; higher score wins. Tie-broken deterministically by seed.
  let best = [];
  let bestScore = -1;
  for (const item of arr) {
    let score = 0;
    for (const t of tags) if (item.tags.includes(t)) score++;
    if (score > bestScore) { bestScore = score; best = [item]; }
    else if (score === bestScore) best.push(item);
  }
  if (best.length === 0) best = arr.slice();
  return best[seed % best.length];
}

function tagsFromAnswers(a) {
  // a = { light: 'L1'|'L2'|'L3', water: 'W1'|'W2'|'W3', schedule: 'S1'|'S2'|'S3' }
  const tags = [];
  if (a.light === 'L1') tags.push('low-light');
  if (a.light === 'L2') tags.push('medium-light');
  if (a.light === 'L3') tags.push('bright-light');

  // Watering tendency:
  // W1 (forgets) → underwater, but if travel-heavy + low light, sometimes still rot...
  // W2 (calendar) → split — usually balanced, but lean toward overwater if home-bound; underwater if traveling
  // W3 (checks daily / finger) → overwater
  if (a.water === 'W1') tags.push('underwater');
  if (a.water === 'W3') tags.push('overwater');
  if (a.water === 'W2') {
    if (a.schedule === 'S1') tags.push('overwater');
    else if (a.schedule === 'S3') tags.push('underwater');
    else tags.push('underwater'); // mild lean
  }

  if (a.schedule === 'S1') tags.push('home');
  if (a.schedule === 'S2') tags.push('busy');
  if (a.schedule === 'S3') tags.push('travel');

  // Some combos earn the humidity flag (where it makes the death funnier):
  if ((a.water === 'W1' || a.water === 'W2') && a.light !== 'L3') tags.push('humidity');

  // Dramatic flag for the highest-stakes combos:
  if (a.water === 'W3' && a.light === 'L1') tags.push('dramatic');
  if (a.water === 'W1' && a.schedule === 'S3') tags.push('dramatic');

  return tags;
}

function bareName(plantName) {
  // Strip leading article so the death sentence reads naturally if we ever inject {plant}
  return plantName.replace(/^(a |an |the )/i, '');
}

function compute(a) {
  const seedStr = `${a.light}|${a.water}|${a.schedule}`;
  const seed = hash(seedStr);
  const tags = tagsFromAnswers(a);

  // Pick plant: best tag match, tie-broken by seed
  const plant = pickBy(PLANTS, tags, seed);

  // Pick archetype: best tag match, tie-broken by a *different* seed offset
  const archetype = pickBy(ARCHETYPES, tags, seed >> 3);

  // Pick death sentence: best tag match
  const death = pickBy(DEATHS, tags, seed >> 6);

  // Case number — looks bureaucratic, deterministic
  const caseNo = String(1000 + (seed % 8999));

  return {
    plant: plant.name,
    archetype: archetype.name,
    death: death.text.replace('{plant}', bareName(plant.name)),
    caseNo
  };
}

// ----- loading messages -----
const LOADING_LINES = [
  'consulting the windowsill morgue\u2026',
  'cross-referencing your light against the obituary index\u2026',
  'measuring the dust on your watering can\u2026',
  'pressing a thumb to the soil of probability\u2026',
  'thumbing through the catalogue of well-meant murders\u2026'
];

// ----- DOM rendering -----
const state = { answers: { light: null, water: null, schedule: null }, step: 0 };

function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'className') e.className = attrs[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
    else e.setAttribute(k, attrs[k]);
  }
  for (const c of children) {
    if (c == null) continue;
    e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return e;
}

function renderQuiz() {
  const root = document.getElementById('quiz');
  root.innerHTML = '';
  QUESTIONS.forEach((q, i) => {
    const screen = el('div', { className: 'q-screen' + (i === state.step ? ' active' : '') });
    screen.appendChild(el('div', { className: 'q-counter' }, `Question ${i + 1} of ${QUESTIONS.length}`));
    screen.appendChild(el('h2', { className: 'q-prompt' }, q.prompt));
    const list = el('ul', { className: 'q-options' });
    q.options.forEach((opt, j) => {
      const li = el('li');
      const btn = el('button', {
        className: 'q-opt',
        type: 'button',
        onclick: () => choose(q.id, opt.key)
      });
      btn.appendChild(el('span', { className: 'marker' }, String.fromCharCode(65 + j) + '.'));
      btn.appendChild(document.createTextNode(opt.label));
      li.appendChild(btn);
      list.appendChild(li);
    });
    screen.appendChild(list);
    root.appendChild(screen);
  });
}

function showStep(i) {
  document.querySelectorAll('.q-screen').forEach((s, idx) => {
    s.classList.toggle('active', idx === i);
  });
}

function choose(qid, key) {
  state.answers[qid] = key;
  state.step++;
  if (state.step < QUESTIONS.length) {
    showStep(state.step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    finish();
  }
}

function finish() {
  // Hide quiz, show loading, then result
  document.getElementById('quiz').classList.add('hidden');
  const loading = document.getElementById('loading');
  loading.classList.remove('hidden');
  const seed = hash(`${state.answers.light}|${state.answers.water}|${state.answers.schedule}`);
  document.getElementById('loading-text').textContent = LOADING_LINES[seed % LOADING_LINES.length];

  // Update URL fragment so the result is shareable
  const frag = `${state.answers.light}-${state.answers.water}-${state.answers.schedule}`;
  history.replaceState(null, '', '#' + frag);

  setTimeout(() => {
    loading.classList.add('hidden');
    renderResult(compute(state.answers));
  }, 900);
}

function renderResult(r) {
  document.getElementById('archetype').textContent = r.archetype;
  document.getElementById('plant').textContent = r.plant;
  document.getElementById('death').textContent = r.death;
  document.getElementById('case-no').textContent = '\u2116 ' + r.caseNo;
  const result = document.getElementById('result');
  result.classList.remove('hidden');
  // Stash for share()
  window.__verdict = r;
  // Scroll into view on mobile
  setTimeout(() => result.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}

function restart() {
  state.answers = { light: null, water: null, schedule: null };
  state.step = 0;
  history.replaceState(null, '', location.pathname + location.search);
  document.getElementById('result').classList.add('hidden');
  document.getElementById('loading').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  renderQuiz();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function tryRestoreFromFragment() {
  const frag = location.hash.replace(/^#/, '');
  const m = /^(L[123])-(W[123])-(S[123])$/.exec(frag);
  if (!m) return false;
  const [_, L, W, S] = m;
  state.answers = { light: L, water: W, schedule: S };
  state.step = QUESTIONS.length;
  document.getElementById('quiz').classList.add('hidden');
  renderResult(compute(state.answers));
  return true;
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2300);
}

// Share — copies a confession-shaped caption + the URL.
function share() {
  const v = window.__verdict;
  const caption = v
    ? `apparently I'm ${v.archetype} and I'm killing ${v.plant} as we speak.\n\n${location.href}`
    : location.href;
  if (navigator.share) {
    navigator.share({ title: document.title, text: caption, url: location.href }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(caption).then(
      () => toast('confession copied'),
      () => toast('couldn\u2019t copy — long-press the link instead')
    );
  } else {
    toast('copy this link manually');
  }
}

// ----- init -----
document.addEventListener('DOMContentLoaded', () => {
  renderQuiz();
  if (!tryRestoreFromFragment()) {
    showStep(0);
  }
});
