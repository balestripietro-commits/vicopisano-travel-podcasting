# Il codice comune dei siti dei Comuni

Ogni Comune ha il suo repo e il suo indirizzo (QR e link già distribuiti restano validi). Il codice però è uno solo: **la fonte è questo repo** (`vicopisano-travel-podcasting`), gli altri siti ne ricevono una copia.

## Che cosa è comune e che cosa no
- **Comune**: tutto ciò che elenca `scripts/file-comuni.json` (pagina, stili, lettore, mappa, mascotte 3D, ascolto senza rete, build, prove).
- **Di ogni Comune**: `sito/` (dati, logo animato), `comune.js` (tappe, testi, foto, percorso, mappa di riserva), `tp-sito.js`, `theme-<slug>.css` (tutti i colori), audio, immagini, modelli 3D, cataloghi delle lingue.

Nel codice comune non si scrive mai il nome di un Comune, una tappa o un colore: si leggono dai file del Comune.

## Cambiare il codice comune
1. Modifica qui e prova: `npm run check`, poi `npm run test:e2e`.
2. Porta la modifica in ogni altro sito: `node scripts/porta-negli-altri-siti.mjs ../calci-travel-podcasting`.
3. Nell'altro repo: `npm run check`, commit, PR con le prove, unione.

`comune.lock.json` negli altri siti tiene le impronte dei file: se uno è stato cambiato a mano, `npm run build` si ferma e lo nomina.

## Come nasce il sito
`npm run build` prepara `dist/`: copia i file e genera dai modelli (`modello/`) la home, la 404, gli indirizzi `/tappa/N/` dei QR, le pagine da leggere `/guida/<lingua>/…` con i dati per Google, `sitemap.xml` e `percorso.json`. In radice non c'è più un `index.html`: si modifica `modello/index.html`. Le versioni `?v=` sono impronte del contenuto, si aggiornano da sole.

## Ascolto senza rete
- `tp-scarica.js` mostra il riquadro «Ascolta anche senza rete» solo su telefoni e tablet; scarica i file della lingua scelta (circa 25 MB) e li aggiorna da solo quando il sito cambia.
- Il tasto con la freccia sulla mappa (`#map-download-button`, solo telefoni e tablet) apre lo stesso pop-up; è spiegato anche nelle due guide.
- Il pop-up si propone da solo alla prima pausa dopo un minuto di ascolto, mai mentre la voce parla, al massimo una volta ogni 12 ore (`<slug>-scarica-chiesto` in localStorage).
- `sw.js` li serve quando manca la rete. Con la rete le pagine arrivano sempre dal sito. Tiene in memoria anche la mascotte 3D già vista.
- Se `sw.js` va tolto non basta cancellarlo: va pubblicata una versione che svuota le memorie e chiama `registration.unregister()`.

## Mappa di riserva
`assets/mappa/riserva.webp` sta sotto le tessere di OpenStreetMap: si vede se non rispondono o se manca la rete. Se cambia il percorso: `npm run build && node scripts/genera-riserva-mappa.mjs 17` (18 per i borghi piccoli).

## 3D leggero per il telefono
Dopo aver cambiato un modello in `assets/mascotte-3d/` va rifatta la copia compressa: istruzioni in cima a `scripts/alleggerisci-3d.mjs`.
