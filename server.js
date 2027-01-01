// Server di Idee Regalo per chi usa ancora l'app 1.3: riceve il questionario e risponde con 10 idee.
// Dalla versione 1.4 l'app sceglie le idee da sola, con lo stesso motore che si trova in src/.

import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import { suggestGifts } from "./src/lib/engine.js";

const PORT = process.env.PORT ?? 3000;
// Render scrive qui il codice della modifica pubblicata: si confronta con quello su GitHub.
const VERSION = (process.env.RENDER_GIT_COMMIT || "locale").slice(0, 7);
const MAX_ROUNDS = 20;

const app = express();
app.disable("x-powered-by");

// Pagine pubbliche: /app-ads.txt, /delete-account e /privacy. Sono la riserva di quelle del sito.
const PUBLIC = fileURLToPath(new URL("public", import.meta.url));
app.use(express.static(PUBLIC));
app.get("/delete-account", (request, response) => response.sendFile("delete-account.html", { root: PUBLIC }));
app.get("/privacy", (request, response) => response.sendFile("privacy.html", { root: PUBLIC }));

// L'app Android si presenta come https://localhost.
app.use(cors({ origin: "https://localhost", maxAge: 86_400 }));
app.use(express.json({ limit: "20kb" }));

app.get("/", (request, response) => {
  response.json({ ok: true, message: "Idee Regalo backend attivo", version: VERSION });
});

// ── Idee ─────────────────────────────────────────────────────────────────────

const text = (value, maxLength) => (["string", "number"].includes(typeof value) ? String(value).slice(0, maxLength) : "");

function readForm(body) {
  const data = body && typeof body === "object" ? body : {};
  const form = {
    occasion: text(data.occasion, 60),
    customOccasion: text(data.customOccasion, 120),
    relationship: text(data.relationship, 60),
    age: text(data.age, 10),
    personality: (Array.isArray(data.personality) ? data.personality : []).slice(0, 8).map((item) => text(item, 40)),
    hobbies: text(data.hobbies, 300),
    giftType: text(data.giftType, 40),
    budget: text(data.budget, 40)
  };
  return form.occasion || form.relationship || form.hobbies ? form : null;
}

// Numeri "a caso" sempre uguali per la stessa richiesta: servono a ricostruire le idee già mostrate.
function repeatableRandom(form) {
  const day = new Date().toISOString().slice(0, 10);
  let seed = createHash("sha256").update(day + JSON.stringify(form)).digest().readInt32LE();
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

// La 1.3 non dice quali idee ha già mostrato, solo quante volte ne ha chieste altre.
function giftsForRound(form, round) {
  const random = repeatableRandom(form);
  let seen = [];
  let gifts = suggestGifts(form, { random });
  for (let count = 0; count < round && gifts.length > 0; count += 1) {
    seen = [...seen, ...gifts.map(({ name }) => name)];
    const more = suggestGifts(form, { seen, random });
    if (more.length === 0) seen = [];
    gifts = more.length > 0 ? more : suggestGifts(form, { random });
  }
  return gifts;
}

app.post("/generate-gifts", (request, response) => {
  const form = readForm(request.body);
  if (!form) {
    response.status(400).json({ error: "Mancano i dati della persona. Compila il questionario e riprova." });
    return;
  }
  const round = Math.min(Math.max(Number.parseInt(request.body.refreshKey, 10) || 0, 0), MAX_ROUNDS);
  const gifts = giftsForRound(form, round).map(({ name, description, reason, price, category, searchQuery }) => ({
    name,
    description: reason ? `${description} ${reason}.` : description,
    price,
    category,
    searchQuery
  }));
  if (gifts.length === 0) {
    response.status(404).json({ error: "Non ho idee per queste scelte. Prova a cambiare budget o tipo di regalo." });
    return;
  }
  response.json({ gifts, fromCache: false });
});

// ── Errori ───────────────────────────────────────────────────────────────────

app.use((request, response) => {
  response.status(404).json({ error: "Pagina non trovata." });
});

// Express riconosce gli errori dai quattro parametri.
app.use((error, request, response, next) => {
  if (response.headersSent) return next(error);
  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status === 500) console.error("Errore del server:", error.message);
  return response.status(status).json({ error: "Richiesta non valida." });
});

export const server = app.listen(PORT, () => {
  console.log(`Server attivo sulla porta ${server.address().port}`);
});
