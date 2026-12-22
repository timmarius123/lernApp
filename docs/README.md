# LernApp (Moodle/STACK-Nachbau) – Projektdoku

**Neuer Chat? Zuerst diese Datei lesen, dann nur die Teile von Code und Skript, die der Auftrag braucht.**

- **App (öffentlich, GitHub Pages):** https://timmarius123.github.io/lernApp/ · Repository `timmarius123/lernApp`
- **Daten (privat):** Repository `timmarius123/lernApp-daten` – `progress.json`, `overrides.json`, `reports/`
- Seit 14.12.2026 hier. Vorher claude.ai-Artifact „LernApp“ (https://claude.ai/artifact/ELK1MTcNEzP6qx5hJDho5L) – **eingefroren, nicht mehr ändern**; Umzug wegen Chrome-Darstellungsfehler der eingebetteten Seite (Anzeige fror nach Check/Tastatur ein, App lief weiter – per Diagnose belegt).
- Zugriff für Claude: GitHub-Verbindung in claude.ai + Claude-GitHub-App auf beiden Repositories. Ablauf: beide Repos mit `add_repo` (push) anhängen, klonen, ändern, `tests/check.py`, committen, pushen → Pages ist nach ~1 Min live.
- Zugriff für Muse: Muse (Meta) darf ebenfalls an beiden Repositories arbeiten – unter denselben Regeln dieser Doku und in derselben Struktur, ohne paralleles System. Commits von Muse sind also erwartet und kein Fremdeingriff. Ablauf wie bei Claude: aktuellen Stand holen, nur nötige Dateien ändern, `tests/check.py`, klar committen, pushen; bei größeren Architekturänderungen erst Branch/Pull Request bzw. Marius' OK. Stand-Abschnitt bei relevanten Änderungen aktualisieren, damit Claude und Muse denselben Stand sehen.
- Zusammenarbeit Claude & Muse (vereinbart 22.12.2026):
  - **Commit-Präfix:** Muses Commits beginnen mit `Muse: …` (sie erscheinen unter Marius' Konto timmarius123), Claudes Commits laufen unter „Claude“.
  - **Konflikte:** vor jeder Änderung aktuellen Stand holen; wird ein Push abgelehnt, neu holen, Änderungen des anderen einarbeiten (rebase) und erneut pushen – **nie erzwingen** (kein force push), sonst geht Arbeit verloren.
  - **Test-Vermerk:** konnte `tests/check.py` nicht laufen (z. B. kein Playwright/KaTeX), steht im Commit `Test nicht gelaufen`; der andere holt den Test beim nächsten Mal nach.

---

# Teil A – Allgemein (gilt für jeden Kurs)

## A1. Rollen: Was darf ein Chat?

Die Rolle ergibt sich aus Marius' Auftrag – **kein Codewort nötig**.

| Rolle | Wann | Darf | Darf nicht |
|---|---|---|---|
| **Inhalt** (Normalfall) | Blöcke füllen/korrigieren, Meldungen (`reports/`) zu Aufgaben bearbeiten, Fristen verlängern | Blöcke in `courses/<kurs>/blocks.js` füllen/ändern, neue Zeichen-Helfer **hinten** an die Helferdatei anhängen, `overrides/` und `reports/` schreiben, Stand-Abschnitt dieser README aktualisieren | `index.html` ändern, Block-IDs umbenennen/löschen, `progress/` verändern, bestehende Helfer ändern |
| **Architektur** | Marius bittet erkennbar um Fehlerbehebung an der App, neue Funktion, neuen Aufgabentyp, neues Aussehen oder Umbau (z. B. mehrere Kurse) | zusätzlich `index.html`, Struktur, neue Dateien | Fortschritt verlieren; IDs/DB-Pfade/Speicherschlüssel ändern, ohne Migration und ohne Marius' ausdrückliches OK |

**Grenzfall:** Braucht ein Inhalts-Auftrag eine Engine-Änderung (z. B. neuer Aufgabentyp), erst kurz nachfragen, nicht einfach umbauen.
**Architektur-Pflicht vor dem Veröffentlichen:** kompletter Test aller Kurse (`tests/check.py`) + Prüfung, dass alle `progress/`-Einträge weiter zu einem Block passen.

## A2. Grundprinzipien der App (bleiben bei jedem Umbau)

- Oberfläche wie die HTW-Moodle-App (mobil, oranger Check-Button), nutzbar vom Chrome-Startbildschirm.
- **Einheitliches Aussehen und Verhalten – überall gleich:** Jeder Block, jeder Kurs und jeder neue Aufgabentyp nutzt die bestehenden Bausteine aus `index.html` (Karten, Eingabefelder, Check-Button, Hinweis-/Lob-Meldungen, Tipp-Box, Review, Archiv) mit denselben Farben, Schriften, Abständen und Abläufen. Keine eigenen Farben, Stile oder Sonderlösungen pro Block oder Kurs. Ein neuer Aufgabentyp sieht aus und funktioniert wie die vorhandenen (Feld → Check → Hinweis/Lob). Zeichnungen folgen dem bestehenden Stil (z. B. Ströme rot, Spannungen grün, Schaltzeichen schwarz). Änderungen am Aussehen nur als Architektur-Auftrag auf Marius' ausdrücklichen Wunsch – und dann für alle Kurse gleichzeitig.
- STACK-artige Eingabe: Wert + Einheit, Zahl, Auswahl, Formel. **Gleichwertige Antworten immer akzeptieren** (Vorsätze, Brüche, umgestellte Formeln); wo die Aufgabe eine Form verlangt (z. B. sinnvoller Vorsatz): als richtig werten, mit Bemerkung.
- Block-Seite: alle Aufgaben untereinander zum Scrollen (kein Moodle-„Previous/Next“). Fußleiste: links „↓ N offen“ (springt zur nächsten noch nicht komplett gelösten Aufgabe unterhalb, sonst zur ersten; verschwindet, wenn alles gelöst ist), rechts Submit.
- Check pro Teilaufgabe: bei Fehler Hinweis, **nie die Lösung**; bei Richtig Lob. Bewertung endet immer bei 100 %, Review zeigt die Versuche.
- Block = Warm-up (3–4 Kopf-/Konzeptfragen) + 4–5 Original-Aufgaben in a/b/c. Lange Ketten mit Zwischenergebnis, Wiederholungen kürzen, nicht prüfbare Teile (Zeichnen, Beweise) weglassen oder in prüfbare Form bringen.
- **Nichts verraten, was nicht im Original steht.** Extra-Methodenhilfe nur als versteckter `tip`, sparsam. Ergänzte Zahlenwerte oder selbst erstellte Aufgaben (nur auf Wunsch) sichtbar als „von mir ergänzt“ markieren.
- Ergebnisse eines Teils dürfen nicht sichtbar im Text eines späteren Teils stehen – höchstens als `tip`.
- Aktive Bearbeitungszeit: zählt nur, solange die Seite eines offenen Blocks sichtbar ist; nach 10 Min ohne Eingabe Pause, Hintergrund/Sperrbildschirm zählt nicht. Gespeichert bei jedem Check, beim Verlassen des Blocks und beim Abgeben (kein Dauer-Speichern). Anzeige in der Auswertung.
- Reguläre Blöcke mit Frist 23:59 (ganzer Tag zählt), Nachholblöcke ohne Frist (kann Marius für einen Tag „scharf schalten“). Verpasste Fristen nur über Claude (`overrides/`). Fertige Blöcke ins Archiv.
- Alle Lösungen per Python nachrechnen; vor jedem Veröffentlichen `tests/check.py` bestanden; Zeichnungen per Screenshot prüfen.
- Veröffentlichen: im Repository `lernApp` committen und pushen (nur geänderte Dateien). Vorher aktuellen Stand klonen, nicht neu schreiben.

## A3. Dateien und Aufbau

```
index.html                ← App/Engine für alle Kurse (Prüf-Logik, UI, Speicherung, Routing)
lib/ghdb.js               ← Speicher: GitHub-API auf lernApp-daten (Token nur im Browser)
courses/index.js          ← Kursliste COURSES + globales BLOCKS + addCourse()
courses/get1/figures.js   ← GET-1-Schaltbilder (SV.*)
courses/get1/blocks.js    ← GET-1-Aufgaben: addCourse('get1',[…],{goal})
manifest.json, sw.js, icon-*.png ← installierbare App, offline nutzbar (Netz zuerst, sonst Cache)
docs/README.md            ← diese Doku · tests/check.py ← Test: python3 tests/check.py <App-Ordner> [BlockIDs]
```

- Die App lädt beim Start `courses/index.js` und danach je Kurs `figures.js` und `blocks.js`.
- `blocks.js` ist in `{ … }` gekapselt. Neue Schaltbilder nur per `SV.xyz=…` am Ende von `courses/get1/figures.js`. Ein anderer Kurs nutzt ein eigenes Objekt (z. B. `FIG_C`).
- Seiten: `#home` Übersicht · `#k-<kurs>` Kursseite · `#q-<ID>` Block · `#r-<ID>` Auswertung. Menü ☰: Übersicht, Kurse, „Sync & Sicherung“ (Token eingeben, Sicherung herunterladen/laden).

## A4. Speicher (privates Repository lernApp-daten)

| Datei | Inhalt |
|---|---|
| `progress.json` | `{BlockID: {subs, status, act, _t, …}}` – schreibt die App (gebündelt, 1,2 s; bei Konflikt gewinnt je Block das neuere `_t`). Nie Einträge löschen. |
| `overrides.json` | `{BlockID: {due}}` – Fristverlängerung, **pflegt Claude** auf Marius' Wunsch (committen + pushen) |
| `reports/<id>.json` | Meldungen aus der App; liest Claude bei „hab was gemeldet“; erledigt → `resolved:true`, `resolution` |

- Lokal zusätzlich `localStorage` `get1-progress-v1` (Spiegel, offline). Token: `lernapp-gh-token` (fine-grained, nur Contents R/W auf lernApp-daten).
- Ohne Token/Netz: „Nur lokal ⚙“ bzw. „Offline – nur lokal“; beim nächsten Start mit Verbindung wird zusammengeführt.
- Hänger-Diagnose: schreibt `diag/<zeit>.json` nur bei echtem Stillstand (> 0,8 s), langsamem Speichern (> 3 s) oder Neuladen während eines Stillstands.

## A5. Block-IDs und Kurse

- **Eine Block-ID wird nie umbenannt oder wiederverwendet** – der Fortschritt hängt an ihr.
- Ein Kurs = ein Fach/Skript (z. B. GET 1), bestehend aus Blöcken. GET 1 nutzt IDs **ohne** Präfix (bleibt für immer so). **Jeder weitere Kurs** (nächste Semester, z. B. Programmierung) bekommt ein eigenes Präfix: `C-R01`, `GET2-N01` …

| Präfix | Kurs | Datei | Status |
|---|---|---|---|
| *(keins)* | GET 1 – Grundlagen der Elektrotechnik I, Prof. Riedle, WS 2026/27 | `courses/get1/` | aktiv |
| `C-` | C-Programmierung (Beispiel) | `courses/c/` | geplant |

## A6. Aufgabenformat (Felder je Teilaufgabe)

- `t`: `num` (Wert + Einheit; `unit`, oder `fix` = feste Einheit; `pref:1` = Vorsatz-Hinweis), `cnt` (Zahl ohne Einheit, `suf` für °C/%), `mc` (`o[]` + `ans`-Index), `expr` (Formel, `vars`, `ex` = Formatbeispiel – **nie die Lösung**)
- `traps[]` typische Fehlwerte mit Hinweis – mehr als 1 % (Toleranz) vom richtigen Wert und voneinander entfernt
- `hints[]` gestuft · `sol` Musterlösung · `tol` optional · pro Aufgabe: `code` (mit Folien-/Seitennummer), `text`, `tip`, `fig:()=>SV.xyz()`
- Neue Aufgabentypen (z. B. „Was gibt dieser Code aus?“) = Architektur-Arbeit.

## A7. Mehrere Kurse – Stand

Umbau erledigt am 09.12.2026: Übersicht, Kursmenü, Kursseite, Ordner pro Kurs, Kursliste. **Neuer Kurs** (Architektur nur, falls neue Aufgabentypen nötig):
1. Ordner `courses/<id>/` mit `figures.js` und `blocks.js` (`addCourse('<id>',[…])`, Block-IDs mit Präfix, Datei in `{ … }` kapseln).
2. Eintrag in `courses/index.js` (`id, prefix, short, title, prof, term, folder`).
3. Teil C dieser README für den Kurs anlegen (Skript, Prof, Konventionen, Stand).
4. `tests/check.py` muss bestehen; Navigation (Übersicht, Menü, Kurs, Block, Zurück) kurz prüfen.

Später optional: gemeinsame Zeichen-Grundbausteine nach `lib/basis.js` auslagern, wenn ein zweiter Kurs Grafiken braucht.

---

# Teil B – Kurs GET 1 (Prof. Riedle, HTW Berlin, WS 2026/27)

- Skript: „Grundlagen der Elektrotechnik I“ (PDF, ~420 Folien; Marius hängt es bei Bedarf an). PDF-Seite = Foliennummer.
- Konventionen des Profs: bei Leitungen **immer Hin- und Rückleiter** mitzählen (doppelte Länge). Mathe-Grundlagen und GP10–14 überspringen.
- Schaltbilder im Stil der Folien über `SV.*` in `courses/get1/figures.js`; Kreuzungen ohne Punkt sind keine Knoten (wie im Original).

## B1. Stand (aktualisieren nach jedem Paket)

- Fertig: R01–R04 (Fristen 13.–20.12.2026), N01–N10 (Nachholen bis Folie 157, Ziel 30.12.), **R05 Verschaltung/Leistungsanpassung (213–224, frei 4.1., Frist Do 7.1.2027) und R06 Überlagerung (225–231, frei 7.1., Frist So 10.1.2027)**, **R07 LGS/Gauß (232–243, frei 11.1., Frist Do 14.1.2027) und R08 Zweigstrom (244–254, frei 14.1., Frist So 17.1.2027)** – gebaut 22.12.2026. Verlängerungen stehen in `overrides.json`.
- Ab Do 7.1.2027: 2 reguläre Blöcke/Woche, Fristen Do und So 23:59:
  R09 Maschenstrom (255–264), R10 Knotenpotenzial (265–276), danach Felder (277 ff.), Elektrisches Feld (309), Magnetismus (353), Induktion (384).
- Nächstes Paket: R09 Maschenstrom (255–264, Frist Do 21.1.) + R10 Knotenpotenzial (265–276, Frist So 24.1.). Freischaltung jeweils 3 Tage vor der Frist (wie R05/R06).
- Neue Zeichen-Helfer (R05/R06): `SV.q(x,y,'U'|'I','v'|'h')` Quelle nach DIN (Strich längs = Spannungs-, quer = Stromquelle), `SV.pm` (+/−), `SV.kl` (Klemme mit Name). R08: `SV.ul(x,y,'I')` Umlaufpfeil gegen den Uhrzeigersinn (Beschriftung optional) – auch für R09 brauchbar.
- Skriptfehler: Folie 250, zweite Maschengleichung hat $+I_3R_3$ statt $-I_3R_3$ (Gleichungssystem darunter stimmt); in R08 in der Musterlösung vermerkt.
- Letzte Änderung: 22.12.2026 – R07/R08, davor am selben Tag R05/R06. Davor 09.12.2026 – Paket 2b (N07–N10), Doku, Umbau zur LernApp (Übersicht, Menü, Kursseite, Ordner pro Kurs). 14.12.2026: Umzug zu GitHub Pages + privatem Daten-Repo, installierbar/offline, Sync & Sicherung.
