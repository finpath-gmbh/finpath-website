# Factsheets (Quelle)

Die PDFs in `public/docs/factsheets/` werden aus diesen Dateien erzeugt:

- `content.mjs`: alle Texte, ein Eintrag pro Factsheet (Slug = Dateiname des PDFs)
- `style.css`: Layout (Finpath-Farben, Poppins)
- `build.mjs`: baut HTML und druckt es mit Playwright (Chromium) als A4-PDF
- `img/`: Grafiken aus den alten Factsheets, Logo
- `pfaedis.json`: Pfädi-Grafiken, kopiert aus der Website (/about)
- `qr.svg`: QR-Code zu https://finpath.ch/contact

Neu erzeugen (Playwright muss installiert sein, Internet für die Schrift Poppins):

```sh
node docs/factsheets-source/build.mjs public/docs/factsheets          # alle
node docs/factsheets-source/build.mjs public/docs/factsheets krankenkasse  # nur eines
```

Die erzeugten `.html`-Dateien sind Zwischenschritte und werden nicht eingecheckt.
