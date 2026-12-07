#!/usr/bin/env python3
"""Genera i QR di un comune Travel Podcasting (kit comuni).

Uso (dalla radice del repo del comune):
    python3 scripts/genera-qr.py --slug vicopisano
    python3 scripts/genera-qr.py --slug calci --dominio travelpodcasting.it

Per ogni comune crea, in qr/<slug>/:
  - <slug>.png / .svg       QR generale  -> https://<dominio>/<slug>/
  - tappa-N.png / .svg      QR per tappa -> https://<dominio>/<slug>/tappa/N/
  - INDICE.md               elenco di URL e file, da controllare prima di stampare

Le tappe sono le cartelle numeriche in tappa/. L'URL è sempre minuscolo, senza
"www" e con la barra finale (serve ai percorsi relativi del sito). Richiede
`pip install segno`. La cartella qr/ non finisce nel sito (build-static.mjs
copia solo assets, audio, condivisione e tappa).
"""
import argparse
import re
import sys
from pathlib import Path

try:
    import segno
except ImportError:
    sys.exit("Manca segno: pip install segno")

RADICE = Path(__file__).resolve().parent.parent


def numeri_tappe():
    cartella = RADICE / "tappa"
    if not cartella.is_dir():
        return []
    return sorted(int(p.name) for p in cartella.iterdir() if p.is_dir() and p.name.isdigit())


def scrivi_qr(url, base):
    # Correzione errori "Q" (25%): tiene il QR leggibile anche un po' sporco o
    # rovinato, senza renderlo fitto. Bordo di 4 moduli = zona di quiete standard.
    qr = segno.make(url, error="q", micro=False)
    qr.save(f"{base}.png", scale=40, border=4, dark="#000000", light="#ffffff")
    qr.save(f"{base}.svg", scale=10, border=4, dark="#000000", light="#ffffff")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--slug", required=True, help="nome del comune nell'URL, minuscolo (es. vicopisano)")
    ap.add_argument("--dominio", default="travelpodcasting.it", help="dominio senza www (default travelpodcasting.it)")
    args = ap.parse_args()

    slug = args.slug.strip().lower()
    dominio = args.dominio.strip().lower()
    if not re.fullmatch(r"[a-z0-9-]+", slug):
        sys.exit("Lo slug può avere solo lettere minuscole, numeri e trattini")
    if dominio.startswith("www.") or "/" in dominio:
        sys.exit("Il dominio va senza www e senza percorso")

    tappe = numeri_tappe()
    if not tappe:
        sys.exit("Nessuna cartella tappa/N trovata: lancia lo script dalla radice del repo del comune")

    uscita = RADICE / "qr" / slug
    uscita.mkdir(parents=True, exist_ok=True)

    righe = [
        f"# QR {slug}",
        "",
        "Generati da `scripts/genera-qr.py`. Prima di stampare: scansiona ogni PNG col telefono",
        "e controlla che si apra la pagina giusta sul sito pubblicato.",
        "",
        "| QR | URL | File |",
        "|---|---|---|",
    ]

    generale = f"https://{dominio}/{slug}/"
    scrivi_qr(generale, uscita / slug)
    righe.append(f"| Generale | {generale} | `{slug}.png`, `{slug}.svg` |")

    for n in tappe:
        url = f"https://{dominio}/{slug}/tappa/{n}/"
        scrivi_qr(url, uscita / f"tappa-{n}")
        righe.append(f"| Tappa {n} | {url} | `tappa-{n}.png`, `tappa-{n}.svg` |")

    (uscita / "INDICE.md").write_text("\n".join(righe) + "\n", encoding="utf-8")
    print(f"Creati {len(tappe) + 1} QR in {uscita.relative_to(RADICE)}/")
    for r in righe[6:]:
        print(r)


if __name__ == "__main__":
    main()
