# Tag 4: Sensoren nutzen

## Mission

Messt sicher Entfernungen, behandelt unzuverlässige Daten und baut den
Prototyp eines Alarms.

**Zwei Phasen heute:** etwa 30 Minuten gemeinsam Messung, `None`, Timeouts,
Dictionaries und Testregeln lernen, ohne neue Verkabelung. Danach arbeitet ihr
zu zweit in eurem Tempo: Sensor aufbauen, prüfen und testen, dann den Buzzer,
danach das Tagesprojekt Näherungsalarm. Die Folien kündigen beide Übergänge an.
Startet das vollständige Alarmbeispiel erst nach beiden erfolgreichen Bauteiltests.

**Python:** Sensorfunktionen, Rückgabewerte, `None`, Dictionaries, Timeouts,
Anforderungen, Testfälle<br>
**Hardware:** HC-SR04, passiver Buzzer und NPN-Treiber<br>
## Sicherheitskontrolle

Lasst LED, Taster, Potentiometer und RGB-Modul von Tag 3 stecken.
Erweitert den Aufbau mit 63 Spalten um den geschützten Sensor, danach um
den Buzzer-Treiber. Bestehende Bauteile nicht versetzen; 3.3 V und 5 V
nicht miteinander verbinden.

Der HC-SR04 arbeitet mit 5 V, aber die GPIO-Pins des Pico vertragen nur 3.3 V.
Ihr müsst den unter
[Verdrahtung und Sicherheit](WIRING_AND_SAFETY.md#hc-sr04-abstandssensor-sicherere-echo-verbindung)
beschriebenen 1-kΩ/2-kΩ-Spannungsteiler für Echo einbauen. Die direkte
Echo-Verbindung aus dem offiziellen Freenove-Schaltplan wird **nicht**
verwendet. Baut nach dem Kursschaltplan unten. Öffnet die
[skalierbare, barrierearme Version](../../diagrams/distance-sensor-de.html), um
jeden Kontakt und die genaue Anschlusstabelle zu prüfen.

![Sichere HC-SR04-Steckbrettschaltung mit geschütztem Echo-Eingang](../../diagrams/distance-sensor-de.png)

Zum Vergleich und als Quellenangabe findet ihr hier den offiziellen
[HC-SR04-Aufbau](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter22_06.png)
und die Freenove-Lektion
[Ultrasonic Ranging](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/22_Ultrasonic_Ranging.html).
Der lokale Schaltplan ist eine eigene Kursgrafik auf Grundlage dieser Quelle.

Eine Lehrkraft muss die stromlose Schaltung prüfen, bevor USB verbunden wird.
Holt den HC-SR04, einen 1-kΩ-Widerstand, einen 2-kΩ-Widerstand und vier
Stecker-Buchse-Kabelkabel. Lasst den Sensor außerhalb des Breadboards mit
freien Schallöffnungen. Die Buchsen passen auf seine Stiftkontakte, die
Stecker ins Breadboard. Setzt beide Widerstände ein, bevor ihr 5 V verbindet.
Prüft mit der Anschlusstabelle:
`Echo → 1 kΩ → GP18 junction → 2 kΩ → GND`.

Fehlt im Kit ein 2-kΩ-Widerstand, verwendet **zwei 1-kΩ-Widerstände in
Reihe** für den unteren Zweig, wie in der
[Teiler-Alternative](WIRING_AND_SAFETY.md#hc-sr04-abstandssensor-sicherere-echo-verbindung).
Ihr braucht drei 1-kΩ-Widerstände für den Teiler und einen vierten für den
Buzzer-Treiber. Lasst den Teiler niemals weg.

## 1. Messt Hin- und Rückweg

Führt [`code/day-4/day4_01_distance_sensor_de.py`](../../code/day-4/day4_01_distance_sensor_de.py)
aus. Der Sensor sendet einen Ultraschallimpuls und misst die Zeit bis zu seiner
Rückkehr:

```text
distance = speed × round-trip time ÷ 2
```

Der Code verwendet einen Timeout. Ohne ihn könnte ein ausbleibendes Echo das
Programm für immer in einer Schleife festhalten.

Der 10-Mikrosekunden-Impuls am **elektrischen Trig-Eingang** fordert eine
Messung an; er ist nicht der Schallimpuls. Der Sensor sendet acht
Ultraschallzyklen mit 40 kHz (ungefähr 200 Mikrosekunden). Sein
**elektrischer Echo-Impuls** bleibt für das abstandsabhängige Zeitintervall
high. `time_pulse_us(echo, 1, timeout)` wartet auf high und misst bis low;
die Wartezeit vor dem high-Pegel wird nicht mitgemessen.

Bei „Kein Echo“ stoppt und trennt USB: VCC muss mit VBUS/5 V verbunden sein,
Trig mit GP19 und Echo **über den Teiler** mit GP18, nicht umgekehrt.
Verbindet alle Massepunkte. Testet einen flachen Gegenstand in 20–50 cm
Abstand. Eine rote Schiene führt nicht automatisch 5 V: Verfolgt ihre Versorgung.

Der vorgegebene `try`/`finally`-Code setzt Trigger beim Programmende auf low.
Er ist ein Sicherheitsgerüst. Eure Aufgaben heute sind die Sensorfunktion,
`None`, Entscheidungen und Testergebnisse.

Messt einen flachen Gegenstand bei 10, 20, 40, 60 und 100 cm:

| Abstand am Lineal | Messung 1 | Messung 2 | Messung 3 | Abweichung |
|---:|---:|---:|---:|---:|
| 10 cm | | | | |
| 20 cm | | | | |
| 40 cm | | | | |
| 60 cm | | | | |
| 100 cm | | | | |

Probiert einen weichen und einen schräg gehaltenen Gegenstand. Warum verändern
sich die Messwerte?

## 2. „Keine Messung“ darstellen

`measure_distance_cm()` gibt entweder eine Gleitkommazahl oder `None` zurück.
`None` ist ein besonderer Python-Wert und bedeutet hier „keine brauchbare
Messung“, nicht die Zahl null.

```python
distance = measure_distance_cm()

if distance is None:
    print("Kein Echo")
else:
    print(distance)
```

`None` ist ehrlicher, als bei einer ungültigen Messung null vorzutäuschen.
Null würde fälschlich „gefährlich nah“ bedeuten.

## 3. Testet den passiven Buzzer

Trennt USB. Baut die Transistortreiberschaltung aus
[Verdrahtung und Sicherheit](WIRING_AND_SAFETY.md#passiver-buzzer-mit-transistortreiber).

Öffnet den
[skalierbaren, barrierearmen Buzzer-Schaltplan](../../diagrams/passive-buzzer-de.html).
Dort findet ihr die genaue Anschlusstabelle, die Transistorausrichtung und die
Kontrollen vor dem Einschalten.

![Steckbrettschaltung mit passivem Buzzer und BC337-25-Transistortreiber](../../diagrams/passive-buzzer-de.png)

Zum Vergleich und als Quellenangabe findet ihr hier die offizielle
[Freenove-Buzzer-Schaltung](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter07_11.png)
und die
[Buzzer-Lektion](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/7_Buzzer.html).
Der lokale Schaltplan ist eine eigene Kursgrafik auf Grundlage dieser Quelle.

Prüft BC337-25 C–B–E, den 1-kΩ-Basiswiderstand und den zusätzlichen 1-kΩ-Widerstand parallel zum Piezo. Die fünf Lochpositionen zwischen den Piezo-Anschlüssen schließen beide Anschlusslöcher ein.

Führt [`code/day-4/day4_02_buzzer_test_de.py`](../../code/day-4/day4_02_buzzer_test_de.py) aus.
Der kurze Bauteiltest spielt 4.000, 5.000 und 6.000 Hz mit 50 % Tastgrad. Der Piezo kann dabei deutlich lauter sein: Abstand zu den Ohren halten. Projektprogramme verwenden danach einen niedrigeren Tastgrad. Eine Teilnahme nur
mit visuellen Signalen ist immer möglich.

## 4. Ein Dictionary speichert Einstellungen

Beginnt in der Shell mit einem Dictionary:

```python
zone = {"colour": "amber", "pause_ms": 600}
print(zone["colour"])
zone["pause_ms"] = 400
print(zone)
```

Ein Dictionary speichert **Schlüssel-Wert-Paare**. Der Schlüssel `"pause_ms"`
findet seinen Wert; eine Zuweisung über diesen Schlüssel ändert die
Einstellung. Mehrere zusammengehörige Dictionaries können anschließend nach
Zustand gruppiert werden:

```python
ZONE_CONFIG = {
    "safe": {"beep_ms": 0, "pause_ms": 300},
    "caution": {"beep_ms": 80, "pause_ms": 520},
    "stop": {"beep_ms": 80, "pause_ms": 120},
    "invalid": {"beep_ms": 0, "pause_ms": 300},
}

print(ZONE_CONFIG["caution"]["pause_ms"])
```

Für eine geänderte Konfiguration sollte die Messlogik nicht neu geschrieben
werden müssen.

## Tagesprojekt: Prototyp eines Näherungsalarms

Führt
[`code/day-4/day4_03_proximity_alarm_de.py`](../../code/day-4/day4_03_proximity_alarm_de.py)
aus. Heute liefern die Shell und die eingebaute LED sichtbare Informationen;
morgen ersetzt das RGB-Modul sie.

Baut beide Schaltungen gemeinsam nach dem
[skalierbaren, barrierearmen Schaltplan des Näherungsalarms](../../diagrams/proximity-alarm-de.html).
Er verwendet GP19 für Trigger, den geschützten GP18 für Echo, GP14 zur
Buzzer-Steuerung und die eingebaute LED des Pico. Eine externe LED ist nicht
nötig.

![Kombinierte Verdrahtung von HC-SR04 und passivem Buzzer als Näherungsalarm](../../diagrams/proximity-alarm-de.png)

Baut schichtweise:

1. Stoppt die einzelnen Tests und trennt USB.
2. Lasst den geprüften Sensor-Spannungsteiler und die getestete Buzzer-Schaltung
   an ihren Positionen. Ergänzt nichts; der kombinierte Schaltplan zeigt denselben Aufbau.
3. Vergleicht jede Verbindung mit der HTML-Tabelle.
4. Lasst 5 V, Spannungsteiler, Transistor `C/B/E` und gemeinsame Masse von
   einer Lehrkraft prüfen.
5. Verbindet USB wieder und führt die einzelnen Sensor- und Buzzer-Tests erneut
   aus, bevor ihr das kombinierte Programm startet.

Wählt Grenzwerte und dokumentiert sie:

| Zustand | Entfernungsregel | LED | Ton |
|---|---|---|---|
| safe | | | |
| caution | | | |
| stop | | | |
| invalid | kein Echo | | |

Anforderungen:

- `measure_distance_cm()` gibt eine Zahl oder `None` zurück.
- `classify_distance()` gibt einen Zustands-String zurück.
- Ungültige Eingaben dürfen nie einen Daueralarm auslösen.
- Der Ton wird dringlicher, je näher der Gegenstand kommt.
- Nach `Ctrl+C` sind LED und Buzzer aus.

## Plant das Produkt für morgen

Schreibt vier User Stories:

- „Wenn das Hindernis weit entfernt ist, möchte ich ___, damit ___.“
- „Wenn ich den caution-Bereich erreiche, möchte ich ___, damit ___.“
- „Wenn ich anhalten muss, möchte ich ___, damit ___.“
- „Wenn der Sensor nichts messen kann, möchte ich ___, damit ___.“

Schreibt danach Testfälle mit genauen Entfernungen, erwarteten Farben und
erwartetem Ton. Grenzwerte wie genau 25 cm sind besonders wichtig.

## Abschlussticket

Öffnet den [Test mit fünf Fragen](../../slides/exit-ticket.html?day=4&lang=de).
Beantwortet alle fünf Fragen vor der Abgabe. Falls der Versuch nicht erfolgreich
ist, lest die verlinkten Folien in einem neuen Tab und startet danach einen neuen
Versuch. Es ist nichts vorausgefüllt; Fragevarianten und Antwortreihenfolge ändern sich.
Notiert nach fünf richtigen Antworten das Passwort für die Präsentation von Tag 5.

Besprecht anschließend:

Warum gehört ein Timeout zum korrekten Verhalten und ist nicht nur ein
optionaler Zusatz?
