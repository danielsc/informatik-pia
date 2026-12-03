# Tag 2: Lasst es entscheiden

## Mission

Verwandelt physische Eingaben in Entscheidungen und baut anschließend eine
Reaktionszeit-Challenge.

**Python:** Boolean-Werte, Vergleiche, Casting, `if`/`elif`/`else`, `while`,
Listen, Indizes, `append`, `len`, `min`, `randint`, `ticks_ms`, `ticks_diff`<br>
**Hardware:** Taster, ADC, Potentiometer, PWM-LED<br>
## 1. Gemeinsam lernen, bevor ihr baut

Beginnt mit etwa 30 Minuten angeleiteten Erklärungen und kurzen Thonny-Versuchen.
**Ergänzt noch keine Bauteile auf dem Breadboard.** Die meisten Beispiele laufen
mit **Local Python 3** ohne Pico. LED und Uhr nutzen
**MicroPython (Raspberry Pi Pico)**; verwendet die geprüfte GP15-LED mit
220-Ω-Widerstand von Tag 1. Nutzt Taster und Potentiometer erst nach ihrem Aufbau.

### Typen und Casting

Ladet [day2_01_values_casting_de.py](../../code/day-2/day2_01_values_casting_de.py)
herunter. Sagt die Ausgaben voraus, startet mit Local Python 3 und ersetzt
`raw_value = 32768` durch `raw_value = 65535`:

```python
raw_value = 32768
fraction = raw_value / 65535
percent = int(fraction * 100)
```

Ein `int` ist eine ganze Zahl; ein `float` hat einen Dezimalteil. Eine Division
erzeugt einen Float. Casting mit `int(...)` erzeugt eine ganze Zahl, indem
der Dezimalteil wegfällt. Prüft dies mit `print(type(percent))`.

### Boolean-Bedingungen und Verzweigungen

Ladet [day2_02_boolean_decisions_de.py](../../code/day-2/day2_02_boolean_decisions_de.py)
herunter und nutzt Local Python 3. Ein Vergleich erzeugt `True` oder `False`,
einen Boolean-Wert. `=` weist zu; `==` prüft Gleichheit; `!=` prüft Ungleichheit.
Sagt `score < 350` erst für `score = 347`, dann für `score = 350` voraus.

`not` kehrt einen Wahrheitswert um; `and` braucht beide Bedingungen; `or`
mindestens eine. `pressed`, `ready` und `waiting` sind hier erfundene Werte,
keine Hardwaremessungen. Ändert einen Wert und besprecht die neue Antwort.

Ladet vor den Verzweigungen
[day2_02_if_basics_de.py](../../code/day-2/day2_02_if_basics_de.py) herunter.
`if ready:` bedeutet „wenn ready wahr ist, dann …“. Der Doppelpunkt und
die vier Leerzeichen vor jeder Anweisung markieren den bedingten Block;
Python verwendet kein `then`. Sagt die Ausgabe für `ready = True` voraus,
testet sie und ändert den Wert zu `False`. Die nicht eingerückte Ausgabe
`print("Fertig")` läuft in beiden Fällen.

`if` prüft eine Bedingung, `elif` bei Bedarf eine weitere, und `else` übernimmt
den übrigen Fall. Nur der erste passende Zweig läuft:

```python
percent = 45
if percent < 20:
    print("aus")
elif percent <= 70:
    print("schwach")
else:
    print("hell")
```

Testet 10, 45 und 92, dann genau 20 und 70. Einrückung gruppiert die
Anweisungen eines Zweigs. Für dieselben Verzweigungen ohne neue Verkabelung
ladet [day2_03_led_brightness_de.py](../../code/day-2/day2_03_led_brightness_de.py)
herunter, wechselt zu MicroPython und ändert nur `percent`. Die geprüfte LED
von Tag 1 zeigt die Helligkeit drei Sekunden lang und schaltet danach aus.

**PWM (Pulse-Width Modulation)** schaltet einen Ausgang schnell ein und aus.
Der Tastgrad ist der Anteil der Einschaltzeit: Mehr Einschaltzeit macht die
LED heller. `duty_u16(0)` ist aus, `20000` schwach, `65535` ganz an. GPIO
schaltet weiterhin zwischen 0 V und 3.3 V, nicht auf eine konstante
Zwischen-Spannung. **ADC (Analog-Digital-Wandler)** übernimmt die andere
Aufgabe: eine Eingangsspannung als Zahl lesen. Später stellt der GP26-Drehknopf
ungefähr 0–3.3 V als `0`–`65535` dar. Niemals VBUS/5 V am Drehknopf verwenden.

### While wiederholt, solange eine Boolean-Bedingung wahr ist

Ladet [day2_04_while_conditions_de.py](../../code/day-2/day2_04_while_conditions_de.py)
herunter. Nutzt Local Python 3, sagt die Ausgabe voraus und ersetzt 3 durch 5:

```python
remaining = 3
while remaining > 0:
    print(remaining)
    remaining = remaining - 1
print("Fertig")
```

Wie `if` prüft `while` eine Boolean-Bedingung. Anders als `if` prüft es nach
jeder Wiederholung seines eingerückten Blocks erneut. Der veränderte Wert
`remaining` macht die Bedingung falsch und beendet die Schleife.
`while True` wird nie falsch: Die späteren Bauteiltests laufen bis Stop
oder `Ctrl+C`.

### Listen speichern mehrere Werte in einer Reihenfolge

Ladet [day2_05_lists_de.py](../../code/day-2/day2_05_lists_de.py) herunter.
Nutzt Local Python 3. Eckige Klammern umgeben eine Liste, Kommas trennen die
Elemente, und `[]` ist eine leere Liste:

```python
times = [410, 375, 522]
print(times[0])
times.append(330)
print(len(times))
print(min(times))
```

Ein Index wählt ein Element: `0` ist das erste, `-1` das letzte.
`times.append(330)` ergänzt ein Element am Ende. Die eingebaute Funktion
`len(times)` liefert die Anzahl; `min(times)` den kleinsten Wert, also die
schnellste Reaktionszeit. Sagt Anzahl und Minimum voraus, ersetzt 330 durch
390 und testet erneut. Eine leere Liste nicht indizieren und `min` erst
aufrufen, wenn ein Ergebnis enthalten ist.

### Zufall und vergangene Millisekunden

Bearbeitet zuerst den **Zwischentest auf Folie 19** der
[Tag-2-Präsentation](../../slides/de/day-2.html#/midquiz). Beantwortet alle fünf
Fragen und gebt sie ab. Ein Passwort ist für diesen Test nicht nötig; auch
falsche Antworten verhindern das Weitergehen nicht. Besprecht das Feedback.
Cookies merken Abschluss und Antworten für 30 Tage im selben Browser, auch
bei einem Sprachwechsel. Beim erneuten Besuch seht ihr wieder Ergebnis und
Rückmeldungen. Mit „Test wiederholen“ könnt ihr freiwillig einen neuen Versuch
starten; eure Freigabe bleibt erhalten. Ohne Abschluss führt spätere
Foliennavigation zurück zum Test.

Ladet [day2_06_random_timing_de.py](../../code/day-2/day2_06_random_timing_de.py)
herunter und nutzt MicroPython ohne neue Verkabelung.
`randint(1000, 3000)` wählt eine ganze Zahl einschließlich beider Grenzen.
**1000 ms = 1 Sekunde**; die zufällige Wartezeit beträgt also 1–3 Sekunden:

```python
wait_ms = randint(1000, 3000)
start_ms = ticks_ms()
sleep_ms(wait_ms)
end_ms = ticks_ms()
elapsed_ms = ticks_diff(end_ms, start_ms)
```

Die Datei enthält Importe und gibt gewählte sowie gemessene Wartezeit aus.
Startet zweimal und vergleicht; der Zufall kann denselben Wert erneut wählen.
`ticks_ms()` liest die Uhr; `ticks_diff(end, start)` berechnet vergangene
Millisekunden auch beim Überlauf der Uhr. Dieses Beispiel misst die Wartezeit.
Im Spiel beginnt die Messung erst beim Aufleuchten der LED, **nach** der
Zufallswartezeit.

## 2. Selbstständige Arbeit: Taster ergänzen

<a id="1-ein-taster-stellt-eine-boolean-frage"></a>


Trennt USB und behaltet die GP15-LED mit 220-Ω-Widerstand von Tag 1.
Holt den Taster, einen 10-kΩ-Widerstand und Jumperkabel.

[Öffnet das skalierbare HTML-Schaltbild des Kurses](../../diagrams/button-and-led-de.html).
Es zeigt die Pico-Anschlüsse, die Ausrichtung des Breadboards, die internen
Kontakte des Tasters und die Kontrollen vor dem Einschalten.

![Breadboard-Schaltung mit Taster und LED](../../diagrams/button-and-led-de.png)

Baut in dieser Reihenfolge:

1. Richtet den Pico wie gezeigt mit dem USB-Anschluss nach links aus.
2. Setzt den 6 × 6 mm großen Taster über die mittlere Rinne: A in f24/e24,
   B in f27/e27. Richtet die Beine vorsichtig aus, ohne sie mit Gewalt
   einzustecken; prüft die Passform am echten Bauteil.
3. Ergänzt den 10-kΩ-Pull-down; den 220-Ω-LED-Widerstand behalten.
4. Ergänzt Versorgung, GND und GP13 für den Taster; GP15 bleibt unverändert.
5. Eine Person liest die HTML-Verbindungstabelle laut vor, während die andere
   auf jedes Loch zeigt.

Ein Taster mit vier Beinen besitzt nur zwei elektrische Anschlüsse. Die beiden
linken, im Diagramm mit A markierten Beine sind immer verbunden. Dasselbe gilt
für die beiden rechten, mit B markierten Beine. Beim Drücken werden A und B
verbunden.

Prüft vor dem Anschließen von USB nach Möglichkeit mit einem Multimeter im
Durchgangsprüfmodus:

1. Zwei Beine desselben Anschlusses sollten auch bei losgelassenem Taster
   piepen.
2. Ein A-Bein und ein B-Bein sollten bei losgelassenem Taster nicht piepen.
3. Der A-zu-B-Test sollte nur bei gedrücktem Taster piepen.

Wenn ihr den Taster in denselben Löchern um 90 Grad dreht, kann die Eingabe
dauerhaft gedrückt wirken. Falls das Programm immer `Gedrückt: 1` ausgibt,
trennt USB und prüft die Ausrichtung, bevor ihr den Code ändert.

Führt
[`code/day-2/day2_07_button_decisions_de.py`](../../code/day-2/day2_07_button_decisions_de.py)
aus. Die Kursschaltung ist active-high:

```python
pressed = button.value()

if pressed:
    led.on()
else:
    led.off()
```

`if` wählt einen Pfad, wenn seine Boolean-Bedingung `True` ist; `else` wählt
den anderen Pfad. Das vorgegebene `while True` fragt den Taster immer wieder
ab, bis ihr Stop oder `Ctrl+C` drückt.

Der 10-kΩ-Pull-down-Widerstand verbindet GP13 mit GND. Bei losgelassenem
Taster liest GP13 `0`. Drücken verbindet GP13 mit 3.3 V und ergibt `1`.
Python behandelt `0` in einer Bedingung als falsch und `1` als wahr:
`if pressed:` bedeutet direkt „wenn der Taster gedrückt ist“. Der Eingang
erkennt Spannung, nicht Strom.

`not` kehrt einen Wahrheitswert um: `not True` ist `False`, `not False` ist
`True`. `not pressed` bedeutet also „der Taster ist nicht gedrückt“.
`and` verlangt zwei wahre Bedingungen, `or` mindestens eine. Setzt für die
folgenden Beispiele zuerst `score = 1` und `time_is_up = False`.

Sagt diese Ausdrücke voraus, bevor ihr sie ausprobiert:

```python
pressed == True
not pressed
pressed and score > 0
pressed or time_is_up
```

### Die while-Bedingung am geprüften Taster anwenden

Ladet eine getrennte Kopie des Tastertests herunter. Importe, Einrichtung und
`finally` behalten; nur den Inhalt von `try` durch eine der folgenden
Schleifen ersetzen. Danach außerhalb der Schleife
`print("Warten beendet")` ergänzen. Starten, Tasterzustand ändern und
anschließend die andere Schleife vergleichen. Originaltest für Fehlersuche behalten.

```python
while button.value():
    sleep_ms(10)
```

Dies wiederholt, solange gedrückt, und endet beim Loslassen.

```python
while not button.value():
    sleep_ms(10)
```

Dies wiederholt, solange losgelassen, und endet beim Druck. Vor dem Start
besprechen, welche Boolean-Bedingung wahr ist. Stop oder `Ctrl+C` unterbricht
einen Wartevorgang.

<a id="2-von-der-analogen-welt-zu-zahlen"></a>

## 3. Taster behalten; Potentiometer ergänzen

Ein digitaler Eingang hat zwei Zustände. Ein Potentiometer kann viele Werte
liefern. Trennt USB, **lasst die Taster-und-LED-Schaltung unverändert** und
ergänzt den **PENGLIN 3386P, 10 kΩ**, direkt auf dem Breadboard. Die drei
versetzten Pins müssen in getrennte Kontaktstreifen: **Pin 3 → 3.3 V,
Pin 2 (Schleifer) → GP26/ADC0, Pin 1 → GND**. Niemals VBUS/5 V verwenden.
Beachtet die [Passform- und Pinprüfung](WIRING_AND_SAFETY.md#schrittweise-schaltung-mit-taster-potentiometer-und-pwm-led).

Öffnet das
[skalierbare, barrierearme Diagramm für Potentiometer und LED](../../diagrams/potentiometer-and-led-de.html),
um die genauen Breadboard-Kontakte und die Verbindungstabelle zu sehen.

![Schrittweise erweiterte Tag-2-Schaltung mit beibehaltenem Taster und Potentiometer an ADC0](../../diagrams/potentiometer-and-led-de.png)

Eine Person baut, die andere prüft stromlos Diagramm, Tabelle und Pins.
Erst danach USB wieder anschließen und den kleinsten Test starten.
Das nächste Programm verwendet GP13 nicht. Der angeschlossene Taster
beeinflusst den Potentiometer-Test daher nicht.

Führt
[`code/day-2/day2_08_potentiometer_led_de.py`](../../code/day-2/day2_08_potentiometer_led_de.py)
aus.

Der Pico liest eine Zahl von 0 bis 65535:

```python
raw_value = knob.read_u16()
percent = int(raw_value / 65535 * 100)
```

### ADC und PWM zum Nachschlagen

**ADC = Analog-to-Digital Converter (Analog-Digital-Wandler).** Er macht aus
einer Eingangsspannung eine Zahl. Das Potentiometer verändert die Spannung
an GP26; `knob.read_u16()` stellt ungefähr 0–3.3 V als Zahl von `0` bis
`65535` dar.

**PWM = Pulse-Width Modulation (Pulsweitenmodulation).** Sie schaltet einen
Ausgang schnell aus und ein. Der **Tastgrad (duty cycle)** ist der Anteil der
Zeit, in dem er eingeschaltet bleibt: 10% ergibt eine schwach leuchtende LED,
90% eine helle. `led.duty_u16(...)` legt diesen Anteil mit `0` bis `65535`
fest. Der Pin wechselt zwischen ungefähr 0 V und 3.3 V; er liefert keine
gleichbleibende Zwischen-Spannung. **ADC liest den Drehknopf; PWM steuert die
Helligkeit.**

Mit `Pin(..., Pin.IN).value()` an GP26 würdet ihr nur `0` oder `1` lesen,
nicht die Drehknopfposition. Der Umschaltpunkt liegt nicht garantiert in
der Mitte. Für eine ausdrückliche Prüfung der oberen Hälfte verwendet
`knob.read_u16() >= 32768`.

Hier wandelt `int(...)` durch Casting einen Float in einen Integer um. Notiert
Werte nahe 0 %, 25 %, 50 %, 75 % und 100 %. Echte Messwerte sind nicht exakt.

Die PWM-Helligkeit verwendet einen Wert von 0 bis 65535:

```python
led.duty_u16(0)      # aus
led.duty_u16(20000)  # schwach leuchtend
led.duty_u16(65535)  # maximale Helligkeit
```

Ein `elif` fügt einen weiteren möglichen Pfad hinzu. Python führt nur den
ersten Zweig aus, dessen Bedingung wahr ist:

```python
if points >= 10:
    print("Gold")
elif points >= 5:
    print("Silber")
else:
    print("Bronze")
```

### Schwellenwert-Challenge

Ändert das Programm so, dass die LED:

- unter 20 % aus ist;
- von 20 % bis 70 % schwach leuchtet;
- über 70 % hell leuchtet.

Verwendet `if`, `elif` und `else`.

## Tagesprojekt: Reaktionszeit-Challenge

Lasst die vollständige Schaltung verbunden. Das Reaktionsspiel nutzt den
Taster an GP13 und die LED an GP15; das Potentiometer an GP26 wird einfach
ignoriert. Beginnt mit
[`code/day-2/day2_09_reaction_game_1_starter_de.py`](../../code/day-2/day2_09_reaction_game_1_starter_de.py).
Der Starter enthält Importe, Pin-Einrichtung, eine leere `scores`-Liste,
sicheres Ausschalten und eine **funktionierende Zeitmessung für eine Runde**.
Testet das zuerst. Ergänzt dann die TODOs für Speicherung, Ergebnisentscheidung
und drei Runden. Die folgenden Schritte begleiten eure selbstständige Arbeit.

### So funktioniert das Spiel

Lasst den Taster los und wartet. Sobald die LED aufleuchtet, drückt ihr so
schnell wie möglich. Ein am Ende der zufälligen Wartezeit noch gedrückter Taster ist ein **Fehlstart**:
Dieser Versuch zählt nicht, und ihr versucht es erneut. Spielt drei gültige
Runden und vergleicht eure Reaktionszeiten. Die erste Version hat zwei
Ergebniskategorien.

### Schritt 1: Runde starten und Plan besprechen

Haltet den Taster gedrückt und startet den Starter in Thonny. Findet diese
Schritte im vorgegebenen Code, erklärt ihre Reihenfolge und ergänzt mit `#`
Kommentare zu den Aufgaben der jeweiligen Zeilen:

- warten, bis der Taster losgelassen ist;
- eine zufällige Wartezeit festlegen, `Macht euch bereit...` ausgeben und warten;
- danach den Taster prüfen; ist er noch gedrückt, einen Fehlstart ohne Ergebnis melden;
- die LED einschalten und die Startzeit speichern;
- warten, solange der Taster losgelassen ist;
- die vergangene Zeit berechnen und die LED ausschalten;
- die Reaktionszeit ausgeben.

Testet eine korrekte Messung und einen Frühstart. Speicherung, Einordnung
und drei Runden ergänzt ihr in den nächsten Schritten.

### Schritt 2: Zeitmessung verstehen und Ergebnis speichern

Diese Funktionen wurden im gemeinsamen Einstieg eingeführt:

- `randint(1000, 3000)` wählt die Wartezeit in Millisekunden;
- `sleep_ms(wait_ms)` wartet diese Zeit;
- `sleep_ms(1)` wartet kurz zwischen den Prüfungen;
- `ticks_ms()` speichert einen Zeitstempel;
- `ticks_diff(end, start)` berechnet die vergangenen Millisekunden.

Testet die vorgegebene Runde, bevor ihr die äußere Spielschleife hinzufügt.
Nach dem Tastendruck muss die LED ausgehen und die Shell eine glaubwürdige
Reaktionszeit ausgeben. Denkt daran: Dieser active-high-Taster liest `0`, wenn
er losgelassen ist, und `1`, wenn er gedrückt ist. Verwendet eine
`while`-Schleife, um auf das Loslassen zu warten, und eine weitere, um auf den
Tastendruck zu warten.

Haltet die zufällige Wartezeit einfach und prüft danach den Taster vor dem
Einschalten der LED:

```python
sleep_ms(wait_ms)
```

Prüft danach mit `if button.value():` auf einen Fehlstart. LED und Reaktionsmessung stehen bereits im `else`-Zweig. Ergänzt dort für
TODO 1 `scores.append(reaction_ms)`, niemals im Fehlstart-Zweig. Diese Grundversion erkennt einen
beim Start gehaltenen Taster, aber keinen während der Wartezeit bereits
losgelassenen Druck.

Gebt die Liste `scores` mit einem passenden `print()`-Befehl aus.
Prüft erneut: Wie verändert sich die Liste bei einem Fehlstart und bei
einer korrekten Messung?

### Schritt 3: Fügt eine Entscheidung hinzu

Schreibt eure eigene `if`/`else`-Anweisung:

- unter 350 ms wird `Schnell!` ausgegeben;
- ab 350 ms wird `Übt weiter!` ausgegeben.

Besprecht zuerst 349, 350 und 351 ms im Team. Fügt die Entscheidung passend
im gültigen Zweig ein und testet. Fühlt sich 350 ms zu schnell oder zu langsam
an? Passt den Grenzwert an und sagt voraus, welche Ergebnisse sich ändern.

### Schritt 4: Macht aus einer Runde drei

Umschließt die funktionierende Runde mit:

```python
while len(scores) < ROUNDS:
    # hier steht euer getesteter Code für eine Runde
```

Dies ist eine begrenzte, keine endlose Schleife. Sie endet, sobald die Liste
drei Ergebnisse enthält. Die Warteschleifen für den Taster enden, wenn sich
sein Zustand ändert.

Fügt jeden Wert `reaction_ms` mit `append` zu `scores` hinzu. Gebt nach dem
Ende der Schleife die gesamte Liste und mit `min(scores)` das schnellste
Ergebnis aus.

Das vorgegebene `try`/`finally`-Gerüst nutzt das Aufräummuster von Tag 1.
Lasst es stehen. Verwendet
[`code/day-2/day2_09_reaction_game_2_solution_de.py`](../../code/day-2/day2_09_reaction_game_2_solution_de.py)
nur zur Wiederherstellung oder zum Vergleich, nachdem eure Version mit drei
Runden funktioniert.

### Erweiterungen

Wählt erst eine Erweiterung, wenn die Grundversion funktioniert:

- berechnet den Durchschnitt mit `sum(scores) / len(scores)`;
- fügt mit `elif` eine dritte Ergebniskategorie hinzu;
- feiert eine persönliche Bestzeit;
- erweitert das Spiel auf fünf Runden;
- erstellt eine Version für zwei Personen.

Die optionale Datei
[`code/day-2/day2_09_reaction_game_3_extension_de.py`](../../code/day-2/day2_09_reaction_game_3_extension_de.py)
ergänzt nach der funktionierenden Grundversion fünf Runden, eine dritte
Ergebniskategorie und einen Durchschnitt. Sie prüft außerdem während der
Wartezeit auf Tastendrücke, auch wenn diese vor ihrem Ende losgelassen werden.
Diese zusätzliche Logik ist optional.

### Checkliste für die Vorführung

- Zeigt eine vollständige Runde mit Zeitmessung.
- Zeigt alle drei gespeicherten Ergebnisse.
- Zeigt einen Fehlstart und dass dabei kein Ergebnis hinzugefügt wird.
- Erklärt, warum das Hauptprogramm eine `while`-Schleife braucht.
- Zeigt auf den Boolean-Ausdruck, der einen Wartevorgang beendet.
- Erklärt, warum jedes Ergebnis ein Integer ist.

## Abschlussticket

Öffnet den [Test mit fünf Fragen](../../slides/exit-ticket.html?day=2&lang=de).
Beantwortet alle fünf Fragen vor der Abgabe. Falls der Versuch nicht erfolgreich
ist, lest die verlinkten Folien in einem neuen Tab und startet danach einen neuen
Versuch. Es ist nichts vorausgefüllt; Fragevarianten und Antwortreihenfolge ändern sich.
Notiert nach fünf richtigen Antworten das Passwort für die Präsentation von Tag 3.

Besprecht anschließend:

Schreibt eine Bedingung, die wahr ist, wenn `reaction_ms` mindestens 200 und
kleiner als 500 ist. Beschreibt anschließend, welche Werte genau auf den beiden
Grenzen liegen.
