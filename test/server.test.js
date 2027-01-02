import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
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

test("i vecchi indirizzi portano al sito nuovo, con la stessa pagina", async () => {
  for (const address of ["/", "/privacy.html", "/privacy", "/delete-account", "/lista.html?a=1", "/app-ads.txt", "/immagini/icona-48.png"]) {
    const answer = await fetch(ADDRESS + address, { redirect: "manual" });
    assert.equal(answer.status, 301, address);
    assert.equal(answer.headers.get("location"), `https://ideeregalo.web.app${address}`);
    assert.equal(answer.headers.get("x-powered-by"), null);
  }
  assert.equal((await (await fetch(`${ADDRESS}/stato`)).json()).ok, true);
  assert.equal((await fetch(`${ADDRESS}/altro`, { method: "POST" })).status, 404);
});

// Il sito che si pubblica su Firebase: pagine, file e regole degli indirizzi.
test("il sito ha tutte le sue pagine e i suoi file", async () => {
  const read = (name) => readFile(new URL(`../sito/${name}`, import.meta.url), "utf8");
  const pages = {
    "index.html": /Il regalo giusto, senza ricerche infinite/, "privacy.html": /Informativa sulla privacy/,
    "elimina-account.html": /Elimina account/, "lista.html": /lista\.js/, "babbo.html": /babbo\.js/, "404.html": /<base href="\/">/,
    "regali-san-valentino-per-lui.html": /tag=ideeregalo26-21/
  };
  for (const [name, content] of Object.entries(pages)) assert.match(await read(name), content, name);
  for (const name of Object.keys(pages)) assert.ok(!(await read(name)).includes("onrender.com"), name);
  assert.equal((await read("app-ads.txt")).trim(), "google.com, pub-3991891209567410, DIRECT, f08c47fec0942fa0");
  const files = ["stile.css", "lista.js", "babbo.js", "caratteri/figtree.woff2", "immagini/regalo.webp", "immagini/oggetti/pacco.webp", "immagini/anteprima-babbo.jpg"];
  for (const name of files) await access(new URL(`../sito/${name}`, import.meta.url));
  const { hosting } = JSON.parse(await readFile(new URL("../firebase.json", import.meta.url), "utf8"));
  assert.equal(hosting.site, "ideeregalo");
  assert.deepEqual(hosting.redirects.map(({ source }) => source), ["/privacy", "/delete-account"]);
});
