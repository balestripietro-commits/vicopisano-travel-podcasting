// Crea il repo di un nuovo Comune partendo da questo sito (la fonte del codice comune, vedi SITO_COMUNE.md).
// Uso: node scripts/nuovo-comune.mjs --slug calci --nome "Calci" --out ../calci-travel-podcasting [--narratore "Nome"]
// Porta il codice comune e prepara i file del Comune con i dati di ESEMPIO di Vicopisano: poi si segue CHECKLIST_NUOVO_COMUNE.md.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith("--") ? [...a, [v.slice(2), arr[i + 1]]] : a), []));
const { slug, nome, out } = args;
const narratore = args.narratore || "La guida del percorso";
if (!/^[a-z0-9]+$/.test(slug || "") || !nome || !out) {
  console.error('Uso: node scripts/nuovo-comune.mjs --slug calci --nome "Calci" --out ../calci-travel-podcasting [--narratore "Nome"]');
  process.exit(1);
}
const dest = path.resolve(out);
process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."));
if (existsSync(dest) && readdirSync(dest).length) { console.error(`La cartella ${dest} esiste già e non è vuota.`); process.exit(1); }

const leggi = (f) => readFileSync(f, "utf8");
const scrivi = (f, testo) => { mkdirSync(path.dirname(path.join(dest, f)), { recursive: true }); writeFileSync(path.join(dest, f), testo); };
const copia = (da, a = da) => cpSync(da, path.join(dest, a), { recursive: true });
const rinomina = (s) => s.replaceAll("vicopisano", slug).replaceAll("Vicopisano", nome).replaceAll("Filippo Brunelleschi", narratore);

// I file del Comune: solo italiano all'inizio, le altre lingue si aggiungono quando audio e testi sono pronti.
const dati = JSON.parse(rinomina(leggi("sito/dati.json")));
scrivi("sito/dati.json", `${JSON.stringify({ ...dati, moduliLingue: [], lingue: ["it"], paginaNonTrovata: { titolo: "Qui il percorso si interrompe.", testo: "Questa pagina non esiste. Torniamo alle tappe.", inglese: "This page doesn't exist: let's get back on the route." } }, null, 2)}\n`);
for (const f of ["sito/apertura.svg", "sito/testata.svg"]) scrivi(f, rinomina(leggi(f)));
for (const f of ["assets/icone", "assets/lock", "assets/tappe", "assets/mappa", "assets/mascotte-mouth", "CHECKLIST_NUOVO_COMUNE.md"]) copia(f);
copia("assets/og-vicopisano.jpg", `assets/og-${slug}.jpg`);
copia("logo_vicopisano.webp", `logo_${slug}.webp`);
copia("mascotte_vicopisano.webp", `mascotte_${slug}.webp`);
for (const f of readdirSync(".").filter((n) => /^tappa_\d+_.+\.webp$/.test(n))) copia(f);
scrivi(`theme-${slug}.css`, rinomina(leggi("theme-vicopisano.css")));
scrivi("tp-sito.js", rinomina(leggi("tp-sito.js")).replace(/ names: \{[^}]*\},/, ""));
scrivi("comune.js", `// ATTENZIONE: dati di ESEMPIO copiati da Vicopisano. Sostituire tappe, descrizioni, titoli, foto, percorso e telecamere con quelli di ${nome}.\n${leggi("comune.js")}`);
scrivi("README.md", `# Travel Podcasting · ${nome}\n\nSito del percorso audio di ${nome}: https://travelpodcasting.it/${slug}/\n\nIl codice è comune a tutti i Comuni e si modifica in \`vicopisano-travel-podcasting\` (SITO_COMUNE.md). Qui stanno solo i contenuti: \`sito/\`, \`comune.js\`, \`tp-sito.js\`, \`theme-${slug}.css\`, audio, immagini, modelli 3D.\n`);
execFileSync("node", ["scripts/porta-negli-altri-siti.mjs", dest], { stdio: "inherit" });
console.log(`Creato ${dest}\nProssimi passi: CHECKLIST_NUOVO_COMUNE.md.`);
