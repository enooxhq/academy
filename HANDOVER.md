# HANDOVER – bySTANIS (Stand Release 6 Arbeitskopie, 2026-12-03, NICHT veröffentlicht)

## Release 6: persönliche Boxschule (Basis: live cfa-v13, Cache jetzt cfa-v14)
- Eine Datei `index.html` (HTML+CSS+JS, kein Build). 4 Bereiche: **Mein Tag** (Wochenstreifen, Tagesplan mit Abhaken, Training/Leicht/Ruhetag, Plan anpassen, Wochenübersicht, Serie ohne Bruch durch Ruhetage) · **Trainieren** (Lernpfad = alle 34 Videos unverändert, 10-Min-Routine, Partner, Rundentimer) · **Körper** (Kraft A/B, Kondition mit Timer-Plänen, geführtes Dehnen, geführte Beweglichkeit, 3 geführte Atemübungen mit Kreis) · **Goldwissen** (10 Karten: Regel, typischer Fehler, Übung, Video-Vertiefung).
- Daten: `localStorage cfa5` abwärtskompatibel (seen, pos, c, n, streak bleiben). Neu: `wk` (Wochenplan, 7 Einträge {t,it}), `dn` (Datum → erledigte Plan-IDs).
- Entfernt aus der Oberfläche: Coach-Bild. Kein 3D, keine Figuren, keine Podcasts, keine Kosten.
- Getestet (Chrome, Playwright, 29 Prüfungen): Daten-Erhalt, Plan, Abhaken, Ruhetag, Hinzufügen/Entfernen, Videos/Modal, Routine, Partner, Timer, Kraft, Atem, Dehnen, Goldwissen-Filter, kein Quer-Scroll (360/1280/1920 px), keine JS-Fehler. NICHT geprüft: echtes Handy/iPhone, Samsung-TV, Ton, YouTube-Wiedergabe (Netz), Service Worker.
- Goldwissen-Quellenstand: Regeln = allgemeines Boxwissen in eigenen Worten; Videos nur auf Existenz/Einbettbarkeit geprüft, Inhalt nicht Wort für Wort.
- Veröffentlichen erst nach deinem Ja: index.html + sw.js ins Repo `enooxhq/academy`.

## Veröffentlichung und Rückweg (technisch geprüft 2026-12-03)
- Nur 3 Dateien unterscheiden sich vom Live-Stand cfa-v13: `index.html`, `sw.js`, `HANDOVER.md`. `release4.html`, assets, src, fonts, Icons bleiben unverändert (das alte Release 4 bleibt unter /academy/release4.html erreichbar).
- Hochladen: genau diese 3 Dateien ins Repo `enooxhq/academy` (main). Der Service Worker wechselt dann von cfa-v13 auf cfa-v14 und löscht den alten Cache selbst; nach ein bis zwei App-Starts ist die neue Version sichtbar. Fortschritt (`cfa5`) bleibt erhalten.
- Rückweg: alte Dateien aus `_Sicherung_Live-cfa-v13_2026-12-03.zip` (Ordner A_GitHub-live-cfa-v13) wiederherstellen UND in der alten `sw.js` den Cache-Namen auf eine HÖHERE Nummer setzen (z. B. `cfa-v15`). Mit dem alten Namen cfa-v13 wechselte der Service Worker im Test nicht zurück.

---
# HANDOVER – bySTANIS (Stand Release 5, 2026-12-02)

## Release 5: schlanke Box-Lern-App
- Live: https://enooxhq.github.io/academy/ · Repo `enooxhq/academy` (GitHub Pages, main/root)
- `index.html` ist jetzt EINE selbstständige Datei (HTML+CSS+JS, kein Build mehr). Quelle = diese Datei. Der Ordner `src/` gehört zu Release 4 und ist veraltet.
- Tabs: **Heute** (10-Min-Routine als Checkliste, je Übung Timer, Serie; localStorage `cfa5`, setzt sich täglich zurück) · **Videos** (8 Kategorien, Wiedergabe im Modal per youtube-nocookie-iframe, Fallback-Link) · **Partner** (5 Übungen + Regeln) · **Timer** (Runden/Rundenzeit/Pause, Gong, 3-2-1-Töne, 10-s-Warnung, Wake Lock, Presets).
- Release 5b (2026-12-03): Videos nummeriert in Lernreihenfolge (Kategorien 1–9), Stufe (Anfänger/Mittel/Fortgeschritten), Filter Alle/Solo/Partner/Boxsack, „gesehen“-Markierung (localStorage `cfa5`.seen), Fortschrittsbalken. Datenformat je Video: [ID,Titel,Kanal,Stufe,Modus S/P/B]. Cache `cfa-v11`.
- Player (2026-12-03): YouTube IFrame API (ein Player wird wiederverwendet, kein Neuladen), speichert Position alle 4 s + bei Pause/Schließen/Verlassen in `cfa5`.pos, setzt beim Öffnen fort (Karte zeigt „weiter ab“). Gilt nur pro Gerät (kein Konto/Server → kein Gerätewechsel-Sync). Fallback: normales iframe mit `start`. TV: Hinweis-Panel (Spiegeln); direktes AirPlay/Cast ist aus einer Web-App nicht auslösbar. Cache `cfa-v12`.
- Videos: 34 IDs, jede per YouTube-oEmbed geprüft (existiert, einbettbar). Sprache/Qualität nach Titel, Kanal und Beschreibung beurteilt (deutsch). Liste = `CATS` im Script. Neue Videos: ID per `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json` prüfen (401 = nicht einbettbar).
- Lücke: kein Video speziell für Klebeband-Beinarbeit gefunden; Kategorie „Leiter-Drills“ nutzt Koordinationsleiter-Videos (Leiter lässt sich mit Klebeband nachbauen).
- Entfernt: Skill-Tree, Programme, XP/Level, 3D-Prototyp, geführter Player (dort trat der „Weiter“-Fehler auf), Coach-Auswahl. Alles davon liegt unverändert in `release4.html` (Archiv, läuft weiter unter /academy/release4.html) und im Git-Verlauf.
- Alter Fortschritt (`cfa1`) wird nicht gelöscht, nur nicht mehr genutzt.
- Service Worker Cache `cfa-v10`, nur noch wenige Dateien vorgeladen. Videos brauchen Internet, die App selbst läuft offline.
- Kompatibilität: kein `?.`, `??`, `inset` (Samsung-TV-Browser).

---
# Frühere Stände (bis Release 4)


Release 4 steht ganz unten; Release 1–3 bleiben unverändert gültig.

Release 1 (Kraft-Tagebuch, Skill-Tree, Planung 2.0) bleibt unverändert, Release 2 steht darunter.

App: https://enooxhq.github.io/academy/ · Repo: enooxhq/academy (GitHub Pages, Branch main, Wurzel).
Vanilla-JS-PWA, Deutsch, keine Abhängigkeiten, kein Backend, keine Kosten. Datenspeicher: `localStorage["cfa1"]` (abwärtskompatibel, nichts umbenannt).

## Build
`src/` enthält `src.html`, `app.js`, `boxcamp.html`, `build.py`, `gen_brand.py`. `python3 build.py` erzeugt `index.html` und `sw.js` (Cache `cfa-v6`, Dateiliste automatisch).
Samsung-TV-Browser alt: kein `?.`, `??`, `inset`, kein Lookbehind.

## Neu in Release 1
1. **Kraft-Tagebuch** (`vLog`, Ansicht `log`; Einstieg: Heute-Tab, Profil, Technik → Muskelaufbau)
   - Pro Kraftübung im Tagesplan: Sätze (kg × Wdh) protokollieren, auch nach Abschluss nachtragbar. Speichern im Plan-Kontext schließt die Übung ab.
   - Speicher: `ST.lg[übungId] = [{d:"JJJJ-MM-TT", s:[[kg,wdh],...]}]` (max. 60), `ST.pr` = Rekordzähler. `ST.kg[id]` bleibt als letztes Arbeitsgewicht erhalten (Erfolg „Gewichtheber“).
   - Steigerungsvorschlag `lgSug`: Doppelprogression (alle Sätze am oberen Ende der Wdh-Spanne → +2,5 kg), Deload-Wochen → ca. −10 %. Körpergewichtsübungen: mehr Wdh/schwerer.
   - Auswertung: geschätztes 1RM (Epley), Verlaufsgrafik (Inline-SVG), Rekord-Erkennung (+25 XP), Sätze pro Muskelgruppe der letzten 7 Tage (Richtwert 10–20, als Faustregel gekennzeichnet).
2. **Skill-Tree** (`vTree`, Technik-Tab → „Skill-Tree“)
   - `TREE` je Disziplin (Boxen, MMA, Sambo, Muskelaufbau) mit Voraussetzungen auf Basis der bestehenden Übungs-IDs. Status: gesperrt, offen, geübt, gemeistert.
   - Speicher: `ST.sk[id] = {n, c:[Fehler-Check-Indizes], m:Datum, l:letzter Tag}`. Zählung automatisch beim Abschließen einer Plan-Übung (`skPractice` in `complete`) oder manuell (1×/Tag; für Partner-Skills im Verein).
   - Gemeistert = ≥3× geübt + alle Fehler-Check-Punkte bestätigt (+40 XP). Neue Erfolge: pr1, lg10, sk1, sk8. Heute-Tab zeigt „Nächster Skill“.
3. **Planung 2.0** (Wizard `wiz`, `gen`, `sess`)
   - Wochentage statt „x pro Woche“ (2–6). Plan startet am ersten gewählten Tag. cfg: `wd`, `pat`, `goal` (muskel/kraft/kond), `inj` (schulter/knie/ruecken/hand). Datum je Tag (`dateOf`, `ST.prog.start`).
   - Ziel ändert Sätze/Wdh/Pausen im Krafttraining. Einschränkungen ersetzen belastende Übungen (`AVOID`, kein medizinischer Rat).
   - Hinweis bei ≥2 Tagen Rückstand + „Plan ab heute neu terminieren“ (verschiebt nur `start`, Fortschritt bleibt).
   - **Alte Pläne unverändert**: ohne `pat/goal/inj` liefert `gen` dieselben Tage wie vorher (per Vergleich von 4 Konfigurationen geprüft).

## Getestet (Playwright, Chrome)
Migration alter Stände, Planvergleich alt/neu, Wizard inkl. Wochentage/Ziel/Einschränkungen, Logging inkl. Vorschlag/Rekord/Überschreiben am selben Tag, Skill-Tree inkl. Mastery, Rückstand/Neuterminierung, Offline-Reload, Fokus im Player, keine Konsolenfehler, kein horizontaler Überlauf (iPhone, SE, TV, PC).
Nicht getestet: echter Samsung-TV, echtes iPhone.

## Offen (Release 2, siehe Plan)
Geführtes TV-Training (Fernbedienung, Vorschau, Wake Lock), progressive Lernprogramme als Presets auf Skill-Tree/Plan, geprüfte Technikvideos (Links nur nach Prüfung; keine erfundenen Quellen). Protokollieren im geführten Modus erfolgt aktuell nachträglich im Tagesdetail.

## Neu in Release 2 (Code: Block `RELEASE 2` in app.js, Quelle r2.js)
- **Videos**: neu verifizierte Metadaten (Titel/Kanal am 01.12.2026 per YouTube-Abfrage): `nhoikoUEI8U` Learning to Squat (Starting Strength) → squat, bsquat · `8dacy5hjaE8` Learning to Press (Starting Strength) → ohp · `gBZkSn-zsD0` Beginner's Guide to Bench Press (Kelly Matthews) → bench. Verfügbarkeit selbst nicht automatisch bestätigt. Anzeige mit Titel + Kanal (`VM`). **Eigene Videos** pro Übung (YouTube-Link, `ST.vid[id]`), klar als „von dir, nicht geprüft“ markiert. Nicht verwenden: hbsljZvfp6E, p-oJFS01biU.
- **Fähigkeitsstufen** (Skill-Tree): 1 Geübt (automatisch aus Plan/„+1“) · 2 Selbst geprüft (3× geübt + alle typischen Fehler abgehakt; `sk[id].m`) · 3 Trainer bestätigt (manuell eingetragen, optional Trainername; `sk[id].t={d,n}`, reine Selbstauskunft). Zustände skState 0–4; Erfolge `tr1`, `bg10`. Altdaten bleiben gültig („gemeistert“ = „selbst geprüft“).
- **Lernprogramme**: 6 Presets im Plan-Assistenten (Boxen/MMA/Sambo/Muskelaufbau je 30 Tage, Einstieg 7 Tage, Komplett 90 Tage) setzen nur die Wizard-Werte (`PRE`); Generator `gen/sess` unverändert (Phasen Grundlagen→Aufbau→Intensiv, Deload, Kraft ergänzt). In der Planansicht zeigt `weekGoals` pro Woche die erstmals vorkommenden Techniken.
- **Demos**: neue liegende SVG-Figuren (`LIE`, `figL`) für Liegestütz, Plank, Hollow, Brücke, Rudern; Ausfallschritt als MOVES; „typischer Fehler“ rot daneben (Liegestütz, Plank) in Bibliothek und Skill-Detail.
- **Boxsack- & TV-Training** (Ansicht `bag`, Einstieg Timer-Tab + Home-Karte): Aufwärmen → Runden in Blöcken nach Kommando-Niveau → Cool-down (Dehnroutine „post“), automatischer Wechsel, Pausen, Sprachkommandos. Einstellungen in `ST.bag`, Zähler `ST.bagN`. Fernbedienung: ◀ zurück, ▶ weiter, OK/Space Pause, ▲▼ Kommando-Tempo, Zurück-Taste (Keycode 10009/461) beendet.
- Cache `cfa-v7`.

## Getestet Release 2
Playwright/Chrome: 120 Plan-Konfigurationen generieren fehlerfrei; Presets; Trainer-Flow + XP + Erfolg; eigenes Video; Boxsack-Queue und Player-Tasten; qa.py (Offline-Reload, Fortschritt bleibt), Überlauf-Test se/tv/pc ohne Fehler, keine Konsolenfehler. Testzugriff auf App-Interna nur über eine Testkopie (App liegt in einem Block-Scope).

## Grenzen / Offen
- Kein Test auf echtem Samsung-TV/iPhone; Sprachqualität hängt vom Gerät (deutsche Stimme nötig).
- Trainer-Bestätigung und eigene Videos sind Eingaben des Nutzers, nicht prüfbar.
- Nur 3 weitere Videos neu verifiziert; weitere Technikvideos bei Bedarf einzeln prüfen und in `EXV` eintragen.
- Offen: Wochenplanung aus Skill-Tree-Lücken, Export/Import der Fortschritte.

## Release 3 – Coaching & Training Experience (Block `RELEASE 3` in app.js, Quelle r3.js)
**Funktioniert (getestet)**
- **Navigation**: „‹ Zurück“ oben links auf allen Unterseiten (Tag, Skill-Tree, Kraft-Tagebuch, Boxsack/TV, Tests, Prüfung, Plan-Assistent). Eigener Verlauf (`NH`) + Browser-/Handy-Zurück (`popstate`). Eingaben bleiben erhalten: Plan-Assistent (`WZ` global) und alle Textfelder (`DRAFT`, wird nach Speichern geleert).
- **Visuelle Demos für alle Übungen**: neue Pose-Engine (`pose`/`poseF`/`figP`): Gelenkwinkel + Kontakt-IK (Hände/Füße landen auf Boden/Stuhl/Stange), Seiten- und Vorderansicht, Fehlervarianten (rot). 65 Bewegungen in `PZ` (Aufwärmen, Kraft, Kondition, Dehnen, Mobilität). Boxen/MMA/Sambo behalten die handgebauten Figuren (`MOVES`). Zuordnung: `EXD3` (Übung→Demo), `NMD` (Dehnübung→Demo). Test: alle Übungen aller Plan-Konfigurationen und alle 6 Dehnroutinen haben ein Demo.
- **Wo angezeigt**: Trainingskarten im Tag (Ablauf, typischer Fehler, Tipp), Dehnen-Tab („Übungen ansehen“), Bibliothek, Skill-Tree, Player.
- **Videos in der App**: Modal mit `youtube-nocookie.com`-Embed, kein automatisches Weiterleiten; „Auf YouTube öffnen“ nur per Klick. Funktioniert nicht offline und nicht, wenn der Videoeigner Einbettung sperrt (dann Link nutzen). Gilt auch für eigene Videos.
- **Coaches**: 3 auswählbar (Profil): Haupttrainerin (blond), Trainerin (schwarzhaarig), Boxtrainer (männlich). Wirkung heute: Begrüßung, Sprechtempo/Tonhöhe, Stimmenauswahl (nur was das Gerät an deutschen Stimmen bietet – heuristisch nach Stimmname), Anzeige im Player. Namen sind bewusst nur Rollen; Namen/Portraits liefert ChatGPT.
- **Geführtes Training**: Phasenleiste Aufwärmen · Haupttraining · Cool-down, Ansage beim Phasenwechsel, große Demo + Ablauf/Fehler/Tipp, Vorschau der nächsten Übung (mit Mini-Demo), automatischer Wechsel, TV-Vollbild, Tasten ◀ ▶ ▲ ▼ OK. Layout geprüft: iPhone SE/Landscape, iPad, PC, 1920×1080.
- Touch-Ziele ≥ 44 px, deutlicher Fokusring (Fernbedienung/Tastatur), Safe-Area-Ränder. Cache `cfa-v8`.

**Vorbereitet, aber NICHT aktiv**
- Coach-Portraits: `COACH_IMG` (id→true) schaltet `assets/coach/<id>.webp` frei; bis dahin Initiale im Kreis.
- 3D/GLB: Pfadschema `COACH_ASSETS.glb = assets/coach/{id}/{anim}.glb`; es gibt **keinen** Viewer und keine Animationen. Ein Viewer (z. B. `<model-viewer>`, three.js) müsste lokal eingebunden werden (in dieser Sitzung war npm gesperrt, ein Download der Bibliothek nicht möglich).
- Die Animationsbibliothek ist coach-unabhängig: ein Schlüssel (`PZ`-Key) = ein Clip. Heute SVG, später GLB-Clip gleichen Namens.

**Kostenlose Werkzeuge (geprüft)**
- Mixamo: kostenlos mit Adobe-ID, Charaktere und Animationen lizenzfrei für private, kommerzielle und gemeinnützige Projekte nutzbar; die Roh-Dateien dürfen nicht als Datei weiterverteilt werden (Adobe-Hilfe „Mixamo | Common questions“, Adobe-Community-FAQ). Nur humanoide Zweibeiner. Für eine öffentlich ladbare App heißt das: Animationen fest in die App-Dateien einbauen, nicht als freie Download-Sammlung anbieten (rechtlich im Zweifel selbst prüfen).
- Blender (GPL, kostenlos): Retargeting/Bereinigen und Export als GLB. GLB/glTF ist offenes Format.
- Keine KI-Abos, keine bezahlten Assets verwendet.

**Bewegungs-Schlüssel der Testbibliothek (65, `PZ`)**: jj, jjx, kniehebe, walk, farmer, rope, mclimb, burpee, pushup, plank, pike, dips, rowh, hollow, glute, bridge, shrimp, standup, grip, hang, pullup, bench, ohp, rdl, bbrow, lunge, squat, bsquat, warm, armkreis, schulterkreis, hueftkreis, rumpfdreh, seitbeuge, cossack, hocke, squatstand, inchworm, lungetwist, wgs, kk, kind, kobra, brustrot, nadel, froschdehn, knie, rueckdreh, hueftheb, oberhinten, wade, tauben, quad, beinschwing, beinseit, schmetter, brustwand, tuerrahmen, schulterquer, trizeps, nacken, handgelenk, wandengel, rueckenlieg, bergsteiger. Fachlich gelten sie als Testanimationen: Winkel sind sorgfältig gewählt, aber nicht trainerlich abgenommen – bei Zweifel vom Trainer prüfen lassen. Bekannte Näherungen: Shrimp zeigt nur das Abdrücken/Anheben der Hüfte (Seitbewegung fehlt), Froschdehnung/Thread-the-Needle/Brustwirbel-Rotation sind Seitenansichts-Annäherungen.

## Was ChatGPT noch liefern muss
**A. Charakterdateien (je Coach `haupt`, `trainerin`, `boxer`)**
1. `assets/coach/<id>.webp` – Portrait 512×512, transparenter oder dunkler Hintergrund, bySTANIS-Look (Rot #FF3B55, Schwarz). Danach in app.js `COACH_IMG.<id>=true`.
2. `assets/coach/<id>/body.png` oder .webp – Ganzkörper 1024×1536 (für Coach-Auswahl/TV-Startbild).
3. `assets/coach/<id>/model.glb` – humanoid, Mixamo-kompatibles Skelett (Hips/Spine/Arms/Legs), T-Pose, ≤ 30 000 Dreiecke, Texturen eingebettet, ≤ 5 MB, bySTANIS-Trainingskleidung.
4. Namen + Kurzbeschreibung je Coach (heute nur Rollen).
**B. Animationen** (GLB, 30 fps, 1,5–3 s, nahtlos loopbar, Root in place, Y-oben, 1 Einheit = 1 m, Dateiname = Schlüssel): Priorität 1 (Testset): squat, pushup, plank, jj, lunge, kniehebe, rdl, hollow, kk, kind. Priorität 2 Boxen: stance, step, jab, cross, hook, upper, slip, roll, block, pivot, body. Priorität 3: alle übrigen `PZ`-Schlüssel (siehe Liste oben) sowie MMA/Sambo-Solo-Techniken (sprawl, shot, teep, kick, knee, breakfall, uchi, shrimp, standup). Zu jeder Animation: kurze Fachbeschreibung (Ablauf, typischer Fehler, Tipp) zur Gegenprüfung mit den Texten in `PZ`.
**C. Grafiken**: Coach-Auswahlkarten (3×, 600×800), Coach-Banner für TV-Modus (1920×1080, 3×), optionale Prop-Icons (Hantel, Stuhl, Klimmzugstange, Bank), Platzhalter-Ersatz für die Initialen-Kreise.
**D. Entscheidungen**: Coach-Namen, Sprechstimmen-Wunsch (De, weiblich/männlich; Systemstimmen sind gerätabhängig, eigene Audio-Dateien wären nur mit freier Lizenz möglich), 3D-Viewer-Wahl.

## Release 4 – Digital Coach: Sofia · Mila · Alex (Quelle r4.js, Block `RELEASE 4` in app.js)

### Was geliefert wurde / was fehlte
- Das ZIP `bySTANIS-Coaches.zip` enthielt nur **3 Charakter-Referenzblätter** (PNG 1536×1024: Close-up, Front, Seite, Rück, Details) + README. Ein „Release4"-Ordner mit fertigen Portraits/Auswahlkarten/Ganzkörper/TV-Bannern lag **nicht** vor (auch nicht im verbundenen PC-Ordner `combat-academy`).
- Daraus **abgeleitet** (Skript `/tmp/r4_make.py`, nicht im Repo; Zuschnitt aus dem Blatt, kein neues Bild erzeugt): `assets/coach/<id>.webp` (Portrait 512²), `<id>-card.webp` (600×800), `<id>-full.webp` (Ganzkörper Front), `<id>-tv.webp` (1920×1080, Text von uns gesetzt), `ref-<id>.webp` (Blatt, nicht offline gecacht). Original-PNGs bleiben beim Nutzer (ZIP).
- Coach-IDs unverändert (`haupt`=Sofia, `trainerin`=Mila, `boxer`=Alex) → gespeicherte Wahl bleibt gültig.

### Aktiv und getestet
- Profil → „Dein Coach": 3 Auswahlkarten, Ganzkörperbild, TV-Banner, Stimmen-Test. Player: bei Übung 1 TV-Banner, danach Portrait + Name. Offline-Cache (SW `cfa-v9`) enthält die Coach-Bilder.
- Stimmen: nur Web-Speech-Systemstimmen (kostenlos). Sofia = 1. weibliche dt. Stimme, Mila = 2. weibliche (sonst gleiche Stimme, andere Tonhöhe/Tempo), Alex = 1. männliche, sonst tiefere Tonhöhe. „Natural/Online/Premium/Siri" werden bevorzugt. Getestet nur mit simulierten Stimmlisten (Windows-Stimmen, Google Deutsch), nicht auf iPhone/Samsung-TV.
- **3D-Prototyp Sofia** (Profil, unter dem Coach): eigener Canvas-Mini-Renderer (~80 Zeilen, keine Bibliothek, keine Fremddateien). Stilisierte Figur (Kapseln) in Sofias Farben, drehbar (Ziehen/Auto), 5 Übungen: Kniebeuge, Liegestütz, Plank, Ausfallschritt, Hampelmann. Bewegung = dieselben eigenen Pose-Frames (`PZ`) wie die 2D-Demos, Interpolation mit Smoothstep. Seitliche Gelenke werden aus der Seitenansicht mit festem Seitenversatz erzeugt (Arme ±11, Beine ±7) – nicht anatomisch gemessen. Noch nicht trainerlich abgenommen.

### Nicht aktiv (ehrlich)
- Kein fotorealistisches/geriggtes 3D-Modell von Sofia, keine Modelle für Mila/Alex, kein GLB-Viewer, keine Gesichtsähnlichkeit. Aus einem 2D-Bild lässt sich kostenlos kein verlässlich ähnliches, animierbares Modell erzeugen (siehe unten).

### Kostenlose 3D-Wege und Lizenzen (recherchiert)
| Weg | Kosten | Lizenz für öffentliche App-Dateien |
|---|---|---|
| Blender | frei | eigene Werke frei nutzbar |
| MakeHuman | frei | erzeugte Modelle **CC0** (Programm AGPL) |
| Quaternius Universal Base Characters + Universal Animation Library | frei (Teilpakete) | **CC0**, humanoides Rig, glTF/FBX; passt zusammen (Retargeting) |
| Mixamo | frei mit Adobe-ID | nutzbar in Apps, aber **Roh-FBX/GLB dürfen nicht weitergegeben werden** → in öffentlichem GitHub-Repo nicht als Rohdatei ablegen |
| Eigene Animationen (Pose-Engine r3/r4) | frei | eigene Daten, unkritisch |
- Empfehlung: Basismodell aus Quaternius/MakeHuman (CC0), Haare/Outfit in Blender in Sofias Farben anpassen, Bewegungen weiter aus eigenen `PZ`-Daten oder CC0-Library; Mixamo nur privat zum Ansehen. Gesichter nach Foto: KI-Image-to-3D-Dienste meist mit Nutzungsbeschränkungen der Free-Tarife → nicht ohne Prüfung.
- In dieser Sitzung blockiert: Downloads aus der Sandbox (kein Zugriff auf Modell-/Bibliotheksquellen), deshalb kein glTF-Test. three.js (MIT) müsste lokal eingebunden werden.

### Nächste Schritte
1. Prototyp auf iPhone/iPad/TV ansehen, trainerlich prüfen (Ausfallschritt, Liegestütz).
2. Basismodell wählen (CC0), als `assets/coach/sofia.glb` ≤5 MB bereitstellen; lokales three.js + GLTFLoader (MIT) einbetten.
3. Weitere Bewegungen aus `PZ` auf das Rig übertragen; Mila/Alex über gleiches Rig/Retargeting.
4. Original-Ganzkörper in höherer Auflösung (hier nur ca. 340×1024 aus dem Blatt) und echte Portraits/Banner von ChatGPT, falls gewünscht.
