# Offline-Testprotokoll für zwei Handys

<!-- farbfeld-version: 1.34.6 -->

## Animationsvorschau

Am PC öffnet der direkte Online-Einstieg die aktuelle Vorschau auch bei einem älteren Offline-Cache der installierten App. [PC-Diagnose öffnen](https://farbfeld-andrew.endruuu.chatgpt.site/diagnose)

**Einstellungen → Hilfe & Diagnose → Animationen testen** öffnen und die gewünschte Szene wählen. **Spielansicht öffnen** startet die vollständige Beispielpartie. Wähle die gewünschte Scrollposition und tippe **Abspielen**. Die Spielfläche zeigt die üblichen Scrollwechsel, Karten, Einblendungen und Toasts. **Ausschnitt abspielen** zeigt die elf Effekte auch auf dem kompakteren Beispielbrett.

- **Luftangriff** zeigt den Freigabeimpuls, einen Treffer und ein leeres Ziel.
- **Versteckte Minen** zeigen die Bodenexplosion einer Mine und zwei gleichzeitige Explosionen.
- **Schiffsboni** zeigen einen Treffer, einen Fehlschuss und eine Versenkung je Ausrichtung.
- **Farben neu mischen** und **Würfelwurf** zeigen die Bewegung auf dem Beispielbrett bzw. an den Würfeln.

In der Spielansicht kommen eine verdeckte Luftangriffspartie, die eigene Mine beim Gegner und die Versenkung des letzten Schiffs dazu. Beim Schatz gibt es Heiß, Warm, Kalt, Fund und Schatzkette. Farbabschluss, Entdeckermodus, Auftrag, Spielende und Emoji-Reaktion lassen sich dort ebenfalls ansehen.

Die Vorschau verwendet die Einstellungen für Design, Farbmuster und reduzierte Bewegung. Sie erzeugt keine Spielzüge und greift auf keine echten Partien zu.

**Ablauf prüfen** steht am PC rechts neben dem Brett. Nach der Wiedergabe erscheinen dort Ereignisse mit Zeiten, sichtbaren Bereichen und Scrollwegen. Die Anzeigezeiten beruhen auf Browser-Stichproben für Lage, Überdeckung und Kartenstatus. Ein Klick auf eine Zeile zeigt links das Standbild und markiert die in diesem Ausschnitt sichtbaren Ziele, Karten oder Effekte. **Zur Spielansicht** zeigt wieder das interaktive Brett. **Bis hier abspielen** und **Feedback kopieren** stehen am geöffneten Eintrag.

## Variantenfreigabe 1.21.0

Die neuen Flottenaktionen und Projektionen ändern weder opt-in Aufzeichnung noch Export-Allowlist. Nicht erlaubte Varianten-/Flottenpayloads werden nicht exportiert; keine Schiffspositionen, Farbpläne, Namen, Werte oder Credentials in Diagnose. Dokumentiere, welche Prüfungen mit Beispieldaten, im Browser oder auf echten Geräten stattfanden.

## Kurzer Testlauf

1. Beide PWAs aktualisieren und **Offline bereit** abwarten. Eine App-Ansicht pro Handy verwenden. Modelle, Betriebssystem- und Browserversionen gesondert notieren; die automatische Browserangabe ist nur eine grobe Erkennung, keine vollständige Geräteauskunft.
2. **Einstellungen → Hilfe & Diagnose → Offline-Testprotokoll** öffnen. Derselbe Zugang steht in den Offline-Kopplungsdialogen, auch bei einem Fehler. Auf einem Handy **A**, auf dem anderen **B** wählen, auf beiden dieselbe **Testnummer** und dieselbe Netzbeschreibung einstellen. „Hotspot von A“ bezeichnet den Netzgeber, nicht automatisch den Spielgastgeber.
3. Auf beiden **Aufzeichnung starten**. Zur Kopplung zurückkehren, A erstellt die Partie, B scannt das Angebot und A die Antwort. Beide Apps offen lassen. Genauen letzten erfolgreichen Schritt und Fehlermeldung notieren.
4. Bei Erfolg Classic mit offenen Punkten starten und drei Runden spielen. Würfel, Runde, aktive Person, bestätigte Züge und Punkte vergleichen.
5. Bei Erfolg im normalen WLAN mit einem Hotspot ohne mobile Daten wiederholen. Wenn es scheitert, zunächst bei gleichem Hotspot nur die Spielgastgeberrolle tauschen. Netzgeber und Spielgastgeber sind getrennte Variablen. Wiederverbindung/kurzer Hintergrundaufenthalt erst danach separat prüfen.
6. Nach Erfolg oder Fehler auf jedem Handy **Aufzeichnung stoppen** und **Bericht als JSON exportieren** wählen. Beide Dateien zusammen mit der Testbeschreibung teilen. Der alternative Knopf **Bericht kopieren** kopiert denselben JSON-Inhalt; bei fehlendem Clipboard-Zugriff erscheint ein manuell kopierbares Textfeld. Aktuelle Verbindungsstatistiken werden beim Export nach Möglichkeit zusätzlich gelesen; bereits geschlossene Kanäle können keine solchen Werte mehr liefern.

Ein leerer Browser-Berechtigungsstatus oder eine nicht unterstützte Statistik allein ist kein Verbindungsfehler. Ein erfolgreicher Einzelgerätetest bestätigt keine Verbindung zwischen beiden Handys. Den tatsächlichen Kanalzustand und Verlauf prüfen; ein Internet-/onLine-Hinweis ersetzt dies nicht.

## Inhalt und Grenzen

Die Aufzeichnung ist standardmäßig aus und ausschließlich lokal unter `farbfeld.direct.diagnostics.v1`, getrennt von Spielständen und Backups. Sie hält höchstens 300 Ereignisse und läuft höchstens 30 Minuten. Ältere Ereignisse werden mit einem Zähler begrenzt. Das Ende wird beim nächsten Ereignis/Zugriff erkannt, ohne zusätzlichen Hintergrundtimer. Der Bericht bleibt nach Stoppen oder Neuladen verfügbar und wird spätestens beim nächsten Zugriff mehr als 24 Stunden nach Teststart gelöscht. „Neuen Test starten“ ersetzt nur das alte Protokoll. „Nur Protokoll löschen“ lässt Spiele, Präferenzen, Raumzugänge und Direktzugänge unverändert.

Ereignisse enthalten feste Kategorien für QR-Fortschritt, Angebot/Antwort, RTC-/ICE-/Datenkanalzustände, Authentifizierungs-/Spielabgleich, Nachrichtenart, angeforderte Aktion, Spielrevision/Runde, Pause/Wiederherstellung und Sichtbarkeit. Das Empfangen einer Nachricht bedeutet noch nicht, dass die Aktion akzeptiert wurde; bestätigte Revisionen und Bereitschaft stehen separat im Verlauf. Die Protokollierung verändert keine Regeln, Würfel, Spielaktionen, Verbindungskonfiguration oder Protokollversion.

Alle exportierten Daten werden über eine feste Positivliste projiziert. Keine Namen, Punkte, Kreuze/Spielblätter, Spiel-/Raum-/Sitzungskennungen, Zugangsschlüssel, SDP, QR-Inhalte, ICE-Passwörter, IP-Adressen, Ports, mDNS-Namen, SSIDs, Roh-Nachrichten, freien Notizen oder rohen Fehlertexte. Lokale Kandidaten erscheinen nur als Anzahl/UDP-Anzahl und mDNS-Boolean. Optional verfügbare Verbindungsstatistiken enthalten ausgewählte Zustände, Kandidatentyp/Protokoll, Übertragungszähler und Laufzeit. Sie werden nur bei ausdrücklichem Export mit kurzer Frist gelesen, nicht periodisch gesammelt. Es gibt keinen automatischen Upload, Push oder zusätzlichen Netzwerk-Poller.

Fehler beim Diagnose-Speichern oder beim Statistiklesen dürfen eine Partie nicht pausieren. Bei blockiertem/vollen Speicher bleibt das aktuelle Protokoll im Arbeitsspeicher exportierbar; nach App-Schließen kann es fehlen. Ein entsprechender Hinweis erscheint im Dialog. Aufzeichnung und Export bleiben freiwillig.

## Exportformat

Format `farbfeld-offline-diagnostics`, Schema 1. Felder: `appVersion`, gemeinsamer Exportzeitpunkt (`exportedAt` in UTC und menschenlesbar `exportedAtVienna`), grobe Browser-/Plattformangabe, PWA-/HTTPS-Status, `storageAvailable`, `capture` mit A/B/Testnummer/Netz/Start/Ende/begrenzten Ereignissen, aktuelle bereinigte `session`-Metadaten und `connections`.

Dateiname: `YYYYMMDD_Farbfeld_OfflineDiagnose_A_Test1.json` bzw. B. Das Präfix stammt aus dem lokalen Kalenderdatum derselben Date-Instanz wie `exportedAt`. A/B und Testnummer werden vom Nutzer ausgewählt; sie sind keine Personen- oder Geräteidentität. Zwei Berichte werden anhand dieser Angaben, Zeitpunkten und Revisionen verglichen. Geräteuhren können voneinander abweichen; deshalb zusätzlich Ereignisfolge und Revisionen beachten.

## Prüfung

Regressionen decken Opt-in, Eingabegrenzen, Positivlisten auch nach manipuliertem lokalen Diagnoseinhalt, Geheimnis-/Adressausschluss, Zeit-/Größenbegrenzung, Stoppen/Löschen/Neuladen, Speicherfehler, Statistikfehler/-timeout, verspäteten Export nach neuem Test und Unveränderlichkeit des Spielstands ab. Zwei simulierte Session-Clients prüfen QR-Kopplung, Revisionen und Wiederherstellung ohne Signalisierungs-HTTP. Der reale `DirectConnection`-Adapter wird mit einer instrumentierten RTC-Schnittstelle geprüft. Gerenderte Browserprüfung und physische Tests mit zwei Android-Handys sind zusätzliche, getrennt zu dokumentierende Nachweise.
