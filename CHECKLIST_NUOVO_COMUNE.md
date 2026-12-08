# Checklist: nuovo comune

Si parte dal sito di Vico Pisano (il modello). Un comune nuovo = un repo nuovo, separato, come per Vico Pisano e Calci.

## 1. Crea il repo dal modello
```bash
node scripts/nuovo-comune.mjs --slug <slug> --nome "<Nome>" --out ../<slug>-travel-podcasting --narratore "<Guida>"
```
Lo slug è minuscolo, senza spazi (es. `calci`). Lo script copia il codice, rinomina tema, file e testi. Non copia audio, immagini delle tappe, test. Logo e mascotte sono copie segnaposto del modello: vanno sostituiti.

## 2. Contenuti da sostituire (fino a qui il sito è un esempio)
- [ ] `comune.js`: tappe (titolo, coordinate, audio e trascrizioni per lingua), descrizioni, titoli per lingua, percorso (`routeGeoJson`), ancore delle tappe, telecamere della mappa.
- [ ] `tp-sito.js`: nome, narratore, forma di ogni tappa, durata in secondi di ogni traccia.
- [ ] `theme-<slug>.css`: colori del comune.
- [ ] Immagini: `logo_<slug>.webp`, `mascotte_<slug>.webp`, `tappa_N_*.webp`, `assets/og-<slug>.jpg` (anteprima 1200×630), icone `assets/lock/tappa-N.png`.
- [ ] `audio/<lingua>/`, `audio/transcripts/`, `audio/cues/`, `multilingual-data.js` con le lingue pronte.
- [ ] Testi di `index.html` (descrizione, benvenuto) e di `brand-extras.js` se servono.

## 3. Controlli
- [ ] `npm ci && npm run check` (build e collegamenti: 0 mancanti).
- [ ] Sito aperto da telefono, player a schermo intero compreso.

## 4. Pubblica
- [ ] Repo su GitHub (pubblico, GitHub Pages attivo) con lo stesso workflow di deploy.
- [ ] Riga nel Worker del router: in `COMUNI`, `<slug>: "<slug>-travel-podcasting"` (Cloudflare → Workers → travelpodcasting-router).
- [ ] Verifica `https://travelpodcasting.it/<slug>/` e `…/tappa/N/`.

## 5. QR code
- [ ] `python3 scripts/genera-qr.py --slug <slug>` (serve `pip install segno`): QR del sito e di ogni tappa.
- [ ] Scansione dal telefono in 4G prima di stampare.

## 6. Documenti
- [ ] Aggiungi il comune alla landing (se serve un pulsante) e all'informativa privacy (testo legale: serve l'ok di Pietro).
