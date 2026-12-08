# Python in der physischen Welt

## Ein fünftägiger Raspberry-Pi-Pico-Workshop

In diesem Kurs gebt ihr nicht nur Wörter auf einem Bildschirm aus. Ihr erzeugt
Licht, Farbe, Ton und Spiele und baut einen Parkassistenten, der auf die reale
Welt reagiert.

**Zielgruppe:** Schülerinnen und Schüler von etwa 12 bis 15 Jahren, Arbeit in Paaren<br>
**Dauer:** fünf ganze Workshoptage<br>
**Sprache:** MicroPython<br>
**Hardware:** Raspberry Pi Pico und Freenove FNK0063 Super Starter Kit<br>
**Editor:** Thonny

Prüft euer Kit vor dem Kurs: Ihr braucht zusätzlich Stecker-Buchse-Kabel für
Module und einen 2-kΩ-Widerstand (oder die dokumentierte Alternative aus
zwei 1 kΩ in Reihe). Nicht jedes gelieferte Kit enthält diese Teile.

**Präsentationen für Lehrkräfte:** [öffnet die veröffentlichte
Folien-Website][slides-site] — das Repository muss nicht geklont werden.

**Die nächste Präsentation freischalten:** Tag 1 ist offen. Bearbeitet am Ende
jedes Tages das Abschlussticket mit fünf Fragen und gebt alle Antworten zusammen
ab. Lest bei Bedarf die verlinkten Folien und versucht es mit einem leeren Test
und anderen Fragevarianten erneut. Notiert nach einem vollständig richtigen
Versuch das Passwort. Gebt es ein, um die Präsentation
des nächsten Tages zu öffnen. An Tag 5 gibt es stattdessen einen Abschlusscode.
Arbeitsblätter, Downloads und Schaltbilder bleiben ohne Passwort zugänglich.

**Programme aus den Folien herunterladen:** Dateinamen anklicken und nach
**Downloads** herunterladen. In Thonny **links unter Dateien** den Downloads-Ordner
des Computers öffnen und die `.py`-Datei doppelt anklicken. Den Interpreter der
Aktivität wählen und den **grünen Play-Button** erst nach einer nötigen
Schaltungsprüfung anklicken. Beispiele und Starter stehen bei der passenden
Aktivität. Lösungen und die optionale Erweiterung sind eigene, klar markierte
Referenzen, nicht die normalen Startdateien. Kein Klonen und kein ZIP nötig.

Die Hardware-Aktivitäten verwenden die
[Python-Dokumentation zum Freenove FNK0063][freenove].

[freenove]: https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python.html
[slides-site]: https://danielsc.github.io/informatik-pia/

## Die Woche im Überblick

| Tag | Leitfrage | Python-Konzepte | Hardware | Tagesprojekt |
|---|---|---|---|---|
| [1](day-1-make-it-light.md) | Wie bewirkt Code, dass etwas geschieht? | Skripte, `print`, Werte, Variablen, Fehler | interne und externe LEDs | Geheime Signalmaschine |
| [2](day-2-make-it-decide.md) | Wie reagiert ein Computer? | Eingaben, boolesche Werte, Vergleiche, Bedingungen, `while`, Listen | Taster, Potentiometer, LED, PWM | Reaktionszeit-Challenge |
| [3](day-3-make-it-reusable.md) | Wie vermeiden wir Wiederholungen? | Funktionen, Parameter, Rückgabewerte, `for`, `range`, Indizes | 8-RGB-LED-Modul, Potentiometer | Pixel-Haustier |
| [4](day-4-make-it-sense.md) | Wie kann Code die Welt messen? | Sensorwerte, Dictionaries, Timeouts, Zerlegung, Testen | HC-SR04 und passiver Buzzer | Prototyp eines Näherungsalarms |
| [5](day-5-parking-assistant.md) | Wie werden einzelne Teile zu einem Produkt? | Integration, Zustand, Debugging, Anforderungen, Testfälle | Abstand, Ton, RGB-Anzeige | Parkassistent |

## Hier beginnen

1. Lest die [gemeinsame Referenz zu Verkabelung und
   Sicherheit](WIRING_AND_SAFETY.md) und baut ausschließlich nach dem
   gerenderten Diagramm in der Lektion des jeweiligen Tages.
2. Startet an Tag 1 in Thonny mit **Lokalem Python 3** (eingebautes Python),
   ohne Pico. Erst nachdem die Lehrkraft die Platinen vorstellt und austeilt,
   verbindet ihr USB und wählt unten rechts **MicroPython (Raspberry Pi Pico)**.
   Lasst den Port bei der Arbeit mit dem Pico **automatisch erkennen**.
3. Arbeitet zu zweit: Eine Person als **Driver** tippt, die andere als
   **Navigator** prüft die Schaltung und erklärt den Code. Tauscht die Rollen
   alle 20 Minuten.
4. Kopiert das passende Programm aus [`code/`](../../code/) in euren eigenen
   Ordner.
5. Startet ein Programm mit Thonnys grüner Schaltfläche **Run**.
6. Stoppt eine Endlosschleife mit der roten Schaltfläche **Stop** oder `Ctrl+C`.
7. Trennt die USB-Stromversorgung, bevor ihr eine Schaltung verändert.

Die Beispiele sind bewusst klein. Tippt sie ab, führt sie aus, verändert sie
und sagt voraus, was passieren wird. Beginnt erst danach mit der Challenge.

Einige bereitgestellte Programme enthalten eine
`try`/`finally`-Sicherheitshülle, damit `Ctrl+C` die Ausgänge
ausschaltet. Ihr müsst diese Hülle nicht auswendig schreiben können.
Tag 1 erklärt sie vor dem ersten Einsatz; lasst den Aufräumcode stehen.
Konzentriert euch auf den neuen Code der jeweiligen Lektion.

**Zum Nachschlagen:** [ADC und PWM erklärt](day-2-make-it-decide.md#adc-und-pwm-zum-nachschlagen).

## Lernfortschritt in Python

Jedes Konzept wird vermittelt, bevor es in einer Challenge eingesetzt werden
muss:

| Tag | Neue, von den Lernenden selbst eingesetzte Konzepte | Erneut geübte frühere Konzepte |
|---|---|---|
| 1 | Strings, Integer, Floats, Variablen, Zuweisung, Skripte, Fehler, Aufräumen mit `try`/`finally` | keine |
| 2 | Typumwandlung, boolesche Werte, Vergleiche, `if`/`elif`/`else`, Listen, `while` | Variablen und Debugging |
| 3 | RGB-Tupel, Funktionsaufrufe, Parameter, `return`, `for`, `range`, Indizes, verschachtelte Schleifen | Bedingungen und Listen |
| 4 | `None` für fehlende Messungen, Dictionaries, Sensorfunktionen, Timeouts | Funktionen, Schleifen und Bedingungen |
| 5 | Anforderungen, Integration, Grenzwerttests, Zustandskonfiguration | alle bisherigen Konzepte |

Bibliotheksspezifische Einrichtung wie `Pin`, `PWM`, `NeoPixel` und
`time_pulse_us` wird bereitgestellt und als Hardware-Vokabular erklärt. Ihr
verändert die Python-Logik erst, nachdem das entsprechende Konzept eingeführt
wurde.

## Woran ihr Erfolg erkennt

Bis Freitag solltet ihr:

- Eingabe, Verarbeitung und Ausgabe erklären können;
- sinnvolle Variablen und Datentypen wählen können;
- boolesche Ausdrücke und `if`/`elif`/`else` verwenden können;
- `while`- und `for`-Schleifen verwenden können;
- zusammengehörige Werte in Listen und Dictionaries speichern können;
- Funktionen mit Parametern und Rückgabewerten schreiben können;
- digitale und analoge Eingaben lesen können;
- digitale, PWM- und RGB-Ausgaben steuern können;
- herausfinden können, ob ein Problem im Code, in der Verkabelung oder in
  Annahmen liegt;
- einen Parkassistenten anhand schriftlicher Testfälle demonstrieren können.

## Übersicht der Kursdateien

| Ort | Zweck |
|---|---|
| [Veröffentlichte Folien][slides-site] | Präsentationen im Browser; Tag 2–5 benötigen das Passwort aus dem vorigen Abschlussticket |
| [Leitfaden für Lehrkräfte](TEACHER_GUIDE.md) | Vorbereitung, Zeitplanung, Bewertung, Differenzierung und Antworten |
| [`slides/`](../../slides/de/) | Reveal.js-Foliensätze, Präsentationsnotizen, gemeinsame Stile und Gestaltungsprinzipien |
| [`diagrams/`](../../diagrams/) | genaue HTML-/SVG-Schaltbilder und ihre PNG-Vorschauen |
| [`code/day-1/`](../../code/day-1/) | erste Skripte, variables Blinken und Starter/Lösung für das Geheime Signal |
| [`code/day-2/`](../../code/day-2/) | Taster- und Potentiometerbeispiele sowie Starter/Lösung/Erweiterung für das Reaktionsspiel |
| [`code/day-3/`](../../code/day-3/) | RGB- und Funktionsbeispiele sowie Starter/Lösung für das Pixel-Haustier |
| [`code/day-4/`](../../code/day-4/) | Abstandssensor, Buzzer-Test und Näherungsalarm |
| [`code/day-5/`](../../code/day-5/) | Starter und vollständige Referenzimplementierung des Parkassistenten |
| [Verkabelung und Sicherheit](WIRING_AND_SAFETY.md) | gemeinsame Sicherheitsregeln, Vorgehen beim Lesen von Diagrammen und wiederverwendbare Pin-Referenz |
| [Quellen und Bilder](../../SOURCES_AND_IMAGES.md) | offizielle Referenzen, Zuordnung der Lehrquellen und Bildnachweise |

## Wichtige Einschränkung

Dies ist ein Lernprototyp, **kein Sicherheitssystem**. Verwendet den
Parkassistenten niemals, um ein echtes Fahrzeug zu führen oder Menschen oder
Eigentum zu schützen.
