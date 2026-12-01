# Handover bySTANIS – Release 2 (Stand 01.12.2026)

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
