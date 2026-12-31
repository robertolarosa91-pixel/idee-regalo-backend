// Prove del server con un Gemini finto: non servono chiavi e non si spende niente.

import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";

process.env.PORT = "0";
process.env.GEMINI_API_KEY = "chiave-finta";
process.env.GEMINI_MODEL = "modello-principale";
process.env.GEMINI_BACKUP_MODEL = "modello-di-riserva";
const { server } = await import("../server.js");
if (!server.listening) await new Promise((resolve) => server.once("listening", resolve));
const ADDRESS = `http://127.0.0.1:${server.address().port}`;
after(() => server.close());

// ── Gemini finto ─────────────────────────────────────────────────────────────

const NAMES = [
  "Grembiule in lino ricamato", "Mortaio in marmo di Carrara", "Coltello santoku giapponese",
  "Forbici da potatura Felco", "Libro di ricette siciliane", "Tagliere in legno d'ulivo",
  "Termometro digitale per arrosti", "Semi di pomodori antichi", "Macchina per tirare la pasta",
  "Annaffiatoio in rame", "Pietra refrattaria per pizza", "Guanti da giardino in pelle", "Bilancia da cucina vintage"
];

const idea = (name, changes = {}) => ({
  name, kind: "oggetto", category: "Cucina", description: `Perfetto per chi ama cucinare: ${name}.`,
  priceMin: 25, priceMax: 40, searchQuery: name.toLowerCase(), ...changes
});
const reply = (ideas) => ({
  candidates: [{ finishReason: "STOP", content: { parts: [{ text: "ragiono", thought: true }, { text: JSON.stringify({ ideas }) }] } }],
  usageMetadata: { totalTokenCount: 1234 }
});
const answerWith = (ideas) => async () => Response.json(reply(ideas));
const failWith = (status, message) => async () => Response.json({ error: { message } }, { status });

const realFetch = globalThis.fetch;
let calls = [];
let gemini;
globalThis.fetch = (url, options) => {
  if (!String(url).startsWith("https://generativelanguage.googleapis.com/")) return realFetch(url, options);
  const call = { url: String(url), headers: options.headers, body: JSON.parse(options.body) };
  calls.push(call);
  return gemini(call, calls.length);
};
beforeEach(() => {
  calls = [];
  gemini = answerWith(NAMES.map((name) => idea(name)));
});

// ── Richieste ────────────────────────────────────────────────────────────────

let visitor = 0;
let person = 0;

// Come le manda la versione 1.3 dell'app. L'età cambia ogni volta per non trovare risposte già pronte.
const form = (changes = {}) => ({
  occasion: "🎂 Compleanno", customOccasion: "", relationship: "👪 Genitore", age: String(20 + person++),
  personality: ["🍝 Gourmet"], hobbies: "cucina, giardinaggio", giftType: "🛠️ Utile",
  budget: "💶 €20–€50", refreshKey: 0, ...changes
});

async function ask(body, { ip = `203.0.113.${visitor++ % 250}`, headers = {} } = {}) {
  const response = await fetch(`${ADDRESS}/generate-gifts`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "cf-connecting-ip": ip, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body)
  });
  return { status: response.status, headers: response.headers, body: await response.json() };
}
const questionOf = (call) => call.body.contents[0].parts[0].text;

// ── Prove ────────────────────────────────────────────────────────────────────

test("la 1.3 riceve 10 idee con i campi che conosce", async () => {
  const { status, body } = await ask(form());
  assert.equal(status, 200);
  assert.equal(body.fromCache, false);
  assert.equal(body.gifts.length, 10);
  for (const gift of body.gifts) {
    for (const field of ["name", "description", "price", "category", "searchQuery"]) {
      assert.equal(typeof gift[field], "string", field);
      assert.notEqual(gift[field], "", field);
    }
  }
  assert.deepEqual(body.gifts[0], {
    name: "Grembiule in lino ricamato", description: "Perfetto per chi ama cucinare: Grembiule in lino ricamato.",
    price: "€25-€40", category: "cucina", searchQuery: "grembiule in lino ricamato", experience: false
  });
});

test("la domanda contiene i dati, senza emoji, e la chiave non finisce nell'indirizzo", async () => {
  await ask(form({ age: "61 anni", gender: "f", exclude: ["Set di spezie"] }));
  const [call] = calls;
  assert.match(call.url, /models\/modello-principale:generateContent$/);
  assert.equal(call.headers["x-goog-api-key"], "chiave-finta");
  const question = questionOf(call);
  for (const part of ["Compleanno", "Genitore", "donna", "61", "Gourmet", "cucina, giardinaggio", "utile", "da 20 a 50 euro", "Set di spezie"]) {
    assert.ok(question.includes(part), part);
  }
  assert.doesNotMatch(question, /\p{Extended_Pictographic}/u);
});

test("ogni budget viene capito e gli altri prezzi vengono scartati", async () => {
  const cases = [
    ["💸 Fino a €20", "al massimo 20 euro", [10, 18], [18, 30]],
    ["💰 €50–€100", "da 50 a 100 euro", [45, 55], [35, 45]],
    ["🏆 €500–€1000", "da 500 a 1000 euro", [600, 900], [1100, 1500]],
    ["🚀 Oltre €1000", "più di 1000 euro", [1200, 1500], [300, 400]]
  ];
  for (const [budget, words, inside, outside] of cases) {
    gemini = answerWith(NAMES.map((name, index) => {
      const [priceMin, priceMax] = index % 2 ? inside : outside;
      return idea(name, { priceMin, priceMax });
    }));
    const { body } = await ask(form({ budget }));
    assert.ok(questionOf(calls.at(-1)).includes(words), budget);
    assert.deepEqual(new Set(body.gifts.map((gift) => gift.price)), new Set([`€${inside[0]}-€${inside[1]}`]), budget);
  }
});

test("chi vuole esperienze riceve solo esperienze, chi vuole oggetti solo oggetti", async () => {
  const mixed = NAMES.map((name, index) => idea(name, { kind: index % 2 ? "oggetto" : "esperienza" }));
  gemini = answerWith(mixed);
  const experiences = await ask(form({ giftType: "🌟 Esperienza" }));
  assert.match(questionOf(calls.at(-1)), /esperienze da vivere, nessun oggetto/);
  assert.equal(experiences.body.gifts.length, 7);
  assert.ok(experiences.body.gifts.every((gift) => gift.experience));
  const objects = await ask(form({ giftType: "🎁 Oggetto fisico" }));
  assert.equal(objects.body.gifts.length, 6);
  assert.ok(objects.body.gifts.every((gift) => !gift.experience));
});

test("doppioni e idee già viste non tornano", async () => {
  gemini = answerWith([
    idea("Mortaio di marmo Carrara con pestello"), idea("Mortaio in marmo di Carrara"),
    ...NAMES.filter((name) => !name.startsWith("Mortaio")).map((name) => idea(name))
  ]);
  const { body } = await ask(form({ exclude: ["Annaffiatoio di rame", "Tagliere ulivo"] }));
  const names = body.gifts.map((gift) => gift.name);
  assert.equal(names.length, 10);
  assert.equal(names.filter((name) => name.startsWith("Mortaio")).length, 1);
  assert.ok(!names.some((name) => /Annaffiatoio|Tagliere/.test(name)));
});

test("se il primo modello non risponde bene si passa a quello di riserva", async () => {
  const good = answerWith(NAMES.map((name) => idea(name)));
  const problems = {
    "quota finita": failWith(429, "RESOURCE_EXHAUSTED"),
    "modello ritirato": failWith(404, "model not found"),
    "rete caduta": async () => { throw new TypeError("fetch failed"); },
    "risposta tagliata": async () => Response.json({ candidates: [{ finishReason: "MAX_TOKENS", content: { parts: [{ text: '{"ideas":[{"na' }] } }] }),
    "risposta bloccata": async () => Response.json({ promptFeedback: { blockReason: "SAFETY" } }),
    "poche idee buone": answerWith([idea("Mortaio in marmo")])
  };
  for (const [problem, bad] of Object.entries(problems)) {
    calls = [];
    gemini = (call, count) => (count === 1 ? bad() : good());
    const { status, body, headers } = await ask(form());
    assert.equal(status, 200, problem);
    assert.equal(body.gifts.length, 10, problem);
    assert.match(calls[1].url, /models\/modello-di-riserva:/, problem);
    assert.match(headers.get("server-timing"), /modello-principale: .+; modello-di-riserva: 10 idee/, problem);
  }
});

test("se nessun modello risponde l'app riceve un errore, non idee inventate", async () => {
  gemini = failWith(503, "high demand");
  const wanted = form();
  const failed = await ask(wanted);
  assert.equal(failed.status, 503);
  assert.match(failed.body.error, /Gemini/); // la 1.3 riconosce questa parola e propone di riprovare
  gemini = answerWith(NAMES.map((name) => idea(name)));
  assert.equal((await ask(wanted)).status, 200);
});

test("la stessa richiesta non viene pagata due volte", async () => {
  const wanted = form();
  const [first, second] = await Promise.all([ask(wanted), ask(wanted)]);
  const third = await ask(wanted);
  assert.equal(calls.length, 1);
  assert.deepEqual(second.body.gifts, first.body.gifts);
  assert.deepEqual(third.body, { gifts: first.body.gifts, fromCache: true });
  await ask({ ...wanted, refreshKey: 1 });
  assert.equal(calls.length, 2);
  assert.match(questionOf(calls[1]), /già state mostrate 10 idee/);
});

test("richieste vuote, rotte o enormi vengono respinte senza chiamare Gemini", async () => {
  assert.equal((await ask({})).status, 400);
  assert.equal((await ask([])).status, 400);
  assert.equal((await ask({ occasion: { a: 1 }, hobbies: ["x"] })).status, 400);
  const broken = await ask("{non è json");
  assert.equal(broken.status, 400);
  assert.equal(typeof broken.body.error, "string");
  assert.equal((await ask(form({ hobbies: "a".repeat(25_000) }))).status, 413);
  assert.equal(calls.length, 0);
  await ask(form({ hobbies: "🎸".repeat(3) + "b".repeat(9_000), personality: Array(20).fill("x".repeat(200)) }));
  assert.ok(questionOf(calls[0]).length < 4_000);
});

test("troppe richieste dallo stesso indirizzo si fermano, gli altri continuano", async () => {
  const wanted = form();
  const statuses = [];
  for (let count = 0; count < 22; count += 1) statuses.push((await ask(wanted, { ip: "198.51.100.7" })).status);
  assert.deepEqual(statuses.slice(18), [200, 200, 429, 429]);
  const spoofed = await ask(wanted, { ip: "198.51.100.7", headers: { "x-forwarded-for": "1.2.3.4" } });
  assert.equal(spoofed.status, 429);
  assert.equal(typeof spoofed.body.error, "string");
  assert.equal((await ask(wanted, { ip: "198.51.100.8" })).status, 200);
});

test("il tetto giornaliero ferma le domande a Gemini", async () => {
  process.env.MAX_DAILY_REQUESTS = "1";
  try {
    assert.equal((await ask(form())).status, 503);
    assert.equal(calls.length, 0);
  } finally {
    delete process.env.MAX_DAILY_REQUESTS;
  }
});

test("pagine pubbliche, origine dell'app e indirizzi sbagliati", async () => {
  const home = await fetch(`${ADDRESS}/`, { headers: { Origin: "https://localhost" } });
  assert.equal(home.headers.get("access-control-allow-origin"), "https://localhost");
  assert.equal(home.headers.get("x-powered-by"), null);
  assert.equal((await home.json()).model, "modello-principale");

  const stranger = await fetch(`${ADDRESS}/`, { headers: { Origin: "https://esempio.it" } });
  assert.equal(stranger.headers.get("access-control-allow-origin"), null);

  const ads = await fetch(`${ADDRESS}/app-ads.txt`);
  assert.match(ads.headers.get("content-type"), /^text\/plain/);
  assert.equal((await ads.text()).trim(), "google.com, pub-3991891209567410, DIRECT, f08c47fec0942fa0");

  for (const address of ["/delete-account", "/delete-account/"]) {
    const page = await fetch(ADDRESS + address);
    assert.equal(page.status, 200, address);
    assert.match(page.headers.get("content-type"), /^text\/html/);
    assert.match(await page.text(), /Elimina account/);
  }
  const missing = await fetch(`${ADDRESS}/gifts.js`);
  assert.equal(missing.status, 404);
  assert.equal(typeof (await missing.json()).error, "string");
});
