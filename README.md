# Particolari 21 – sito web

Sito di Particolari 21 (oggetti stampati in 3D): home, catalogo con finestra di dettaglio, blog,
lingue IT / EN / ES, intro con video. Nessun cookie, nessun servizio esterno.

Costruito con **Vite** (JavaScript, HTML e CSS "puri"). Le pagine interne (`#catalogo`, `#blog`, …) sono gestite
dal sito stesso, quindi sul server non servono regole di routing.

## Comandi

Serve Node.js 20.19 o superiore (consigliato 22: vedi `.nvmrc`).

```bash
npm install        # installa le dipendenze (solo Vite)
npm run dev        # sito in locale, con aggiornamento automatico  → http://localhost:5173
npm run build      # genera la versione di produzione nella cartella dist/
npm run preview    # prova in locale la versione di dist/            → http://localhost:4173
```

## Struttura

```
particolari21/
├─ index.html              Struttura e contenuti del sito (+ metadati SEO)
├─ src/
│  ├─ main.js              Punto di ingresso
│  ├─ styles/main.css      Stile del sito
│  ├─ styles/intro.css     Stile dell'intro video
│  └─ scripts/
│     ├─ app.js            Logica del sito (catalogo, blog, lingue, finestre, …)
│     └─ intro.js          Intro: video senza audio che svanisce e lascia il posto al sito
├─ public/                 File copiati così come sono nel sito online
│  ├─ img/                 logo, banner, prodotti (img/prodotti/<nome>/<colore>-N.webp), articoli (img/blog/)
│  ├─ video/intro.mp4      Video iniziale (senza audio)
│  ├─ favicon.ico, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
│  ├─ og-image.jpg         Immagine per le anteprime sui social (1200×630)
│  ├─ site.webmanifest, robots.txt
├─ plugins/siteMeta.js     Inserisce l'indirizzo del sito nei metadati (anteprime social, canonical)
├─ vite.config.js          Configurazione di Vite
├─ vercel.json             Configurazione per Vercel (cache e intestazioni di sicurezza)
├─ package.json
├─ .gitignore, .nvmrc, .env.example
```

## Pubblicare con GitHub e Vercel

### 1. GitHub
Carica **tutto il contenuto di questa cartella**, tranne `node_modules/` e `dist/` (se presenti):
sono già esclusi dal file `.gitignore`.

Attenzione: il caricamento dal sito web di GitHub ("Upload files") accetta al massimo circa 100 file per volta e
il progetto ne contiene di più (le immagini). Usa **GitHub Desktop** oppure Git da terminale:

```bash
git init
git add .
git commit -m "Primo caricamento del sito"
git branch -M main
git remote add origin https://github.com/TUO-UTENTE/NOME-REPOSITORY.git
git push -u origin main
```

Dopo il primo `npm install` si crea anche il file `package-lock.json`: caricalo su GitHub insieme agli altri.

### 2. Vercel
Vercel → **Add New… → Project** → importa il repository. Impostazioni:

| Campo | Valore |
|---|---|
| Framework Preset | **Vite** |
| Root Directory | `./` (lascia vuoto) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node.js Version (Settings → General) | **22.x** (oppure 20.x, purché 20.19 o superiore) |
| Environment Variables | nessuna obbligatoria |

Poi **Deploy**. Questi valori sono già scritti in `vercel.json`, quindi di solito Vercel li riconosce da solo.

**Dominio personalizzato (facoltativo):** dopo aver collegato il dominio, aggiungi in Vercel la variabile
`VITE_SITE_URL` con l'indirizzo completo (es. `https://www.tuodominio.it`) e rifai il deploy: serve a far puntare
anteprime social e canonical al dominio giusto. Senza dominio proprio non serve fare nulla.

## Modifiche frequenti

**Nuovo prodotto**
1. Metti le foto in `public/img/prodotti/<nome-prodotto>/` (es. `bianco-1.webp`, `bianco-2.webp`), meglio in WebP.
2. In `index.html`, dentro `<ul class="griglia" id="elenco-prodotti">`, copia un `<li class="card">` esistente e cambia
   `id`, `data-id` (numero progressivo: il più alto compare per primo), `data-nome`, `data-desc`, `data-dim`
   `data-cat` e `data-cubi`. In `data-cat` vanno le categorie separate da uno spazio, con questi nomi:
   `casa`, `regalo`, `feste`, `accessori`, `ufficio`, `personalizzati`. Formato di `data-cubi`: `Colore~#codice~/img/…/foto-1.webp^/img/…/foto-2.webp`; per più colori
   separa i blocchi con `|`. La prima foto va anche nel tag `<img>` della scheda.
3. Per i prodotti in evidenza copia la scheda nel carosello della home (l'`id` inizia con `h-`).
4. Le traduzioni di nome e descrizione sono nell'elenco all'inizio di `src/scripts/app.js`
   (tre testi per riga: italiano, inglese, spagnolo).

**Nuovo articolo del blog:** copia un intero blocco `<article>` in `index.html`, cambia `id`, data, testi e metti
l'immagine in `public/img/blog/`. Elenco e anteprime in home si ordinano da soli dal più recente.

**Link social:** si trovano nelle tre sezioni "Segui" di `index.html` (cerca `class="social"`) e in `plugins/siteMeta.js`.

## Note
- Non ci sono password, token o chiavi nel codice. Se in futuro userai variabili d'ambiente, mettile solo su Vercel
  o in un file `.env` locale (già ignorato da Git), mai nel codice.
- Il video iniziale parte senza audio, si può saltare con un tocco o con Esc/Invio, e viene saltato da chi ha attivato
  "riduci movimento" nel proprio dispositivo.
