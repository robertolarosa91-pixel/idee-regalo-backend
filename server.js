// Server di Idee Regalo: riceve il questionario dall'app e risponde con 10 idee.

import "dotenv/config";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import { ipKeyGenerator, rateLimit } from "express-rate-limit";
import { MODEL, findGifts } from "./gemini.js";
import { readRequest } from "./gifts.js";

const PORT = process.env.PORT ?? 3000;
// Render scrive qui il codice della modifica pubblicata: si confronta con quello su GitHub.
const VERSION = (process.env.RENDER_GIT_COMMIT || "locale").slice(0, 7);

const app = express();
app.disable("x-powered-by");

// Pagine pubbliche: /app-ads.txt e /delete-account.
const PUBLIC = fileURLToPath(new URL("public", import.meta.url));
app.use(express.static(PUBLIC));
app.get("/delete-account", (request, response) => response.sendFile("delete-account.html", { root: PUBLIC }));

// L'app Android si presenta come https://localhost, "npm run dev" come http://localhost:5173.
app.use(cors({ origin: ["https://localhost", "http://localhost:5173"], maxAge: 86_400 }));
app.use(express.json({ limit: "20kb" }));

app.get("/", (request, response) => {
  response.json({ ok: true, message: "Idee Regalo backend attivo", model: MODEL, version: VERSION });
});

// ── Protezioni ───────────────────────────────────────────────────────────────

// Cloudflare, davanti a Render, scrive qui l'indirizzo vero di chi chiama.
const visitorLimit = rateLimit({
  windowMs: 10 * 60_000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  keyGenerator: (request) => ipKeyGenerator(request.get("cf-connecting-ip") || request.ip),
  handler: (request, response) => {
    response.status(429).json({ error: "Hai chiesto molte idee in poco tempo. Riprova tra qualche minuto." });
  }
});

// Tetto alle domande fatte a Gemini in un giorno, per non avere sorprese sui costi.
const questions = { day: "", count: 0 };

function countQuestion() {
  const day = new Date().toISOString().slice(0, 10);
  if (questions.day !== day) Object.assign(questions, { day, count: 0 });
  if (questions.count >= Number(process.env.MAX_DAILY_REQUESTS || 500)) {
    throw new Error("raggiunto il numero massimo di domande per oggi");
  }
  questions.count += 1;
}

// ── Idee ─────────────────────────────────────────────────────────────────────

// Per un'ora la stessa richiesta riceve la stessa risposta: chi riprova dopo
// un'attesa troppo lunga trova le idee già pronte.
const KEEP_MS = 60 * 60_000;
const MAX_ANSWERS = 200;
const answers = new Map();

function rememberedAnswer(wanted) {
  const key = createHash("sha256").update(JSON.stringify(wanted)).digest("hex");
  const known = answers.get(key);
  if (known && Date.now() - known.at < KEEP_MS) return { answer: known.answer, fromCache: true };

  countQuestion();
  const answer = findGifts(wanted);
  answers.delete(key);
  answers.set(key, { at: Date.now(), answer });
  answer.catch(() => answers.delete(key));
  if (answers.size > MAX_ANSWERS) answers.delete(answers.keys().next().value);
  return { answer, fromCache: false };
}

app.post("/generate-gifts", visitorLimit, async (request, response) => {
  const wanted = readRequest(request.body);
  if (!wanted) {
    response.status(400).json({ error: "Mancano i dati della persona. Compila il questionario e riprova." });
    return;
  }
  try {
    const { answer, fromCache } = rememberedAnswer(wanted);
    const { gifts, source } = await answer;
    response.set("Server-Timing", `gemini;desc="${source}"`).json({ gifts, fromCache });
  } catch (error) {
    console.error("Nessuna risposta:", error.message);
    response.status(503).json({ error: "Gemini non risponde in questo momento. Riprova tra qualche secondo." });
  }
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
  console.log(`Server attivo sulla porta ${server.address().port}, modello ${MODEL}`);
  if (!process.env.GEMINI_API_KEY) console.error("Manca GEMINI_API_KEY: senza la chiave non arrivano idee.");
});
