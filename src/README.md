# bySTANIS – Combat & Performance – Quellcode

Dein vollständiger, eigener Quellcode. Keine Abhängigkeiten, keine laufenden Kosten.

## Inhalt
- `dist/` – **fertige App** (diesen Ordner hochladen): index.html, manifest.webmanifest, sw.js (Offline), Icons
- `app.js` – gesamte App-Logik (Pläne, Übungen, Prüfungen, Player, Dehnen …)
- `src.html` – HTML/CSS-Gerüst
- `boxcamp.html` – deine erste App (liefert das 7-Tage-Bootcamp)
- `build.py` – baut `dist/index.html` neu: `python3 build.py`

Inhalte ändern: Übungen stehen in `app.js` unter `const EX=[…]`, Dehnroutinen unter `const STR={…}`,
Prüfungen unter `const EXAM={…}`, geprüfte Videos unter `const VID` / `const EXV`.
Nach Änderungen: `python3 build.py`, dann in `dist/sw.js` die Cache-Version (z. B. `cfa-v3` → `cfa-v4`) erhöhen und neu hochladen.

## Kostenlos hosten mit GitHub Pages
1. Kostenloses Konto auf https://github.com anlegen.
2. Oben rechts **+ → New repository**, Name z. B. `academy`, **Public**, **Create repository**.
3. Auf der Repo-Seite **uploading an existing file** anklicken und **alle Dateien aus `dist/`** (nicht den Ordner selbst) hineinziehen → **Commit changes**.
4. **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main** / **/(root)** → **Save**.
5. Nach 1–2 Minuten ist die App online unter `https://DEINNAME.github.io/academy/`.

## Auf dem iPhone installieren
1. Die Adresse in **Safari** öffnen (nicht Chrome).
2. **Teilen-Symbol** → **Zum Home-Bildschirm** → **Hinzufügen**.
3. App einmal mit Internet öffnen – danach laufen Pläne, Timer und Dehnen auch offline.

## PC & Fernseher
- PC: Adresse in Chrome/Edge öffnen → Installieren-Symbol in der Adressleiste.
- TV: Adresse im TV-Browser öffnen, oder Bildschirm per AirPlay/Chromecast/HDMI spiegeln, dann „📺 TV“ starten.
  Im TV-Modus laufen Runden, Pausen und Sätze automatisch weiter. Tastatur/Fernbedienung: Leertaste = Pause, Enter/→ = weiter.

## Daten sichern
Fortschritt liegt im Browser des Geräts. Profil → „Backup-Code anzeigen“ → kopieren und z. B. in einer Notiz aufheben.
