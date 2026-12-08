# Tag 3: Wiederverwendbar machen

## Mission

Ordnet wiederholten Code in Funktionen und erweckt acht RGB-Pixel zum Leben.

**Zwei Phasen heute:** etwa 30 Minuten gemeinsam Funktionen und Schleifen lernen,
mit Thonny-Beispielen und ohne neue Verkabelung. Danach arbeitet ihr zu zweit
in eurem Tempo: RGB ergänzen und testen, dann das Tagesprojekt Pixel Pet.
Die Folien kündigen das Ende der gemeinsamen Phase und den Projektstart an
und begleiten die einzelnen Schritte.

**Python:** Importe, Funktionen, Parameter, Rückgabewerte, Listen, Tupel,
`for`, `range`, Indizes, verschachtelte Schleifen, lokale Variablen<br>
**Hardware:** NEOPS8 mit acht RGB-LEDs, Potentiometer<br>
## 1. Lernt das RGB-Modul kennen

Lasst LED, Taster und Potentiometer von Tag 2 auf dem Board mit 63 Spalten
stecken. Ergänzt nur RGB-Modul und drei Kabel; der RGB-Test ignoriert GP13/GP15.

Schaut euch zuerst das Bauteil an: Es hat acht einzeln steuerbare RGB-LEDs.
Jede mischt Rot, Grün und Blau. Das Modul kann Farben, ein wanderndes Licht
oder eine Animation anzeigen.

Trennt die USB-Verbindung und folgt der
[8-RGB-Anschlusstabelle](WIRING_AND_SAFETY.md#neops8-acht-rgb-leds-in-einer-reihe).

Öffnet den
[skalierbaren, barrierearmen Schaltplan für das 8-RGB-Modul](../../diagrams/rgb8-module-de.html)
und verwendet die Anschlüsse `DIN`, `4–7VDC` und `GND` des NEOPS8. Lasst ihn
außerhalb des Breadboards und verwendet drei Stecker-Buchse-Kabelkabel:
Buchsen auf die Stiftkontakte des Moduls, Stecker ins Breadboard. Prüft
die Pin-Beschriftung statt nur die Kabelreihenfolge.

![NEOPS8: DIN direkt an GP16, Versorgung an der getrennten 5-V-Schiene; Drehknopf weiterhin an 3,3 V](../../diagrams/rgb8-module-de.png)

`4–7VDC` erhält 5 V von VBUS, `DIN` liegt direkt an GP16, `GND` an GND.
Die kurze Eingangsseite hat vier Anschlüsse: GND – DIN – 4–7VDC – GND
(Rückseite, Eingang rechts, von oben nach unten). Verbindet wie im Bild das
untere GND; das zweite GND bleibt frei. Nicht die Seite mit `DOUT` verwenden.
Lasst die obere 3,3-V-Schiene unverändert. Kontrolliert die Anschlüsse zu zweit
bei getrennter USB-Verbindung; erst dann USB verbinden und den Farbtest starten.

Die offizielle
[Freenove-NeoPixel-Lektion](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/6_NeoPixel.html)
verwendet eine eigene Bibliothek. Unser Code nutzt das eingebaute
MicroPython-Modul `neopixel`; ihr braucht also keine zusätzliche Datei.

Hier kommt ein weiterer Python-Typ: Ein **Tupel** bündelt Werte in fester
Reihenfolge. Für eine RGB-Farbe nutzen wir drei Werte in der Reihenfolge
Rot, Grün, Blau:

```python
RED = (30, 0, 0)
GREEN = (0, 30, 0)
BLUE = (0, 0, 30)
```

Bei `GREEN` ist Rot `0`, Grün `30` und Blau `0`.
Haltet die Werte niedrig; `255, 255, 255` ist unnötig hell.

Führt [`code/day-3/day3_01_neopixel_colours_de.py`](../../code/day-3/day3_01_neopixel_colours_de.py) aus.

Erzeugt das Hardwareobjekt, bevor ihr `pixels` verwendet:

```python
from machine import Pin
from neopixel import NeoPixel

PIXEL_PIN = 16
PIXEL_COUNT = 8
pixels = NeoPixel(Pin(PIXEL_PIN), PIXEL_COUNT)
```

`pixels` ist ein `NeoPixel`-Objekt, keine normale Liste. Es speichert ein
RGB-Tupel pro LED und erlaubt Indizes wie eine Liste: `pixels[0]` ist die
erste LED, `pixels[7]` die letzte. `pixels.fill(colour)` ändert alle
gespeicherten Farben; `pixels.write()` sendet sie an die echten LEDs.

Das erste Programm wiederholt für jede Farbe dasselbe Muster aus Füllen,
Anzeigen, Ausgeben und Warten. Lasst diese Wiederholung vorerst stehen. In den
nächsten Abschnitten verbessert ihr sie mit Funktionen und Schleifen.

## 2. Funktionen benennen wiederverwendbare Aufgaben

Ihr habt bereits eingebaute Funktionen und Hardwarefunktionen wie
`print(...)`, `sleep_ms(...)` und `pixels.fill(...)` aufgerufen. Ein
**Argument** ist ein Wert, der in den Klammern übergeben wird.

Der kurze Aufruf-Test
[`day3_00_function_calls_de.py`](../../code/day-3/day3_00_function_calls_de.py)
läuft mit **MicroPython auf dem Pico** und importiert `sleep_ms` aus `time`.
Die anderen hardwarefreien Funktions- und Schleifenübungen stehen in
[`day3_00_functions_and_loops_de.py`](../../code/day-3/day3_00_functions_and_loops_de.py)
und laufen auch mit lokalem Python 3.

Eine selbst definierte Funktion beginnt mit `def`:

```python
def level_to_colour(percent):
    if percent < 33:
        return (0, 0, 25)
    return (0, 25, 0)

colour = level_to_colour(20)
```

`percent` ist ein Parameter: der lokale Name, der ein Argument empfängt.
`return` gibt einen Wert an den aufrufenden Code zurück. Es gibt den Wert nicht
in der Shell aus.

Probiert diese kleinere Funktion in der Shell aus, bevor ihr eine Animation
bearbeitet:

```python
def doubled(number):
    return number * 2

print(doubled(4))
```

## 3. Eine `for`-Schleife besucht jedes Element oder jeden Index

Gebt zuerst eine bekannte Folge aus:

```python
for index in range(8):
    print(index)
```

`range(8)` erzeugt die Werte 0 bis 7. Die eingerückte Zeile läuft einmal für
jeden Wert, und `index` speichert den aktuellen Wert. Genau das sind die
gültigen Pixelindizes.

Erzeugt `pixels` wie oben, füllt alle acht Einträge mit schwachem Blau
und sendet dann die Farben ans Modul:

```python
for index in range(PIXEL_COUNT):
    pixels[index] = (0, 0, 20)
pixels.write()
```

Erwartung: Alle acht LEDs leuchten schwach blau. Ändert einen Index auf
ein schwach rotes Tupel und ruft erneut `pixels.write()` auf; nur diese LED
sollte ihre Farbe ändern.

Welchen Fehler erwartet ihr bei `pixels[8]`?

Führt [`code/day-3/day3_02_pixel_functions_de.py`](../../code/day-3/day3_02_pixel_functions_de.py)
aus. Findet:

- eine Funktion ohne Parameter;
- eine Funktion mit zwei Parametern;
- eine lokale Variable;
- einen mit `return` zurückgegebenen Wert;
- verschachtelte Schleifen.

Erklärt, warum eine zurückgegebene Farbe besser wiederverwendbar ist als eine
ausgegebene Farbe.

Ordnet jedem Funktionsnamen seine Aufgabe zu. Ergänzt am Ende jeder Codezeile
einen erklärenden `#`-Kommentar, ohne die Programmlogik zu ändern.

Die letzten beiden Schleifen in dieser Datei sind verschachtelt: Für jeden
Wert der äußeren Schleife erledigt die innere Schleife ihre gesamte Arbeit.
Verfolgt zuerst ein Beispiel mit zwei Elementen auf Papier.

## 4. Schreibt jeweils eine Funktion

Implementiert und testet diese Funktionen nacheinander:

```python
def show_colour(colour):
    ...

def chase(colour, delay_ms):
    ...

def level_to_colour(percent):
    ...
```

Eine Funktion ist ein Versprechen: Mit passenden Eingaben erledigt sie genau
eine benannte Aufgabe.

## Tagesprojekt: Pixel Pet

Lasst den NEOPS8 an GP16 mit **5 V von VBUS** und GND verbunden.
Das Potentiometer von Tag 2 bleibt an GP26 mit **3,3 V** und GND.
LED und Taster bleiben ebenfalls liegen;
dieses Programm nutzt sie nicht.

Verwendet das vollständige
[NeoPixel-und-Potentiometer-Diagramm mit Verbindungstabelle](../../diagrams/neopixel-and-potentiometer-de.html):

![Acht RGB-Pixel über Jumperkabel angeschlossen und ein Potentiometer an GP26](../../diagrams/neopixel-and-potentiometer-de.png)

Behaltet die drei RGB-Verbindungen und prüft die vorhandenen Potentiometer-Verbindungen:

| Potentiometer-Pin | Verbindung |
|---|---|
| Pin 3 | obere 3,3-V-Schiene, niemals die 5-V-Schiene des NEOPS8 |
| Pin 2, veränderliche Spannung | GP26 / ADC0 |
| Pin 1 | gemeinsame GND-Schiene |

Stoppt den RGB-Test und trennt USB. Kontrolliert zu zweit die drei RGB- und
die drei vorhandenen Potentiometer-Verbindungen, ohne sie neu aufzubauen.
Verbindet USB wieder und gebt die ADC-Rohwerte aus, bevor ihr mit dem Pixel Pet beginnt.

Beginnt mit
[`code/day-3/day3_03_pixel_pet_1_starter_de.py`](../../code/day-3/day3_03_pixel_pet_1_starter_de.py).
Der Drehknopf steuert die „Energie“ des Tiers:

- 0-32%: sleepy, langsames blaues Pulsieren;
- 33-65%: curious, ein wanderndes grünes Pixel;
- 66-100%: excited, schnelle Farbwechsel.

Anforderungen:

- Eine Funktion liest den Energie-Prozentwert und gibt ihn zurück.
- Eine Funktion entscheidet den Zustand und gibt ihn zurück.
- Je eine Funktion zeigt jeden Zustand an.
- Mindestens eine `for`-Schleife besucht alle Pixel.
- Mindestens eine Animation verwendet einen Pixelindex.
- Die Schleife gibt Energie und Zustand zum Debuggen aus.

Der vorgegebene `try`/`finally`-Block schaltet beim Programmende alle Pixel
aus. Es ist das Aufräummuster von Tag 1; lasst es stehen.

Bearbeitet zuerst die Messung: Gebt `raw_value` mit `print()` innerhalb von
`read_energy_percent()` aus und dreht den Knopf. Gebt danach einen passenden
Wert von 0–100 mit `return` zurück (Tipp: Anfang von Tag 2). Ergänzt dann
`choose_state()` mit `if`, `elif`, `else` und den drei Zustandsnamen.

Ersetzt in jeder Animationsfunktion `pass` durch euren Code. Nutzt bekannte
Schleifen: Zählt mit `range(7)` und setzt `blue = step * 5`
für sieben Stufen zunehmender Blauhelligkeit (0, 5, 10, 15, 20, 25, 30).
Füllt alle Pixel mit der Farbe, sendet sie und pausiert; schaltet sie danach aus.
Verwendet `range(PIXEL_COUNT)` für das wandernde
grüne Pixel und durchlauft eine Liste von RGB-Tupeln für schnelle
Farbwechsel. Weder `range()` mit drei Argumenten noch `%` sind nötig.

### Zusatzideen

- Definiert Farben in einer Liste und durchlauft sie.
- Fügt eine „hungry“-Warnung hinzu, wenn die Energie zehn Messungen lang
  niedrig bleibt.
- Speichert die letzten fünf Messwerte und zeigt ihren Mittelwert an.
- Verwendet verschachtelte Schleifen für einen Lauf über zwei Runden.

### Demo-Checkliste

- Zeigt alle drei Wertebereiche.
- Erklärt einen Parameter und einen Rückgabewert.
- Erklärt, warum eure Funktionen leichter zu testen sind als eine lange
  Schleife.

## Abschlussticket

Öffnet den [Test mit fünf Fragen](../../slides/exit-ticket.html?day=3&lang=de).
Beantwortet alle fünf Fragen vor der Abgabe. Falls der Versuch nicht erfolgreich
ist, lest die verlinkten Folien in einem neuen Tab und startet danach einen neuen
Versuch. Es ist nichts vorausgefüllt; Fragevarianten und Antwortreihenfolge ändern sich.
Notiert nach fünf richtigen Antworten das Passwort für die Präsentation von Tag 4.

Besprecht anschließend:

Was ist der Unterschied zwischen:

```python
print(energy)
return energy
```

Mit welcher Zeile kann eine andere Funktion anhand des Werts entscheiden?
