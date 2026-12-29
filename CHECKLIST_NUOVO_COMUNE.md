# Checklist: nuovo comune

Si parte dal sito di Vico Pisano (il modello). Un comune nuovo = un repo nuovo, separato, come per Vico Pisano e Calci.

## 1. Crea il repo dal modello
```bash
node scripts/nuovo-comune.mjs --slug <slug> --nome "<Nome>" --out ../<slug>-travel-podcasting --narratore "<Guida>"
```
Lo slug è minuscolo, senza spazi (es. `calci`). Lo script porta il codice comune (vedi `SITO_COMUNE.md`) e prepara i file del Comune con i dati di esempio di Vicopisano, da sostituire tutti. Non copia audio e modelli 3D.

## 2. Contenuti da sostituire (fino a qui il sito è un esempio)
- [ ] `sito/dati.json`: nome, narratore, colori, coordinate del centro, lingue pronte, immagini, testi della pagina 404 (parla il narratore: una battuta in prima persona legata al luogo, una riga che invita a tornare al percorso, la battuta in inglese).
- [ ] `sito/apertura.svg` e `sito/testata.svg`: il segno animato, nei colori del Comune.
- [ ] `comune.js`: tappe (titolo, coordinate, audio e trascrizioni per lingua), descrizioni, titoli per lingua, foto e crediti, percorso (`routeGeoJson`), ancore, telecamere della mappa, testi di benvenuto (`testiComune`), passaggi fra le tappe.
- [ ] `tp-sito.js`: nome, narratore, forma di ogni tappa, durata in secondi di ogni traccia.
- [ ] `theme-<slug>.css`: tutti i colori.
- [ ] Immagini: `logo_<slug>.webp`, `mascotte_<slug>.webp`, `assets/mascotte-mouth/`, `tappa_N_*.webp`, `assets/og-<slug>.jpg` (1200×630), `assets/lock/tappa-N.png`, icone in `assets/icone/`, `condivisione/tappa-N.png`.
- [ ] `audio/<lingua>/`, `audio/transcripts/`, `audio/cues/`; per le altre lingue i cataloghi elencati in `moduliLingue`.
- [ ] Mascotte 3D in `assets/mascotte-3d/` e copia leggera per il telefono (`scripts/alleggerisci-3d.mjs`).
- [ ] Mappa di riserva: `npm run build && node scripts/genera-riserva-mappa.mjs 17`.

## 3. Controlli
- [ ] `npm ci && npm run check` (codice comune a posto, 0 collegamenti mancanti) e `npm run test:e2e`.
- [ ] Sito aperto da telefono, player a schermo intero compreso; percorso scaricato e provato in modalità aereo.

## 4. Pubblica
- [ ] Repo su GitHub (pubblico, GitHub Pages attivo) con lo stesso workflow di deploy.
- [ ] Riga nel Worker del router: in `COMUNI`, `<slug>: "<slug>-travel-podcasting"` (Cloudflare → Workers → travelpodcasting-router).
- [ ] Verifica `https://travelpodcasting.it/<slug>/` e `…/tappa/N/`; aggiungi `/<slug>/sitemap.xml` alla `sitemap.xml` della landing.

## 5. QR code
- [ ] `python3 scripts/genera-qr.py --slug <slug>` (serve `pip install segno`): QR del sito e di ogni tappa.
- [ ] Scansione dal telefono in 4G prima di stampare.

## 6. Documenti
- [ ] Aggiungi il comune alla landing (se serve un pulsante) e all'informativa privacy (testo legale: serve l'ok di Pietro).
