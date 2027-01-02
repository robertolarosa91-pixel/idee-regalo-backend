import assert from "node:assert/strict";
import { after, test } from "node:test";

process.env.PORT = "0";
const { server } = await import("../server.js");
if (!server.listening) await new Promise((resolve) => server.once("listening", resolve));
const ADDRESS = `http://127.0.0.1:${server.address().port}`;
after(() => server.close());

// Come le manda la versione 1.3 dell'app.
const form = (changes = {}) => ({
  occasion: "🎂 Compleanno", customOccasion: "", relationship: "👪 Genitore", age: "61", personality: ["🍝 Gourmet"],
  hobbies: "cucina, giardinaggio", giftType: "🛠️ Utile", budget: "💶 €20–€50", refreshKey: 0, ...changes
});

async function ask(body) {
  const response = await fetch(`${ADDRESS}/generate-gifts`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://localhost" },
    body: typeof body === "string" ? body : JSON.stringify(body)
  });
  return { status: response.status, headers: response.headers, body: await response.json() };
}

test("la 1.3 riceve 10 idee con i campi che conosce", async () => {
  const { status, headers, body } = await ask(form());
  assert.equal(status, 200);
  assert.equal(headers.get("access-control-allow-origin"), "https://localhost");
  assert.equal(body.gifts.length, 10);
  for (const gift of body.gifts) {
    assert.deepEqual(Object.keys(gift), ["name", "description", "price", "category", "searchQuery"]);
    assert.ok(Object.values(gift).every((value) => typeof value === "string"));
    assert.match(gift.price, /^€\d+(-€\d+)?$/);
    assert.ok(gift.price.match(/\d+/g).every((amount) => amount >= 8 && amount <= 50), gift.price);
    assert.ok(gift.searchQuery && gift.description);
  }
});

test("altre 10 idee: sempre diverse, e la stessa richiesta dà la stessa risposta", async () => {
  const names = [];
  for (const refreshKey of [0, 1, 2, 3]) names.push(...(await ask(form({ refreshKey }))).body.gifts.map(({ name }) => name));
  assert.equal(names.length, 40);
  assert.equal(new Set(names).size, 40);
  assert.deepEqual((await ask(form({ refreshKey: 2 }))).body, (await ask(form({ refreshKey: 2 }))).body);
});

test("quando le idee finiscono si ricomincia, senza errori", async () => {
  const { status, body } = await ask(form({ refreshKey: 999, age: "1", personality: [], hobbies: "" }));
  assert.equal(status, 200);
  assert.ok(body.gifts.length > 0);
});

test("esperienze quando le chiede", async () => {
  const { body } = await ask(form({ giftType: "🌟 Esperienza", relationship: "💕 Partner", age: "34", hobbies: "trekking, vino" }));
  assert.equal(body.gifts.length, 10);
  assert.ok(body.gifts.some(({ name }) => /cantina|vino/i.test(name)));
});

test("richieste vuote, rotte o enormi vengono respinte", async () => {
  assert.equal((await ask({})).status, 400);
  assert.equal((await ask([])).status, 400);
  assert.equal((await ask({ occasion: { a: 1 }, hobbies: ["x"] })).status, 400);
  assert.equal((await ask("{non è json")).status, 400);
  assert.equal((await ask(form({ hobbies: "a".repeat(25_000) }))).status, 413);
  assert.equal((await ask(form({ personality: "testo", age: null, budget: 7, refreshKey: "x" }))).status, 200);
});

test("il sito, gli indirizzi già dati a Google Play e quelli sbagliati", async () => {
  const pages = {
    "/": /Il regalo giusto, senza ricerche infinite/, "/privacy.html": /Informativa sulla privacy/, "/privacy": /Informativa sulla privacy/,
    "/delete-account": /Elimina account/, "/delete-account/": /Elimina account/, "/lista.html": /lista\.js/,
    "/babbo.html": /babbo\.js/,
    "/regali-san-valentino-per-lui.html": /tag=ideeregalo26-21/
  };
  for (const [address, content] of Object.entries(pages)) {
    const page = await fetch(ADDRESS + address);
    assert.equal(page.status, 200, address);
    assert.match(page.headers.get("content-type"), /^text\/html/);
    assert.equal(page.headers.get("x-powered-by"), null);
    assert.match(await page.text(), content, address);
  }
  // Quello che la grafica e le pagine interattive caricano da sole.
  const files = {
    "/stile.css": /^text\/css/, "/lista.js": /javascript/, "/babbo.js": /javascript/, "/caratteri/figtree.woff2": /^font\/woff2/,
    "/immagini/regalo.webp": /^image\/webp/, "/immagini/oggetti/pacco.webp": /^image\/webp/, "/immagini/anteprima-babbo.jpg": /^image\/jpeg/
  };
  for (const [address, type] of Object.entries(files)) {
    const file = await fetch(ADDRESS + address);
    assert.equal(file.status, 200, address);
    assert.match(file.headers.get("content-type"), type, address);
  }
  const ads = await fetch(`${ADDRESS}/app-ads.txt`);
  assert.match(ads.headers.get("content-type"), /^text\/plain/);
  assert.equal((await ads.text()).trim(), "google.com, pub-3991891209567410, DIRECT, f08c47fec0942fa0");
  assert.equal((await (await fetch(`${ADDRESS}/stato`)).json()).ok, true);
  for (const hidden of ["/src/lib/engine.js", "/package.json", "/server.js"]) {
    assert.equal((await fetch(ADDRESS + hidden)).status, 404, hidden);
  }
});
