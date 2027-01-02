# Sito e server di Idee Regalo

## Sito: https://ideeregalo.web.app

Sta su Firebase Hosting, gratis e sempre acceso. Contiene le idee per occasione e persona, la lista condivisa
dall'app (anche con prenotazione), il sorteggio di Babbo Natale segreto, la privacy, l'eliminazione dell'account
e `app-ads.txt` per gli annunci.

- `sito/`: pagine già pronte, create da `crea_sito.mjs` nella cartella del progetto. Non si modificano qui
- `firebase.json`: dice a Firebase cosa pubblicare e con quali indirizzi

Per pubblicarlo, da questa cartella (la prima volta si apre il browser per l'accesso a Google):

```
npx firebase-tools login
npx firebase-tools deploy --only hosting --project ideeregalo-f3073
```

Le prenotazioni («Lo regalo io») non passano da nessun server: la pagina della lista parla direttamente con
Firestore, protetto dalle sue regole.

## Server: https://idee-regalo-backend.onrender.com

Serve solo finché qualcuno usa ancora la versione 1.3 dell'app:

- `POST /generate-gifts` sceglie le idee per la 1.3. Dalla 1.4 l'app le sceglie da sola, sul telefono
- `/stato` dice quale versione è online
- tutti gli altri indirizzi portano al sito, così i vecchi link continuano a funzionare

Non usa Gemini né altre intelligenze artificiali: non servono chiavi e non ci sono costi per ricerca.
È pubblicato su Render: ogni modifica al ramo `main` va online da sola.

- `server.js`: risposte e vecchi indirizzi
- `src/`: motore e catalogo, copiati dall'app. Si modificano nell'app, non qui

```
npm install
npm test
npm start
```
