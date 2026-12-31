// Chiede le idee a Gemini: prima al modello principale, poi a quello di riserva.

import { RULES, SCHEMA, buildQuestion, pickGifts } from "./gifts.js";

const API = "https://generativelanguage.googleapis.com/v1beta/models";
export const MODEL = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
const BACKUP_MODEL = process.env.GEMINI_BACKUP_MODEL || "gemini-3.5-flash-lite";
const THINKING = process.env.GEMINI_THINKING || "MEDIUM";

// L'app aspetta 90 secondi in tutto, compreso il risveglio del server.
const TIMEOUT_MS = 28_000;
// Con meno idee buone di così proviamo anche il modello di riserva.
const ENOUGH_GIFTS = 6;

async function askGemini(model, question) {
  const response = await fetch(`${API}/${model}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY || ""
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: RULES }] },
      contents: [{ role: "user", parts: [{ text: question }] }],
      generationConfig: {
        maxOutputTokens: 8192,
        thinkingConfig: { thinkingLevel: THINKING },
        responseFormat: { text: { mimeType: "APPLICATION_JSON", schema: SCHEMA } }
      }
    })
  });

  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(`errore ${response.status}: ${body?.error?.message || "senza dettagli"}`);

  const candidate = body?.candidates?.[0];
  const answer = (candidate?.content?.parts || [])
    .filter((part) => !part.thought)
    .map((part) => part.text || "")
    .join("");
  if (!answer) throw new Error(`risposta vuota (${candidate?.finishReason || body?.promptFeedback?.blockReason})`);
  return { ideas: JSON.parse(answer).ideas, tokens: body.usageMetadata?.totalTokenCount };
}

// Il motivo in breve, senza i dettagli dell'account che Google mette nei messaggi.
function shortReason(error) {
  if (error.name === "TimeoutError") return "tempo scaduto";
  return error.message.match(/^errore \d+/)?.[0] || "risposta non valida";
}

// Restituisce le idee e il resoconto dei tentativi, per poter controllare da fuori tempi e consumi.
export async function findGifts(request) {
  const question = buildQuestion(request);
  const attempts = [];
  let best = [];
  for (const model of [MODEL, BACKUP_MODEL]) {
    const started = Date.now();
    try {
      const { ideas, tokens } = await askGemini(model, question);
      const gifts = pickGifts(ideas, request);
      attempts.push(`${model}: ${gifts.length} idee buone su ${ideas?.length}, ${Date.now() - started} ms, ${tokens} token`);
      if (gifts.length > best.length) best = gifts;
      if (best.length >= ENOUGH_GIFTS) break;
    } catch (error) {
      attempts.push(`${model}: ${shortReason(error)}, ${Date.now() - started} ms`);
      console.error(`${model}: ${error.message}`);
    }
  }
  const report = attempts.join("; ");
  // Nei registri non finisce niente di quello che ha scritto l'utente.
  console.log(report);
  if (best.length === 0) throw new Error(`nessuna idea utilizzabile (${report})`);
  return { gifts: best, report };
}
