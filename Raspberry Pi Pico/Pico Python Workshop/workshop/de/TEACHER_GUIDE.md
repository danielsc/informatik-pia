# Leitfaden für Lehrkräfte

## Ziel des Kurses

Dieser Workshop verdichtet ausgewählte Inhalte eines halbjährigen TEALS-Kurses
auf fünf Projekttage. Nachhaltiges Verständnis ist wichtiger als die
Behandlung aller Themen. EarSketch wird ausgelassen; Physical Computing bildet
den kreativen Kontext. Objektorientierte Programmierung ist eine optionale
Erweiterung und kein Kernziel.

Jede Aktivität folgt diesem Rhythmus:

1. **Vorhersagen**, was Schaltung oder Code tun werden.
2. **Aufbauen**, während die USB-Stromversorgung getrennt ist.
3. **Ausführen** des kleinstmöglichen Tests.
4. **Erklären** der Kette aus Eingabe, Verarbeitung und Ausgabe.
5. **Verändern** einer Sache und erneutes Vorhersagen.
6. **Herausfordern**, Konzepte zu verbinden, ohne eine vollständige Lösung zu
   kopieren.

Verwenden Sie die
[Reveal.js-Folien für Lehrkräfte](../../slides/README.md) für die explizite
Vermittlung und angeleitete Übung. Die tägliche Markdown-Lektion bleibt das
Arbeitsblatt der Lernenden mit Schaltbildern, Code-Links und Baukriterien.

## Vor Beginn der Woche

**NEOPS8: Hardwarefreigabe steht noch aus.** Der Kursplan setzt wie vereinbart
voraus, dass die vorhandenen Streifen mit **VBUS / 5 V**, gemeinsamem GND
und **GP16 direkt an DIN** zuverlässig arbeiten. Das wurde hier nicht an
Hardware bestätigt. Der beworbene Versorgungsbereich ist 4–7 V; ein
3,3-V-Datensignal bei 5-V-Versorgung ist nicht für jede WS2812-Variante
garantiert. Prüfen Sie vor dem Unterricht jedes Exemplar mit Farbtest,
Lauflicht, längerer Laufzeit und mehrmaligem USB-Neustart bei niedriger Helligkeit.
Der Drehknopf bleibt an 3,3 V; nur die Strip-Versorgung liegt auf der 5-V-Schiene.
Schlägt der Test fehl, ist als nächster Versuch ein Serienwiderstand
von 330–470 Ω nahe DIN vorgesehen. Er dämpft Signalstörungen, hebt aber den
Logikpegel nicht an. Er ist **nicht** Bestandteil dieses Plans; bei weiter
unzuverlässigem Betrieb nicht an Lernende ausgeben, sondern die Datenanpassung
gesondert klären. Die 5-V-Prüfung durch die Lehrkraft beginnt jetzt an Tag 3.

- Installieren Sie die aktuelle Version von Thonny und die
  MicroPython-Firmware auf jedem Pico.
- Führen Sie `code/day-1/day1_01_hello_pico_de.py` an jedem Arbeitsplatz aus.
- Gleichen Sie jedes Kit mit den Bauteillisten der Tageslektionen ab.
- Identifizieren Sie den gelieferten Piezo: Reichelt 428982, 80 dB bei
  5.000 Hz / 5 Vpp, Ø13,8 mm. Der BC337-25 (M04-150) wird mit flacher Seite
  nach vorn, Beinen nach unten als C–B–E gezeigt. Datenblatt und tatsächliche
  Markierung abgleichen; die frühere S8050-Ausrichtung nicht übernehmen.
- Prüfen Sie den aktualisierten Musteraufbau samt Hörtest vor dem Unterricht:
  1 kΩ an der Basis und ein zusätzlicher 1 kΩ parallel zum Piezo.
  Der Bauteiltest verwendet 80-ms-Töne bei 50 % Tastgrad und kann laut sein.
- Prüfen Sie `220 Ω`, `1 kΩ`, `2 kΩ` und `10 kΩ`; nicht jedes Kit enthält
  2 kΩ. Bereiten Sie gegebenenfalls die dokumentierte Alternative aus zwei
  1-kΩ-Widerständen in Reihe vor. Pro Kit werden regulär drei 1-kΩ-Widerstände
  benötigt, bei dieser Teileralternative fünf.
- Packen Sie zehn Stecker-Buchse-Kabel pro Kit (sieben genutzt, drei Reserve).
  Prüfen Sie verlötete Modul-Header vor dem Anschluss von RGB und HC-SR04
  außerhalb des Breadboards.
- Drucken Sie eine Darstellung der physischen Pico-Pinbelegung aus oder zeigen
  Sie sie an.
- Bauen und testen Sie einen vollständigen Parkassistenten.
- Prüfen Sie, ob das 8-RGB-Modul mit MicroPythons integriertem `neopixel`-Modul
  funktioniert.
- Markieren Sie mit Kreppband 15 cm, 30 cm, 60 cm und 100 cm auf den Tischen.
- Entscheiden Sie, ob die Lernenden 5-V-Schaltungen selbst anschließen dürfen.
  Eine Prüfung durch die Lehrkraft vor dem Anschließen von USB wird an Tag 3, 4
  und 5 dringend empfohlen.

## Vorgeschlagener Tagesablauf

| Zeit | Aktivität |
|---|---|
| 09:00-09:25 | Einstieg, Demonstration, Wiederholungsfragen |
| 09:25-10:20 | angeleitete Konzepteinführung und erster Aufbau |
| 10:20-10:35 | Pause |
| 10:35-11:35 | Untersuchung und Codeänderungen |
| 11:35-12:15 | kurze Lerneinheit und Debugging-Sprechstunde |
| 12:15-13:00 | Mittagspause |
| 13:00-14:30 | tägliche Bau-Challenge |
| 14:30-15:00 | Präsentationen, Codelesen, Reflexion, Kits zurücksetzen |

Halten Sie Erklärungen kurz. Ein sichtbarer Fehler mit anschließendem
systematischem Debugging ist oft wertvoller als ein makelloser Vortrag.

## Zuordnung zum Curriculum

| Workshop | Ungefähre TEALS-Zuordnung | Bewusster Schwerpunkt |
|---|---|---|
| Tag 1 | Unit 1: Introduction to Python | Interpreter, Skripte, Strings, Zahlen, Variablen, Kommentare, Fehler, Aufräumen |
| Tag 2 | Unit 2: Data Types and Conditionals | Typumwandlung, boolesche Werte, Vergleiche, Bedingungen, Listen, `while` |
| Tag 3 | Units 3 and 4: Functions; Nested Loops and Lists | RGB-Tupel, Imports, Abstraktion, Parameter, Rückgabewerte, `for`, `range`, Indizes |
| Tag 4 | Unit 6 und Vorbereitung auf Unit 8 | `None` für fehlende Messungen, Dictionaries als Konfiguration, Zerlegung, Anforderungen, Testen |
| Tag 5 | Unit 8: Final Project | Integration, Umfang, schrittweise Umsetzung, Testnachweise |

## Lernvoraussetzungen

Der TEALS-Ausgangskurs verwendet mehrere Unterrichtsstunden auf jede Unit.
Dieser fünftägige Workshop verdichtet diese Abfolge. Deshalb benötigt jeder Tag
einen kurzen, ausdrücklichen Zyklus aus Vermitteln, Üben und Anwenden. Behandeln
Sie Syntax, die nur in bereitgestellten Hilfsstrukturen vorkommt, nicht als
bereits gelernt.

| Bevor die Lernenden Folgendes einsetzen sollen ... | Zuerst vermitteln und üben |
|---|---|
| Variablen im Signal von Tag 1 | Strings, Integer, Floats, Zuweisung und das Ändern eines Werts |
| erstes `try`/`finally`-Programm | Aufgabe in `try`; Aufräumen in `finally` nach Ende, Fehler oder Ctrl+C |
| erster Breadboard-Aufbau | Fünferstreifen, Mittelkanal, versorgte und eventuell geteilte Schienen |
| Bedingungen in der Challenge von Tag 2 | boolesche Ausdrücke, anschließend `if`/`elif`/`else` |
| Listen im Reaktionsspiel | Erstellen, Index 0, `append`, `len` und `min` |
| `while` im Reaktionsspiel | eine sichtbare Bedingung, die sich von wahr zu falsch ändert |
| selbst definierte Funktionen an Tag 3 | Aufrufe, Argumente, Parameter und `return` |
| RGB-Farbwerte an Tag 3 | Tupel als geordnete Gruppe einführen: Rot, Grün, Blau |
| `for` und `range` an Tag 3 | 0-7 ausgeben, bevor diese Indizes für Pixel verwendet werden |
| verschachtelte Schleifen in Animationen | ein kleines Zwei-mal-zwei-Beispiel auf Papier nachvollziehen |
| Dictionaries an Tag 4 | ein flaches Dictionary erstellen, darauf zugreifen und es aktualisieren |
| fehlende Abstandsmessungen an Tag 4 | `None` als keine brauchbare Messung einführen, nicht als null |
| integrierte Logik an Tag 5 | für jede Hardware-Schicht erneut einen bekannten funktionierenden Test ausführen |

Die TEALS-Abfolge behandelt in Unit 1 die Grundlagen, in Unit 2 boolesche
Werte/Bedingungen/Listen/`while`, in Unit 3 Funktionen, in Unit 4 `for` und
verschachtelte Schleifen, in Unit 6 Dictionaries und in Unit 8 die
Projektplanung. Dieser Workshop bewahrt diese Abhängigkeiten, obwohl mehrere
Units auf einen Workshoptag fallen.

`try`/`finally`, Hardware-Konstruktoren und Details der
Timing-Bibliothek sind bereitgestellte Sicherheitshilfen. Führen Sie
`try`/`finally` an Tag 1 ausdrücklich vor dem ersten Einsatz ein;
eine `try`/`except`-Lektion ist nicht nötig. Erklären Sie ihre
Wirkung, prüfen Sie aber nicht, ob die Lernenden sie selbst reproduzieren
können.

An Tag 1 bleiben wiederholte Blinkblöcke bewusst sichtbar. Wenn an Tag 3
Funktionen und Schleifen eingeführt werden, sollte auf diesen Code
zurückverwiesen werden: Die Lernenden sehen zuerst das Problem und lernen dann
die Abstraktion, die es löst.

## Formative Bewertung

Stellen Sie beim Herumgehen diese Fragen:

- Was ist die Eingabe? Was ist die Ausgabe?
- Welche Zeile verändert die physische Welt?
- Welchen Typ hat dieser Wert?
- Bei welchen Werten ist diese Bedingung wahr?
- Warum wird hier eine Schleife benötigt?
- Was erhält diese Funktion und was gibt sie zurück?
- Ist dies ein Code-, Verkabelungs- oder Messproblem?
- Welcher kleinste Test könnte diese Möglichkeiten unterscheiden?

### Abschlusstickets und Tagespasswörter

Planen Sie etwa zehn Minuten für den Multiple-Choice-Test mit fünf Fragen ein,
den die letzte Unterrichtsfolie jedes Tages verlinkt. Jede Person beantwortet
alle fünf Fragen und kann die Auswahl vor der Abgabe des gesamten Versuchs
ändern. Während des Tests gibt es keine Rückmeldung zu einzelnen Antworten.
Ein nicht bestandener Versuch zeigt nach der Abgabe die Punktzahl und Links
zu Themen zum Nachlesen, nicht die richtigen Antworten oder welche Auswahl
richtig war. Die passenden Folien öffnen in einem neuen Tab mit allen
Einblendungen sichtbar; die Ergebnisseite
bleibt verfügbar.

Jeder neue Versuch ist ein leerer Test mit fünf Fragen. Zu jedem Thema gibt es
zwei gleichwertige Varianten; aufeinanderfolgende Versuche wechseln die
Varianten und mischen die Antwortreihenfolge. Richtige Antworten werden nicht
übernommen. Lassen Sie erklären, was beim Nachlesen klarer wurde. Es gibt
weder Zeitlimit noch eine begrenzte Zahl von Versuchen oder einen Lehrkraft-Code
für neue Versuche. Das Tagespasswort erscheint erst nach fünf richtigen
Antworten in einem Versuch.

| Test | Geprüfte Konzepte | Ausgegebener Code |
|---|---|---|
| Tag 1 | Variablen, Kommentare, LED-Schutz, Pico-Interpreter | `COMET` öffnet Tag 2 |
| Tag 2 | Vergleiche, Tastereingabe, Grenzwerte, Listen, `while` | `BUTTON` öffnet Tag 3 |
| Tag 3 | Parameter, Rückgabewerte, RGB, Indizes, verschachtelte Schleifen | `PIXEL` öffnet Tag 4 |
| Tag 4 | `None`, Echo-Spannungsteiler, Dictionaries, Alarmzustände | `ECHO` öffnet Tag 5 |
| Tag 5 | Anforderungen, einzelne Tests, Grenzwerte, ungültige Eingaben, Aufräumen | `MAKER` ist der Abschlusscode |

Die Lernenden notieren den Code. Tag 1 ist offen; die Präsentationen für
Tag 2–5 verlangen auch bei direkten Links die manuelle Passworteingabe.
Ein bestandener Test schaltet keine weitere Präsentation automatisch frei.
Für die Lehrkraft-Präsentation geben Sie den passenden Code aus der Tabelle
ein. In beiden Sprachen gelten dieselben Codes; Groß-/Kleinschreibung und
Leerzeichen am Anfang und Ende spielen keine Rolle. Der Browser merkt sich
eine richtige Eingabe pro Tag während der aktuellen Tab-Sitzung. Eine neue
Browser-Sitzung fragt erneut; das Neuladen eines Tests startet einen neuen,
zufällig zusammengestellten Versuch. Die Folien-Tabs derselben Website
übernehmen eine vorhandene Tagesfreigabe aus dem Test-Tab. Wird der Test direkt
ohne vorherige Tagesfreigabe geöffnet, verlangt die Präsentation zum Nachlesen
weiterhin das Passwort des Vortags.

Nur die Präsentationen sind gesperrt. Arbeitsblätter, Programme und
Schaltbilder bleiben offen. Dies ist bewusst eine einfache Lernhürde, kein
Zugriffsschutz und kein individueller Leistungsnachweis: Im statischen
Quelltext stehen Codes und Antworten, und die Lernenden können sie teilen.
Es werden keine Konten angelegt und keine Ergebnisse gesammelt. Prüfen Sie
Verständnis durch Beobachtung und Erklärungen. Behalten Sie nach dem Test von
Tag 5 eine mündliche Reflexion bei; anschließend Ausgänge stoppen, USB trennen
und Bauteile zählen.

## Kontrollpunkte der Tagesprojekte

### Tag 1: Geheime Signalmaschine

Minimum: eine benannte Nachricht, mindestens zwei Zeitvariablen und ein
erkennbares Muster auf der geprüften externen LED. Gute Arbeiten ergänzen
Kommentare, die die Absicht erklären. Nutzen Sie
[`slides/day-1.html`](../../slides/de/day-1.html) etwa 30 Minuten für gemeinsame
Grundlagen und kurze Thonny-Versuche; planen Sie zusätzliche Zeit für den
ersten angeleiteten Breadboard-Aufbau ein. In Teil 3 (Folie 20) bleibt die
Klasse zusammen: Platzierung und jedes Kabel vormachen, nach jedem Schritt
warten, die stromlosen Schaltungen prüfen und dann den LED-Test anleiten.
Beheben Sie Probleme gemeinsam, bis die externe LED bei jedem Team funktioniert.
Teil 4 (Folie 27) beendet die gemeinsame Phase ausdrücklich und startet die
selbstständigen Signalprojekte zu zweit. Danach keine weitere gemeinsame
Einführung voraussetzen. Die Notizen enthalten Fragen,
Demonstrationen, erwartete Antworten und Sicherheitshinweise.

Behalten Sie die Picos während der ersten Python-Übungen bei sich. Nutzen Sie
Thonnys **Lokales Python 3** (eingebautes Python) für Shell, Typen, Ausdrücke,
Fehler, gespeicherte Skripte und das Verfolgen des reinen Text-Countdowns.
Teilen Sie die Platinen erst bei „Was ist der Raspberry Pi Pico?“ aus.
Stellen Sie die Platine ohne USB vor, verbinden Sie danach USB und wechseln Sie
zu **MicroPython (Raspberry Pi Pico)** mit **automatischer Port-Erkennung**.
Leiten Sie den ersten Pico-Durchlauf ausdrücklich an: `day1_01_hello_pico_de.py` nach
Downloads herunterladen, links in der Dateiansicht des Computers öffnen,
MicroPython prüfen und den grünen Play-Button anklicken.
Das vorgegebene Aufräumen mit `try`/`finally` vor diesem ersten Durchlauf kurz
erklären. Zuerst Text und Licht beobachten; danach `Pin` und `led.on()`/`led.off()`
besprechen. Das vorgegebene Aufräumen beim Bearbeiten des Programms beibehalten.
`machine.Pin`-Beispiele dürfen nicht mit lokalem Python ausgeführt werden.

### Tag 2: Reaktionszeit-Challenge

Minimum: Die Lernenden verstehen die vorgegebene Zufallswartezeit und Messung
einer Runde, klassifizieren den Tastendruck mit `if`/`else`, wiederholen dies mit `while`
über drei Runden, hängen jeden Wert an und melden den schnellsten. Gute Arbeiten
ergänzen `elif` oder einen Durchschnitt. Nach der zufälligen Wartezeit einmal
vor dem Licht prüfen: Ein gehaltener Taster ist ein Fehlstart und zählt nicht.
Ein während der Wartezeit bereits losgelassener Druck wird in der Grundversion
nicht erkannt. Verlangen Sie
nicht, dass die Lernenden die bereitgestellte Hardware-Einrichtung oder die
Aufräumhülle selbst reproduzieren.

Prüfen Sie vor der Freigabe der Starterdatei, ob die Lernenden
`while len(scores) < ROUNDS` und beide Warteschleifen für den Tasterzustand
erklären können. Keine davon ist endlos: Die Punkteschleife endet bei drei
Einträgen, und jede Tasterschleife endet, wenn sich die Eingabe ändert.
`randint`, `ticks_ms` und `ticks_diff` sind bereitgestellte APIs, keine
Implementierungsziele.

Präsentieren Sie den Einstieg von
[`slides/day-2.html`](../../slides/de/day-2.html) etwa 30 Minuten gemeinsam:
Typen/Casting, Boolean-Ausdrücke, Verzweigungen, bedingtes `while`, Listen,
Zufall und vergangene Millisekunden. Nutzen Sie die sieben herunterladbaren
Beispiele: Local Python 3 ohne Hardware und MicroPython für die vorhandene
GP15-LED sowie die Uhr. In dieser Phase wird nichts neu verkabelt.
Auf Folie 19 steht vor Zufall und Zeitmessung der Zwischentest. Jede Person
beantwortet alle fünf Fragen und gibt ab; richtige Antworten sind für die
Freigabe nicht nötig. Ein Cookie merkt den Abschluss 30 Tage in beiden
Sprachen. Ohne Abschluss führt spätere Navigation zum Test zurück; frühere
Folien bleiben erreichbar. Bei gesperrten Cookies gilt die Freigabe nur auf
der aktuellen Seite, mit sichtbarer Warnung. Dies ist keine Zugriffssicherung
und ersetzt weder das Tagespasswort noch das Abschlussticket.
Danach folgen Teams selbstständig den Praxisfolien; keine weitere gemeinsame
Einführung neuer Konzepte einplanen. Der Starter misst bereits eine Runde;
die Lernenden ergänzen `append`, Klassifizierung und drei begrenzte Runden.
Lassen Sie Taster und LED verbunden,
wenn das Potentiometer ergänzt wird. Das Potentiometer-Programm ignoriert GP13,
das spätere Reaktionsspiel ignoriert GP26. Daher ist an Tag 2 kein Neuaufbau
der Schaltung nötig.

### Tag 3: Pixel-Haustier

Minimum: drei Zustände, die über den Potentiometer-Eingang ausgewählt und durch
Funktionen auf dem RGB-Modul angezeigt werden. Gute Arbeiten geben jedem
Zustand eine kurze Animation mit indizierten Pixeln.

Den Einstieg von [`slides/day-3.html`](../../slides/de/day-3.html) etwa
30 Minuten gemeinsam vermitteln: Funktionen, Parameter, Tupel, Rückgabewerte,
lokale Variablen, Indizes und Schleifen. Das Beispiel ohne Hardware mit
Local Python 3 nutzen; die vorgegebene Pixel-API ohne angeschlossenes Modul
besprechen. Folie 16 beendet die gemeinsame Phase. Teams ergänzen und testen
selbstständig RGB; Folie 21 startet das Pixel Pet mit vorhandenem Drehknopf
und verlinktem Starter. Danach begleiten die Folien die Arbeitsschritte,
ohne eine weitere gemeinsame Einführung vorauszusetzen.

### Tag 4: Prototyp eines Näherungsalarms

Minimum: gültige Abstandsmessung, Klassifizierung als safe/caution/stop und
unterschiedliches Buzzer-Verhalten. Gute Arbeiten behandeln ein fehlendes Echo,
ohne einzufrieren, und dokumentieren Kalibrierungsnachweise.

Den Einstieg von [`slides/day-4.html`](../../slides/de/day-4.html) etwa
30 Minuten gemeinsam vermitteln: Messung, `None`, Timeouts, Dictionary-Zugriff
und -Änderung, Zustände und Grenzwerttests. Feste Werte und das Beispiel ohne
Hardware mit Local Python 3 nutzen; die Zeitmessungs-API erklären, ohne den
noch nicht aufgebauten Sensor zu starten. Folie 15 beendet die gemeinsame
Phase. Teams bauen, prüfen und testen selbstständig erst den geschützten Sensor,
dann den Buzzer. Folie 23 startet den Näherungsalarm mit dem vollständigen
Beispiel, nicht mit einem erfundenen Starter. Jedes Sicherheitsdiagramm bleibt
unmittelbar am Einsatzpunkt. Späteres Verfolgen und Kalibrieren sind Teamarbeit,
keine weiteren gemeinsamen Einführungen.

### Tag 5: Parkassistent

Den Einstieg von [`slides/day-5.html`](../../slides/de/day-5.html) etwa
30 Minuten gemeinsam vermitteln: Anforderungen, erwartete Ergebnisse,
Zerlegung, Datenkette, Konfigurationszugriff und Abschalten. Den Farbzugriff
ohne Hardware mit Local Python 3 üben; Klassifizierungstests vorhersagen,
ohne unfertige Starterfunktionen aufzurufen. Folie 14 beendet die gemeinsame
Phase. Teams prüfen und testen die vorhandene Schaltung selbstständig;
Folie 20 startet die Umsetzung des Parkassistenten mit dem Starter.
Folien 22–26 führen durch Klassifizierung, Farbe, Ton, Messung und Integration;
Folie 27 weist die schriftlichen Tests zu, Folie 29 die Abschlusspräsentation.
Alle Schritte folgen im jeweiligen Teamtempo. Für Einzeltests wird nur die
Schleife innerhalb von `try` ersetzt; `finally` bleibt erhalten.

Mindestanforderungen:

- Die Zustände safe, caution, stop und invalid sind unterscheidbar.
- Die optische Ausgabe funktioniert immer, auch im Stummmodus.
- Die Pieprate wird dringlicher, wenn der Abstand kleiner wird.
- Ein fehlendes Echo lässt das Programm nicht einfrieren.
- Die Lernenden können jede Funktion erklären und vier Testfälle demonstrieren.
- Beim Stoppen mit `Ctrl+C` schaltet das Programm alle Ausgänge aus.

## Differenzierung

**Unterstützung**

- Stellen Sie die vollständige Verbindungstabelle bereit, halten Sie
  Lösungsdateien aber zunächst zurück.
- Lassen Sie die Lernenden eine Konstante verändern, bevor sie neue
  Ablaufsteuerung schreiben.
- Verwenden Sie Codekarten: Import, Einrichtung, Eingabe, Entscheidung, Ausgabe,
  Verzögerung.
- Lassen Sie ein Paar ein bekannt funktionierendes Bauteil mit einem unsicheren
  vergleichen.
- Erlauben Sie den Start mit den `_starter.py`-Dateien.

**Erweiterung**

- Mittelwert und Median der Reaktionszeit berechnen.
- Den Abstand mit den letzten fünf gültigen Messwerten glätten.
- Den safe-Grenzwert über das Potentiometer einstellen.
- Jedes RGB-Pixel als Teil einer Abstandsanzeige verwenden.
- Zustandskonfiguration in einem Dictionary aus Dictionaries speichern.
- Eine Klasse `ParkingAssistant` erst erstellen, wenn die funktionsbasierte
  Version funktioniert.

## Debugging-Ablauf

Die Lernenden sollten das Symptom benennen, bevor sie etwas verändern:

1. Programm stoppen.
2. USB trennen, bevor Kabel berührt werden.
3. Jeweils ein Kabel mit der Pin-Tabelle vergleichen.
4. Ausrichtung der Bauteile und Widerstandswerte prüfen.
5. USB wieder verbinden und den kleinsten Bauteiltest ausführen.
6. Rohe Eingabewerte ausgeben.
7. Die Bedingung an ihren Grenzwerten testen.
8. Bauteile erst verbinden, nachdem jedes einzeln funktioniert.

Raten Sie von zufälligem Umverdrahten und gleichzeitigen Änderungen an mehreren
Zeilen ab.

## Bewertungsraster zum Ende der Woche

| Kriterium | Anfang | In Entwicklung | Sicher | Fortgeschritten |
|---|---|---|---|---|
| Python-Verständnis | liest Code mit Hilfe | erklärt Variablen und Bedingungen | erklärt Schleifen, Funktionen und Zustand | begründet Abstraktionen und Abwägungen |
| Physisches System | ein Bauteil funktioniert | mehrere Teile funktionieren einzeln | integriertes System erfüllt die Kriterien | robuste Kalibrierung oder Erweiterung |
| Debugging | rät | prüft Code oder Schaltung | grenzt Probleme mit kleinen Tests ein | dokumentiert Nachweise und Grenzfälle |
| Kommunikation | zeigt Ausgabe | beschreibt Verhalten | erklärt Eingabe, Verarbeitung, Ausgabe und Funktionen | verbindet Designentscheidungen mit Bedürfnissen der Nutzenden |
| Teamarbeit | ungleiche Beteiligung | teilt einige Aufgaben | tauscht Driver-/Navigator-Rollen | unterstützt andere Teams, ohne zu übernehmen |

## Zurücksetzen und Aufbewahren

Am Ende jedes Tages:

- das laufende Skript stoppen;
- PWM und RGB-LEDs ausschalten;
- USB trennen;
- normale LED, Taster, Potentiometer und später RGB-Modul an ihren bisherigen
  Positionen auf dem Board mit 63 Spalten behalten und über die Tage erweitern;
- geschützten Sensor und Buzzer an Tag 4 ergänzen, ohne Tag 3 abzubauen;
  5 V und 3.3 V getrennt halten und vor USB von der Lehrkraft prüfen lassen;
- Bauteile zählen und Widerstände nach Werten getrennt aufbewahren.
