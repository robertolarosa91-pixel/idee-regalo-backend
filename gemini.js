// Chiede le idee a Gemini: prima al modello principale, poi a quello di riserva.

import { RULES, SCHEMA, buildQuestion, pickGifts } from "./gifts.js";

const API = "https://generativelanguage.googleapis.com/v1beta/models";
export const MODEL = process.env.GEMINI_MODEL || "gemini-3.6-flash";
const BACKUP_MODEL = process.env.GEMINI_BACKUP_MODEL || "gemini-3.5-flash-lite";
const THINKING = process.env.GEMINI_THINKING || "MINIMAL";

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

// Restituisce le idee e chi le ha create, per poter controllare da fuori tempi e consumi.
export async function findGifts(request) {
  const question = buildQuestion(request);
  let best = { gifts: [] };
  for (const model of [MODEL, BACKUP_MODEL]) {
    const started = Date.now();
    try {
      const { ideas, tokens } = await askGemini(model, question);
      const gifts = pickGifts(ideas, request);
      // Nei registri non finisce niente di quello che ha scritto l'utente.
      const source = `${model}: ${gifts.length} idee buone su ${ideas?.length}, ${Date.now() - started} ms, ${tokens} token`;
      console.log(source);
      if (gifts.length > best.gifts.length) best = { gifts, source };
      if (best.gifts.length >= ENOUGH_GIFTS) return best;
    } catch (error) {
      console.error(`${model}: ${error.message}`);
    }
  }
  if (best.gifts.length === 0) throw new Error("nessuna idea utilizzabile");
  return best;
}
