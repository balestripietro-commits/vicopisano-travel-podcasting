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
- [ ] `404.html` (regola dal 10/12/2026): parla il narratore del Comune. Titolo: una battuta in prima persona, legata al luogo (Vicopisano: «Questa strada non l'ho progettata io.»; Calci: «Anche in Certosa, a volte, si sbaglia corridoio.»). Sotto: una riga che dice che la pagina non c'è e invita a tornare al percorso, e la stessa battuta in inglese. Mascotte del Comune con la bocca (`assets/mascotte-mouth/mascotte_B.webp`, la stessa del sito; `mascotte_<slug>.webp` non ha la bocca), segno in alto, colore principale del tema (`--tp-color-primary`) per testi e pulsanti, pulsanti «Vai al percorso di <Comune>» e «Travel Podcasting». In `404.html` aggiorna anche il nome del repo nello script iniziale.
- [ ] Icona per la schermata home: `assets/icone/apple-touch-icon.png` (180 px) e `icona-512.png` dal segno ufficiale (`Brand/Identita/Icone/apple-touch-icon.svg`) con lo sfondo nel colore principale del Comune; `theme-color` nello stesso colore in `index.html`.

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
