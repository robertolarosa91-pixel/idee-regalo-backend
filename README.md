# Sito e server di Idee Regalo

Su https://idee-regalo-backend.onrender.com questo progetto pubblica:

- il sito: idee per occasione e persona, lista condivisa dall'app (anche con prenotazione), sorteggio di
  Babbo Natale segreto, privacy, eliminazione dell'account
- le risposte per chi ha ancora la versione 1.3 dell'app (`POST /generate-gifts`). Dalla 1.4 l'app sceglie
  le idee da sola, sul telefono

Le prenotazioni («Lo regalo io») non passano da questo server: la pagina della lista parla direttamente con
Firestore, protetto dalle sue regole.

Non usa Gemini né altre intelligenze artificiali: non servono chiavi e non ci sono costi per ricerca.
È pubblicato su Render: ogni modifica al ramo `main` va online da sola. `/stato` dice quale versione è online.

## File

- `sito/`: pagine già pronte, create da `crea_sito.mjs` nella cartella del progetto. Non si modificano qui
- `server.js`: indirizzi e risposte
- `src/`: motore e catalogo, copiati dall'app. Si modificano nell'app, non qui
- `render.yaml`: serve solo se un giorno si vuole il sito su un indirizzo suo, sempre acceso (facoltativo)

## Sul PC

```
npm install
npm test
npm start
```
