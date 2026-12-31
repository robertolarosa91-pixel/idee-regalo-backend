# Server di Idee Regalo

Dalla versione 1.4 l'app sceglie le idee da sola, sul telefono. Questo server serve a:

- rispondere a chi ha ancora la versione 1.3 (`POST /generate-gifts`), con lo stesso motore dell'app
- pubblicare le pagine `/delete-account` e `/app-ads.txt`

Non usa Gemini né altre intelligenze artificiali: non servono chiavi e non ci sono costi per ricerca.
È pubblicato su Render: ogni modifica al ramo `main` va online da sola.

## File

- `server.js`: indirizzi e risposte
- `src/`: motore e catalogo, copiati dall'app. Si modificano nell'app, non qui
- `public/`: pagine pubbliche

## Sul PC

```
npm install
npm test
npm start
```
