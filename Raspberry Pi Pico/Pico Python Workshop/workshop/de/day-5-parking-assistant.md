# Tag 5: Einen Parkassistenten bauen

## Mission

Verbindet Sensorik, Entscheidungen, Licht und Ton zu einem testbaren Produkt.

**Zwei Phasen heute:** etwa 30 Minuten gemeinsam Anforderungen, Funktionsaufgaben,
Konfiguration und Tests lernen, ohne neue Verkabelung. Danach arbeitet ihr
zu zweit in eurem Tempo: vorhandene Schaltung prüfen und erneut testen, dann
das Tagesprojekt Parkassistent Funktion für Funktion umsetzen. Die Folien
kündigen das Ende der gemeinsamen Phase und den Start der Umsetzung an.

**Python:** Zerlegung, Dictionaries, Zustand, Integration, Grenzwerttests,
Debugging, Aufräumen<br>
**Hardware:** HC-SR04, Treiberschaltung für passiven Buzzer, 8-RGB-Modul<br>
Dies ist ein Lernprototyp für den Tisch, **kein Sicherheitssystem für echte
Fahrzeuge**.

## 1. In Schichten aufbauen

Verwendet den kombinierten Pin-Plan unter
[Verkabelung und Sicherheit](WIRING_AND_SAFETY.md#kombinierte-schaltungen).
Lasst USB getrennt, bis eine Lehrkraft den HC-SR04-Spannungsteiler, die
5-V-Verkabelung, die Ausrichtung des Transistors und die gemeinsame Masse
geprüft hat.

Baut nach dem
[skalierbaren, barrierefreien Gesamtschaltbild des Parkassistenten](../../diagrams/parking-assistant-de.html).
Es enthält den geschützten HC-SR04, den über einen Transistor angesteuerten
passiven Buzzer und den `DIN`-Anschluss des NEOPS8 mit eigener
VBUS-/5-V-Versorgung.

![Vollständige Breadboard-Verkabelung des Parkassistenten](../../diagrams/parking-assistant-de.png)

Dieses eigens für den Kurs erstellte Diagramm orientiert sich an den offiziellen
Freenove-Lektionen zu Ultraschallmessung, Buzzer und NeoPixel.

| Bauteil | Signal | Stromversorgung |
|---|---|---|
| HC-SR04 | Trig GP19; Echo über Spannungsteiler an GP18 | 5 V und GND |
| Treiber für passiven Buzzer | GP14 über 1 kΩ zur NPN-Basis | 5 V und GND |
| `DIN` des NEOPS8 | GP16 | VBUS / 5 V und GND |

Verdrahtet nicht alles auf einmal und startet dann sofort die abschließende
Endlosschleife. Baut und testet jeweils eine Schicht:

1. Behaltet die geprüfte Sensor-und-Buzzer-Schaltung von Tag 4. Vergleicht sie
   bei getrenntem USB mit dem Gesamtdiagramm. LED, Taster, Drehknopf und RGB
   bleiben an ihren bisherigen Positionen. Lasst den Aufbau prüfen und führt den
   Abstandstest von Tag 4 erneut aus.
2. Führt den Buzzer-Test von Tag 4 und danach den Abstandstest erneut aus.
   Der Buzzer ist schon aufgebaut; ihr prüft bestehende Teile, statt neu zu bauen.
3. Stoppt das Programm, trennt USB und prüft die beibehaltenen `DIN`-, Versorgungs- und GND-Verbindungen
   des NEOPS8 mit VBUS / 5 V und drei Stecker-Buchse-Kabeln. Sensor und RGB-Modul
   bleiben außerhalb des Breadboards. Führt den RGB-Farbtest von Tag 3 aus.
4. Stoppt das Programm und vergleicht den gesamten Aufbau mit der
   Verbindungstabelle im abschließenden HTML-Diagramm. Lasst 5 V, 3.3 V, den
   Spannungsteiler und die gemeinsame Masse ein letztes Mal prüfen.
5. Testet `classify_distance()` mit festen Zahlen, bevor ihr echte Messwerte
   verwendet.
6. Verbindet Messung und RGB-Ausgabe zunächst mit stummgeschaltetem Ton.
7. Ergänzt kurze Buzzer-Signale und testet dann ungültige Eingaben, indem ihr
   den Sensor von geeigneten Zielen weg richtet.

## 2. Anforderungen vereinbaren

Die bereitgestellte Ausgangsversion verwendet:

| Zustand | Regel | RGB-Anzeige | Ton |
|---|---|---|---|
| safe | über 60 cm | grün | stumm |
| caution | über 25 cm bis einschließlich 60 cm | bernsteinfarben | langsames Piepen |
| stop | 25 cm oder weniger | rot | schnelles Piepen |
| invalid | kein nutzbares Echo | blau | stumm |

Ihr dürft die Grenzwerte nach der Kalibrierung anpassen, müsst die Änderung aber
dokumentieren.

## 3. Die Architektur verstehen

```python
distance_cm = measure_distance_cm()
zone = classify_distance(distance_cm)
show_zone(zone, distance_cm)
sound_zone(zone)
```

Jede Funktion hat eine Hauptaufgabe. Dadurch lassen sich Fehler leichter
eingrenzen.

Beginnt mit
[`code/day-5/day5_01_parking_assistant_1_starter_de.py`](../../code/day-5/day5_01_parking_assistant_1_starter_de.py).
Verwendet [`code/day-5/day5_01_parking_assistant_2_solution_de.py`](../../code/day-5/day5_01_parking_assistant_2_solution_de.py)
nur zum Vergleichen, zur Wiederherstellung oder für eine Demonstration der
Lehrkraft.

Die Starterdatei enthält bewusst bereits Imports, Pin-Konfiguration, Aufräumen
und Funktionsnamen. Ihr ergänzt die Logik mit bereits behandelten Konzepten:
Bedingungen, Funktionen, Rückgabewerte, Schleifen und Dictionary-Zugriffe.

### Schrittweise im Starter arbeiten

**Aufgabe:** Speichert eine eigene Arbeitskopie. Für die Einzeltests ersetzt ihr vorübergehend nur die `while`-Schleife innerhalb von `try`; der vorhandene `finally`-Block bleibt unverändert. Die [Schritt-für-Schritt-Folien](../../slides/de/day-5.html#/implement-classification) enthalten unterschiedliche Hilfen und Testausschnitte.

1. Ergänzt `classify_distance()`: zuerst `None`, dann 60 cm und 25 cm prüfen. Testet 100, 40, 15 und `None`, außerdem genau 60 und 25.
2. Ergänzt `show_zone()`: Farbe aus `ZONE_COLOURS` lesen, Pixel füllen und `pixels.write()` aufrufen. Jeden Zustand eine Sekunde anzeigen.
3. Ergänzt `sound_zone()`: safe und invalid bleiben stumm; caution bekommt 520 ms, stop 120 ms Pause nach einem 80-ms-Ton. Jeden Zustand dreimal testen.
4. Übernehmt den Inhalt von `measure_distance_cm()` aus dem [Tag-4-Sensortest](../../code/day-4/day4_01_distance_sensor_de.py). Die Konstanten sind im Starter vorhanden. Zehn Messungen mit Ziel und zehn ohne brauchbares Echo prüfen; Zeitbegrenzung und `None` beibehalten.
5. Stellt die Hauptschleife wieder her. Zunächst `sound_zone(zone)` auskommentieren und pro Durchlauf `sleep_ms(100)` verwenden. Erst nach geprüfter Messung, Klassifizierung und Farbe den Ton einschalten. Danach alle schriftlichen Tests durchführen.

## 4. Gefordertes Verhalten

- Verwendet benannte Konstanten für Pins und Grenzwerte.
- Behandelt ein fehlendes Echo, ohne dass das Programm einfriert.
- Verwendet ein Dictionary für Farben oder Zeitwerte der Zustände.
- Zeigt die Zustände safe, caution, stop und invalid sichtbar an.
- Erhöht die optische Dringlichkeit, wenn der Abstand kleiner wird.
- Erhöht die Dringlichkeit des Pieptons, wenn der Abstand kleiner wird.
- Die Zustände safe und invalid bleiben stumm.
- Gebt Abstand und Zustand als Testnachweis aus.
- Schaltet RGB-Ausgabe und PWM nach `Ctrl+C` aus.

## 5. Erst testen, dann ausschmücken

| Test | Eingabe/Aufbau | Erwartet | Tatsächlich | Bestanden? |
|---|---|---|---|---|
| T1 | flaches Ziel bei 100 cm | safe, grün, stumm | | |
| T2 | flaches Ziel bei 40 cm | caution, bernsteinfarben, langsames Piepen | | |
| T3 | flaches Ziel bei 15 cm | stop, rot, schnelles Piepen | | |
| T4 | kein nutzbares Echo | invalid, blau, stumm | | |
| T5 | genau am safe-Grenzwert | vereinbartes Verhalten am Grenzwert | | |
| T6 | genau am stop-Grenzwert | vereinbartes Verhalten am Grenzwert | | |
| T7 | Programm stoppen | alle Ausgaben aus | | |

Wenn ein Test fehlschlägt, grenzt den Fehler auf ein Bauteil ein. Schreibt nicht
das gesamte Programm neu.

## 6. Produkt-Challenge

Wenn die Ausgangsversion alle Tests besteht, ergänzt bei verbleibender Zeit **eine oder mehrere** sinnvolle
Verbesserungen:

- eine Abstandsanzeige, bei der mehr Pixel leuchten, je näher das Hindernis
  kommt;
- ein Potentiometer zum Einstellen des caution-Grenzwerts;
- einen Stummmodus, bei dem die optischen Warnungen aktiv bleiben;
- eine Glättung mit den letzten fünf gültigen Messwerten;
- unterschiedliche Töne zusätzlich zu unterschiedlichen Piepraten;
- einen Selbsttest beim Start, der jede Farbe und jeden Ton prüft;
- ein Gehäuse oder Armaturenbrett aus Karton mit freien Sensoröffnungen.

Den Umfang zu begrenzen ist eine Programmierkompetenz. Eine zuverlässige
Verbesserung ist besser als fünf unfertige Ideen.

## 7. Abschlusspräsentation

**Aufgabe:** Bereitet eine kurze Abschlusspräsentation eures Parkassistenten vor. Berücksichtigt die folgenden Punkte und hebt besonders eure eigenen Verbesserungen und gemeisterten Hürden hervor. Jedes Paar hat drei Minuten:

1. Beschreibt das Problem der Nutzenden und die Sicherheitsgrenze.
2. Demonstriert die Fälle safe, caution, stop und invalid.
3. Zeigt einen Grenzwerttest.
4. Erklärt eine Funktion mit Parameter und Rückgabewert.
5. Beschreibt einen Fehler und den Nachweis, mit dem ihr ihn behoben habt.
6. Nennt die nächste Verbesserung.

## Abschlussticket und Reflexion

Öffnet den [Test mit fünf Fragen](../../slides/exit-ticket.html?day=5&lang=de).
Beantwortet alle fünf Fragen vor der Abgabe. Falls der Versuch nicht erfolgreich
ist, lest die verlinkten Folien in einem neuen Tab und startet danach einen neuen
Versuch. Es ist nichts vorausgefüllt; Fragevarianten und Antwortreihenfolge ändern sich.
Notiert nach fünf richtigen Antworten den Workshop-Abschlusscode und zeigt
ihn eurer Lehrkraft. Es gibt keinen weiteren Tag zum Freischalten.

Besprecht anschließend:

- Welches Programmierkonzept wurde klarer, weil ihr es sehen oder hören
  konntet?
- Welcher Fehler lag im Code, welcher in der Verkabelung und welcher in einer
  Annahme?
- Wo speichert euer Programm Zustand oder Konfiguration?
- Wie müssten sich die Anforderungen für ein echtes Produkt ändern?
