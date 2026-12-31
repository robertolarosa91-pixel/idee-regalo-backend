# Server di Idee Regalo

Riceve il questionario dall'app Android e risponde con 10 idee regalo create da Google Gemini.
È pubblicato su Render: ogni modifica al ramo `main` va online da sola.

## File

- `server.js`: indirizzi, limiti e risposte agli errori
- `gifts.js`: dati ricevuti dall'app, domanda per Gemini, controllo delle idee
- `gemini.js`: chiamata a Gemini, con un modello di riserva
- `public/`: pagine `/delete-account` e `/app-ads.txt`

## Impostazioni su Render (Environment)

| Nome | A cosa serve | Se manca |
| --- | --- | --- |
| `GEMINI_API_KEY` | chiave di Gemini | obbligatoria |
| `GEMINI_MODEL` | modello principale | `gemini-3.1-flash-lite` |
| `GEMINI_BACKUP_MODEL` | modello usato se il primo non risponde | `gemini-3.5-flash-lite` |
| `GEMINI_THINKING` | quanto ragiona prima di rispondere: `MINIMAL`, `LOW`, `MEDIUM`, `HIGH` | `MEDIUM` |
| `MAX_DAILY_REQUESTS` | domande a Gemini al giorno, per controllare la spesa | `500` |

La chiave va scritta solo su Render, mai nei file: questo progetto è pubblico.

## Sul PC

```
npm install
npm test
npm start
```

`npm start` legge la chiave da un file `.env`, che Git ignora.
