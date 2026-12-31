// Il catalogo delle idee. Una riga per idea, divisa in cinque parti da una barra verticale:
//
//   nome | descrizione | prezzo minimo-massimo | parole da cercare | note
//
// Una riga che inizia con @ apre un argomento (l'elenco è in themes.js) e ne indica l'età.
// Nelle note, in qualsiasi ordine:
//
//   18+ oppure 3-10                        età giusta, se diversa da quella dell'argomento
//   esperienza                             qualcosa da vivere, non un oggetto
//   utile divertente romantico originale   tipo di regalo
//   lei  lui                               solo per una donna, solo per un uomo
//   natale laurea nozze mamma...           più adatta a questa occasione (solo-natale: soltanto a questa)
//   collega nonni genitori                 più adatta a questo rapporto
//   +viaggi                                riguarda anche questo argomento
//   per-tutti                              va bene anche a chi non ha la passione dell'argomento

import casa from "./casa.js";
import cultura from "./cultura.js";
import gusto from "./gusto.js";
import persone from "./persone.js";
import sport from "./sport.js";
import svago from "./svago.js";

const AGES = /^(\d+)(?:\+|-(\d+))$/;

function readAges(note) {
  const [, from, to] = note.match(AGES);
  return { minAge: Number(from), maxAge: to ? Number(to) : 120 };
}

function readIdea(line, theme, ages) {
  const [name, description, price, query, notes = ""] = line.split("|").map((part) => part.trim());
  const [low, high] = price.split("-").map(Number);
  const idea = { name, description, low, high, query, theme, extra: [], tags: [], ...ages };
  for (const note of notes.split(/\s+/).filter(Boolean)) {
    if (AGES.test(note)) Object.assign(idea, readAges(note));
    else if (note.startsWith("+")) idea.extra.push(note.slice(1));
    else idea.tags.push(note);
  }
  return idea;
}

function readCatalog(text) {
  const ideas = [];
  let theme = "";
  let ages = null;
  for (const line of text.split("\n").map((row) => row.trim()).filter(Boolean)) {
    if (line.startsWith("@")) {
      const [, id, note] = line.split(/\s+/);
      theme = id;
      ages = readAges(note);
    } else {
      ideas.push(readIdea(line, theme, ages));
    }
  }
  return ideas;
}

export const IDEAS = [gusto, casa, sport, cultura, svago, persone].flatMap(readCatalog);
