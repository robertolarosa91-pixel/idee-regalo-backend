// Il motore delle idee: sceglie dal catalogo i regali più adatti alle risposte del questionario.
// Lavora tutto sul telefono: nessun server, nessun costo, funziona anche senza rete.
// Ogni idea riceve dei punti; si parte da quella con più punti e si evita di ripetere gli argomenti.

import { IDEAS } from "../content/catalog/index.js";
import {
  CUSTOM_OCCASIONS,
  OCCASIONS,
  PERSONALITY_THEMES,
  RELATIONSHIPS,
  STYLE_THEMES,
  THEMES
} from "../content/themes.js";

const POINTS = {
  typed: 16, // interesse scritto a mano
  occasion: 14, // laurea, battesimo, matrimonio
  occasionHint: 6, // argomenti vicini all'occasione
  exactWord: 5, // una parola scritta a mano compare proprio in quest'idea
  personality: 9,
  personalityMore: 5,
  style: 7, // argomento legato al tipo di regalo scelto
  age: 7, // bambini e ragazzi
  relationship: 5,
  anyone: 1,
  tag: 6, // il tipo di regalo è proprio quello chiesto
  wrongTag: -4,
  moment: 4, // adatta a questa occasione
  classic: 10, // lo stesso, quando della persona non si sa niente
  bond: 3, // adatta a questo rapporto
  tooRomantic: -5,
  priceFit: 3,
  cheaper: -30, // costa meno del budget: solo se non c'è altro
  luck: 6
};
// Ogni idea scartata, piaciuta o già regalata sposta i punti di tutto il suo argomento.
const TASTE = { refused: -4, liked: 3, given: 2 };
const MAX_TASTE = 12;
const LEARNED_FROM = 5; // da qui in su un argomento mai indicato diventa un interesse
const LEARNED_POINTS = 6;
const EXTRA_THEME = 0.5; // un argomento secondario vale meno di quello principale
const SECOND_REASON = 0.3;
const REPEATED_THEME = 3;
// Quando non è stato chiesto un tipo preciso: prima gli oggetti, poi qualche esperienza.
const MAX_EXPERIENCES = 3;
const EXPERIENCE_LATER = 5;

// ── Parole ───────────────────────────────────────────────────────────────────

const plain = (value) =>
  String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim();

const bare = (label) => String(label ?? "").replace(/^[^\p{L}\d€]+/u, "").trim();

const wordPattern = (words) =>
  new RegExp(`\\b(?:${words.split(" ").map((word) => word.replaceAll("_", " ").replace("*", "\\w*")).join("|")})\\b`);

const THEME_PATTERNS = Object.entries(THEMES)
  .filter(([, { words }]) => words)
  .map(([theme, { words }]) => [theme, wordPattern(words)]);
const CUSTOM_PATTERNS = CUSTOM_OCCASIONS.map((occasion) => ({ ...occasion, pattern: wordPattern(occasion.words) }));

// "Macchina da cucire" non parla di motori.
const SYNONYMS = [
  [/\bmacchin[ae] fotografic\w*/g, "fotografia"],
  [/\bmacchin[ae] da cucire/g, "cucire"],
  [/\bmacchin[ae] del caffe/g, "caffe"]
];
const NEGATION = /\b(?:non|no|niente|senza|odia|detesta|evita\w*|tranne|allergic\w*)\b/;
const FILLERS = new Set(
  ("ama amano adora adorano piace piacciono gli le il lo la i un uno una di del della dei delle degli a al alla ai alle " +
    "e ed o in con per da molto tanto tutto tutti tutte cose cosa idee varie vari nessuno nessuna boh appassionato " +
    "appassionata appassionati fan amante passione interessi hobby fare stare essere anche sempre sua suo suoi sue mia mio " +
    "amici amiche amico amica famiglia figli nipoti nipotini uscire chiacchierare compagnia social internet telefono vivere")
    .split(" ")
);

// "cucina, orto, non ama il calcio" → le piacciono cucina e orto, si evita il calcio.
function readInterests(text) {
  const liked = new Set();
  const avoided = new Set();
  const unknown = [];
  const stems = [];
  // "tè" senza accento sarebbe un pronome qualsiasi.
  const written = String(text ?? "").replace(/(?<!\p{L})(?:t[èé]|th[eèé])(?!\p{L})/giu, "tisane");

  for (const piece of written.split(/[,;.\n/]|\s(?:ma|per[oò]|e)\s/i)) {
    const words = SYNONYMS.reduce((all, [phrase, word]) => all.replace(phrase, word), plain(piece));
    if (!words) continue;
    const no = words.search(NEGATION);
    let known = false;
    for (const [theme, pattern] of THEME_PATTERNS) {
      const place = words.search(pattern);
      if (place < 0) continue;
      known = true;
      if (no >= 0 && no < place) avoided.add(theme);
      else liked.add(theme);
    }
    if (no >= 0) continue;
    // "disegno" deve riconoscere anche "disegnare": basta l'inizio della parola.
    const important = words.split(" ").filter((word) => word.length >= 4 && !FILLERS.has(word));
    stems.push(...important.map((word) => word.slice(0, Math.max(4, word.length - 2))));
    if (known) continue;
    const rest = piece.trim().split(/\s+/).filter((word) => !FILLERS.has(plain(word)));
    const topic = rest.join(" ").replace(/[^\p{L}\p{N}' -]/gu, "").trim();
    if (rest.length <= 3 && topic.length >= 4 && topic.length <= 30) unknown.push(topic);
  }
  return { liked: [...liked].filter((theme) => !avoided.has(theme)), avoided, unknown: unknown.slice(0, 2), stems };
}

// ── Chi riceve il regalo ─────────────────────────────────────────────────────

function readBudget(label) {
  const [first, second] = (String(label ?? "").replaceAll(".", "").match(/\d+/g) || []).map(Number);
  if (first === undefined) return { min: 0, max: Infinity };
  if (/oltre/i.test(label)) return { min: first, max: Infinity };
  return second === undefined ? { min: 0, max: first } : { min: first, max: second };
}

// Nelle proposte veloci ("San Valentino tra 44 giorni") l'età non si chiede.
const USUAL_AGE = { Partner: 30, Genitore: 58, "Nonno/a": 76 };

function readForm(form) {
  const occasionName = bare(form.occasion);
  const occasion =
    OCCASIONS[occasionName] ?? CUSTOM_PATTERNS.find(({ pattern }) => pattern.test(plain(form.customOccasion))) ?? {};
  // La versione 1.3 non chiede il genere, ma a volte si capisce dall'occasione.
  const gender = form.gender || occasion.gender || "";
  const bond = bare(form.relationship).replace(/\s*\(.*$/, "");
  const relationship = RELATIONSHIPS[bond] ?? { themes: [] };
  const writtenAge = Number.parseInt(form.age, 10);
  const age = Number.isNaN(writtenAge) ? USUAL_AGE[bond] ?? null : writtenAge;
  const giftType = bare(form.giftType);
  const style = STYLE_THEMES[giftType];
  const interests = readInterests(form.hobbies);
  const couple = relationship.themes.includes("coppia");

  const weights = new Map();
  const loved = new Set();
  const add = (theme, points) => {
    if (!interests.avoided.has(theme)) weights.set(theme, Math.max(weights.get(theme) ?? 0, points));
  };

  add("generale", POINTS.anyone);
  relationship.themes.forEach((theme) => add(theme, POINTS.relationship));
  if (age >= 65) add("comodita", POINTS.relationship);
  if (age !== null && age <= 3) add("primi_anni", POINTS.age);
  if (age >= 3 && age <= 12) add("bimbi", POINTS.age);
  if (age >= 11 && age <= 19) add("ragazzi", POINTS.age);
  if (style && (style.theme !== "coppia" || couple)) add(style.theme, POINTS.style);
  if (couple && occasion.romantic) add("coppia", POINTS.personality);
  for (const label of form.personality ?? []) {
    (PERSONALITY_THEMES[bare(label)] ?? []).forEach((theme, index) => {
      add(theme, index === 0 ? POINTS.personality : POINTS.personalityMore);
      loved.add(theme);
    });
  }
  interests.liked.forEach((theme) => {
    add(theme, POINTS.typed);
    loved.add(theme);
  });
  (occasion.also ?? []).forEach((theme) => add(theme, POINTS.occasionHint));
  // Se della persona non si sa niente si parte dai classici di quella festa.
  if (loved.size === 0) (occasion.classics ?? []).forEach((theme) => add(theme, POINTS.occasionHint));
  (occasion.themes ?? []).forEach((theme) => add(theme, POINTS.occasion));

  return {
    weights,
    loved,
    avoided: interests.avoided,
    unknown: interests.unknown,
    stems: interests.stems.filter(isPrecise),
    occasion,
    forTwo: occasion.forTwo,
    budget: readBudget(form.budget),
    age,
    gender,
    couple,
    bond: relationship.tag,
    moment: occasion.tag,
    style,
    experiencesOnly: /^esperienz/i.test(giftType),
    objectsOnly: /^oggetto/i.test(giftType)
  };
}

// ── Punti ────────────────────────────────────────────────────────────────────

// La parte di prezzo dell'idea che sta nel budget, oppure null se è troppo poca.
// Quando il budget è alto va bene anche qualcosa che costa meno, mai qualcosa che costa di più.
function priceInBudget({ low, high }, { min, max }) {
  const from = Math.max(low, min);
  const to = Math.min(high, max);
  const width = Math.min(high - low, max - min);
  if (to >= from && to - from >= width * 0.25) return { from, to };
  return high < min && high >= min * 0.4 ? { from: low, to: high, cheaper: true } : null;
}

const isExperience = (idea) => idea.tags.includes("esperienza");
const withWords = (idea) => ({ ...idea, words: plain(`${idea.name} ${idea.query}`).split(" ") });
const CATALOG = IDEAS.map(withWords);

// "Bocce" indica un'idea precisa, "giardinaggio" ripete solo il nome dell'argomento.
const RARE_WORD = 10;
const THEME_NAMES = Object.values(THEMES).flatMap(({ love }) => plain(love).split(" "));
const mentions = (idea, stem) => idea.words.some((word) => word.startsWith(stem));
const isPrecise = (stem) =>
  !THEME_NAMES.some((word) => word.startsWith(stem)) &&
  CATALOG.filter((idea) => mentions(idea, stem)).length <= RARE_WORD;

function isAllowed(idea, profile) {
  const { tags, theme, extra } = idea;
  if (THEMES[theme]?.closed && !profile.weights.has(theme) && !tags.includes("per-tutti")) return false;
  if (profile.forTwo && theme !== "nozze" && !tags.includes("nozze")) {
    if (!isExperience(idea) || !tags.includes("romantico")) return false;
  }
  // Per laurea, battesimo e matrimonio conta l'occasione, non l'età scritta nel questionario.
  const forOccasion = ["laurea", "battesimo", "nozze"].includes(theme);
  if (!forOccasion && profile.age !== null && (profile.age < idea.minAge || profile.age > idea.maxAge)) return false;
  if (tags.includes("lei") && profile.gender !== "f") return false;
  if (tags.includes("lui") && profile.gender !== "m") return false;
  if (tags.includes("solo-natale") && profile.moment !== "natale") return false;
  if (tags.includes("romantico") && profile.bond === "collega") return false;
  if (profile.experiencesOnly && !isExperience(idea)) return false;
  if (profile.objectsOnly && isExperience(idea)) return false;
  return ![theme, ...extra].some((one) => profile.avoided.has(one));
}

function countPoints(idea, profile, price) {
  const matches = [idea.theme, ...idea.extra]
    .map((theme, index) => (profile.weights.get(theme) ?? 0) * (index === 0 ? 1 : EXTRA_THEME))
    .filter((points) => points > 0)
    .sort((a, b) => b - a);
  if (matches.length === 0) return null;

  let points = matches[0] + matches.slice(1).reduce((sum, value) => sum + value * SECOND_REASON, 0);
  if (profile.style) points += idea.tags.includes(profile.style.tag) ? POINTS.tag : POINTS.wrongTag;
  if (profile.stems.some((stem) => mentions(idea, stem))) points += POINTS.exactWord;
  if (idea.tags.includes(profile.moment)) points += profile.loved.size > 0 ? POINTS.moment : POINTS.classic;
  points += [idea.theme, ...idea.extra].reduce(
    (sum, theme, index) => sum + (profile.taste.get(theme) ?? 0) * (index === 0 ? 1 : SECOND_REASON),
    0
  );
  if (idea.tags.includes(profile.bond)) points += POINTS.bond;
  if (idea.tags.includes("romantico") && !profile.couple && profile.style?.tag !== "romantico") {
    points += POINTS.tooRomantic;
  }
  const width = idea.high - idea.low;
  points += width > 0 ? (POINTS.priceFit * (price.to - price.from)) / width : POINTS.priceFit;
  return Math.max(points, 0.5) + (price.cheaper ? POINTS.cheaper : 0);
}

// ── Scelta ───────────────────────────────────────────────────────────────────

const COMMON_WORDS = new Set(
  "per con del della dei delle dal dalla nel nella uno una gli kit set mini idea regalo buono confezione".split(" ")
);
const importantWords = (name) => plain(name).split(" ").filter((word) => word.length > 2 && !COMMON_WORDS.has(word));

export function similarNames(first, second) {
  const [short, long] = [importantWords(first), importantWords(second)].sort((a, b) => a.length - b.length);
  if (short.length === 0) return plain(first) === plain(second);
  return short.filter((word) => long.includes(word)).length / short.length >= 0.6;
}

// Chi ha già ricevuto un grembiule non ne vuole un altro, chi ha ricevuto un libro sì.
const GENERIC_GIFTS = new Set(
  ("libro manuale corso lezione cena pranzo weekend viaggio gita tour visita notte giornata serata biglietti gioco album " +
    "raccolta cofanetto scatola cesto macchina mesi").split(" ")
);

function sameGift(given, name) {
  const [kind] = importantWords(given);
  return similarNames(given, name) || (kind === importantWords(name)[0] && !GENERIC_GIFTS.has(kind));
}

function pickVaried(candidates, profile, count) {
  const chosen = [];
  const uses = new Map();
  const mixed = !profile.experiencesOnly && !profile.objectsOnly;
  let left = candidates;
  while (chosen.length < count && left.length > 0) {
    const experiences = chosen.filter(({ idea }) => isExperience(idea)).length;
    const wait = experiences < MAX_EXPERIENCES ? EXPERIENCE_LATER : 100;
    const score = ({ idea, points }) =>
      points - REPEATED_THEME * (uses.get(idea.theme) ?? 0) - (mixed && isExperience(idea) ? wait : 0);
    const best = left.reduce((top, candidate) => (score(candidate) > score(top) ? candidate : top));
    chosen.push(best);
    uses.set(best.idea.theme, (uses.get(best.idea.theme) ?? 0) + 1);
    left = left.filter(
      ({ idea }) => idea !== best.idea && ((idea.topic && best.idea.topic) || !similarNames(idea.name, best.idea.name))
    );
  }
  return chosen;
}

// Un interesse che il catalogo non conosce ("apicoltura") riceve comunque idee a tema.
const topicIdeas = (topic) =>
  [
    ["Libro a tema", "Da sfogliare con calma, per scoprire qualcosa di nuovo.", 12, 40, `libro ${topic}`],
    ["Gadget a tema", "Un oggetto piccolo e simpatico, nato per chi ha questa passione.", 10, 45, `regalo ${topic}`],
    ["Stampa da parete a tema", "Da appendere dove si vede ogni giorno.", 12, 50, `poster ${topic}`],
    ["Un pezzo di qualità a tema", "Meno cose, ma fatte bene: si nota subito.", 45, 400, `${topic} professionale`],
    ["Giornata a tema", "Una visita, un corso o un evento da vivere dal vivo.", 15, 250, `${topic} esperienza corso`, "esperienza"]
  ].map(([start, description, low, high, query, ...tags]) => ({
    name: `${start} ${topic}`, description, low, high, query, tags, topic, theme: `topic:${topic}`, extra: [], minAge: 0, maxAge: 120
  }));

function explain(idea, profile) {
  if (idea.topic) return `Perché hai scritto “${idea.topic}”`;
  const reasons = [idea.theme, ...idea.extra]
    .filter((theme) => profile.loved.has(theme) && THEMES[theme].love)
    .sort((a, b) => profile.weights.get(b) - profile.weights.get(a))
    .map((theme) => THEMES[theme].love);
  if (reasons.length === 0) {
    if (profile.learned.has(idea.theme)) return "Simile ad altre che ti sono piaciute";
    const { also = [], why, perfect } = profile.occasion;
    if (perfect && idea.tags.includes(profile.moment)) return perfect;
    return THEMES[idea.theme].why ?? (also.includes(idea.theme) && why ? why : "");
  }
  const [first, second] = reasons;
  return `Per chi ama ${second && !/ e /.test(first + second) ? `${first} e ${second}` : first}`;
}

function toGift({ idea, price }, profile) {
  const theme = THEMES[idea.theme];
  return {
    name: idea.name,
    description: idea.description,
    reason: explain(idea, profile),
    price: price.from === price.to ? `€${price.from}` : `€${price.from}-€${price.to}`,
    category: theme ? theme.search ?? idea.theme : "",
    searchQuery: idea.query,
    experience: isExperience(idea)
  };
}

// ── Memoria ──────────────────────────────────────────────────────────────────

const BY_NAME = new Map(CATALOG.map((idea) => [plain(idea.name), idea]));

// Quanto piace ogni argomento, da quello che è stato scartato, salvato o già regalato.
function readTaste(memory) {
  const taste = new Map();
  for (const [kind, points] of Object.entries(TASTE)) {
    for (const { name } of memory[kind] ?? []) {
      const idea = BY_NAME.get(plain(name));
      if (!idea) continue;
      [idea.theme, ...idea.extra].forEach((theme, index) => {
        const total = (taste.get(theme) ?? 0) + points * (index === 0 ? 1 : EXTRA_THEME);
        taste.set(theme, Math.max(-MAX_TASTE, Math.min(MAX_TASTE, total)));
      });
    }
  }
  return taste;
}

function addMemory(profile, memory) {
  const taste = readTaste(memory);
  const learned = new Set();
  for (const [theme, points] of taste) {
    const isInterest = THEMES[theme].love && !profile.avoided.has(theme);
    if (points < LEARNED_FROM || !isInterest || profile.weights.has(theme)) continue;
    profile.weights.set(theme, LEARNED_POINTS);
    learned.add(theme);
  }
  return { ...profile, taste, learned, given: (memory.given ?? []).map(({ name }) => name) };
}

// ── Proposte ─────────────────────────────────────────────────────────────────

function choose(profile, seen, count, random) {
  const known = new Set(seen.map(plain));
  const candidates = [...profile.unknown.flatMap(topicIdeas).map(withWords), ...CATALOG]
    .filter((idea) => !known.has(plain(idea.name)) && isAllowed(idea, profile))
    .filter((idea) => !profile.given.some((gift) => sameGift(gift, idea.name)))
    .map((idea) => ({ idea, price: priceInBudget(idea, profile.budget) }))
    .filter(({ price }) => price)
    .map((candidate) => ({ ...candidate, points: countPoints(candidate.idea, profile, candidate.price) }))
    .filter(({ points }) => points !== null)
    .map((candidate) => ({ ...candidate, points: candidate.points + random() * POINTS.luck }));
  return pickVaried(candidates, profile, count).map((choice) => toGift(choice, profile));
}

// seen: nomi delle idee già mostrate. memory: quello che si sa della persona (vedi memory.js).
// random: si può sostituire per avere sempre lo stesso risultato.
export function suggestGifts(form, { seen: shown = [], memory = {}, count = 10, random = Math.random } = {}) {
  const profile = addMemory(readForm(form), memory);
  profile.unknown.forEach((topic) => profile.weights.set(`topic:${topic}`, POINTS.typed));
  const seen = [...shown, ...(memory.refused ?? []).map(({ name }) => name)];
  const gifts = choose(profile, seen, count, random);
  if (gifts.length === count || !profile.forTwo) return gifts;
  // Per un matrimonio con pochi euro le idee da coppia non bastano: si completa con i gusti della persona.
  const names = [...seen, ...gifts.map(({ name }) => name)];
  return [...gifts, ...choose({ ...profile, forTwo: false }, names, count - gifts.length, random)];
}
