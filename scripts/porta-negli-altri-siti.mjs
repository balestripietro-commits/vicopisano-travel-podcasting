// Porta il codice comune da questo repo (la fonte) al clone di un altro sito.
// Uso: node scripts/porta-negli-altri-siti.mjs ../calci-travel-podcasting
// Scrive anche comune.lock.json: le impronte con cui l'altro sito si accorge di modifiche fatte a mano.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."));
const meta = process.argv[2] && path.resolve(process.env.INIT_CWD || process.env.PWD || ".", process.argv[2]);
if (!meta || !existsSync(path.join(meta, "sito/dati.json"))) {
  console.error("Uso: node scripts/porta-negli-altri-siti.mjs <clone di un altro sito, con sito/dati.json>");
  process.exit(1);
}
const elenca = (p) => (statSync(p).isDirectory() ? readdirSync(p).sort().filter((n) => n !== ".DS_Store").flatMap((n) => elenca(path.join(p, n))) : [p]);
const impronta = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
const file = JSON.parse(readFileSync("scripts/file-comuni.json", "utf8")).flatMap(elenca);
const blocco = path.join(meta, "comune.lock.json");
const prima = existsSync(blocco) ? JSON.parse(readFileSync(blocco, "utf8")).file : {};

let cambiati = 0;
for (const f of file) {
  const la = path.join(meta, f);
  if (existsSync(la) && impronta(la) === impronta(f)) continue;
  mkdirSync(path.dirname(la), { recursive: true });
  cpSync(f, la);
  cambiati += 1;
}
for (const f of Object.keys(prima)) if (!file.includes(f)) rmSync(path.join(meta, f), { force: true }); // non più comune
const commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { encoding: "utf8" }).trim();
writeFileSync(blocco, `${JSON.stringify({ _nota: "File comuni: la fonte è vicopisano-travel-podcasting. Non modificarli qui: vedi SITO_COMUNE.md in quel repo.", commit, file: Object.fromEntries(file.map((f) => [f, impronta(f)])) }, null, 1)}\n`);
console.log(`${file.length} file comuni, ${cambiati} aggiornati in ${meta}.`);
