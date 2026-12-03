# Tag 1: Bringt Licht ins Spiel

## Mission

Am Ende des Tages sendet euer Code eine geheime Nachricht mit Licht.

**Zwei Phasen heute:** zuerst gemeinsam lernen, mit etwa 30 Minuten kurzen
Thonny-Versuchen. Danach baut und testet ihr die externe LED gemeinsam mit
der Lehrkraft. Steckt Bauteile und Kabel Schritt für Schritt; USB bleibt bis
zur Schaltungsprüfung getrennt. Sobald die LED bei allen funktioniert,
beginnt auf Folie 27 die selbstständige Arbeit zu zweit am **geheimen Signal**.
Folgt den Projektschritten in eurem Tempo.

**Python:** Interpreter, Skript, `print`, Strings, Integer, Floats, Variablen,
Zuweisung, Kommentare, Importe, Fehler, `try`/`finally`<br>
**Hardware:** eingebaute LED, externe LED, GPIO-Ausgang<br>
## 1. Lernt den Interpreter kennen

Beginnt ohne Pico. Öffnet Thonny und wählt unten rechts **Lokales Python 3**
(Thonnys eingebautes Python), nicht MicroPython. Bei englischer Oberfläche
heißt es **Local Python 3**. Diese ersten Beispiele laufen auf eurem Computer.
Fehlt die Dateiansicht, wählt **Ansicht → Dateien**.

Gebt in Thonnys Shell jeweils eine Zeile ein:

```python
print("Hallo, Pico!")
2 + 3
```

Besprecht:

- Ein String ist Text in Anführungszeichen.
- Ein Integer ist eine ganze Zahl.
- Ein Float enthält eine Dezimalstelle.
- Ein Ausdruck erzeugt einen Wert.
- Ein Interpreter führt Code aus.

Nachdem ihr diese Typen besprochen habt, fragt ihr Python mit `type(...)`,
welchen Typ ein Wert hat:

```python
type("hallo")
type(42)
type(0.5)
```

Erzeugt absichtlich drei Fehler. Lest jeweils die letzte Zeile der
Fehlermeldung:

```python
print("fehlendes Anführungszeichen)
pritn("falsch geschriebener Name")
10 / 0
```

Fehler liefern Informationen. Sie bedeuten nicht, dass ihr gescheitert seid.

### Ein Skript auf dem Computer ausführen

1. Klickt auf <a href="../../code/day-1/day1_00_first_script_de.py" download="day1_00_first_script_de.py"><code>day1_00_first_script_de.py</code></a>,
   um die Datei nach **Downloads** herunterzuladen. Fragt der Browser nach
   dem Speicherort, wählt **Downloads** und behaltet den Dateinamen mit `.py` bei.
2. Öffnet in Thonny **links unter Dateien** den Ordner **Downloads** auf eurem
   Computer. Fehlt die Dateiansicht, wählt **Ansicht → Dateien**; bei englischer
   Oberfläche **View → Files**. Öffnet **`day1_00_first_script_de.py`** mit einem
   Doppelklick im Editor.
3. Lasst **Lokales Python 3** ausgewählt. Sagt die Ausgabe voraus und klickt
   dann auf den **grünen Play-Button (Run)**. Die Ausgabe erscheint in der Shell.

Im Editor seht ihr jetzt ein **Skript**: Anweisungen, die in einer `.py`-Datei
gespeichert sind. Python führt sie von oben nach unten aus. Klickt erneut auf
den grünen Play-Button, um die ganze Abfolge zu wiederholen:

```python
print("Drei...")
print("Zwei...")
print("Eins...")
print("Hallo, physische Welt!")
```

Ersetzt nun den Inhalt derselben Datei durch das folgende Beispiel, um Pausen
einzubauen. Sagt die Reihenfolge der Meldungen und die Pausen voraus, wählt
**Datei → Speichern** und klickt dann auf den **grünen Play-Button (Run)**:

```python
from time import sleep

print("Drei...")
sleep(1)
print("Zwei...")
sleep(1)
print("Eins...")
```

Mit `import` nutzen wir fertige Werkzeuge. Python bündelt diese in **Modulen**.
`from time import sleep` stellt die Pausenfunktion `sleep` aus dem Modul `time`
bereit, Pythons Werkzeugkasten für Zeitaufgaben. Der Import pausiert das
Programm noch nicht; `sleep(1)` wartet eine Sekunde. Ihr braucht weder Pico
noch Verkabelung.

## 2. Euer erstes Programm mit sichtbarer Wirkung

Wartet, bis eure Lehrkraft die Picos austeilt und die Platine vorstellt. Der
Pico ist eine Mikrocontroller-Platine, die Python mit **MicroPython** ausführt
und Sensoren auslesen sowie elektronische Bauteile steuern kann.

Verbindet den Pico per USB und wechselt dann in Thonny von **Lokalem Python 3**
zu **MicroPython (Raspberry Pi Pico)**. Lasst den Port **automatisch erkennen**.
Prüft, ob `>>>` in der Shell erscheint; Code läuft jetzt auf dem Pico, nicht
mehr auf eurem Computer. Die eingebaute LED braucht keine externe Verkabelung.

1. Klickt auf <a href="../../code/day-1/day1_01_hello_pico_de.py" download="day1_01_hello_pico_de.py"><code>day1_01_hello_pico_de.py</code></a>,
   um die Datei nach **Downloads** herunterzuladen. Fragt der Browser nach
   dem Speicherort, wählt **Downloads**.
2. Öffnet in Thonny **links unter Dateien** den Ordner **Downloads auf eurem
   Computer** und klickt **`day1_01_hello_pico_de.py`** doppelt an. Lasst die Datei auf
   dem Computer, nicht auf dem Pico. Prüft den Namen im Editor-Tab: Dies ist
   eine andere Datei als `day1_00_first_script_de.py`.
3. Prüft vor dem Ausführen, ob **MicroPython (Raspberry Pi Pico)** ausgewählt
   ist. Der vorgegebene `try`-Block führt die Abfolge aus; `finally` schaltet
   die LED am Ende, bei einem Fehler oder bei Stop aus. Lasst beide Blöcke stehen.
4. Sagt die Reihenfolge der Meldungen und LED-Wechsel voraus und klickt dann
   auf den **grünen Play-Button (Run)**. Beobachtet Shell und eingebaute LED gemeinsam.

```python
from machine import Pin
from time import sleep

led = Pin("LED", Pin.OUT)

try:
    print("Drei...")
    led.on()
    sleep(1)

    print("Zwei...")
    led.off()
    sleep(1)

    print("Eins...")
    led.on()
    print("Hallo, physische Welt!")
    sleep(1)
finally:
    led.off()
```

Führt es erneut aus und vergleicht Vorhersage und Beobachtung. Ändert dann die
Wörter und die Wartezeit, speichert und klickt wieder auf den grünen Play-Button.

`Pin("LED", Pin.OUT)` erzeugt ein Ausgangsobjekt. Der Aufruf `led.on()` ändert
eine Spannung und damit die reale Welt.

## 3. Variablen geben Werten Namen

Eine **Variable** ist ein Name für einen Wert. Euer Programm kann diesen Namen
später verwenden, und ihr könnt derselben Variable einen neuen Wert geben.

Ein kurzes Beispiel weist einen Wert zu und verwendet dann die Variable:

```python
message = "Team Komet"
print(message)
```

Die Shell zeigt `Team Komet`, nicht das Wort `message`: `print(message)` nutzt
den Wert der Variable.

Führt [`code/day-1/day1_02_variable_blink_de.py`](../../code/day-1/day1_02_variable_blink_de.py)
aus.

Ändert nur diese Werte:

```python
message = "Team Komet"
on_time = 0.15
off_time = 0.35
```

In `on_time = 0.15` ist `on_time` der Variablenname und `0.15` sein Wert.
Das `=` weist den Wert zu; es fragt nicht, ob zwei Dinge gleich sind.
Jeder der drei Lichtsignal-Blöcke nutzt `sleep(on_time)` für seine EIN-Pause.
Ändert die einzige Zuweisung zu `on_time = 1.5`: Alle drei EIN-Pausen dauern
jetzt 1.5 Sekunden. Bearbeitet die drei Aufrufe von `sleep(on_time)` nicht.
Die AUS-Pausen bleiben bei 0.35 Sekunden, weil `off_time` unverändert ist.
Der Name bleibt gleich; sein Wert ändert sich an allen Verwendungsstellen.

Welche Änderung beeinflusst den Text und welche beeinflussen das Timing? Warum
sind die Zeitwerte Floats und keine Strings?

Die Datei wiederholt absichtlich drei ähnliche Codeblöcke. Ihr müsst sie noch
nicht kürzen. Tag 2 führt `while`-Schleifen ein; an Tag 3 nutzt ihr
`for`-Schleifen und Funktionen, um solche Wiederholungen zu vermeiden.

### Kommentare sind Notizen für Menschen

Ein **Kommentar** ist eine Notiz im Code für die Menschen, die ihn lesen.
Beginnt ihn mit `#`; er reicht bis zum Ende dieser Zeile.
Python ignoriert den Kommentar.

Findet diese Stelle in der gerade ausgeführten Datei `day1_02_variable_blink_de.py`:

```python
# Ein kurzes Lichtsignal beginnt unser Signal
led.on()
sleep(on_time)
led.off()
```

Die erste Zeile erklärt den Zweck des Lichtsignals; sie gibt keinen Text aus.
Die drei anderen Zeilen schalten die LED ein, warten und schalten sie wieder aus.
Würden andere Wörter nach `#` das Lichtmuster ändern?

## 4. Baut eine externe LED

Baut diese erste Schaltung mit der ganzen Klasse. Folgt der Lehrkraft beim
Stecken und Verkabeln und wartet vor dem nächsten Schritt. Testet erst nach
der stromlosen Partnerkontrolle und der Freigabe durch die Lehrkraft.

### Eine Person baut, die andere prüft

Für die erste LED und jede spätere Erweiterung gilt: Programm stoppen und USB
trennen; eine Person steckt Bauteile und Kabel; die andere vergleicht jede
Verbindung, jeden Widerstand und die Polung mit Diagramm und Tabelle.
Erst nach der Partnerkontrolle USB verbinden und den kleinsten Test starten.
Vor jeder Korrektur erneut stoppen und USB trennen.

### So verbindet das Breadboard die Kontakte

Seht euch das [markierte Vorlagen-Breadboard mit Verbindungstabelle](../../diagrams/breadboard-connectivity-de.html) an:

![Breadboard aus der Vorlage mit markierten Fünferstreifen, getrennten Seiten der Mittelrinne und verbundener Schienenreihe](../../diagrams/breadboard-connectivity-de.png)

**1:** Die fünf Löcher f–j einer Spalte sind verbunden; die Nachbarspalte ist getrennt.
**2:** a–e bilden eine eigene Gruppe, ohne Verbindung über die Mittelrinne.
**3:** Löcher entlang einer Schienenreihe sind verbunden, getrennt von anderen Reihen.
Die Markierungen zeigen verborgene Metallstreifen, keine zusätzlich benötigten Kabel.
Die Buchstaben laufen von a unten bis j oben. In jedem Schienenpaar liegt Blau
(−) über Rot (+), passend zum Workshop-Breadboard.

Untersucht das Breadboard bei getrennter USB-Verbindung:

- Jeder Fünferstreifen im Steckfeld ist intern verbunden.
- Die mittlere Rinne trennt beide Steckfelder; gegenüberliegende Löcher
  sind **nicht** miteinander verbunden.
- Die langen äußeren Versorgungsschienen sind von den Steckfeldern und
  voneinander getrennt. Manche sind in der Mitte unterbrochen: Prüft den
  Durchgang bei getrennter Stromversorgung.
- Eine rote Linie ist nur eine Markierung, keine Spannungsquelle. Erst der
  Anschluss an die passende Pico-Versorgung macht daraus 3.3 V oder 5 V.
  Verbindet diese Spannungen niemals miteinander.
- Steckt nur ein Bein oder Kabelende in jedes Loch. Nutzt separate Löcher
  desselben verbundenen Streifens, um Bauteile miteinander zu verbinden.

Trennt zuerst die USB-Verbindung.

Öffnet das
[skalierbare, barrierearme Diagramm für die gewöhnliche LED](../../diagrams/ordinary-led-de.html)
und baut die Schaltung genau nach der Verbindungstabelle auf.

![Gewöhnliche rote LED an GP15 mit einem 220-Ohm-Widerstand](../../diagrams/ordinary-led-de.png)

Stellt die USB-Verbindung erst wieder her, nachdem beide aus dem Team Folgendes
geprüft haben:

- GP15 führt über einen 220-Ω-Widerstand zur LED;
- das lange und das kurze Bein der LED sind richtig ausgerichtet;
- GND und GP15 sind nicht direkt verbunden.

Erstellt eine Kopie von `code/day-1/day1_02_variable_blink_de.py`. Ersetzt in der Kopie
`Pin("LED", Pin.OUT)` durch `Pin(15, Pin.OUT)`. Führt dann zuerst den kleinsten
Test für die externe LED aus, bevor ihr das Muster ändert.

### Sicher stoppen mit `try`/`finally`

Lernt dieses Aufräummuster vor dem ersten Programm, das es verwendet:

```python
try:
    led.on()
    sleep(1)
finally:
    led.off()
```

Der eingerückte `try`-Block führt die Aufgabe aus. `finally` läuft, wenn
dieser Block verlassen wird: nach dem Ende, bei einem Fehler oder bei einer
Unterbrechung mit `Ctrl+C`. Die LED bleibt danach aus. Fehler werden nicht
versteckt; Thonny kann weiterhin `KeyboardInterrupt` anzeigen. Spätere
Programme verwenden das Muster für PWM und RGB-Pixel. Durch Trennen der
Stromversorgung wird kein Aufräumcode ausgeführt.

## 5. Fehlersuche als Staffel

Eure Lehrkraft gibt jedem Team einen Fehler:

- fehlende schließende Klammer;
- falscher Großbuchstabe;
- falsche Pin-Nummer;
- LED verkehrt herum;
- ein Kabel um eine Reihe versetzt;
- Code aus einem früheren Test läuft noch.

Beschreibt das Symptom, führt genau einen Test durch und notiert den Hinweis,
den das Ergebnis liefert. Ändert nicht wahllos gleichzeitig Code und
Verkabelung.

## Tagesprojekt: Geheime Signalmaschine

Hier beginnt die selbstständige Arbeit zu zweit (Folie 27), sobald die externe
LED bei jedem Team funktioniert. Folgt ab jetzt den Projektschritten in eurem Tempo.

Erfindet ein Signal mit:

- einem ausgegebenen Teamnamen;
- mindestens zwei benannten Zeitvariablen;
- kurzen und langen Lichtsignalen;
- einer deutlichen Pause zwischen den Signalgruppen;
- Kommentaren, die die Nachricht erklären;
- einem sauberen abschließenden `off`-Zustand.

Beginnt mit
[`code/day-1/day1_03_secret_signal_1_starter_de.py`](../../code/day-1/day1_03_secret_signal_1_starter_de.py).
Öffnet die Lösung erst, wenn eure eigene Nachricht funktioniert.

Mögliche Themen: Weltraumbake, Robotergruß, Leuchtturm, Torjubel oder
Morsecode-Initialen.

### Checkliste für die Vorführung

- Erkennt ein anderes Team, wo eine Signalgruppe endet und die nächste beginnt?
- Könnt ihr die Geschwindigkeit ändern, indem ihr nur Variablen bearbeitet?
- Könnt ihr den Unterschied zwischen Programm und Ausgabe erklären?

## Abschlussticket

Öffnet den [Test mit fünf Fragen](../../slides/exit-ticket.html?day=1&lang=de).
Beantwortet alle fünf Fragen vor der Abgabe. Falls der Versuch nicht erfolgreich
ist, lest die verlinkten Folien in einem neuen Tab und startet danach einen neuen
Versuch. Es ist nichts vorausgefüllt; Fragevarianten und Antwortreihenfolge ändern sich.
Notiert nach fünf richtigen Antworten das Passwort für die Präsentation von Tag 2.

Besprecht anschließend:

Vervollständigt den Satz: „Wenn Python `led.on()` ausführt, ist die Ausgabe
___, und wenn Python `print()` ausführt, ist die Ausgabe ___.“
