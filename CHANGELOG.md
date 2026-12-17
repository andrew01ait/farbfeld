# Änderungsprotokoll

<!-- farbfeld-version: 1.35.2 -->

## 1.35.2 – 2026-12-17

- Beim Scrollen am Computer bleiben die Felder quadratisch, auch unter der geöffneten Schusskarte.
- Die Startseite prüft den Zugstatus verknüpfter Räume automatisch. Später eintreffende Räume erhalten ihre erste Abfrage direkt.
- Räume vom anderen Gerät öffnen den aktuellen Spielstand. Der vorige Endstand bleibt über den Pokal und die Ergebnisliste abrufbar.
- [Browserprüfung](docs/responsive-qa.md#spielfeld-und-verknüpfte-räume) mit 32 Spielansichten und simulierten Raumantworten. Ein physischer Test mit Windows und Android steht aus.

## 1.35.1 – 2026-12-16

- Gerätecode wird nach dem Erstellen auch bei gleichzeitigem Statusabruf zuverlässig angezeigt.

## 1.35.0 – 2026-12-16

- Eigene Geräte per einmaligem Code koppeln, benennen und trennen.
- Gespeicherte Internet-Räume erscheinen auf dem anderen Gerät mit derselben Spielerrolle. Bestätigte Züge bleiben serverseitig verbindlich.
- Solo-, Direktpartien und Push-Einstellungen bleiben gerätelokal.

## 1.34.7 – 2026-12-05

- Nach mehreren bestätigten eigenen Zügen kann eine Pfote, Ente oder ein anderes Motiv des gewählten Designs durchs Bild fliegen. Weitere Flüge brauchen mindestens drei Minuten Pause. Bei reduzierter Bewegung steht das Motiv still.

## 1.34.6 – 2026-12-01

- Luftangriff lässt sich auf- und zuklappen. Eingeklappt zeigt die Karte den eigenen Status. **Ziel wählen** bleibt bei einem einsetzbaren Angriff erreichbar.

## 1.34.5 – 2026-12-01

- Die Luftangriff-Karte nennt jede Person und unterscheidet **Farbabschluss** und **70 Felder**. Sie zeigt **Jetzt einsetzbar** oder **Bereit beim Zug** abhängig von der Würfelauswahl.
- **Ziel wählen** nennt die als Nächstes verwendete Freischaltung. Verdeckte 70-Felder-Freischaltungen bleiben bis zum Einsatz ausdrücklich als **Verdeckt** gekennzeichnet.

## 1.34.4 – 2026-11-26

- Links zur Spielanleitung öffnen ihr Kapitel einmal. Beim Neuladen bleibt die Anleitung auch dann geschlossen, wenn eine ältere App-Version den Link noch in der Adressleiste stehen ließ.

## 1.34.3 – 2026-11-26

- Am Ende der öffentlichen Website steht ein Link zu **Buy Me a Coffee**. Unter **PayPal und QR-Codes** lassen sich die Codes für beide Dienste aufklappen.

## 1.34.2 – 2026-11-26

- Öffentliche Farbfeld-Website mit Regeln, Spielmodi und Beispielbildern. **Jetzt spielen** führt direkt zur App.
- Das Impressum zeigt Telefon und E-Mail nach einer bewussten Formularaktion. Die Startseite liefert eine Sitemap, Suchmaschinen-Metadaten und eine Linkvorschau.
- Die App verlinkt Website und Impressum. Der Offline-Start über `/play` und der Offline-Rückfall alter Startseiten-Lesezeichen bleiben verfügbar.

## 1.34.1 – 2026-11-26

- Luftangriff verwendet dieselbe Anordnung für Titel, Status, Punkte und Hilfe wie die anderen Spielkarten. Die Freischaltungen stehen direkt unter dem Titel. **Ziel wählen** erscheint bei einem freien Angriff.
- Die Hilfe erklärt die Freischaltungen der laufenden Partie, die Zielwahl, den Einsatz von 5 Punkten und die Schadensmarkierungen.

## 1.34.0 – 2026-11-26

- Acht Kapitel führen in 27 Clips durch Spielstart, Aufstellung, Spielanzeigen und Wertung. Die Beispiele zeigen die Bedienelemente in Computerpartie und Internet-Lobby.
- Jedes Kapitel erklärt das Ziel und die Punkte. Minen- und Flottenaufstellung, Schusskarte, Schatzspur und Auftragsfortschritt lassen sich Schritt für Schritt ansehen.

## 1.33.0 – 2026-11-26

- Das Fragezeichen öffnet die **Spielanleitung** mit acht kurzen Spielclips. Grundspiel und Zusatzregeln haben jeweils ein eigenes Kapitel mit Beispiel und Regeln. Die Clips gehören zum Offline-Download.
- Bei neuen Partien kann ein gegnerischer Farbabschluss ebenso wie das Erreichen von 70 Feldern auf einem Gegnerbrett je einen Luftangriff freischalten. Jeder Einsatz kostet 5 Punkte. Bereits gestartete Spiele und neue Netzwerkpartien mit älteren Apps bleiben bei der bisherigen Regel.

## 1.32.4 – 2026-11-21

- Spaltenbuchstaben und Punktzahlen über und unter dem Spielbrett skalieren beim Pinch-Zoom und über die Zoomtasten gemeinsam mit den Feldbreiten. Das H steht mittig über der Startspalte.
- Einpassen berechnet im Querformat die Höhe der Beschriftungszeilen aus der Zielbreite.

## 1.32.3 – 2026-11-21

- Minenexplosionen und Luftangriffe holen die sichtbaren Trefferfelder vor dem Effekt ins Bild. Der Ausschnitt berücksichtigt seitlichen Zoom, das Ereignisbanner und die feste Würfelleiste.
- Bei einem gleichzeitigen Schuss bestimmt der sichtbare Minentreffer den Ausschnitt. Im Direktspiel bleibt der Effekt nach der Bestätigung im gerenderten Spielfeld.

## 1.32.2 – 2026-11-20

- **Zum Spielfeld** sitzt im Hoch- und Querformat unten rechts. Bei fester Würfelleiste steht das Gitter-Symbol unten rechts in einer eigenen Aussparung neben den Spielaktionen.

## 1.32.1 – 2026-11-20

- Ein bestätigter Farbabschluss erscheint im Ereignisbanner mit einem animierten Häkchen in der abgeschlossenen Farbe. Das Banner fasst gleichzeitige Abschlüsse zusammen.
- Bei einem eigenen Schatzfund zeigt das Banner sofort das animierte Geschenk und den Hinweis auf die Wertung. Beim gewerteten eigenen öffentlichen Auftrag erscheint eine animierte Fahne.
- **Zum Spielfeld** bleibt als schwebender Knopf erreichbar und springt zum angezeigten Brett. Während der Feldauswahl steht er über der festen Würfelleiste.

## 1.32.0 – 2026-11-20

- Die Karten **Luftangriff** und **Versteckte Minen** erklären den Schaden, die wieder angekreuzten Felder und die Markierungsfrist des sichtbaren Spielfelds. Die Feldmarkierungen bleiben direkt im Raster.
- Ereignisbanner zeigen Luftangriffe, Minenexplosionen, versenkte Schiffe, Schatzfunde, Schatzketten und bestätigte eigene Aufträge bis zu sechs Sekunden. Der Flugzeuganflug dauert 2,2 Sekunden, die Bombe landet vor der Druckwelle.

## 1.31.2 – 2026-11-20

- Die Zeitfelder der PC-Diagnose sind breiter. **−100** und **+100** verstellen jeden Wert in 100-ms-Schritten. Die Eingabe bleibt millisekundengenau.
- **Zeit nach dem letzten Schritt** bezeichnet den Abschnitt vom letzten Eintrag bis zum Ende der Wiedergabe.

## 1.31.1 – 2026-11-20

- **Statistik → Ergebnisse** zeigt Siege, Niederlagen, geteilte Siege, Platzierung und Mitspielende direkt in der Liste. Ältere Partien mit uneindeutiger Zuordnung zeigen **Ausgang unbekannt**.
- Ein Tipp auf eine Partie zeigt den gespeicherten Stand mit Punkten und übrigen Jokern. Die Rückkehr zur Liste erhält die Scrollposition. Verdeckte fremde Punkte beim Ausstieg bleiben verdeckt.

## 1.31.0 – 2026-11-20

- In der PC-Diagnose sind der Zeitabstand je Zeitleistenschritt, der Vorlauf und der Ausklang einstellbar. **Mit Zeiten abspielen** zeigt die aufgezeichnete Spielansicht mit den gewählten Abständen.
- Die gemessenen Zeiten lassen sich zurücksetzen. Kopiertes Feedback enthält den Zeitentwurf. Im selben Bild aufgezeichnete Effekte werden gemeinsam wiedergegeben.

## 1.30.1 – 2026-11-20

- Jeder öffentliche Auftrag zeigt bereits eingeklappt den eigenen bestätigten Fortschritt und seine Frist. Die Details verwenden denselben Zähler.
- **Letztes Ergebnis ansehen** ist als Pokal neben dem Raumnamen erreichbar. In der Aufstellung und beim Warten steht er bei der Navigation.

## 1.30.0 – 2026-11-19

- Der Update-Hinweis auf der Startseite zeigt bis zu zwei Stichpunkte zur angebotenen Version. **Details** öffnet den Abschnitt **Versionshinweise** in den Einstellungen.
- In den Einstellungen stehen ausführlichere Hinweise zur installierten und vorherigen Version. Wenn ein Update bereit ist, erscheinen dessen Hinweise zuerst. Ältere App-Versionen zeigen beim Wechsel auf 1.30.0 noch ihren bisherigen Update-Hinweis.

## 1.29.1 – 2026-11-19

- Die [PC-Diagnose](https://farbfeld-andrew.endruuu.chatgpt.site/diagnose) öffnet **Animationen testen** direkt. Sie lädt die Spielansicht, die seitliche Zeitleiste und die Standbilder aus derselben Version, auch wenn die installierte App noch eine ältere Ansicht aus ihrem Offline-Cache zeigt.
- Die Beispielpartien verwenden die gewählten Darstellungseinstellungen und arbeiten mit eigenen Daten im Arbeitsspeicher.

## 1.29.0 – 2026-11-19

- Am PC steht **Ablauf prüfen** mit der Zeitleiste direkt rechts neben der Debug-Spielansicht. Die Ereignisse erscheinen nach der Wiedergabe in derselben Spalte.
- Ein Klick auf ein Ereignis zeigt links den erfassten Ausschnitt und markiert die dort sichtbaren Elemente. **Zur Spielansicht**, **Bis hier abspielen** und **Feedback kopieren** bleiben direkt im Prüfbereich.

## 1.28.0 – 2026-11-19

- **Ablauf prüfen** in der Debug-Spielansicht öffnet eine Zeitleiste mit Brett, Bildausschnitt, Scrollbefehl und gemessener Bewegung. Die Einträge markieren, wann Treffer, Karten, Dialoge und Meldungen ins Bild kamen.
- **Moment ansehen**, **Bis hier abspielen** und **Feedback kopieren** halten einen konkreten Prüfschritt mit Szenennamen, Zeitpunkt, Version und Startansicht fest. Die Analyse bleibt in der Debug-Beispielpartie.

## 1.27.0 – 2026-11-19

- **Spielansicht öffnen** in der Animationsvorschau zeigt die vollständige Partie mit Originalbrett, Moduskarten, Scrollwechseln, Toasts und Einblendungen. Die Wiedergabe beginnt an der gewählten Scrollposition.
- 24 Beispielszenen umfassen zusätzlich Schatzhinweise und Wertung, Farbabschluss, Entdeckermodus, Auftrag, Endergebnis sowie die Emoji-Reaktion. Luftangriff und Minen lassen sich aus verschiedenen Spielperspektiven prüfen.
- Alle Szenen und zwölf Ansichtsgrößen wurden im Chromium geprüft. Die Prüfung zeigt auch, dass die Schusskarte nach dem letzten versenkten Schiff sofort zuklappt. [Responsive QA](docs/responsive-qa.md#animationen-in-der-vollständigen-spielansicht--1270)

## 1.26.0 – 2026-11-19

- **Einstellungen → Hilfe & Diagnose → Animationen testen** spielt elf feste Beispiele für Luftangriff, versteckte Minen, Schiffsboni, Farbmischung und Würfelwurf ab. Die Vorschau nutzt die Spieleffekte und wird bei jedem Abspielen neu aufgebaut.
- Alle elf Szenen, die Wiederholung und die Trennung von einer laufenden Partie sind im Browser geprüft. [Responsive QA](docs/responsive-qa.md)

## 1.25.3 – 2026-11-18

- Der Zugzähler steht unter **Deine Räume**. Glocke, **Alle Räume** und **Raum hinzufügen** bleiben auch auf schmalen Handys auf einer Höhe. [Responsive QA](docs/responsive-qa.md)

## 1.25.2 – 2026-11-18

- Die Glocke öffnet **Ergebnisse** mit bis zu 20 abgeschlossenen Partien auf diesem Gerät. Die jüngsten Abschlüsse stehen oben und zeigen Datum, Uhrzeit und den eigenen Ausgang. Bei älteren Ergebnissen ohne Zeitpunkt des Spielendes steht die Erfassungszeit.
- Ein Antippen öffnet den passenden Endstand. Der Internet-Raumindex kann nach einer Revanche den aktuellen und den vorherigen Abschluss liefern. Offene eigene Züge stehen separat neben der Glocke.
- Geprüft mit API-Revanche und Direkt-Wiederverbindung sowie zwölf Chromium-Ansichten. [Responsive QA](docs/responsive-qa.md)

## 1.25.1 – 2026-11-18

- Die Glocke zählt Partien mit einem eigenen offenen Zug. Nach der Bestätigung sinkt der Zähler sofort, sobald du auf die anderen wartest. Im Dialog steht zusätzlich die Gesamtzahl laufender Partien. Die Browserprüfung mit zwei Testspielräumen und zwölf Ansichtsgrößen ist in [Responsive QA](docs/responsive-qa.md) dokumentiert.

## 1.25.0 – 2026-11-18

- Internet-Räume und Direktpartien behalten beim Rückspiel das letzte fertige Ergebnis. Es erscheint beim Öffnen auch nach dem Rückspielstart und bleibt wieder aufrufbar.
- Die Glocke neben „Deine Räume“ zeigt laufende Partien und ungesehene Ergebnisse. Von dort lässt sich der Endstand öffnen.
- Die Schusskarte unter Schiffsboni zeigt Zeilen 1–7 links. Einpassen zeigt weiterhin alle 105 Felder.
- Ein-Handy-, Direkt- und Internetpartien unterstützen Schatzhinweise und versteckte Minen. Bei Kombination bestätigt jede Person Flotte und Minen direkt hintereinander. Alle aktiven Personen müssen vor dem ersten Wurf fertig sein.
- Aktualisierte Netzwerkpartien erfordern Farbfeld 1.25.0 auf allen Geräten. Der genaue Prüfumfang steht in [Responsive QA](docs/responsive-qa.md).

## 1.24.0 – 2026-11-12

- Neue Partien ziehen drei gemeinsame Aufgaben aus 40: je ein Spalten-, Stern- und Farbziel, verteilt auf Wurf 12, Wurf 20 und Spielende. Auftragshilfe zeigt den vollständigen Pool; laufende Ziele bleiben erhalten.
- Erledigte Schiffs-/Schatz-/Auftrags-/Minen-Detailkarten schließen einmal automatisch und können dauerhaft wieder geöffnet werden. Keine 0-Punkte-Prämien an Discovery, Mischung oder versteckten Minen; Luftangriff zeigt nur angefallene Kosten.
- Endergebnis mit Personenauswahl und Vergleich sämtlicher tatsächlicher Punktekategorien gegen die eigene Person, einschließlich signierter Differenzen und korrekter −10-Forfeit-Behandlung.
- Hauptbrett mit größeren A–O und Zeilen 1–7 in einer zusätzlichen schmalen Spur innerhalb derselben Fit-Breite. Zoom-/Zell-/Versenkungsgeometrie angepasst; Fit-Aktionen bleiben über der Würfelleiste erreichbar.
- 566 Regressionen/448 unabhängige vollständige Wertungskombinationen, TypeScript und beide API-Integrationen bestanden. 48 Browseransichten, sechs zusätzliche Zoomzustände und echter letzter Treffer/Sechser-Ergebnisvergleich erfolgreich; Browser-/Gerätegrenzen separat in Responsive QA.

## 1.23.2 – 2026-11-12

- Jeder tatsächliche Schatz ist offen, selbst/gleichzeitig gefunden oder von der anderen Seite vergeben. Vergebene Schätze werden durchgestrichen und als nicht mehr verfügbar gekennzeichnet; ein unerreichbarer Kettenbonus wird erklärt.
- Die letzten fünf eigenen bestätigten Suchzüge mit Koordinaten und historischer Temperatur bleiben nach Speichern/Neuladen und nach Ende der Suche sichtbar. Ältere Spielstände übernehmen ihre eine gespeicherte Messung beim nächsten Suchzug; frühere nicht gespeicherte Temperaturen werden nicht nachträglich erfunden.
- Bounded optional hunt.history, eigene defensive Ansichten und strikte Importprüfung. Die bisherigen Wertungen, Geheimhaltung, menschlichen Spielmodi und Netzwerkprojektionen bleiben erhalten.
- 546 Regressionen einschließlich 448 unabhängiger vollständiger Wertungskombinationen, TypeScript und beide API-Integrationen bestanden. 84 Browser-Komponentenansichten und tatsächlicher Controller-Zug mit Neuladen ebenfalls erfolgreich; kein physischer Androidtest.

## 1.23.1 – 2026-11-12

- Automatische versteckte Minen wechseln nicht mehr zum gegnerischen Blatt. Dauerhafte Berichte im eigenen Panel nennen Betroffene und entfernte Kreuze; Auslöse-/Schadensfelder nur im offenen Spiel. Verdeckte Spiele zeigen die ausdrücklich gewünschte Anzahl ohne Positionen.
- Ältere laufende Computer-Schatzsuchen bekommen ab dem nächsten bestätigten Zug Hinweise, mit unverändert maximal sechs Bonuspunkten. Neue Schatzketten behalten maximal neun; Laden/Passen/ungültige Züge verändern nichts.
- Temperatur nennt konkrete eigene Suchfelder wie „Heiß: H1“, plus sichtbare Erklärung für 1/2–3/4+ waagrechte/senkrechte Schritte. Bestehende Messungen bleiben lesbar; keine geheimen Zielkoordinaten in UI/Bot.
- Featurekarten in Handy-Hoch-/Querformat gestrafft: volle Zeilen für offene Berichte/Details, kompakte Auftragsfristen, erhaltene Punkte-/Hilfespalten und Karten-Zoom/Einpassen.
- 540/540 Regressionen mit 448 unabhängigen vollständigen Wertungskombinationen, TypeScript und beide API-Integrationen bestanden; anschließend 61 fokussierte UI-Prüfungen nach reiner Text-/CSS-Kürzung. 96 Komponenten- und 24 vollständige Spielansichten plus echter Controller-Zug/Minenbericht/Neuladen geprüft. Physische Android-Abnahme separat; keine neue menschliche Minen-/Hinweisfreigabe.

## 1.23.0 – 2026-11-12

- Neue Computer-Schatzsuche für die drei versteckten Bonusfelder: bestätigte Warm/kalt-Messung, nächste grobe Spaltenband-Spur und einmalig +3 beim dritten eigenen Fund (maximal 9).
- Kompakte native Bonuskarte mit Dreierfortschritt, historischer Messung, Hilfe und bewahrtem Aufklappzustand; eigene Hinweise nach dem Zug, Kettenabschluss erst nach Wertung.
- Mittel/Schwer planen mit ausschließlich eigenen bereits erhaltenen Hinweisen. Keine geheimen Koordinaten, fremden Hinweise oder Zukunftszufälle; Leicht unverändert.
- Strikte Speicherprüfung, keine nachträgliche Erweiterung alter Partien und keine menschliche Freigabe. Schäden/Neuladen/Import bewahren Messungen und permanente Prämien.
- 530 Regressionen einschließlich 448 vollständiger Featurekombinationen, TypeScript, Dokumentationsguard und beide API-Prüfungen bestanden. Browsermatrix wegen instabiler Testvorschau unvollständig; Umfang und offene Geräte-/Layoutabnahme in docs/responsive-qa.md.

## 1.22.5 – 2026-11-12

- Fragezeichen und eigene Punkte in allen Spielkarten bündig: Hilfe- und Pfeilspalte bleiben auch ohne Aufklapppfeil reserviert. Auftragsfristen, verdeckte Punkte und separate Hilfs-/Aufklappaktionen erhalten.
- Bisherige Bonusfelder heißen jetzt **Schatzsuche**, einschließlich Einrichtung/Lobby, Spielkarte, Regeln, Fundmeldung, Ergebnis, zugänglicher Namen und Fehlerhilfen. Drei geheime Schätze mit je +2 Punkten, Gleichstände, Positionen und gespeicherte Schlüssel bleiben unverändert.
- 518 Regressionen mit 448 unabhängigen vollständigen Wertungskombinationen, TypeScript und beide API-Integrationen bestanden. 84 echte Komponentenansichten in zwölf Größen/sechs Designs ohne Spaltenversatz, Überlappung oder Seitenüberlauf. Physische Android-Abnahme separat; keine neue menschliche Minenfreigabe.

## 1.22.4 – 2026-11-12

- Gemeinsamen Schiffsanker in Buttons, Spielpanel, Variantenwahl und Ergebnis korrigiert: unterer Bogen einschließlich Kontur vollständig innerhalb der SVG-Fläche. Größen, Aktionen, Spielregeln und Punkte unverändert.
- 19 fokussierte Regressionen bestanden; 36 echte Komponentenansichten mit 144 Ankern in zwölf Größen/sechs Designs, Panel geschlossen und geöffnet, ohne Konturbeschnitt oder Seitenüberlauf. Physische Android-Abnahme separat. 1.22.3-Aufstellung/Schrittfolge erhalten; keine neue menschliche Minenfreigabe.

## 1.22.3 – 2026-11-12

- Flotten- und Minenaufstellung starten vollständig eingepasst: alle 105 Felder mit A–O und Zeilen 1–7, auch bei geringer Querformat-Höhe. Eigener Zwei-Finger-Zoom von 100 bis 260 Prozent, −/+/Einpassen, erhaltene Vergrößerung/Ausschnitte bei Auswahl-Neudarstellung. Keine versehentliche Platzierung während des Pinch.
- Eigene Vorbereitung wählt zuerst eigene Schiffe, dann eigene Minen und erst anschließend Warten auf andere. Private Übergabe erst nach den nötigen eigenen Schritten; globaler Start wartet weiter auf alle Bestätigungen. Versteckte Minen bleiben gegen Computer, keine neue menschliche Freigabe oder Capability.
- 518 Regressionen einschließlich vier neuer Vorbereitungsprüfungen sowie 448 vollständiger Wertungskombinationen, TypeScript und beide API-Integrationen erfolgreich. 72 echte Browseransichten, 16 simulierte Zwei-Touch-Fälle, zwei unterdrückte unbeabsichtigte Platzierungen und reale Randfeld-/Bestätigungsaktionen. Physische Android-/Mehrgeräteabnahme separat. Weiter Schema 1, Direktprotokoll 2 und 42 Offline-Dateien.

## 1.22.2 – 2026-11-11

- Schadenslegende verständlicher: „Wieder angekreuzt“ bezeichnet nach der Explosion erneut gesetzte Kreuze; zugängliche Zellbeschriftung angepasst.

- Schiffsboni-Karte beim Öffnen automatisch vollständig eingepasst; unabhängiger Zwei-Finger-Zoom, −/+ und Einpassen, skalierende Treffer-/Wassersymbole und Beschriftung. Geöffneter Zustand bleibt erhalten.
- Regelhilfe **?** in jedem Spielelement, auch Bonusfelder ohne Fund. Aufklapppfeil und Hilfe bleiben getrennt; eigenes Punkteraster und einzeilige geschlossene Minenanzeige erhalten.
- Ganze Schiffe sinken wieder, als horizontaler/vertikaler SVG-Rumpf in exakt seiner CSS-Grid-Fläche. Reduzierte Bewegung und der Schutz verdeckter gegnerischer Schusspositionen bleiben erhalten.
- 514 Regressionen einschließlich neuer Grid-/Verdeckungsprüfung, TypeScript, 46 gerenderte Layoutansichten, acht Pinch-Fälle, sieben tatsächliche Hilfedialoge und acht Versenkungsansichten. Einzelumfang in docs/responsive-qa.md; physische Android-Abnahme separat.

## 1.22.1 – 2026-11-11

- Schiffsboni: Treffer/Wasser/Versenkung als direkt zellgebundene SVG-Impulse, ohne feste Bildschirmpositionen oder große Textglyphen. Permanente Treffer als klarer roter Ring mit Kreuz.
- Verdeckte Partien verbergen gegnerische Schüsse einschließlich Treffer, Wracks, Salven, Ortsanimationen und Trefferlabels bis Spielende. Auch Raum-/Direktprojektionen entfernen diese fremden Ortsdaten, behalten eigene Angriffe und decken am Spielende vollständig auf. Autorität, Wertung und vorhandene Feldformen bleiben erhalten.

- Versteckte Minen jetzt als einheitliche Aufklappkarte: Punkte rechts, geschlossen maximal eine kurze Statuszeile, vollständige Erklärung in den Details und erhaltener Öffnungszustand.

- Luftangriff, Bonusfelder und alle weiteren Spielelemente mit engeren Titel-/Fortschrittszeilen, kompakten Statuschips und weniger Außenabstand. Eigene Punkte rechts, Auftragsfristen und 44-Pixel-Hilfe/Zielwahl bleiben erhalten.
- Flotte und geheime Minen teilen jetzt Auswahlkarten, beschriftetes A–O/1–7-Raster, Koordinatenwahl, Zufallsverteilung und Bestätigung. Flotten behalten ihre Drehfunktion; alle bestehenden Aktionen und Vorbereitungsbestätigungen unverändert.
- 513 Regressionen, TypeScript, Raum- und Kopplungs-API, 144 gerenderte Layoutansichten, 20 BoardView-Zoom-/Verdeckungsfälle und drei zusätzliche Typografiefälle; Einzelumfang in docs/responsive-qa.md. Physische Android-Abnahme separat. Kein Spielregel-, Wertungs-, Schema-, Protokoll- oder Offline-Dateizahlwechsel.

## 1.22.0 – 2026-11-11

- Bestehender Minenangriff heißt jetzt Luftangriff, mit Flugzeugsymbol, Überflug und anschließendem zellgebundenem Einschlag. Freischaltung, fünf Punkte Einsatz, alle Gegner und bestehende Daten-/Protokollnamen bleiben erhalten.
- Neue optionale versteckte Minen zunächst nur gegen Computer: zwei geheime Positionen je Seite vor dem ersten Wurf, manuell oder zufällig, Speicherung vor Anzeige und Sperre nach Bestätigung. Eigene Minen sind sicher. Kapazitätsregel für späteren genehmigten Mehrspieler: zwei bei 2–3, eine bei 4–6 Personen.
- Bestätigte normale/Zusatzfelder lösen gegnerische Minen einmalig aus. Gemeinsamer tatsächlicher Schaden und chronologische Neuverteilung normaler Spalten/Farben/Sterne, ohne zusätzliche Fünf-Punkte-Gebühr; permanente Schiffs-/Fund-/Auftrags-/Bonuspunkte bleiben erhalten. Keine Explosionskette, feste Koordinaten trotz Mischung. Zwei Minen im selben Zug funktionieren ohne Doppelzählung.
- Eigene kleine Minensymbole, einheitliche Statusbox mit Punkten rechts und Fortschritt darunter. Zellskalierender Bodenblitz, Splitter und Druckwellen; ruhige reduzierte Bewegung und bestehende Drei-Sekunden-Bereinigung. Kein gegnerischer Geheimdatenzugriff durch UI oder Computerplanung.
- 509 Regressionen mit 448 vollständigen unabhängig nachgerechneten Kombinationen auf allen vier Brettern, TypeScript und beide API-Integrationen. 48 zusätzliche Minenansichten in zwölf Größen/sechs Designs, zehn tatsächliche simulierte Zwei-Finger-Zoomfälle und reale UI-Bestätigungen/Wiederaufnahme. Zusätzlich vorbereitende 48 Luftangriffsdialoge. Physische Android-/Mehrgeräteabnahme separat; neue menschliche Minenfreigabe bleibt offen. Kein DB-, Direktprotokoll- oder Offline-Dateizahlwechsel.

## 1.21.3 – 2026-11-11

- Bisheriger Minenangriff heißt in Einrichtung, Spiel, Hilfe, Ergebnis und Lobby jetzt Luftangriff. Flugzeugsymbol und zellgebundener Überflug mit anschließendem Einschlag; Regeln, Kosten, alle Gegner und Daten-/Protokollschlüssel unverändert.
- Quellschritt für die anschließende 1.22.0; noch keine separate öffentliche 1.21.3-Veröffentlichung. 492 Regressionen, TypeScript, beide API-Integrationen und 48 gerenderte Zieldialoge bestanden. Bestätigter Einsatz: eigene Auswahl und Kreuze erhalten, genau fünf Punkte.

## 1.21.2 – 2026-11-11

- Minenwahl: Raster und Koordinaten zuerst, präziser Ziel-/Kostenknopf, Details eingeklappt; Fokus, Rasterposition und offene Regeln bleiben erhalten. Kein Zielwechsel während ausstehender Bestätigung.
- Bestätigte Explosion direkt an den betroffenen Zellen, nur tatsächlicher Schaden; blaues leeres Ziel, kompakter Hinweis oben und unveränderte drei Sekunden. Kein erneutes Animieren älterer Schäden, keine verdeckten fremden Ergebnisse.
- Zellskalierender Minus-Kreis/rote gestrichelte Kontur für entfernte Kreuze, grüne durchgehende Kontur für Wiederauffüllen, konkrete Ablauf-Runde. Eigener letzter Angriff bleibt mit Ziel/Ergebnis im Minenkasten. Engine, Einsatz fünf Punkte und normaler Zug unverändert.
- 492/492 Regressionen, TypeScript und beide API-Integrationen bestanden. 72 gerenderte Ansichten plus extremer Zoom, echte UI-Bestätigung mit erhaltenem Entwurf und verborgenem Ergebnis; physische Android-/Mehrgeräteabnahme separat.

## 1.21.1 – 2026-11-11

- Farben neu mischen tauscht ganze gleich große freie Farbgruppen. Größere Gruppen bleiben zusammen; kleine Inseln können sich verbinden. Einzelne sind erlaubt, geometrisch isolierte Lücken und fehlende Tauschpartner bleiben begrenzt gültig.
- Exakte freie Farbanzahlen, belegte Farben, Punkte und Koordinaten bleiben erhalten. Auch bestehende zerstreute Spielstände nutzen die Verbesserung ab der nächsten planmäßigen Mischung, in allen bereits freigegebenen Mehrspielermodi und gegen Computer.
- Fünf gezielte Geometrie-/Punkte-/Persistenztests prüfen 768 Ausgangsblätter, wiederholte Mischungen, alle vier Autoritätsmodi, alte große Regionen, echte Einzel-Lücken und ungültigen/begrenzten Zufall. 489/489 Regressionen, TypeScript und beide API-Integrationen bestanden; 24 gerenderte Appansichten in zwölf Größen. Vollständiger Prüfumfang in docs/responsive-qa.md. Physische Android-/Mehrgeräteabnahme separat.

## 1.21.0 – 2026-11-11

- Alle vier umgesetzten Varianten nach ausdrücklicher Freigabe auch für menschliche Ein-Handy-, Direkt- und Internetpartien. Schiffe exakt zwei, Entdecken/Aufträge/Mischen 2–6 Personen.
- Hostoptionen, echte variants-v1-Unterstützung, eigene authentifizierte Flottenaktionen, getrennte Bestätigungen und private Projektionen; beide Flotten vor erstem Wurf erforderlich. Gastgeräte erhalten keine fremde Flotte; verdeckte Pläne, vorgemerkte Aufträge und gegnerische Fehlschüsse bleiben verborgen.
- Eigene Fähigkeiten, Angriffskarten, Treffer-/Versenkt-Effekte und Punkte unabhängig vom Spielerindex; private Übergabe an einem Handy. Kompakter Flottenkopf und 44-Pixel-Lobbyschalter.
- 484 Regressionen, 320 vollständig gespielte Kombinationen mit unabhängiger Wertung, TypeScript und beide API-Integrationen bestanden. 300 Browseransichten, echte lokale Raumaktionen und synthetische Direkt-Wiederaufnahme. Keine neue physische Mehrgeräteabnahme.
- Schema 1, Direktprotokoll 2, 42 Offline-Dateien, bestehende Wertungsregeln und Runtime-/DB-Bindings erhalten. Alle Geräte für neue Varianten aktualisieren.

## 1.20.6 – 2026-11-11

- Spielende als deutlichen fokussierten Dialog und als Ergebnis vor den Regelkarten anzeigen; Symbole für alle Punktebestandteile und separater Vergleich. Kein Wiederöffnen bei Poll/Blattwechsel nach Schließen.
- Jeder Regelkopf zeigt rechts eigene bestätigte Punkte mit P, Fortschritt und Aufgaben darunter; verdeckte Werte bis Ende verborgen.
- Restfrist jedes öffentlichen Auftrags auch eingeklappt, inklusive letzter gültiger Runde und eindeutiger Ablaufanzeige.
- 470 Regressionen, TypeScript und gerenderte Handy-/Tablet-/Desktop-Matrix samt sechs Designs bestanden; Dokumentationsguard und Build. Keine Regel-/Wertungs-/Transportänderung; physische Android-Abnahme separat. Menschliche Variantenfreigabe ausdrücklich genehmigt, folgt separat.

## 1.20.5 – 2026-11-11

- Rote Schiffstreffer als skalierbare SVGs innerhalb zellabhängiger Schiffsrahmen zeichnen.
- 120 tatsächliche Browserfälle mit simulierten Zwei-Finger-Ereignissen bei 30–260 Prozent Zoom in beiden Orientierungen und allen sechs Designs. Zoomknöpfe und Einpassen geprüft.
- 460 bestehende Regressionen und TypeScript bestanden; Dokumentationsguard und Produktionsbuild. Regeln, Punkte und Treffer unverändert; physischer Android-Pinch bleibt separat.

## 1.20.4 – 2026-11-11

- Geöffnete Schiffsboni im niedrigen Querformat über volle Breite unter die kompakten Statuskarten legen.
- Angaben links, komplette Angriffskarte und Legende rechts; native Bedienung, Auswahl und Regeln erhalten.
- 107 gerenderte Ansichten samt Grenzgrößen, allen Designs und Orientierungswechseln geprüft; bestehende Regression, TypeScript, Dokumentationsguard und Build. Physische Android-Abnahme separat.

## 1.20.3 – 2026-11-11

- Raumdialog beim Öffnen gespeicherter Computer-, Solo- und Ein-Handy-Partien schließen.
- Hilfe-Fragezeichen optisch verkleinern; 44-Pixel-Antippfläche erhalten.
- Schiff-Fehlschüsse als blaue Felder mit dunklem Ring, klarer Legende und zugänglichen Namen darstellen.
- Browserregression für alle lokalen Einstiege und Größenmatrix; vollständige bestehende Regression, TypeScript, Dokumentationsguard und Produktionsbuild. Physische Android-Abnahme separat; Regeln und Punkte unverändert.

## 1.20.2 – 2026-11-11

- Farbwahl: freie Farbe und Zahlenwürfel reichen zur Auswahl. Ein fehlender oder inzwischen entfernter Farbwürfelindex wird aus den wirklich verfügbaren Würfeln zugeordnet; ein gültiger bewusst gewählter Index bleibt erhalten. Behebt „Wähle zuerst deine Würfel“ beim gemeldeten Grün-/Viererzug. Fünf freie Farben in einer gemeinsamen Zeile.
- Jede aktive Regel erhält eine eigene kompakte Box oberhalb des Spielfelds, gemeinsam mit Minen und Bonusfeldern. Schiffs-/Auftragsdetails aufklappbar; offene Ansicht bleibt beim Auswählen erhalten. Keine doppelten Boxen unter dem Blatt.
- Sechs neue Regressionen für den Screenshotfall, Auswahlreihenfolge, entfernte Würfel, Ladungs-/Jokerprüfung, unveränderte Würfelentfernung und sichere Einzelkarten. Gesamtregression und Browsermatrix im QA-Protokoll.
- Keine Änderung an Spiel-/Punkt-/Speicher-/Netzwerkregeln, keine neue Mehrspielerfreigabe. Weiter 42 atomare Offline-Dateien.

## 1.20.1 – 2026-11-11

- Auswahlkarten visuell vereinheitlicht: Symbol links, Beschreibung mittig, gut erkennbares Häkchen rechts; gleichmäßige kompakte Abstände. Spezifische Dialogstile verhindern gestapelte Checkboxen und übergroße Eingabefelder.
- Passende lokale SVG-Symbole auch für verdeckten Punktestand, Minen und Bonusfelder, einschließlich bestehender Mehrspieler-Lobby-Optionen. Native Checkboxen, ganze antippbare Labels, Namens-/Beschreibungsverknüpfung, Tastaturfokus und Systemfarben-Fallback erhalten.
- Gleiche Options-IDs und Auswahlwerte. Keine Änderungen an Regeln, Punkten, Speicher, API, Push oder Mehrspielerfreigabe. Weiter 42 atomare Offline-Dateien. Tatsächliche Prüfungen und Vorschaugrenzen im QA-Protokoll.

## 1.20.0 – 2026-11-11

- Vier kombinierbare Varianten ausschließlich gegen Computer: Schiffsboni (fünf Schiffe, kleine höher gewertet, nur versenkt), exklusive Entdeckerfähigkeiten, öffentliche Aufträge als Wettlauf mit Fristen und Neumischung freier Farben nach je fünf vollständigen Runden.
- Flottenplatzierung manuell/zufällig, getrennte Treffer-/Versenkt-Animationen, sichtbare Fundorte, Fähigkeiten im Würfelbereich, Auftragsfortschritt und Misch-Countdown. Verdeckte Punkte bleiben bis Spielende verborgen.
- Minen erhalten bestätigte Schüsse, Versenkungen, Funde/Ladungen und erfüllte Aufträge; normale Punkte werden weiter korrigiert. Individuelle Farbpläne speichern, prüfen und überall korrekt verwenden. Kein Doppelbonus beim Wiederauffüllen.
- 19 gezielte Variantenregressionen und komplette Partien aller 128 Kombinationen mit Minen, Bonusfeldern und verdeckten Punkten; unabhängig nachgerechnete Wertung. Weitere Prüfbelege im QA-Protokoll. Physische Android- und Spielbalance-Abnahme separat.
- Spiel-/Backupschema 1 und Direktprotokoll 2 bleiben; 42 atomare Offline-Dateien, keine Migration, neue Abhängigkeit oder Push-Art. Color Swap und weitere Ideen bleiben zurückgestellt. Echte Mehrspielerfreigabe erst nach ausdrücklichem Nutzer-OK.

## 1.19.4 – 2026-11-11

- Internet – Spielraum steht beim Öffnen von Zusammen an erster Stelle. Danach folgen Offline – mehrere Handys und Ein Handy weitergeben. Bestehende Ziele/Beschriftungen unverändert.
- Reine DOM-Reihenfolge, keine Spiel-, Speicher-, API- oder Pushänderung. Syntax, TypeScript, Dokumentationsguard, Build und gerenderte Menüzustände werden geprüft.

## 1.19.3 – 2026-11-11

- Beitrittsdialog gestrafft: eigener Name und Offline-QR zuerst, Kopplungscode/Internet und WLAN-Hilfe aufklappbar. Kontextueller Zurück-/Verwerfen-Footer.
- Beenden bietet bestätigtes lokales Verwerfen auch ohne Gegenstelle, während ausstehender Aktionen und bei alten Clients. Nur Direktstand/Zugang dieses Geräts entfernen; übrige Partien/Statistiken erhalten. Gemeinsames Verlassen mit −10 Punkten unverändert.
- Schutz vor veralteter Bestätigung und Speicherfehlern. Kein neuer Spiel-/Pushversand, keine Migration oder Protokolländerung. Hotspot-Kopplung und Erstellen ohne Internet durch Nutzer bestätigt; neue UI separat geprüft.

## 1.19.2 – 2026-11-11

- Wartende Personen in Direktpartien sehen die sechs gemeinsamen Würfel sofort nach dem Wurf, bevor die aktive Person ihre erste Kombination bestätigt. Kompakte nicht interaktive Vorschau oberhalb der Punkte.
- Zugrechte, normale Auswahl, Pause/Abgleich, verdeckte Werte und das Ausblenden nach eigenem bestätigten Zug bleiben erhalten. Kein zusätzlicher Wurf, Transport oder Push.
- Das Offline-Testprotokoll dokumentiert Wiederkopplung und Netzwerkverlust. Die Direktwurf-Vorschau ist in der Layoutprüfung beschrieben.

## 1.19.1 – 2026-11-11

- Schlankere Raumkarten auf Startseite und in Alle Räume: neutrale Spielfläche, kleinere Abstände, keine großen saisonalen Flächen und keine Modus-Kapseln.
- Modus, Code/Personenzahl oder Wurf teilen eine Metazeile. Vollständige Namen und fett/♛ markierter Gastgeber bleiben sichtbar. Öffnen und Zugang entfernen bleiben 44-Pixel-Aktionen; die bisherige Bestätigung zum Entfernen bleibt erhalten.
- Erklärender Sortierhinweis und zusätzliche Startseiten-Zusammenfassung entfernt. Drei Startkarten, Priorität offener Züge, Suche/Filter und Zehnerseiten unverändert.
- Keine Spielmechanik, API, Speicherung, Migration oder Push-Änderung; Testumfang und gerenderte Größen im QA-Protokoll.

## 1.19.0 – 2026-11-11

- Startseite auf höchstens drei gespeicherte Partien begrenzt, bekannte offene Züge zuerst. Gesamtzahl schließt Internet-, Direkt- und lokale Partien ein; weitere offene Züge bleiben als Anzahl sichtbar.
- Alle Räume bündelt sämtliche gespeicherten Partien mit lokaler Suche nach Namen, Raumcode oder Person, Online-/Offline-Filter und zehn Einträgen pro Seite. Keine zusätzlichen Netzwerkabfragen für Suche/Filter/Blättern.
- Jede Karte kennzeichnet Online · Internet-Raum, Offline · Direktpartie oder Offline · Dieses Handy. Teilnehmernamen stehen in den Rauminfos, der aktuelle Gastgeber fett mit ♛; Direkt-Gastgeber bleibt der ursprüngliche Host.
- Teilnehmerliste ergänzt den vorhandenen authentifizierten Sammelabruf und den lokalen Übersichtscache. Keine Tokens, Blätter oder verdeckten Punkte in der Ergänzung; fehlender/verweigerter Zugang liefert keine Namen. Alte namenlose Übersichtsdaten bleiben lesbar.
- Kein Schemawechsel, keine Migration, Push-Art oder zusätzliche Offline-Datei. Browser-/Regressionsprüfung und physische Grenzen im QA-Protokoll.

## 1.18.0 – 2026-11-10

- Direktpartien können einen optionalen Namen mit bis zu 48 Zeichen erhalten. Der Gastgeber setzt ihn beim Erstellen oder ändert ihn in Lobby/Spielkopf. Der Name wird lokal gespeichert, per QR und bestehender Direktverbindung weitergegeben und bleibt nach Wiederkopplung erhalten.
- Namensänderungen sind eigenständige Metadaten: keine neue Spielrevision, keine Änderung an Würfeln, Runde, unbestätigter Auswahl oder ausstehender Zugbestätigung. Gäste dürfen nicht umbenennen; ältere Namensstände überschreiben keine neueren.
- Startseite: Direktkarte zeigt nur Name, Status und Öffnen. Verlassen bleibt im Spiel über Beenden mit Bestätigung und −10-Punkte-Hinweis. Die gemeinsame Verlassen-Regel für Internet-Gruppenräume und Ein-Handy-Partien bleibt erhalten.
- Spiel-/Backupschema 1, Direktprotokoll 2 und 40 Offline-Dateien bleiben erhalten. Keine Datenbankmigration, neue Netzwerkabfrage oder Push-Art. Physische Namens-/Wiederkopplungsprüfung separat.

## 1.17.4 – 2026-11-10

- Local QR recovery uses an immutable snapshot of available local UDP host candidates at the 20-second deadline if Android keeps gathering. Normal completion remains preferred; missing, TCP-only and relay-only candidates do not qualify for the fallback. Cancellation stays effective and no Internet/STUN/TURN service is added.
- The host connection timeout starts after accepting the return answer, preserving the time needed for manual QR scanning.
- Direct matches have a separate phone title row, compact expandable connection details above players, and a smaller saved-session card. Hidden connection labels stay anchored inside their dots. Narrow dice groups stack; waiting on another player does not cover the sheet with disabled floating controls.
- Settings separate installation/backups and help/diagnostics, retain direct version/update access, and omit duplicate game-exit actions. Diagnostics now live under Settings → Hilfe & Diagnose.
- Shared-source validation: 402 regression tests, both API integrations, TypeScript and 98 rendered synthetic layouts. A renewed physical recovery/hotspot test remains separate.

## 1.17.3 – 2026-11-10

Farbabschlusskarten bleiben mit Namen und Farbe für die ganze Partie sichtbar. Die bisherige Begrenzung auf den letzten Wurf entfällt, auch in bestehenden Spielständen. Minenverlust, geerbte Prämien und erneuter Farbabschluss folgen weiterhin dem aktuellen Enginezustand; verdeckte Punkte bleiben verborgen. Keine neue Fähigkeit, Migration, Abhängigkeit oder Offline-Datei.

397 automatisierte Regressionen einschließlich Rendererprüfung über alle fünf Spielmodi, Wiederaufnahme, verdeckte Werte und Minenbonus-Transfer bestanden. Browser- und Buildprüfung siehe docs/responsive-qa.md; physische Android-Abnahme separat.

## 1.17.2 – 2026-11-09

Korrekte deutsche Hinweise: Du hast einen Farbabschluss; Du würfelst/wählst/bist in der lokalen Zugzeile. Bonuskarte reduziert auf Symbol, letzte Prämie und Zähler, nativer aufklappbarer Wurf-/Gewinnerverlauf; verdeckte Punkte auch dort und in zugänglichen Labels verborgen. Gemeinsame neutrale Flächen, Konturen und Symbolgrößen für Minen, Bonus, Farbabschluss, Punkte und Ergebnis über alle sechs Designs; Grün für Bereitschaft/Prämien und Rot für Schaden. Verdeckter Modus klar beschrieben: nur eigenes Blatt sichtbar, alle Punkte erst am Ende.

Random, Minen und Bonusfelder für neue Ein-Handy-, Direkt- und Internetpartien gemeinsam geprüft; Gastgeberwahl, vollständige Direktkopplung und tatsächliche Clientfähigkeiten bleiben erhalten. Kopplungsstatus erzeugt keinen falschen Updatehinweis mehr. Keine Spielregel-, Datenbank-, Transport- oder Push-Änderung. 395 automatisierte Regressionen und zusätzliche API-/Typ-/Build-Prüfungen; zwölf gerenderte Größen, alle Mine-Zustände, offene/verdeckte Bonusanzeigen, sechs Designs und kombinierte Mehrspieler-Startoberflächen. Physische Geräteprüfung bleibt separat.

## 1.17.1 – 2026-11-09

Telefon-Brettauswahl korrigiert: Zwei-mal-zwei-Raster statt kollidierender alter Zeilen-/Viererspalten-Regeln. Alle 105 Vorschaufelder und Namen bleiben innerhalb ihrer Kacheln, Random gleich groß mit erkennbaren Würfelpunkten. Vier Spalten auf breiten Ansichten, 44-Pixel-Schließen in Startdialogen. Minenleiste mit eigenem, dauerhaft sichtbarem Minesweeper-Symbol, klaren Statuswörtern und hellen neutralen/grünen Zuständen; Gruppennamen bleiben innerhalb eines gesondert scrollbaren Bereichs. Keine Spielregel-, Speicher-, Netzwerk- oder Push-Änderung. Gerenderte Einzelkachelprüfung und Release-/Offline-Prüfung werden im Layoutnachweis dokumentiert.

## 1.17.0 – 2026-11-09

- Optionale Bonusfelder in allen Startarten: drei zufällig versteckte gemeinsame Felder, je zwei Punkte für alle Treffer im ersten gemeinsamen Trefferwurf. Bekanntgabe erst nach allen Auswahlen, keine Koordinaten oder vorzeitigen Treffer in UI/Netzwerkprojektionen.
- Dauerhafte eigene Bonuswertung, auch nach Minenschaden an bestätigten oder bereits gewerteten Treffern; kein Wiederverdienen, kein Übertragen dieser Prämien. Separate Punktezeile und Ranglisten-/Ergebnis-/Statistikwertung.
- Gastgeberwahl und additive Fähigkeit bonus-fields-v1 für Räume und Direktpartien; alte Apps bleiben bei Standardpartien kompatibel. Computerplanung liest keine geheimen Positionen. 40 atomare Offline-Dateien, keine SQL-Migration oder neue Push-Art.
- Minen auf ausdrücklichen Wunsch für alle Multiplayerarten mit bis zu sechs Personen; ein Zielfeld gegen alle aktiven Gegner, fünf Punkte insgesamt. Chronologische Abschlussregister erhalten korrekte Erstboni und Gleichstände; verborgene Gegnerdaten bleiben geschützt.
- Drei Sekunden Explosion, sichtbare Zellen im Blickfeld und Schadensmarker bis Ende des nächsten Wurfs; Freischalt-Hinweis, kompakte Statusleiste/Anleitung und sauber ausgerichtete kurze Startoptionen.
- Random als vierte Brettwahl: begrenzt erzeugter ausgewogener Plan pro Start, identisch für alle, gespeichert über Wiederaufnahme. Einpassen berücksichtigt Innenabstände und schneidet die rechte Spalte nicht ab.
- Bestätigtes Aussteigen: sofort −10 und Niederlage, Gruppe spielt weiter, letzter aktiver Spieler gewinnt unabhängig vom negativen Rohstand. Internet-Gastgeberwechsel atomar; Offline-Gastgeber bleibt ausdrücklich Zuschauer/Relay, Verlust pausiert sicher und ausgeschiedene Gäste blockieren nicht.
- 390 automatisierte Regressionen bestanden; zwölf echte gerenderte Handy-/Tablet-/Desktop-Größen für Einrichtung, Gruppenansicht und Einpassen ohne Seitenüberlauf. Random-Neuladen, echte lokale Freischaltung, Drei-Sekunden-Effekt, Schaden und fünf aufeinanderfolgende Ausstiege bis zum negativen letzten Sieger im Browser geprüft. Physische Zwei-Handy-/Hotspot- und Balanceprüfung bleibt separat.

## 1.16.0 – 2026-11-09

- Freiwilliges lokales Offline-Testprotokoll für A/B-Handys: QR-/RTC-/Abgleichverlauf, streng bereinigter JSON-/Kopierexport, 300 Einträge/30 Minuten, Neuladen/Stoppen/Löschen und 24-Stunden-Aufbewahrung ohne Upload oder neue Netzwerkabfragen.
- Minenangriff als wählbare neue Computerpartie-Variante: Farbabschluss schaltet die gegnerische Mine frei; einmal je Person, Zusatzaktion, fünf Punkte Einsatz. Belegtes Ziel plus drei bis fünf zufällige belegte Nachbarn; leeres Ziel bewirkt keinerlei Nachbarschaden. Direkte Bonus-/Sternkorrektur, sofortige Übertragung freigewordener Erstboni, blinde verdeckte Zielwahl und einmaliger Computerangriff.
- Verdeckte Zielansicht ohne gegnerische Kreuze/Trefferzahl, Koordinatenauswahl und kurze Explosion mit reduzierter Bewegung. Bestehende Standardspiele und menschliche Mehrspielermodi bleiben kompatibel; kein Minen-Rollout für Menschen. 38 atomare Offline-Dateien, keine Datenbankmigration.
- Dokumentation in interner und öffentlicher Quelle ergänzt. 339 Tests, beide API-Integrationen und TypeScript bestanden; tatsächlicher Diagnoseexport, Neuladen/Stopp, Treffer-/Fehlschlagswertung und zwölf gerenderte Handy-/Tablet-/Desktop-Größen geprüft. Physische Zwei-Handy-/Hotspot-Prüfung und Balance folgen im Computerprototyp.



## 1.15.0 – 2026-11-08

Einmaliger Internet-Push „Revanche gestartet“ für die anderen Teilnehmenden beim bestätigten Start nach Spielende. Lobbyrückkehr allein sendet nichts. Eigene Züge haben Vorrang; globale Minute, Opt-in, Lautlos, Vordergrundsperre und einmalige Ereignisse bleiben erhalten. Schnelle Revanchen werden bis nach dem Minutenlimit gespeichert und über bestehende Serveraktionen/Wartung geprüft. Erledigter erster Zug, Abbruch und Partiewechsel verwerfen alte Startmeldungen.

Additive Migration 0009 und aktive Workerfähigkeit `rematch-push-v1` schützen alte Apps. Beide PWAs regulär aktualisieren und einmal öffnen. Neuer Hinweis im Geräteverlauf. Keine Änderungen an VAPID, Spielregeln oder laufenden Nutzerpartien; keine Test-Pushs an Nutzer.

Automatisierte Abnahme umfasst Entschlüsselung, Autorisierung, alte Worker, Zurück-in-die-Lobby/Start, schnelle und aufgeschobene Revanchen, Vorrang des ersten Zuges, geschlossene/sichtbare Fenster, Klick und Deduplizierung über Neustarts. 309 Tests einschließlich workerd/D1, beide API-Integrationen, TypeScript und Dokumentation bestanden; Migration 0009 auf lokalem D1 geprüft. Verwaltete Vorschau nicht erreichbar; Details in Deployment und Responsive QA. Physische Android-Anzeige der neuen Art noch offen.

## 1.14.0 – 2026-11-08

- Persistierte Versandwarteschlange und auf zwanzig Einträge begrenzter eigener Zustellverlauf. Providerannahme, Versuchszahl, Browserquittung und Antippen getrennt; keine fremden Geräte, Namen, Endpunkte, Schlüssel oder Spielstände in der Diagnose.
- Automatische Hinweise höchstens viermal versuchen: bis zu drei kurze Versuche, Wiederaufnahme unterbrochener/aufgeschobener Arbeit über den festen Wartungsaufruf. Nur Netzfehler, Zeitüberschreitungen, HTTP 429/5xx und ausdrücklich quittierte Prüf-/Anzeigefehler; Retry-After respektiert. Keine Wiederholung allein wegen fehlender Gerätequittung.
- Vor jedem Versuch Raumzugang, aktuellen Zug, Opt-in, Endpunkt und Frist erneut prüfen; abgemeldete, erledigte oder angezeigte Ereignisse bleiben still. Spiele werden vor dem Versand gespeichert; wartende Aufträge werden vor der Antwort persistiert.
- Service Worker prüft bei temporärem Fehler einmal zusätzlich mit jeweils fünf Sekunden Frist. Anzeige reserviert das Ereignis vorübergehend; erst eine erfolgreiche Anzeige verbraucht Ereignis und Minutenlimit. Fehlgeschlagene Anzeige gibt die Reservierung frei. Vorhandene Meldung verhindert Duplikat nach Neustart. Rückkehr in den Vordergrund wird vor der Anzeige erneut berücksichtigt.
- Additive Migration 0008, bestehende VAPID-Schlüssel und Schemata bleiben erhalten; 36 Offline-Dateien. Eigene Geräte-Diagnose nur per ausdrücklichem Push-Status prüfen laden. Physische automatische Android-/Sperrbildschirm-Abnahme weiterhin offen.

- 300 Tests einschließlich echter workerd-/D1-Transportprüfung und realem 503→201-Wiederholungsfall bestanden. Raum- und Kopplungsintegration, TypeScript, Syntax, Dokumentationsguard und Diffprüfung erfolgreich. Die lokale Datenbank war nach Bestandsprüfung leer; alle neun bislang unapplizierten Migrationen wurden einmal lokal angewendet (zwanzig SQL-Anweisungen erfolgreich). Bestehende historische SQL-Dateien unverändert. Gerenderte Handy-/Tablet-Prüfung durch Vorschauverbindung blockiert; physische Android-Abnahme offen.

## 1.13.1 – 2026-11-08

- Computer-Spielkopf im Handy-Hochformat auf zwei Zeilen verteilt: Titel und Stärke-Metadaten erhalten die volle Breite neben Zurück; Wurf, Punkte und Beenden stehen darunter in gleich breiten 44-Pixel-Flächen. „Computer“ wird nicht mitten im Wort getrennt.
- Stärke weiterhin über den Titel oder Einstellungen ändern; bei Spielende füllen Wurf und Punkte die Zeile ohne leere Abbruchspalte. Kompakter Querformat-Spielkopf behält seine Rasterzuordnung.
- Reine Darstellungskorrektur an vorhandenem HTML/CSS; Spielstand, Regeln, Computerstrategie, Push und 36 Offline-Dateien unverändert. Gerenderte Handy-/Tablet-Prüfung aktuell durch nicht erreichbare verwaltete Vorschau blockiert (ERR_CONNECTION_REFUSED); keine physische Android-Abnahme behauptet.

- 30 vorhandene PWA-/Computer-Tests, TypeScript, JavaScript-Syntax, Dokumentationsguard und Diffprüfung bestanden. Keine neue Gameplay-/Netzwerklogik.

## 1.13.0 – 2026-11-08

- Computerstärken Leicht, Mittel und Schwer ergänzt. Neue Partien standardmäßig Mittel; Leicht bleibt die bisherige Strategie. Mittel plant Bonusfortschritt und Joker, Schwer berücksichtigt nächste Zugchancen, öffentliche gegnerische Antworten und Endwertung.
- Stärke vor dem Start oder während der Partie über den Spieltitel/Einstellungen ändern. Würfel, Züge, Kreuze und eigene Auswahl bleiben erhalten. Speicherung/Backup weiter Schema 1; alte Partien ohne Stufenfeld bleiben Leicht.
- Dieselben Würfel, acht Joker und gemeinsame Regeln für alle Stufen. Kein Blick auf zukünftige Würfe oder verdeckte gegnerische Daten, keine API oder zusätzliche Timer. Weiterhin 36 Offline-Dateien.

## 1.12.5 – 2026-11-08

- JSON-Exporte beginnen mit dem lokalen Datum als `YYYYMMDD_` und enthalten den Anwendungsnamen Farbfeld. Spielstand-Sicherungen heißen beispielsweise `20261108_Farbfeld_Spielstand.json`.
- Datum und ISO-Exportzeitpunkt stammen aus derselben Date-Instanz. Import und Backupformat 1 bleiben unverändert; ältere Sicherungen sind weiter verwendbar. Konvention für künftige JSON-Artefakte in AGENTS und aktueller Dokumentation festgehalten.

## 1.12.4 – 2026-11-07

- Ungelesene Benachrichtigungen bleiben bei Start im Hintergrund erhalten. Client prüft Sichtbarkeit, Worker prüft beim Verarbeiten von `clear` tatsächliche sichtbare Fenster; schützt auch alte Clients und verzögerte Aufräumaktionen. Bewusstes Ausschalten räumt weiter auf.
- Diagnose nennt `shown` als erfolgreiche Browser-Anzeigeanforderung, ohne sichtbare Android-Ausgabe oder Lesen zu behaupten. Standardmäßig lautlos, nur eigene Gelegenheit/Spielende, globales Minutenlimit und ein Eintrag bleiben erhalten; keine Reminder oder zusätzlichen API-Schleifen.

## 1.12.3 – 2026-11-07

- Startseite: laufende Solo-, Computer- und Ein-Handy-Partien stehen jetzt direkt unter gespeicherten Internet-Räumen, vor der großen Illustration. Gespeicherte Offline-Direktpartien einschließlich wartender Kopplungen stehen ebenfalls oben.
- Jede Fortsetzen-Karte erscheint genau einmal. Bestehende Spielstände, Fortsetzen-/Abbruchaktionen und die Trennung von Internet-Räumen bleiben erhalten. Keine zusätzlichen Abfragen oder geänderten Speicherformate.

## 1.12.2 – 2026-11-06

- Hunde-Design zeigt eine einzelne braune Pfote mit dunkler Kontur, als lokale SVG-Datei statt plattformabhängigem blauem Pfotenpaar-Emoji. Einheitlich in Designkachel, Startillustration und markierten Spielfeldern.
- Zweifarbige Überschrift, kompakter Abstand, weitere Designs und festes Farbfeld-Logo bleiben. Neue lokale Datei `paw.svg` im atomaren Offline-Cache: 36 Dateien, keine CDN-Abhängigkeit.

## 1.12.1 – 2026-11-06

- Startseite kompakter: Abstand vor „Kleines Spiel. Große Möglichkeiten.“ reduziert, insbesondere unter gespeicherten Räumen (Handy: 20 statt 54 CSS-Pixel aus Karten-Ende bis Hero-Inhalt).
- Zweifarbige Custom-Hauptüberschriften wiederhergestellt: Grundtext in der dunklen Designfarbe, hervorgehobener Teil im Design-Akzent. Hunde nutzt ein gut erkennbares Olivgrün als Akzent. Texte, Illustrationen, festes Farbfeld-Logo und sechs kompakte Designkacheln bleiben erhalten.
- Reine Darstellungskorrektur; 35 Offline-Dateien, keine Änderungen an Regeln, Spielständen, Reaktionen, Push oder Server-API. PWA-/Versions- und TypeScript-Prüfung; visuelle Abnahme und offene mobile Viewports in `docs/responsive-qa.md`.

## 1.12.0 – 2026-11-06

- Zwei zusätzliche gerätelokale Designs: Hunde mit Pfote und Geburtstag mit Ballon, einschließlich umrandeter Spielmarkierungen. Alle bisherigen Designs bleiben; sechs kompakte Kacheln passen in den bisherigen Auswahlbereich.
- Startseite ohne zusätzlichen Design-Banner: Der saisonale Spruch ersetzt die Hauptüberschrift, Motive bleiben in der Illustration, das Farbfeld-Logo bleibt fest.
- Easter-Egg-Auswahl um 👍 und 😲 erweitert, mit bestehender Haltevergrößerung und Flug/Hüpfen/Looping. Additive Empfangsfähigkeit schützt ältere Raum-/Direktclients; die ursprünglichen drei Reaktionen bleiben kompatibel. Fünf Knöpfe umbrechen im Dialog.
- Explizite Tonwahl gilt jetzt auch bei Ersetzen des bisherigen Hinweises. Lautloser Standard, ein Tag, Minutenlimit, Vordergrundsperre und keine Wiederholungen bleiben. Diagnose zeigt Ereignisart und Datum/Uhrzeit statt unbestimmtem „letzter Push“.
- 274 Tests, beide API-Integrationen, TypeScript und Dokumentationsprüfung bestanden. Neue Fälle decken beide Emoji-Transporte, ältere Empfänger, einmaligen späteren Empfang und explizite Tonwahl mit Minutenlimit ab.
- Offline-Cache ergänzt um das lokale Designmodul: 35 Dateien. Keine Datenbankmigration, keine geänderten Speicher-/Spielprotokolle oder VAPID-Schlüssel. Dokumentation mit Prüfumfang aktualisiert; Handy-/Tablet-Viewport- und native Android-Prüfung separat offen.

## 1.11.2 – 2026-11-05

- Dokumentationsaudit: zentrale Übersicht mit aktuellem Prüfumfang, aktuelle Push-Beschriftungen, Mehrraum-Speicher und getrennte Geräte-/Raumfristen nachgeführt. Android-Selbsttest klar von offener Hintergrund-/Hotspot-Abnahme getrennt; Übersicht ist Teil der verpflichtenden Versions-/Linkprüfung. Keine Änderung an Spielablauf oder Clientversion.

- Eigenständiger „Internet-Push testen“-Knopf: authentifizierter Serverversand an ausschließlich die eigene Installation, ohne Raum oder Spielzug. Der lokale Geräteanzeige-Test bleibt getrennt. Expliziter Internet-Test auch bei geöffneter App, kurze Frist und gemeinsames Minutenlimit; keine Wiederholungs-/Poll-Schleife.
- Letzter Transportstatus und eine begrenzte Gerätequittung unterscheiden Vorbereitung/Netz/Provider-Ablehnung, Annahme durch den Push-Dienst und tatsächlichen Anzeigeaufruf bzw. Unterdrückungsgrund. Providerannahme ist kein Zustellbeleg. Quittungen enthalten nur Ereigniskennung und festen Status, keine Namen, Punkte oder Zugangsschlüssel.
- Additive Migration 0007 ergänzt ein optionales Diagnosefeld an bestehenden Geräten; keine VAPID-Rotation oder Neuinstallation. Alte Geräte bleiben kompatibel, der neue Internet-Test verlangt den aktualisierten Worker. Bestehende Raumspiele, Regeln und 34 Offline-Dateien unverändert.

## 1.11.1 – 2026-11-05

- Automatischen Internet-Push repariert: Die Produktionsruntime workerd lehnt `redirect: "error"` bereits vor dem Versand ab. Der Sender verwendet jetzt `manual`; 3xx-Antworten bleiben abgelehnt und werden nicht verfolgt.
- Fehlerprotokolle enthalten zusätzlich ausschließlich fest erlaubte Fehlerklassen; keine Fehlermeldungen, Abonnements oder Schlüssel. Geräteeinrichtung, Minutenlimit, Deduplizierung, Vordergrundsperre und Meldungsschema bleiben unverändert.
- Keine Migration, neuen Secrets oder Berechtigungen. Bestehende Abonnements bleiben gültig. Bereits gelesene oder zuvor verbrauchte Ereignisse werden nicht nachträglich wiederholt; nächste neue eigene Spielgelegenheit außerhalb der sichtbaren App prüfen.

## 1.11.0 – 2026-11-05

- Mehrere Internet-Spielräume mit eigenen gespeicherten Spielerzugängen und parallelen Partien. Alte einzelne Speicherung wird übernommen; kompakte Startkarten mit Zugstatus, „Alle Räume“, Hinzufügen und gezieltem Entfernen. Entwürfe bleiben pro eigener Spielgelegenheit erhalten; verspätete Antworten wechseln keinen Raum.
- Nutzerregel: Bereinigung nach 14 Tagen ohne Öffnen/Rückkehr oder gültige Aktion, einschließlich verlassener laufender Partien. Vorhandene alte Räume können bis zur tatsächlichen Löschung erneuert und fortgesetzt werden. Volle Legacy-Schonfrist, begrenzte globale Cleanup-Transaktionen, unabhängige Spiel-/Skip-Uhr und keine zusätzliche Hintergrundschleife.
- Ein kompakter autorisierter Sammelabruf für gespeicherte Räume; keine Blätter oder verdeckten Punkte. Abgeschlossene Ergebnisse mit richtiger eigener Rolle. Ein bestehender Scheduler, höchstens eine automatische Home-Abfrage pro Minute, kein Timer je Raum.
- Hinweise für mehrere autorisierte Räume mit Zielraumprüfung, gemeinsamer Minutensperre/Tag und gesammelter lokaler Sichtbarkeits-Deduplizierung. Vergessene oder gelöschte Räume verlieren ihre Bindung.

## 1.10.2 – 2026-11-05

- Feste Raumfrist von sieben Tagen nach Erstellung entfernt. Internet-Räume bleiben für laufende und weitere Partien wiederverwendbar, auch wenn ein alter gespeicherter Termin verstrichen ist. Code, Mitglieder, Zugangsschlüssel und Spielstand bleiben erhalten. Keine automatische neue Partie oder Daten-Neuanlage.
- Gerätebindung, Push-Prüfung und Präsenz vom alten Raumtermin getrennt. Präsenz hat eigene sieben Tage Aufbewahrung; Online-Zeit, Schreibdrosselung und Poller bleiben unverändert. Neue Räume speichern 0 im erhaltenen Legacy-Feld; keine Migration oder Zusatzabfrage. Fehlermeldung für fehlende Räume und Lobbyhinweis angepasst.
- Regressionen für gesperrte aktive Altpartie, alte Lobby und neue Raumfrist zunächst gegen den alten Code reproduziert. Prüfungen umfassen vollständiges Spiel, Rematch und jahrelange Wiederverwendung, Authentifizierung, Versionskonflikte, Push-Bindung und Präsenz. 229 Tests, Raum-/Kopplungsintegration, JavaScript, TypeScript, Dokumentationsprüfung und Produktionsbuild bestanden. Produktions-Altpartie authentifiziert vor dem Fix mit 404, danach mit 200 und unveränderter Spielversion geprüft. Zeitgrenzen kontrolliert simuliert; keine neue Browser-/physische Android-Abnahme.

## 1.10.1 – 2026-11-04

- Emoji-Versand direkt beim Loslassen statt abhängig von einem nachfolgenden Browser-Klick. Funktioniert im Regressionstest mit kurzem und langem Touch ohne Klick; Folge-Klicks einschließlich Hintergrund-Retargeting werden abgefangen. Keine Doppelsendung.
- Vorschau, Abbruch und Tastatur bleiben erhalten; Bedienhilfen-Klick ohne Pointer weiterhin unterstützt. Sichtbare Versandrückmeldung und Sperre für parallele Anfragen, Freigabe nach Fehler.
- 224 Tests, Raum-/Kopplungsintegration, JavaScript und TypeScript bestanden. Produktionsbuild und PWA-Update erfolgreich; kurzer und langer Klick mit zwei eigenen Browser-Spielerzugängen bis zum Empfang sowie Neustart ohne Wiederholung geprüft (Auswahl (private QA screenshot omitted)). Fehlender Folge-Klick zunächst gegen alten Code reproduziert. Physische Android-Ereignisfolge und Handy-/Tablet-Abnahme weiterhin offen. Reiner Clientfix, 33 Cache-Dateien, keine neue Migration, API-/Schema-/Push- oder Pollingänderung.

## 1.10.0 – 2026-11-04

- Emoji-Knöpfe unterstützen Gedrückthalten mit Größen-Vorschau: kurzer Tap normal, bis 2,5-fach nach 2,5 Sekunden. Einmaliger Versand beim Loslassen, Abbruch außerhalb/bei Pointerabbruch/Verbergen und Unterstützung für Leertaste/Enter. Keine Versand-Wiederholung oder Hintergrundabfrage.
- Wechselnde Flugbahnen: gerader Flug, Hüpfen und Looping ohne unmittelbare Wiederholung. Größe und Bewegung werden im Raum sowie direkt gemeinsam übertragen; spätere Raumempfänger sehen dieselben Effekte. Reduzierte Bewegung bleibt stationär.
- Additive Migration 0005 ergänzt `scale_percent` und `motion` mit kompatiblen Defaults. Alte Reaktionen bleiben erhalten, alte Clients fallen auf die normale Anzeige zurück. Weiterhin 33 Offline-Dateien, unveränderte Spiel-/Backupformate, Direktprotokoll und Push.

## 1.9.10 – 2026-11-04

- Würfelbox im Handy-Querformat korrigiert: Würfel, Hinweis und Zug-Buttons bleiben im normalen Fluss. Karte und Würfelregion schrumpfen nicht mehr zugunsten einer hohen Hinweisfläche; bei wenig Höhe scrollt die ganze rechte Box.
- Kurzer Hinweistitel und **i** für die vollständige Erklärung statt langer zweiter Textzeile im kompakten Querformat. Doppeltes Informationssymbol bei normalen Hinweisen entfernt; Warn-/Fehlerkennzeichnung bleibt erhalten. Hochformat unverändert.
- Verpasste Raumreaktionen werden beim ersten sichtbaren Abruf angezeigt, statt nach zwölf Sekunden zu verfallen bzw. ungesehen als gesehen zu gelten. Je Absender nur die neueste passende Reaktion, bis zu 24 Stunden innerhalb derselben Partie. Lokale Anzeigecursor verhindern Wiederholung nach Neustart; maximal drei gleichzeitige Flüge, weitere Absender folgen ohne Verdrängen ungesehener Reaktionen.
- Bestehende Tabelle und Featurekennung bleiben erhalten, Ereignisse ergänzen `senderId`. Kein Emoji-Push, zusätzlicher Poll-Timer oder Eingriff in Zugversion/Spieluhr. Empfänger benötigen den aktualisierten Client; bereits früher verfallene Ereignisse bleiben verloren.
- 209 Tests sowie Raum-/Kopplungs-API-Integrationen, JavaScript und TypeScript bestanden. Zwei neue Regressionen reproduzierten das Ausblenden beim ersten Abruf; weitere Tests prüfen einstündige Abwesenheit, Neustart, Grenzen, Empfänger, Duplikate, Speicherfehler und Sechsergruppen. Unverändert 33 Offline-Dateien, Regeln, Zug-/Backupformate und Spielbenachrichtigungen. Visuelle Handy-/Tabletprüfung mangels einstellbarem Viewport und physische Android-Abnahme offen.

## 1.9.9 – 2026-11-04

- Lücke im Handy-Spielkopf entfernt: gemeinsame Zeile für Zurück, vollständigen Raumnamen und Metazeile; darunter drei gleich breite Bereiche für Wurf, Punkte und Beenden. Ohne Beenden am Spielende teilen sich zwei Bereiche die Breite.
- Beschriftete Punkte-/Beenden-Aktionen und mindestens 44 CSS-Pixel hohe Bedienflächen im Handy-Hochformat. Bestehende Desktop-/Tablet- und kompakte Querformat-Anordnung bleibt erhalten.
- Verbindliche Prüfmatrix für typische Handy-, Tablet- und Desktopansichten samt Ausrichtung, Zuständen und ehrlicher Trennung von CSS-Prüfung, Browserdarstellung und echter Geräteprüfung. In Wartungs- und Deploymentanleitung sowie Dokumentationsguard aufgenommen.

## 1.9.8 – 2026-11-04

- Neue Spielhinweise dürfen beim Push-Dienst bis zu 24 Stunden auf ein vorübergehend nicht erreichbares Handy warten, statt nach einer Minute zu verfallen. Neue eigene Züge benötigen auch nach längerer Abwesenheit keinen geöffneten Client oder Hintergrund-Polling.
- Vor der Anzeige weiterhin Zustimmung, Vordergrund, aktuellen Raum/Zug und dauerhafte Deduplizierung prüfen. Ein Hinweis pro Ereignis, gemeinsamer Tag und Minutenlimit bleiben erhalten; keine periodischen Erinnerungen. Lokale Direkt-/Testmeldungen behalten 60 Sekunden Gültigkeit.
- Additives `deliveryExpiresAt` erhält sofortige Zustellung an ältere installierte Schema-1-Worker; die verlängerte Frist benötigt den aktualisierten Worker. Keine Migration, neuen Secrets oder zusätzlichen Cache-Dateien.
- 197 Tests, Raum-/Kopplungs-API-Integrationen, JavaScript, TypeScript und Dokumentationsprüfung bestanden. Neue Regressionen reproduzierten die kurze Zustellfrist und simulieren eine Stunde ohne geöffnetes Fenster, einen Worker-Neustart, verzögerten Transport, inzwischen gelesene/erledigte Züge und alte Worker. Physische Android-Zustellung weiterhin offen. Die konkrete Ursache eines fehlenden Hinweises auf einem Nutzerhandy ist damit nicht abschließend bewiesen.

## 1.9.7 – 2026-11-04

- Raumcode und Spielerzahl stehen auf der Startkarte unmittelbar unter dem Raumnamen in einer gemeinsamen Zeile. Darunter der Status, rechts der kompakte Öffnen-Pfeil aus 1.9.6.
- Auch im laufenden Spielraum stehen Code und Spielerzahl direkt unter dem vollen Raumnamen, als gemeinsame Überschriftengruppe. Im Querformat bleibt die Metazeile sichtbar; die Steuerung erhält eigene Bereiche.
- Anzahl aus der vorhandenen bestätigten Raumantwort, ohne zusätzliche API-Abfrage. Eine noch unbekannte Zahl wird nicht erfunden. Besetzungsänderungen aktualisieren die Karte wie bisher.
- Weiterhin 33 Offline-Dateien, unveränderte Regeln, Speicherformate und Benachrichtigungen. 33 Anzeige-/Status-/PWA-Tests, JavaScript, TypeScript, Dokumentation und Produktionsbuild bestanden. Live mit zwei eigenen Testzugängen: gemeinsamer Metatext, 44-Pixel-Pfeil per Enter, Kartenhöhe rund 97 Pixel und Titel-Metazeilenabstand 3 Pixel bei Desktopbreite. Raumkarte (private QA screenshot omitted) · Spielkopf (private QA screenshot omitted). Schmale Geräteansicht und physische Android-Abnahme offen.

## 1.9.6 – 2026-11-04

- Raumkarte auf der Startseite kompakter: Öffnen-Pfeil immer rechts neben Name, Code und Status, auch auf Handys. Der breite Button darunter entfällt; kleinere Innenabstände und Zeilenabstände sparen weitere Höhe. Lange Namen dürfen weiterhin umbrechen.
- Pfeil mit 44 × 44 CSS-Pixel großer Bedienfläche, Tastaturfokus und zugänglicher Beschriftung für Öffnen/Weiterspielen. Statusaktualisierungen erhalten die kompakte Darstellung und eigene Zughinweise.
- Weiterhin 33 Offline-Dateien; keine Änderung an Spielregeln, API, Timern, Daten oder Benachrichtigungen. 33 vorhandene Anzeige-/Status-/PWA-Tests, JavaScript, TypeScript, Dokumentation und Produktionsbuild bestanden. Physische Android-Abnahme offen.

## 1.9.5 – 2026-11-04

- Raumname im laufenden Spiel vollständig lesbar statt mit Auslassungspunkten gekürzt. Eigene breite Titelzeile im schmalen Hochformat und im kompakten Querformat; Bedienelemente erhalten eigene Bereiche.
- Große Zugstatusbox durch kompakte Zeile ersetzt. Nach Bestätigung beispielsweise „Dein Zug ✓ · Bea ist dran“; vollständige Beschreibung bleibt für Bildschirmleser erhalten, einzelne Spielerrollen bleiben sichtbar.
- Bestätigte Netzwerkzüge zeigen keine gesperrten schwebenden Würfel mehr über dem Spielfeld. Zugehöriger Leerraum entfällt; Fehler-/Bestätigungs- und Fremdblattanzeigen bleiben erhalten.
- Enthält die aufgeräumte Startkarte aus 1.9.4. Weiterhin 33 Offline-Dateien; keine Änderungen an Regeln, API, Zugberechtigung, Backups oder Benachrichtigungen. Prüfung: JavaScript, bestehende Anzeige-/Status-/PWA-Tests, Dokumentation und Produktionsbuild; physische Android-Abnahme offen.

## 1.9.4 – 2026-11-04

- Raumkarte auf der Startseite aufgeräumt: Name, Raumcode und Zugstatus in eigenen Zeilen. „Du bist dran“ und der Aktionszusatz bleiben als zusammengehörige Phrasen erkennbar; kein alleinstehender Trenner am Zeilenende.
- Auf schmalen Ansichten steht der breite Aktionsbutton unter dem Text, auf breiten Ansichten daneben. Lange Namen dürfen umbrechen. Auch Statusaktualisierungen erhalten diese Struktur ohne zusätzliche API-Abfragen oder unnötige Live-Ankündigungen.
- Weiterhin 33 Offline-Dateien; keine Änderung an Regeln, Zugberechtigung, API, Speicherformaten, Benachrichtigungen oder Berechtigungen. Prüfung: JavaScript, vorhandene Status-/PWA-Tests, Dokumentationsprüfung und Produktionsbuild; physische Android-Abnahme offen.

## 1.9.3 – 2026-11-04

- Push-Einrichtung bestätigt nur tatsächlich gebundene Räume; ein Raumwechsel während Registrierung/Binden verwendet den passenden Zugangssnapshot und wird seriell nachgeführt. Keine neue Abfrageschleife. Erfolgreicher Abgleich entfernt alte Verbindungsfehler.
- Einstellungen unterscheiden „Geräteanzeige testen“ vom Server-Push. „Spielraum-Zuordnung prüfen“ bestätigt den tatsächlichen Serverzugang manuell, ohne eine Benachrichtigung zu verschicken. Hinweise erklären Vordergrund-Unterdrückung, fehlende nachträgliche Meldungen und das auch für Tests geltende Minutenlimit.
- Erlaubte Spielhinweise verwenden höhere Web-Push-Zustellpriorität; Ereignisse, lautloser Standard, 60-Sekunden-Gültigkeit, Deduplizierung und Minutenlimit bleiben erhalten. Providerfehler werden ohne personenbezogene Daten, Endpunkte oder Geheimnisse protokolliert; keine automatischen Versandwiederholungen.
- Weiterhin 33 Offline-Dateien, keine Migration, neue Abhängigkeit oder Änderung an VAPID-Schlüsseln. Nutzerpartie während Diagnose nur gelesen. Physische Android-Zustellabnahme bleibt offen.
- Prüfung: 192 Tests einschließlich Registrierungs-/Bindungswechsel, Fehlerbereinigung/Backoff, Ausschalten während Einrichtung, manueller Zuordnung und sicherer Fehlerprotokolle; vollständige API-Partien, Raum-/Kopplungsintegration, TypeScript und Produktionsbuild. Lokale Browser-Vorschau zuletzt nicht erreichbar; physische Android-Zustellung nicht geprüft.

## 1.9.2 – 2026-11-04

- Das Farbfeld-Logo oben links bleibt bei Standard, Halloween, Weihnachten und Quietschenten unverändert. Kopfzeile und Ladeansicht verwenden das bestehende lokale `/icon.svg`; saisonale Logo-Ersetzungen und Umrandungen entfernt.
- Kürbis-, Weihnachtsbaum- und Entensymbole auf dem Spielfeld und in den Designelementen bleiben erhalten. Weiterhin 33 Offline-Dateien, keine neue Abhängigkeit, Datenmigration oder Änderung am Spielablauf.

## 1.9.1 – 2026-11-04

- Browser-Timer werden mit korrektem Window-Empfänger aufgerufen. Dies verhindert „Illegal invocation“ und stellt den adaptiven Abgleich in echten Browsern sicher.
- Nach Erstellen/Beitreten wird die Lobby nach Ende des laufenden Requests wieder freigegeben und einmal direkt abgeglichen. Der adaptive Timer startet anschließend korrekt; Raumsteuerungen bleiben nicht im anfänglichen Busy-Zustand.
- Sämtliche Funktionen aus 1.9.0 enthalten: persönliche Statuspunkte, Zughinweis auf der Startkarte, hostexklusive 24-Stunden-Sperre und adaptive Akkuschonung.

## 1.9.0 – 2026-11-04

- Online-/Offline-/Unbekannt-Indikatoren neben Spielernamen in Spiel und Lobby. Internet-Präsenz ist authentifiziert und von der Zugversion getrennt; Direktstatus verwendet tatsächliche WebRTC-Verbindungen, unabhängig vom Internetstatus.
- Gespeicherte Raumkarte auf der Startseite zeigt „Du bist dran“ zum Würfeln oder Wählen, Warten, Lobby und Ergebnis. Verdeckte Punkte bleiben verborgen; Gaststatistik wird auch beim Heimabruf der richtigen Mitgliedskennung zugeordnet.
- Fehlende Person überspringen ausschließlich für den Raumersteller und frühestens 24 Stunden ohne Spielaktion. Server prüft Rolle, Frist und Zugregeln. Start/Wurf/Zug/Skip setzen die Uhr, Status und Namen nicht. Legacy-Partien erhalten einen sicheren ersten Zeitanker.
- Ein adaptiver Raum-Timer statt starrer 2,5-Sekunden-Abfragen: Hintergrund/offline pausiert, Heimseite nur bei bekannter laufender Partie minütlich, im Spiel 6–60 Sekunden je nach Zug und Inaktivität, Fehler-Backoff bis 120 Sekunden. Keine Extra-API für Statuspunkte; Präsenzschreiben höchstens alle 30 Sekunden; begrenzte Request-Dauer.
- Additive Migration 0004 für `room_presence`, neues lokal gecachtes Statusmodul, insgesamt 33 Offline-Dateien. Keine neuen Secrets, unverändertes Spiel-/Backup-Schema und Direktprotokoll. Eigener Status-/Akku-Leitfaden ergänzt und in die Dokumentationsprüfung aufgenommen.
- Prüfung: 184 Tests, tatsächliche API-Route mit Migrationen/SQLite, Frische-/Timer-/Rollen-/Zeitgrenzen, Raum-/Kopplungsintegration, TypeScript und Build. Neue Migration zusätzlich erfolgreich über den lokalen D1-CLI angewendet. Lokale Browser-Vorschau zuletzt nicht erreichbar; physische Android-/Akku-Messung bleibt offen.

## 1.8.3 – 2026-11-04

- Hinweise in Raum-Lobby, Raumdialog und geteilter Einladung allgemein korrigiert: „Farbfeld benötigt keinen Account.“ Internetanforderung für Internet-Spielräume bleibt verständlich erhalten.
- README, Spielraum-Leitfaden, Arbeitsanweisungen und alle Release-Marker nachgeführt. Reine Textkorrektur, weiterhin 32 Offline-Dateien, keine Änderungen an Regeln, Speicherung, API oder Berechtigungen.
- Prüfung: JavaScript-Syntax, Dokumentations-/Versionsprüfung und Produktionsbuild.

## 1.8.2 – 2026-11-04

- Alte Internet-Räume übernehmen aktuelle Brettfähigkeiten nun bei jedem normalen authentifizierten Abruf. Ein veralteter Mitgliedseintrag blockiert die Auswahl nach dem App-Update nicht dauerhaft; der einmalige `hello`-Aufruf ist nicht mehr erforderlich. Bestehende 1.7.0-Clients mit Fähigkeitsheader profitieren ebenfalls.
- Die Lobby nennt noch unbestätigte Personen, erklärt das Öffnen desselben Raums auf dem jeweiligen Handy und bietet „Raum neu prüfen“. Eine fehlende Bestätigung wird nicht länger pauschal als alte installierte App ausgegeben.
- Nur eigene explizite Fähigkeiten, keine Änderungen bei gleichen Meldungen oder fehlendem Header. Begrenzte CAS-Wiederholung schützt gleichzeitige Züge, Raumänderungen und entfernte Mitglieder. Keine Spiel-/Push-Ereignisse durch Registrierung.
- Weiterhin 32 Offline-Dateien, Schema 1, bestehende Codes und Spielstände, keine Migration/Abhängigkeiten/Runtime-Secrets. Pflichtdokumentation aktualisiert.
- Prüfung: sechs neue API-Regressionen, 170 Tests insgesamt, Raum-/Kopplungsintegration und TypeScript. Normaler authentifizierter Gastabruf ohne `hello` wurde gegen die echte API-Route geprüft. Managed Browser-Vorschau war nicht erreichbar (Verbindung abgelehnt); keine Browser-Abnahme dieses Übergangs. Physische Android-Geräteprüfung bleibt offen.

## 1.8.1 – 2026-11-03

- Statistikseite aufgeräumt: kompakte Kennzahlen, drei Bereiche „Mit anderen“, „Computer“ und „Solo“, eingeklappte Wertungshilfe. Startseite erhält einen kontrastreichen Statistik-Button mit Diagramm-Icon.
- Computerpartien beeinflussen weder Partien/Siege noch Serien, Bestwerte oder Durchschnitte gegen Menschen. Die Ergebnislisten sind ebenfalls getrennt; vorhandene Daten werden ohne Migration neu ausgewertet.
- Gegnernamen öffnen eine eigene Bilanz: direkte Siege/Remis/Niederlagen, Siegquote, aktuelle/längste Siegesserie, eigene Punkte und die letzten fünf Duelle. Punkte und Joker entscheiden; direkte Remis unterbrechen diese Serie. Namenszuordnung bleibt lokal, mehrdeutige alte Rollen werden nicht geraten.
- Weiterhin Schema 1, 32 Offline-Dateien, keine neuen Abhängigkeiten, Datenbanktabellen oder Runtime-Secrets. Dokumentation gemeinsam aktualisiert.

## 1.8.0 – 2026-11-03

- Internet-Spielräume erhalten optionale Namen (48 Zeichen), beim Erstellen und jederzeit durch den Gastgeber änderbar. Code, gespeicherte Zugänge, Spielstand und offene Auswahl bleiben erhalten; Einladung und Wiederaufnahme zeigen den Namen.
- Lobby nennt Gäste mit fehlender Brett-Unterstützung und erklärt Update/erneutes Öffnen. Nach „Noch einmal spielen“ sind Brettwahl und Besetzung im gleichen Raum wieder verfügbar.
- Gastgeber kann Gäste in der Lobby entfernen; laufende Gruppen und Gastgeber selbst sind geschützt. Alte persönliche Zugänge werden ungültig; erneuter Beitritt per Code bleibt möglich.
- Automatische Updateprüfung bei Internet-Rückkehr, Sichtbarwerden und alle fünf Minuten im Vordergrund. Gut erreichbarer Banner mit „Jetzt aktualisieren“/„Später“, kein ungefragtes Neuladen, keine Update-Pushmeldungen. Fertige Updates/Offline-Dateien bleiben bei Netzfehlern verfügbar.
- Geräteprofil mit Siegen/geteilten Siegen, aktueller/längster Serie, Bestwert, Schnitt und direkter Gegnerbilanz nach Namen. Eigene Gastrolle wird gespeichert; uneindeutige alte Ergebnisse werden nicht geraten. Lokaler Ergebnisverlauf über 100 Spiele hinaus, Backups/importierte IDs ohne doppelte Zählung.
- Neues lokal ausgeliefertes Statistikmodul, 32 Offline-Dateien. Keine SQL-Migration, neuen Runtime-Secrets oder neuen externen Offline-Abhängigkeiten. Bestehende Spielstände/Schema, 32 Offline-Dateien, Direktprotokoll, VAPID-Konfiguration und öffentliche App-Adresse bleiben erhalten.
- Pflichtdokumentation und neuer Internet-Spielraum-Leitfaden gemeinsam versioniert; Releaseprüfung umfasst den neuen Leitfaden.
- Prüfung: 160 Regel-/Anzeige-/PWA-/Statistik-/Notification-Tests, Raum-/Kopplungs-API-Integrationen, TypeScript und Build. Browser-QA: zwei getrennte Clients, vollständige lokale Serverpartie (51 Würfe), persönliche Statistiken, gleiche Raumkennung nach neuer Brettwahl und Entfernen/Wiederbeitreten, Erhalt beider offener Auswahlen beim Umbenennen. Update-Banner zusätzlich mit simuliertem fertigen Worker einschließlich Rückfrage und „Später“. Physische Android-/Hotspot-/Push-Abnahme bleibt offen.

## 1.7.1 – 2026-11-02

- Benachrichtigungsinitialisierung beginnt erst, wenn der Offline-Service-Worker bereit ist.
- Erfolgreicher Start entfernt eine überholte Vorbereitungsmeldung; gleichzeitige und wiederholte Initialisierungen sind gesperrt.
- Regressionstest für Wiederholung nach einem noch nicht fertigen ersten Start; physische Android-Abnahme bleibt offen.

## 1.7.0 – 2026-11-02

- Optionale Benachrichtigungen für den eigenen Zug und das Spielende; standardmäßig aus und nach Aktivierung lautlos.
- Internet-Push über bestehende Spielräume, neue geschützte Geräte-Endpunkte, Web-Push-Verschlüsselung und VAPID.
- Keine Hinweise bei sichtbarer App, keine Join-/Emoji-/Farbmeldungen, höchstens ein Hinweis pro Minute und ein gemeinsamer Benachrichtigungseintrag.
- Persistente Deduplizierung, kurze Gültigkeit, Prüfung gegen den aktuellen Raum, Abschalten und Beispielhinweis.
- Offline-Direktmeldungen nur solange App und Verbindung laufen; keine neue Hintergrund-Verbindungszusage.
- 31 Offline-Dateien; vorhandene Spielstände, Schema 1, Publikum und App-Identität bleiben erhalten.
- Neue D1-Migration 0003 ergänzt ausschließlich Benachrichtigungsgeräte und einen Raumindex.
- README, Deployment-Anleitung, AGENTS.md, Architektur, Abläufe, Benachrichtigungen und Versionierung dokumentiert; Versions-/Dokumentationsprüfung vor jedem Build.
- Validierung: bestehende Spieltests/API-Partien, neue Richtlinien-/Worker-/API-Tests, unabhängige Entschlüsselung und Signaturprüfung. Browser-UI mit simuliertem Ausgabekanal und echtem IndexedDB-Speicher. Physische Android-Push-Abnahme offen.

## Frühere Veröffentlichungen

Die folgenden Einträge dokumentieren den jeweiligen damaligen Prüfstand. Versionsnummern, Dateizahlen und Gerätehinweise darin sind historische Angaben.

## Version 1.1.0 – Korrekturen vom 26.10.2026

- Automatisches vollständiges Einpassen aller 15 Spalten im Querformat, zusätzlich begrenzt durch die verfügbare Bildschirmhöhe
- Zwei-Finger-Zoom im Spielfeld mit verankertem Mittelpunkt, ohne die Seite zu zoomen oder versehentlich Züge anzukreuzen; zugängliche +/−- und Einpassen-Tasten
- Genau eine Übergabe pro Personenwechsel; im lokalen Spiel sind andere Spielfelder während der Partie gesperrt. Anzeigen unterscheiden Würfeln, erste Auswahl, weitere Züge und fertige Züge. In Internet-Spielräumen ist die reine Ansicht anderer Felder weiterhin möglich und ausdrücklich gekennzeichnet.
- `crossorigin="use-credentials"` am Manifest-Link für die private Site: Der Produktionsserver lieferte ohne Anmeldung 403 statt des Manifests. Die notwendige Anmelde-Einstellung war zuvor nicht gesetzt.
- Die Produktion leitet `/play.html` mit 307 auf `/play` um. Der alte Offline-Download verwarf jede Weiterleitung und brach deshalb ab. Manifest und Cache verwenden jetzt direkt `/play`; alte Verknüpfungen und die Manifest-ID bleiben kompatibel.
- Credentialed Cache-Download mit Prüfung aller zwölf Dateien und ausdrücklichem Bereitschafts-Handshake; Fehler werden sichtbar und lassen sich erneut prüfen. Ein gespeicherter Cache wird beim Offline-Start ohne Netzwerk-Registrierung verwendet. Updates laden keine noch unbestätigten Züge automatisch neu.

Prüfung: 31 Regel-, Anzeige-, Zoom- und PWA-Tests, einschließlich 200 Solo-Simulationen; vollständiger API-Spielablauf; Browser mit 390×844 und gedrehter 844×390-Ansicht. Synthetische Zwei-Finger-Touch-Events prüfen Zoom und unterdrückte Fehlklicks. Kein physisches Android-Gerät war angeschlossen; der native Chrome-Installationsdialog wurde nicht fernbedient. Bestehende lokale Speicherschlüssel und Spielstandstruktur wurden beibehalten.

## Version 1.1.1 – Einpassen und Startspalte

„Einpassen“ misst bei jedem Antippen die aktuell sichtbare Fläche neu. Die Höhe basiert auf dem Visual Viewport und der aktuellen Position des Spielfelds; bereits weggescrollte Kopfbereiche werden nicht erneut abgezogen. Im Querformat füllt das Raster die verfügbare Breite. Bei knappem Höhenangebot sind Kästchen etwas breiter als hoch, sodass alle sieben Zeilen sichtbar bleiben. Scrollen und Änderungen der Browserleisten aktualisieren die Einpassung bei 100 % automatisch; manuelles Zoomen bleibt erhalten.

H und der Startpfeil sind getrennte Elemente in einer einzeiligen, mit der Spaltenbreite skalierenden Beschriftung. Browserprüfung bei minimalen 30 % in Hoch- und Querformat: Pfeil vollständig innerhalb von H; die H-Kopfzelle hat dieselbe Höhe wie die übrigen Kopfzellen. Prüfung bei 844×390: Rasterbreite 593 px bei 593 px verfügbarer Breite, alle sieben Zeilen innerhalb der sichtbaren Fläche. Lokale Spielstände bleiben unverändert.

Die Farbpunkte sind in 1.1.1 auch im Querformat wieder sichtbar: pro Farbe werden der Fortschritt und die vergebenen +5/+3 Punkte ausdrücklich angezeigt. Noch mögliche Wertungen erscheinen zurückhaltend als 5/3 P beziehungsweise 3 P; ein vollständiger, aber noch nicht gewerteter Abschluss wird bis zum Ende des gemeinsamen Wurfs als ausstehend markiert. Die Querformat-Kopfzeile nennt zusätzlich die Farbpunktesumme. Die Einpassung berücksichtigt die Höhe dieser kompakten Farbleiste. Browserprüfung mit tatsächlichen Engine-Wertungen bestätigt +5 und +3 in Leiste und Summe, ohne den sichtbaren Bildschirmbereich zu überschreiten. Die Mehrspieler-Endbedingung bei zwei vollständigen Farben bleibt unverändert; Solo endet nach 30 Würfen.

## Version 1.2.0 – Direktspiel, Versionsanzeige und Updates

Die aktuell geladene Version steht auf jeder Ansicht direkt bei „Farbfeld“, auf dem kompakten Querformat-Spielfeld unter dem Partietitel. Bei einer bereitstehenden neuen Version erscheint ein Hinweis mit Versionsnummer und „Aktualisieren“. Einstellungen bieten „Auf Updates prüfen“ und erklären die Aktualisierung ohne Deinstallation. Bei wiederhergestellter Internetverbindung wird auch aus dem Zustand „Offline bereit“ erneut auf Updates geprüft. Ein Update lädt eine laufende Partie oder eine unbestätigte Auswahl weiterhin niemals automatisch neu. Lokale Speicherschlüssel und die Manifest-Identität bleiben unverändert.

Eine installierte PWA benötigt für Updates kurz Internet. Bis Version 1.1.1 heißt der Prüfknopf in den Einstellungen „Offline-Dateien erneut prüfen“. Sobald die neue Version bereitsteht, „Neue Version öffnen“ beziehungsweise „Aktualisieren“ wählen; danach kann wieder offline gespielt werden.

Der neue Direktmodus, die Kopplungswege, Speicherung, Fehlerbehandlung und der genaue Prüfstand sind in docs/offline-multiplayer.md dokumentiert. Die Regelengine und die bisherigen Speicherformate bleiben erhalten. Die Direktpartie wird separat unter farbfeld.direct.v1 gespeichert.

## Version 1.2.1 – Partie abbrechen und öffentlich teilen

Während einer laufenden Partie gibt es oben eine ×-Schaltfläche mit dem Namen „Partie abbrechen“; dieselbe Funktion steht in den Einstellungen. Eine Bestätigung erklärt den Umfang. Solo/Ein-Handy werden aus dem aktiven Speicher entfernt. In verbundenen Direktpartien und Internet-Spielräumen kann jede teilnehmende Person die gemeinsame Partie beenden. Beide beziehungsweise alle Geräte wechseln in den Spielraum mit einem Abbruchhinweis. Keine abgebrochene Partie wird als Ergebnis gewertet. Der Gastgeber kann ohne neue Kopplung eine neue Partie starten.

Bei einer unterbrochenen Direktverbindung kann ausdrücklich nur der Stand dieses Handys verworfen werden; das andere Gerät kann dabei nicht benachrichtigt werden. Ältere Gastgeber-Apps ohne Abbruchunterstützung werden erkannt. Das Direktprotokoll und bestehende Speicherformate bleiben kompatibel; der gemeinsame Abbruch benötigt beim Gastgeber Version 1.2.1 oder neuer.

Prüfung: 55 automatisierte Tests bestanden; bestehende Internet-Raum- und Kopplungs-API-Prüfungen bestehen einschließlich Abbruch durch Mitspieler, Berechtigungen, gespeicherter Fortsetzung und Schutz neuer Partien gegen alte Abbruchaktionen. Die realen Android-/Hotspot-Prüfungen des Direkttransports bleiben wie im Prüfbericht offen.

## Version 1.2.2 – Klare Zughinweise, Teilen und Hotspot-Hilfe

- Dauerhaft sichtbare Rückmeldung unmittelbar bei den Würfeln: fehlender Anschluss an H/bestehende Kreuze, getrennte Felder, falsche Anzahl, fehlende Joker, unmögliche Kombination und nicht ergänzbare Auswahl. Ungültig gewählte Felder erhalten eine rote Umrandung mit Ausrufezeichen; gültige vollständige Züge eine grüne Bestätigung.
- Die Prüfung berücksichtigt die tatsächlich verfügbaren Würfel, gewählte Jokerfarbe/-zahl und bereits gewählte Felder. Ist mit dem gesamten Wurf nichts möglich, wird kostenloses Passen hervorgehoben. Noch überbrückbare Teilauswahlen werden nicht fälschlich als unmöglich bezeichnet. Die vorhandenen Regeln bleiben unverändert.
- Der mobile Würfelbereich reserviert seine tatsächliche Höhe; im Querformat bleibt das gesamte Spielfeld eingepasst. Ein langer Würfelbereich kann unabhängig vom Spielfeld gescrollt werden.
- „Spiel teilen“ steht in der Kopfzeile und im kompakten Querformat beim Spiel. Es verwendet das native Teilen-Menü, falls verfügbar, und sonst die Zwischenablage. Geteilt wird ausschließlich der öffentliche App-Link; die bestehende Raum-Einladung bleibt separat.
- Unter „Offline – zwei Handys“ öffnet „Hotspot einrichten – so geht’s“ eine lokal verfügbare Android-Anleitung. Die PWA aktiviert keinen WLAN-Hotspot und behauptet dies auch nicht. Die Rückkehr erhält den eingegebenen Spielernamen.

Prüfung: 65 automatisierte Tests einschließlich unveränderter Regel-, Direkt-, QR- und PWA-Prüfungen bestehen. Spielraum- und Kopplungs-API-Prüfungen bestehen. Handyansichten 360×800, 390×844 und 844×390, dauerhafte Fehlermeldung, gültiger Tipp, kostenloses Passen, Teilen-Fallback und Hotspot-Anleitung wurden im Browser geprüft. Native Android-Teilen-Dialoge und der Hotspot-Betrieb auf echten Geräten sind hier nicht physisch geprüft.

Android-Primärquellen: https://developer.android.com/develop/connectivity/wifi/localonlyhotspot und https://support.google.com/android/answer/9059108?hl=de

## Version 1.3.0 – Computergegner und persönliche Designs

**Gegen den Computer** ist ein eigener Einstieg auf der Startseite. Mensch und Computer haben je ein Blatt, verwenden dieselben 3 Farb- und 3 Zahlenwürfel und wechseln die aktive Rolle. Der Mensch beginnt. Die bestehende Regelengine prüft alle Computerzüge und vergibt Erstboni erst nach beiden Zügen; die Partie endet nach dem Wurf mit zwei abgeschlossenen Farben. Der regelbasierte Gegner verwendet die vorhandene Zugbewertung für Felder, Sterne, Spalten und Jokerkosten. Er benötigt weder KI-Dienst noch Internet und kennt keine künftigen Würfe. Wenn kein Zug möglich ist, passt er kostenlos.

Der Mensch steuert ausschließlich Blatt 0. Das Computerblatt kann mit eindeutiger Kennzeichnung angesehen werden. Würfeln und Züge des Computers laufen in einzeln gespeicherten Schritten automatisch ab. Zeitgeber prüfen den aktuellen unveränderten Spielstand; auf der Startseite, bei offenen Dialogen und in einer versteckten App werden sie pausiert. Nach Neustart über „Weiterspielen“ geht es ohne Handy-Übergabe mit der gespeicherten Rolle weiter. Abbrechen, Ergebnisliste, Ergebnis teilen, Revanche sowie lokaler Export/Import unterstützen diesen Modus. Die bestehenden Speicherschlüssel und alten Solo-/Ein-Handy-Exporte bleiben lesbar.

Unter **Einstellungen → Dein Design** stehen Standard, Halloween, Weihnachten und Quietschenten zur Verfügung. Farben der Oberfläche, Akzente und kleine saisonale Grafiken wechseln sofort. Die fünf Spielfeldfarben behalten ihre Bedeutung. Die Auswahl gilt nur auf dem eigenen Gerät, wird lokal gespeichert und mit den Einstellungen exportiert. Das Entenmotiv ist eine eigene lokal ausgelieferte SVG; saisonale Symbole verwenden die Geräteschrift. Es gibt keine zusätzlichen Netzaufrufe oder CDN-Abhängigkeiten. Das Design ändert weder Regeln noch den Stand anderer Geräte.

Prüfung: **73 Tests**, darunter 20 vollständige Computerpartien, automatische Rollenwechsel, gültige Restwürfel ab Wurf 4, kostenloses Passen, Farbboni +5/+3, vollständiger Abschluss des letzten Wurfs sowie gespeicherte Zwischenstände. Bestehende Regel-, Direkt-, QR-, Anzeige- und PWA-Prüfungen bestanden; beide API-Integrationen und TypeScript-Prüfung erfolgreich. Browser: menschlichen Zug bestätigen, automatische Computerzüge inklusive eigenem Wurf, fremdes Blatt gesperrt, Neustart/Fortsetzen, Ergebnis und Revanche; vier Designs, Wechsel zurück zum Standard, Speicherung nach Neuladen, 360×800 und 390×844 sowie vollständiges Raster im Querformat 844×390. Der interne HTTP-Preview unterstützt keine Service Worker; der Offline-Cache wird deshalb zusätzlich im bestehenden PWA-Test mit den tatsächlichen Dateien geprüft. Kein physisches Android-Gerät angeschlossen.

## Version 1.3.1 – Wartende Direktpartien abbrechen

Ein gespeicherter Direktzugang kann jetzt auch ohne gestartetes Spiel oder erfolgreiche Verbindung entfernt werden. Die Startseitenkarte zeigt „Abbrechen“. „Direktpartie abbrechen“ steht außerdem in der Direktübersicht, den Einstellungen und sämtlichen Kopplungsdialogen bereit: Anleitung, Vorbereitung, QR-Angebot, QR-Antwort, Scanner, Raumcode-Warteansicht und Verbindungsfehler. Eine Bestätigung erklärt, dass ausschließlich die Direktpartie auf diesem Gerät entfernt wird. „Zurück“ behält sie. Ein anderer, separat gespeicherter lokaler Spielstand bleibt erhalten. Der bestehende gemeinsame Abbruch einer bereits laufenden, verbundenen Partie bleibt erhalten.

Nach Bestätigung werden Scanner und QR-Wechsel angehalten, der Direktzugang entfernt, laufende Signalisierungsanfragen abgebrochen, RTC-Verbindungen geschlossen und alte asynchrone Rückmeldungen durch ihre Vorgangskennung verworfen. ICE-Sammlung lässt sich sofort abbrechen. Ein bereits erzeugter eigener Raumcode wird bei erreichbarem Internet geschlossen; ohne Internet gilt weiterhin seine reguläre maximale Gültigkeit von zehn Minuten. Ein verspätet zurückkommender Code wird nicht angezeigt und ebenfalls zum Schließen vorgemerkt. Eine abgebrochene Code-Abfrage oder Antwort darf keinen neuen Gaststand erzeugen. Ein neuer Kopplungsversuch wird nicht durch alte Fehler oder alte Verbindungsereignisse blockiert.

Prüfung: **83 Tests** bestanden, einschließlich sieben zusätzlicher Session-Abbruchfälle, Abbruch bei laufender ICE-Sammlung, erreichbarer Abbruch in allen Kopplungsansichten sowie verworfener alter Oberflächenaktionen. Der Kameratest deckt nun auch verspätete Berechtigungsfehler nach einem neuen Start ab. Internet-Kopplungs-API-Integration und TypeScript-Prüfung erfolgreich. Browser: Abbruch während Vorbereitung, nach Neustart direkt von der Startseitenkarte, „Zurück“ erhält den Stand, Bestätigung entfernt ihn dauerhaft, andere lokale Partie bleibt erhalten; Dialog auf 390×844 und 360×800 ohne horizontalen Überlauf. Keine physischen Android-Geräte angeschlossen.

## Version 1.3.2 – Computer-Spielfeld im Querformat

Auf niedrigen Querformat-Displays wurden die Felder im Computermodus auf wenige Pixel Höhe gestaucht, weil Titel, Spielerliste und Zugbanner zusammen einen großen Teil der Höhe beanspruchten. Im kompakten Querformat stehen Titel, beide Spielerkarten mit aktuellem Zugstatus, Wurfnummer, Teilen und Abbruch nun in einer gemeinsamen Kopfzeile. Der zusätzliche Zugbanner bleibt für Screenreader verfügbar. Die Farbpunkte unter dem Spielfeld und die Rollen auf den Spielerkarten bleiben sichtbar.

Die Höhenberechnung hat im Computermodus zusätzlich eine Untergrenze: Felder bleiben mindestens zwei Drittel so hoch wie breit und bei ausreichender Spaltenbreite mindestens 20 CSS-Pixel hoch. Falls ein noch kleinerer Viewport das nicht vollständig aufnehmen kann, erlaubt die Seite vertikales Scrollen. Andere Spielmodi behalten ihre bisherige Einpassung. Pinch-Zoom, +/− und „Einpassen“ verwenden dieselbe Schutzgrenze; die gesamte Breite aller 15 Spalten bleibt die Grundlage der Übersicht.

Prüfung: **84 Tests** bestanden. Ein Regressionstest bildet die zuvor gemessene sehr geringe verfügbare Höhe ab und prüft den Stauchungsschutz sowie die unveränderte Einpassung der anderen Modi. Browser: Fehler bei 729×293 nachgestellt (5,39 CSS-Pixel Feldhöhe), korrigierte Feldhöhe 20,86 CSS-Pixel; alle sieben Zeilen und die Farbpunkte enden bei 291 von 293 verfügbaren Pixeln, ohne Seitenscrollen. Weitere Querformat-Prüfungen: 844×390 und 915×350 vollständig sichtbar, Hochformat 390×844 weiterhin quadratische Felder. Gültige Auswahl, Bestätigung, automatischer Computerzug, erster Wurf nach Neustart sowie 120-%-Zoom und Rückkehr zu 100 % geprüft. Kein physisches Android-Gerät angeschlossen.

## Version 1.4.0 – Mehrspieler auf bis zu sechs Handys

Die offizielle Anleitung von Schmidt Spiele nennt 1–6 Personen; Farbfeld begrenzt Gruppen entsprechend auf 2–6. Quelle: https://www.schmidtspiele.de/files/Produkte/4/49327%20-%20Noch%20mal!/49327_Noch_Mal_DE.pdf (abgerufen 28.10.2026).

- **Zusammen → Offline – mehrere Handys**: Gastgeber koppelt jede weitere Person einmal in beide Richtungen per QR oder über einen eigenen kurzlebigen Kopplungscode. **Weitere Person einladen** erweitert die Lobby, bis sechs Plätze belegt sind. Eine unangenommene Einladung kann zurückgenommen werden. Die Gruppe steht ab dem Start fest.
- Zuverlässige/geordnete WebRTC-Verbindungen in Sternform: bis zu fünf getrennte Datenkanäle zum Gastgeber, keine Gast-Gast-Kopplung, keine laufenden Signalisierungsaufrufe. Keine neuen externen Dienste oder Dateien.
- Jeder Gast hat einen festen Spielerplatz und eigenen Zugangsschlüssel. Nachrichten werden nur für den authentifizierten Kanal ausgewertet. Host erzeugt Würfe einmal und verteilt bestätigte Stände an alle. Gleichzeitige passive Züge desselben Wurfs sind erlaubt; individuelle Regelprüfung und persistente Aktionskennungen verhindern Mehrfachzüge. Alte Runden und andere Partien bleiben gesperrt.
- Alle Handys pausieren, sobald ein Gruppenmitglied fehlt. Der Gastgeber koppelt gezielt den bisherigen Namen erneut, die übrigen Kanäle bleiben offen. Nach komplettem Neustart wird jeder Gast einmal neu mit demselben Gastgeber gekoppelt. Alle gespeicherten Blätter bleiben erhalten.
- Protokoll 2 erfordert Version 1.4.0 auf allen Handys. Bestehende Zweier-Speicherstände unter farbfeld.direct.v1/schema 1 einschließlich offener Aktionen werden weiter gelesen. Solo, Computer, Ein-Handy und Internet-Räume bleiben erhalten.
- Eigene unbestätigte Auswahl bleibt bei Bestätigungen anderer Spieler und beim Wiederverbinden erhalten. Lobby zeigt jeden Platz, tatsächliche Verbindung und Gesamtzahl; verbundene Gäste werden bei fehlenden anderen Handys zum Warten aufgefordert.
- Internet-Spielräume separat geprüft: sechs Teilnehmer, siebter abgewiesen, Rolle rotiert über alle sechs.

## Version 1.5.0 – Mehrspieler-Anzeige und verdeckte Partien

- Kompakte Querformat-Kopfzeile für alle Mehrspielerarten; jedes Feld bleibt bei 100 % mindestens 20 px hoch bzw. mindestens zwei Drittel seiner Breite. Alle 15 Spalten bilden weiter die Einpassbreite. Bei außergewöhnlich wenig Platz darf die Seite vertikal scrollen. Pinch-Zoom bleibt proportional. Browser-Reproduktion bei 729×293: 20,84 px Zellhöhe und komplette sieben Zeilen inklusive Farbleiste innerhalb 293 px, ohne äußeren horizontalen Scroll.
- **Σ / Punkteübersicht** öffnet eine seitlich einfahrende Übersicht. Pro Person: Spalten, Farben, Joker, offene Sterne, Gesamtformel sowie aufklappbare Einzelspalten/Farben. Internet-Räume synchronisieren bei geöffnetem Panel weiter; aufgeklappte Details, Scrollposition und unbestätigte Feldauswahl bleiben erhalten.
- Farbabschluss erzeugt genau ein deterministisches Ereignis bei der gemeinsamen Rundenwertung. Toast und sichtbarer Hinweis nennen Person/Farbe/Bonus; im Querformat sitzt der Hinweis beim Würfelbereich und nimmt dem Blatt keinen Platz weg.
- **Verdeckter Punktestand** wird vor dem Start gewählt. Gastgeber schaltet die gemeinsame Raum-/Direktoption; lokale/Computer-Spiele bieten einen Start-Schalter. Während der Partie sind fremde Punktestände und Blätter gesperrt. Am Ende werden alle aufgedeckt.
- Die Internet-API und Direkt-Gastnachrichten projizieren jeden laufenden verdeckten Stand pro Spielerrolle: fremde Blätter, Joker und Punktedetails sind nicht enthalten; fremde Zugdetails und Bonusbeträge werden entfernt. Gemeinsame Würfel, Zugstatus und öffentliche Bonusansprüche bleiben für das Spiel verfügbar. Der direkte Gastgeber ist weiterhin die vertrauenswürdige Instanz mit vollständigem Spielstand. Gemeinsame Zusatzoption erfordert entsprechend aktuelle Clients (1.5.0); offene Spiele mit bisherigen Clients bleiben möglich. Keine nachträgliche Änderung der Spielart in einer laufenden Partie.
- Abgeschlossene Spalten erhalten grünen Kopf und grünes Punktefeld, unabhängig vom Erst-/Späterbonus – auch +0 in H. Vollständige, aber noch nicht gemeinsam gewertete Spalten sind gelb gekennzeichnet. Bestehende Punkteberechnung bleibt erhalten.
- Markierte Felder tragen das lokale Design: Standard ×, Halloween 🎃, Weihnachten 🎄, Quietschente als vorhandenes lokales SVG. Sterne/Farben/Regeln bleiben gleich.
- Verständliche Updatefehler statt roher Browser-Fehlermeldungen; vorhandener passender Offline-Cache bleibt bei einem fehlgeschlagenen Update nutzbar. Einstellungen → **Hilfe beim App-Umzug** und /play?umzug=1 erklären den nötigen einmaligen Wechsel von der weitergeleiteten alten Adresse zu https://farbfeld-andrew.endruuu.chatgpt.site/play. Eine bereits blockierte 1.3.2-Installation kann diesen neuen Code nicht automatisch erhalten. Erst dort lokale Solo-/Computer-/Ein-Handy-Daten exportieren, dann neue Adresse installieren und importieren. Alte Direkt-/Raumzugänge sind im bisherigen Export nicht enthalten und werden nicht automatisch übertragen. Cache/Spielstände werden nicht automatisch gelöscht.

## Version 1.5.1 – Konturen und Offline-Prüfung

- Schwarze dünne Kontur für alle Spielfeldmarkierungen; aufgehellte Zellhintergründe statt ausgeblendeter Symbole.
- Frischer Direkteinstieg rendert auch vor dem Erzeugen des ersten Spielstands korrekt. Der bisherige Zugriff auf hiddenScores des Nullzustands brach die QR-Vorbereitung ab; im Browser reproduziert und nach Korrektur erneut geprüft.
- QR-SVG mit intrinsischen Maßen; Fehlerdialog statt leerem Bild; defekte optionale Komprimierung fällt auf unkomprimierte Daten zurück. QR-Fehler verwerfen keine fertigen RTC-Angebote/Antworten: Code- und manuelle Datenalternative bleiben verfügbar.
- Automatische Angebot-/Code-Vorbereitung mit einem Einstiegsknopf. Bestehender Internet-Spielraum bleibt separat und benötigt weiter Internet.
- Lokaler Gerätecheck ohne Kamera-/HTTP-Zugriff prüft Cache, QR-Bildpixel-Codec, Browserfunktionen/Berechtigungen und eine temporäre ICE-Sammlung. Kopierbares Ergebnis enthält keine IP-Adressen/SDP/Zugangsschlüssel. Der Check behauptet keine Verbindung zu einem zweiten Handy.
- 25 Dateien atomar im Offline-Cache. App-Navigation bevorzugt die vollständig gecachte Version; bei scheinbar aktivem WLAN ohne Internet startet die Oberfläche ohne Netz-Wartezeit. Vorhandener Cache wird vor einer langsamen Updateanfrage bestätigt. Bestätigte Züge werden nicht automatisch neu geladen, Speicherformate bleiben erhalten.

## Version 1.5.2 – Auch eigene Punkte verdecken

Bei einer laufenden verdeckten Partie zeigt kein Spieler mehr einen Gesamtpunktestand oder eine Punkteaufschlüsselung, auch nicht den eigenen. Das betrifft Spielerchips, Punktekarte, Querformat-Kurzstand, seitliche Punkteübersicht und die lokale Fortsetzen-Karte einschließlich Computer-Modus. Eigene Farbpunkte werden in Fortschritt und Abschlussmeldungen bis zum Ende ebenfalls nicht beziffert; Spaltenabschlüsse bleiben grün. Das eigene Blatt, Farbfortschritt und die für Züge benötigten Joker bleiben verfügbar. Am Spielende werden alle Punkte und Aufschlüsselungen wie bisher aufgedeckt. Auch bestehende verdeckte Spielstände verwenden diese Anzeige nach dem Update; Datenformat und Wertung bleiben erhalten.

## Version 1.6.0 – Querformat, geheime Reaktionen und Spielbretter

- Im knappen Querformat stehen Farbe und Zahl nebeneinander. Nur der Auswahlbereich scrollt bei sehr wenig Höhe; Passen, Bestätigen und der aktuelle kurze Hinweis bleiben sichtbar. Das Info-Symbol öffnet die vollständige Anleitung. Joker-Auswahl und Farbboni umbrechen kontrolliert, `+3 P` bleibt zusammen. Die Ergebnisansicht ist für niedrige Displays kompakter. Hochformat behält seine feste Zugleiste und erhält einen kompakten Brettwähler.
- Zehn aufeinanderfolgende Taps auf eine Versionsnummer schalten **☺ / Emoji senden** auf diesem Gerät dauerhaft frei. Eine andere Aktion oder mehr als 1,8 Sekunden zwischen Taps unterbricht die Serie. Zur Auswahl stehen ausschließlich **😘, 💩, 😂**. Bei mehr als zwei Personen kann man eine Person oder alle anderen wählen. Empfänger benötigen keine eigene Freischaltung, aber Version 1.6.0. Animationen dauern etwa zwei Sekunden, höchstens drei sind gleichzeitig sichtbar; reduzierte Bewegung wird berücksichtigt.
- Internet-Reaktionen laufen authentifiziert in einer getrennten D1-Tabelle mit Empfängerprüfung, Duplikatkontrolle und mindestens 1,2 Sekunden Abstand. Sie werden höchstens zwölf Sekunden ausgeliefert; alte Einträge werden bei einer weiteren Reaktion bereinigt. Die Zugversion und der verbindliche Spielstand ändern sich nicht. Im Direktmodus verteilt der Gastgeber die Reaktionen unmittelbar über die bestehenden Datenkanäle; kein HTTP und keine neue Kopplung sind nötig. Reaktionen werden nicht als ausstehende Züge oder in Direkt-Spielständen gespeichert.
- **Classic** bleibt exakt das bisherige Originalblatt. **Flusslauf** und **Mosaik** besitzen jeweils 105 Felder, 21 Felder und drei Sterne pro Farbe, einen Stern pro Spalte und zusammenhängende Farbgruppen der Größen 1–6 pro Farbe. Alle fünf Farben sind in H vertreten. Die Varianten ändern Farb- und Sternpositionen, nicht Würfel, Wertung oder Spielende; sie sind keine offiziellen Zusatzblätter. Gleiche Verteilungsregeln sind kein Nachweis identischer strategischer Schwierigkeit.
- Brettauswahl gilt für Solo, Computer, Ein-Handy-, Internet- und Direktpartien. Farberkennung, Vorschläge/Computerzüge, Sterne, Boni und Endwertung verwenden dasselbe gewählte Blatt. Das Brett steht während der Partie fest, wird im Spielkopf/Ergebnisverlauf angezeigt und bleibt im bisherigen Speicher-/Exportformat als optionales `boardId` erhalten. Alte Spielstände ohne Kennung bleiben Classic. Mehrspieler-Varianten benötigen 1.6.0 auf allen Geräten; ältere Clients erhalten eine Updatehilfe. Verdeckte Spiele verbergen weiterhin auch die eigenen Punkte bis zum Ende.
- Append-only D1-Migration `0002_fantastic_hardball.sql` ergänzt ausschließlich `room_reactions` und zwei Indizes. Vorhandene Räume und Speicherschlüssel bleiben erhalten. Die Offline-Liste enthält jetzt 27 lokal ausgelieferte Dateien.

Keine echten Android-Handys verfügbar; die physische QR-/Hotspot-Geräteabnahme bleibt offen.
