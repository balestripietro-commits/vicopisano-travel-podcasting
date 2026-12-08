// Crea il repo di un nuovo comune partendo da questo sito (il modello).
// Uso: node scripts/nuovo-comune.mjs --slug calci --nome "Calci" --out ../calci-travel-podcasting [--narratore "Nome"]
// Copia il codice, rinomina tema e file del comune, riscrive nome/slug/dominio.
// I contenuti (tappe, audio, immagini, logo, mascotte) restano da sostituire: vedi CHECKLIST_NUOVO_COMUNE.md.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith("--") ? [...a, [v.slice(2), arr[i + 1]]] : a), []));
const { slug, nome, out } = args;
const narratore = args.narratore || "";
const dominio = args.dominio || "travelpodcasting.it";
if (!/^[a-z0-9]+$/.test(slug || "") || !nome || !out) {
  console.error('Uso: node scripts/nuovo-comune.mjs --slug calci --nome "Calci" --out ../calci-travel-podcasting [--narratore "Nome"] [--dominio travelpodcasting.it]');
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dest = path.resolve(out);
if (existsSync(dest) && readdirSync(dest).length) { console.error(`La cartella ${dest} esiste già e non è vuota.`); process.exit(1); }

// Cosa NON si copia: contenuti, test e prove specifici del comune di partenza.
const skip = [/^\.git(\/|$)/, /^node_modules(\/|$)/, /^dist(\/|$)/, /^work(\/|$)/, /^audio(\/|$)/, /^qr(\/|$)/, /^tappa(\/|$)/, /^condivisione(\/|$)/,
  /^tests(\/|$)/, /^docs(\/|$)/, /^tappa_.*\.(webp|jpe?g|png)$/, /^logo_.*\.(webp|png)$/, /^mascotte_.*\.webp$/, /^multilingual-data\.js$/,
  /^assets\/(og-|lock|qr-)/, /^apps-script(\/|$)/, /^INDEX\.md$/, /^README\.md$/, /^REGISTRO_PROGETTO\.md$/];
mkdirSync(dest, { recursive: true });
cpSync(root, dest, { recursive: true, filter: (src) => { const rel = path.relative(root, src); return !rel || !skip.some((r) => r.test(rel)); } });

const Slug = slug, Nome = nome;
const old = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
const vecchioSlug = "vicopisano", vecchioNome = "Vicopisano";
const sostituisci = (file, fn) => { const p = path.join(dest, file); if (existsSync(p)) writeFileSync(p, fn(readFileSync(p, "utf8"))); };
const rinomina = (s) => s.split(vecchioSlug).join(Slug).split(vecchioNome).join(Nome);

// Tema: <slug> al posto di vicopisano (i colori vanno poi scelti a mano).
renameSync(path.join(dest, "theme-vicopisano.css"), path.join(dest, `theme-${Slug}.css`));
sostituisci(`theme-${Slug}.css`, rinomina);
sostituisci("index.html", (t) => rinomina(t).replace(/Filippo Brunelleschi/g, narratore || "la guida del percorso"));
sostituisci("build-static.mjs", (t) => t.replace("theme-vicopisano.css", `theme-${Slug}.css`).replace("logo_vicopisano.webp", `logo_${Slug}.webp`).replace("mascotte_vicopisano.webp", `mascotte_${Slug}.webp`));
sostituisci("tp-sito.js", (t) => t.replace(/window\.TP_SITE = \{[^]*$/, `window.TP_SITE = { slug: "${Slug}", name: "${Nome}", logo: "logo_${Slug}.webp", narrator: "${narratore}", shapes: {}, stopSeconds: {} };\n`));
sostituisci("app.js", (t) => t.replace('"logo_vicopisano.webp"', `"logo_${Slug}.webp"`));
sostituisci("package.json", (t) => t.replace(`"name": "${old.name}"`, `"name": "${Slug}-travel-podcasting"`));
sostituisci("sw.js", rinomina);
sostituisci("tp-controlli.js", (t) => t.split(`https://${dominio}/${vecchioSlug}/`).join(`https://${dominio}/${Slug}/`));
sostituisci("brand-extras.js", (t) => t.split(`https://${dominio}/${vecchioSlug}/`).join(`https://${dominio}/${Slug}/`));
sostituisci("comune.js", (t) => `// ATTENZIONE: dati di ESEMPIO copiati dal modello. Sostituire tappe, descrizioni, titoli, percorso e telecamere con quelli di ${Nome}.\n` + t);
sostituisci("index.html", (t) => t.split(`https://${dominio}/${Slug}/assets/og-${Slug}.jpg`).join(`https://${dominio}/${Slug}/assets/og-${Slug}.jpg`));

for (const d of ["audio", "condivisione", "tappa", "assets/lock"]) { mkdirSync(path.join(dest, d), { recursive: true }); writeFileSync(path.join(dest, d, ".gitkeep"), ""); }
// Segnaposto: logo e mascotte del modello, da sostituire (la build ne ha bisogno per partire).
for (const f of ["logo", "mascotte"]) cpSync(path.join(root, `${f}_vicopisano.webp`), path.join(dest, `${f}_${Slug}.webp`));
writeFileSync(path.join(dest, "multilingual-data.js"), `// Catalogo delle tracce audio in più lingue di ${Nome}: da compilare quando gli audio sono pronti.\nwindow.VICOPISANO_MULTILINGUAL = {"version":1,"assetVersion":"nuovo","tracks":[],"interludes":{},"readyLanguages":[]};\n`);
writeFileSync(path.join(dest, "README.md"), `# Travel Podcasting · ${Nome}\n\nSito del percorso audio di ${Nome}, pubblicato su https://${dominio}/${Slug}/.\nCreato dal modello con \`scripts/nuovo-comune.mjs\`. Per completarlo segui CHECKLIST_NUOVO_COMUNE.md.\n`);
console.log(`Creato ${dest}\nProssimi passi: apri CHECKLIST_NUOVO_COMUNE.md e completa i contenuti di ${Nome}.`);
