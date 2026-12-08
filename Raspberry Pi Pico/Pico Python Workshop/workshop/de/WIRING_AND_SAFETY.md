# Referenz zu Verkabelung und Sicherheit

Verwendet diese Datei als gemeinsame Sicherheits- und Pin-Referenz. Sie ist
**keine** zweite Bauanleitung. Folgt bei jeder Aktivität dem gerenderten
Diagramm in der jeweiligen Tageslektion und verwendet die genaue
Verbindungstabelle unter dem skalierbaren HTML-Diagramm.

## Regeln für jeden Aufbau

Das Breadboard aus der Einkaufsliste ist Reichelt **282600**: **63 nummerierte Kontaktspalten**, je zehn Löcher, sowie **50 Löcher je Stromschienenreihe** (insgesamt 830 Kontakte). Die Stromschienen zeigen Fünfergruppen mit Lücken; an allen vier Ecken ist Platz für +/− statt für je 2 × 2 Löcher. Diese Zeichen sind keine Steckkontakte. Eine sichtbare Lücke beweist keine elektrische Unterbrechung; Schienenverbindungen nur stromlos mit dem Multimeter prüfen.

Das Kurs-Breadboard hat **63 waagerechte Kontaktspalten**. Lasst fertige Bauteile
stecken und erweitert den Aufbau über die Tage anhand des vollständigen
Diagramms der jeweiligen Stufe. Einzelne Lehrkraft-Testdiagramme verlangen
keinen Abbau der Schülerschaltung. Vor der externen LED an Tag 1 gilt:
Eine Person verkabelt ohne USB, die andere prüft jede Verbindung; erst dann
verbinden beide gemeinsam USB.

1. Stoppt das Programm und trennt USB, bevor ihr Kabel oder Bauteile verändert.
2. Baut nur nach dem Kursdiagramm für die aktuelle Aktivität.
3. Steckt nur ein Kabel oder Bauteilbein in jedes Breadboard-Loch.
4. Lasst eine Partnerin oder einen Partner jede Verbindung mit der Tabelle des
   Diagramms vergleichen.
5. Verwendet bei jeder normalen LED einen Vorwiderstand.
6. Verbindet VBUS (5 V) niemals mit einem GPIO oder direkt mit GND.
7. Verbindet alle Massepunkte, wenn eine Schaltung sowohl 3.3 V als auch 5 V
   verwendet.
8. Stoppt sofort, wenn etwas heiß wird oder ungewöhnlich riecht.
9. Haltet einen Buzzer nicht ans Ohr. Verwendet kurze, leise Töne.

Die GPIO-Pins des Pico arbeiten mit **3.3-V-Logik und vertragen keine 5 V**.

## Nach einem Kursdiagramm bauen

Erkennt zuerst die internen Verbindungen im
[markierten Vorlagen-Diagramm](../../diagrams/breadboard-connectivity-de.html):

![Breadboard-Verbindungen: Fünfergruppen, getrennte Seiten der Mittelrinne und unabhängige Schienenreihen](../../diagrams/breadboard-connectivity-de.png)

Die nummerierten Markierungen zeigen verborgene Metallstreifen, keine Kabel.
Jede a–e- oder f–j-Spalte ist eine eigene Fünfergruppe; über die Mittelrinne
besteht keine interne Verbindung. Jede Schienenreihe ist getrennt. Prüft
mögliche Schienenunterbrechungen am echten Board bei getrennter USB-Verbindung.

Richtet das Board wie im Workshop aus: Die Buchstaben laufen von **a unten
bis j oben**. In jedem Schienenpaar liegt **Blau (−) über Rot (+)**.
Die Markierungen ändern keine internen Verbindungen und liefern keine Spannung.

Jeder farbige Punkt in einem Diagramm markiert die Mitte eines echten
Breadboard-Lochs. Ein Kabel oder Bauteilbein endet in diesem Loch; zwei
physische Kontakte teilen sich niemals ein Loch.

1. **Bauteile bereitlegen.** Prüft Widerstandswerte und Bauteilnamen, bevor ihr
   etwas einsetzt.
2. **Pico ausrichten.** Richtet ihn wie im Kursdiagramm mit USB links aus.
3. **Bauteile platzieren.** Setzt Taster, LED und Transistor wie gezeigt ein.
   Lasst HC-SR04 und RGB-Modul außerhalb des Breadboards. Stecker-Buchse-Kabel
   verbinden die Buchsen mit Modul-Stiftkontakten und die Stecker mit
   Breadboard-Löchern. Lasst die Schallöffnungen des Sensors frei.
4. **Stromversorgung und Masse verbinden.** Eine farbige Schiene führt erst
   Strom, wenn ein Kabel sie sichtbar mit Pico `3V3(OUT)`, `VBUS` oder `GND`
   verbindet.
5. **Signalkabel und Widerstände ergänzen.** Folgt jeder farbigen Route von
   einem Punkt zum nächsten. Verwendet die HTML-Verbindungstabelle, wenn eine
   Route schwer zu erkennen ist.
6. **Polarität und Richtung prüfen.** Achtet auf LED `A/K`, Transistor `C/B/E`,
   die Pin-Namen des Sensors und `DIN`, `4–7VDC`, `GND` am NEOPS8.
7. **Bei getrennter Stromversorgung gegenseitig prüfen.** Lest die
   Verbindungstabelle laut vor, während die andere Person auf jeden physischen
   Kontakt zeigt.
8. **USB verbinden und den kleinsten Test ausführen.** Stoppt das Programm und
   trennt USB erneut, bevor ihr die Verkabelung korrigiert.

## Kurzübersicht zu Stromversorgung und Signalen

| Pico-Anschluss | Spannung oder Funktion | Sichere Verwendung |
|---|---|---|
| `VBUS` | etwa 5 V von USB | Stromversorgung für NEOPS8, HC-SR04 und Buzzer |
| `3V3(OUT)` | geregelte 3.3 V | Potentiometer, Versorgung des gedrückten Tasters |
| GPIO | 3.3-V-Signal | im Programm benannter Ein- oder Ausgang |
| `GND` | 0-V-Bezug | gemeinsamer Rückleiter für alle Teile der Schaltung |

Eine rote Linie legt die Schienenspannung nicht fest. Folgt den
Beschriftungen **3.3 V**, **5 V** und **GND** und verfolgt die Versorgung.
Verbindet 3V3 und VBUS niemals mit derselben verbundenen Schiene. Manche
Schienen sind in der Mitte geteilt; prüft den Durchgang nur ohne Strom.

## In diesem Kurs verwendete Pico-Pins

| Signal | GPIO-Name | Physischer Pin |
|---|---:|---:|
| interne LED | `LED` | auf der Platine |
| Tastereingang | GP13 | 17 |
| Buzzer-Steuerung | GP14 | 19 |
| externe LED | GP15 | 20 |
| Datenleitung des 8-RGB-Moduls | GP16 | 21 |
| HC-SR04-Echo-Eingang | GP18 | 24 |
| HC-SR04-Trigger-Ausgang | GP19 | 25 |
| analoger Potentiometer-Eingang | GP26 / ADC0 | 31 |
| 3.3 V | 3V3(OUT) | 36 |
| USB 5 V | VBUS | 40 |
| Masseanschlüsse in Diagrammen | GND | 13, 23 oder 38 |

GPIO-Nummern sind die in Python verwendeten Namen. Physische Pin-Nummern
bezeichnen die Positionen rund um die Platine. Verwendet immer genau den Pin,
der im aktuellen Diagramm genannt wird.

## Eingebaute LED

Für die eingebaute LED des Pico werden keine externen Bauteile oder
Jumper-Kabel benötigt. Das
[Diagramm der eingebauten LED](../../diagrams/onboard-led-de.html) markiert ihre
Position:

[![Pico mit markierter eingebauter LED](../../diagrams/onboard-led-de.png)](../../diagrams/onboard-led-de.html)

## Normale LED

Baut nach dem
[skalierbaren Diagramm für eine normale LED](../../diagrams/ordinary-led-de.html)
in [Tag 1](day-1-make-it-light.md#4-baut-eine-externe-led).

| Von | Über | Nach |
|---|---|---|
| GP15 | 220-Ω-Widerstand | langes Anodenbein der LED |
| kurzes Kathodenbein / flache Seite der LED | untere GND-Schiene | Pico GND |

Vor dem Einschalten: Prüft, dass der Widerstand vorhanden ist und das lange
LED-Bein zum Widerstand zeigt.

## Taster

Baut nach dem
[skalierbaren Taster-und-LED-Diagramm](../../diagrams/button-and-led-de.html) in
[Tag 2](day-2-make-it-decide.md#1-ein-taster-stellt-eine-boolean-frage).
Verwendet für den einzelnen Eingangstest der Lehrkraft das
[Nur-Taster-Diagramm](../../diagrams/button-only-de.html):

[![Nur-Taster-Schaltung an GP13](../../diagrams/button-only-de.png)](../../diagrams/button-only-de.html)

Ein vierbeiniger Kurzhubtaster besitzt nur zwei elektrische Anschlüsse. Die
beiden Beine von Anschluss A sind immer verbunden; ebenso die beiden Beine von
Anschluss B. Beim Drücken werden A und B verbunden. Der Taster muss in der
gezeigten Ausrichtung über dem Mittelkanal des Breadboards sitzen.

Verwendet den **6 × 6 mm** großen Taster aus der Einkaufsliste. Das linke
Beinpaar A sitzt in **f24/e24**, das rechte Beinpaar B in **f27/e27**.
Richtet die Beine bei getrenntem USB vorsichtig auf die Löcher aus; nicht
mit Gewalt einstecken. Prüft die Passform und die internen Paare am echten
Bauteil, bevor ihr Spannung anlegt.

| Teil | Verbindung |
|---|---|
| Tastersignal | GP13 |
| Pull-down | 10 kΩ von GP13 zu GND |
| anderer Tasteranschluss | 3.3 V |
| externe LED | GP15 über 220 Ω zur LED, dann GND |

Vor dem Einschalten: Verwendet nach Möglichkeit den Durchgangsprüfmodus. Ein
Beinpaar desselben Anschlusses muss im ungedrückten Zustand verbunden sein; A
und B dürfen nur beim Drücken verbunden sein.
Dies ist **active-high**: losgelassen ergibt `0`, gedrückt ergibt `1`.

## Schrittweise Schaltung mit Taster, Potentiometer und PWM-LED

Baut nach dem
[skalierbaren Potentiometer-und-LED-Diagramm](../../diagrams/potentiometer-and-led-de.html)
in [Tag 2](day-2-make-it-decide.md#2-von-der-analogen-welt-zu-zahlen).
Lasst die Tasterschaltung aus der vorherigen Aufgabe verbunden und ergänzt nur
das Potentiometer. Das Potentiometer-Programm ignoriert GP13; das spätere
Reaktionsspiel ignoriert GP26.

[![Beibehaltener Taster mit ergänztem GP26-Potentiometer](../../diagrams/potentiometer-and-led-de.png)](../../diagrams/potentiometer-and-led-de.html)

Verwendet für den einzelnen ADC-Test der Lehrkraft das
[Nur-Potentiometer-Diagramm](../../diagrams/potentiometer-only-de.html):

[![Nur-Potentiometer-Schaltung an GP26 ADC0](../../diagrams/potentiometer-only-de.png)](../../diagrams/potentiometer-only-de.html)

| Teil | Verbindung |
|---|---|
| PENGLIN 3386P 10 kΩ, Pin 3 | 3.3 V |
| Pin 2, veränderliche Spannung | GP26 / ADC0 |
| Pin 1 | GND |
| Tastersignal | GP13 mit 10-kΩ-Pull-down zu GND |
| anderer Tasteranschluss | 3.3 V |
| LED | GP15 über 220 Ω zur LED, dann GND |

Der 3386P wird direkt auf das Breadboard gesteckt. Seine drei versetzten Pins
müssen in **drei getrennten Kontaktstreifen** sitzen: Pin 3 in Spalte 37, Reihe i;
Pin 2 in Spalte 38, Reihe h; Pin 1 in Spalte 39, Reihe i. Jumper nutzen jeweils
ein anderes Loch desselben Streifens. Die Zeichnung zeigt verlängerte/gebogene
Beine, damit alle Kontakte sichtbar bleiben; prüft die tatsächliche Passform,
ohne die Beine mit Gewalt einzusetzen. Die Lehrkraft identifiziert vorab
stromlos Pin 2: zwischen den beiden Endpins bleiben etwa 10 kΩ,
zwischen Pin 2 und einem Endpin ändert sich der Widerstand beim Drehen.
Der Einstellbereich beträgt etwa 300°, nicht endlos drehen.

Verwendet am Potentiometer ausschließlich 3.3 V. Beim Drehen bewegt sich der
Messwert an Pin 2 zwischen 0 V und 3.3 V.

## NEOPS8: Acht RGB-LEDs in einer Reihe

Baut nach dem
[skalierbaren Diagramm des 8-RGB-Moduls](../../diagrams/rgb8-module-de.html) in
[Tag 3](day-3-make-it-reusable.md#1-lernt-das-rgb-modul-kennen).

Die vier Anschlüsse sitzen an der **kurzen Eingangsseite**. Auf dem
BerryBase-Rückseitenfoto liegt dieser Eingang rechts; von oben nach unten:
**GND – DIN – 4–7VDC – GND**. Am anderen Ende steht `DOUT`, nicht `DIN`.
Die Zeichnung zeigt die LEDs und blendet die Beschriftung der Rückseite ein.
Prüft am echten Streifen immer die gedruckten Namen.

| Modul-Pin | Pico |
|---|---|
| oberes `GND` | bleibt frei; intern mit dem anderen GND verbunden |
| `DIN` | GP16, direkt |
| `4–7VDC` | untere 5-V-Schiene → VBUS, physischer Pin 40 |
| unteres `GND` | gemeinsame GND-Schiene |

**Nur der Streifen erhält 5 V.** Der Drehknopf und die obere
3,3-V-Schiene bleiben an `3V3(OUT)`. Verbindet die beiden Plus-Schienen nie.

Die Beispiele verwenden bewusst niedrige RGB-Werte, um Blendung und
Stromaufnahme zu verringern.
Verwendet drei Stecker-Buchse-Kabel, damit das Modul außerhalb des Breadboards
bleibt. Für Pixel Pet verwendet das vollständige
[RGB-und-Potentiometer-Diagramm](../../diagrams/neopixel-and-potentiometer-de.html):

[![RGB-Modul mit einem Potentiometer an GP26](../../diagrams/neopixel-and-potentiometer-de.png)](../../diagrams/neopixel-and-potentiometer-de.html)

## Passiver Buzzer mit Transistortreiber

Verwendet den **passiven Piezo-Signalgeber Reichelt 428982**, Ø13,8 mm, 80 dB bei 5.000 Hz / 5 Vpp, und den **BC337-25 (M04-150)**. Die Zeichnung zeigt den BC337-25 bei Blick auf die flache Seite, Beine nach unten: **C–B–E**. Nicht die frühere S8050-Ausrichtung übernehmen. Die Piezo-Beine sitzen in **d53 und d57**: fünf Lochpositionen einschließlich der beiden Enden, also vier Rasterabstände. Nicht gewaltsam einstecken.

Zusätzlich zum 1-kΩ-Basiswiderstand liegt ein **zweiter 1-kΩ-Widerstand parallel zum Piezo**, zwischen Plus und Minus. Er ermöglicht den Ladungsausgleich, wenn der Transistor ausschaltet; er ersetzt den Basiswiderstand nicht. Beim eingeschalteten Transistor fließen durch diesen Parallelwiderstand ungefähr 5 mA; ein 0,25-W-Widerstand genügt.

**Vor dem Einschalten:** BC337-Kollektor an Piezo-Minus, Emitter an GND, Basis über 1 kΩ an GP14; Piezo-Plus an VBUS / 5 V; Parallelwiderstand vorhanden. GP14 ist der physische Pico-Pin 19. Datenblatt und tatsächliche Bauteilmarkierung abgleichen. Der aktualisierte physische Musteraufbau samt Hörtest ist noch ausstehend.

Baut nach dem
[skalierbaren Diagramm für den passiven Buzzer](../../diagrams/passive-buzzer-de.html)
in [Tag 4](day-4-make-it-sense.md#3-testet-den-passiven-buzzer).

[![Piezo mit BC337-25, C–B–E, Basiswiderstand und zusätzlichem Parallelwiderstand](../../diagrams/passive-buzzer-de.png)](../../diagrams/passive-buzzer-de.html)

| Von | Über | Nach |
|---|---|---|
| GP14 | 1-kΩ-Widerstand | BC337-25-Basis `B` |
| VBUS / 5 V | passiver Buzzer | BC337-25-Kollektor `C` |
| Piezo Plus | zusätzlicher 1-kΩ-Parallelwiderstand | Piezo Minus / Kollektor C |
| BC337-25-Emitter `E` | GND-Schiene | Pico GND |

Steuert den Buzzer nicht direkt über einen GPIO an. Prüft vor dem Einsetzen des
Transistors die im Diagramm gezeigte flache Seite und die Reihenfolge `C/B/E`.

## HC-SR04-Abstandssensor: sicherere Echo-Verbindung

Baut nach dem
[skalierbaren sicheren HC-SR04-Diagramm](../../diagrams/distance-sensor-de.html) in
[Tag 4](day-4-make-it-sense.md#sicherheitskontrolle).

Der HC-SR04 verwendet 5 V, daher kann Echo fast 5 V erreichen. Dieser Kurs
ersetzt die offizielle direkte Echo-Verbindung bewusst durch einen
Spannungsteiler:

| HC-SR04-Pin | Verbindung |
|---|---|
| VCC | VBUS / 5 V, physischer Pin 40 |
| Trig | GP19, physischer Pin 25 |
| Echo | über **1 kΩ** zum Knoten des Spannungsteilers |
| Knoten des Spannungsteilers | GP18 und über **2 kΩ** zu GND |
| GND | Pico GND |

Der Spannungsteiler erzeugt ungefähr `5 V × 2/(1+2) = 3.33 V`. Eine Lehrkraft
sollte jede stromlose Sensorschaltung prüfen, bevor USB verbunden wird.

Lasst den Sensor mit vier Stecker-Buchse-Kabeln außerhalb des Breadboards.
Lest die tatsächlichen Pin-Beschriftungen: Vertauschte Trig- und Echo-Kabel
verhindern eine Messung.

**Kein 2-kΩ-Widerstand im Kit?** Ersetzt nur den unteren 2-kΩ-Zweig durch
zwei 1-kΩ-Widerstände in Reihe:

```text
Echo -- 1 kΩ -- junction -- GP18
                  |
                 1 kΩ
                  |
                 1 kΩ
                  |
                 GND
```

Verbindet Widerstände über separate Löcher derselben verbundenen
Kontaktstreifen. Der mittlere Knoten erhält keine weitere Verbindung.
Ihr braucht drei 1-kΩ-Widerstände für den Sensor-Teiler und einen weiteren
für den Buzzer-Treiber. Lasst die Alternative ohne Strom prüfen.
Verwendet hier keine Parallelschaltung und lasst den Teiler niemals weg.

## Kombinierte Schaltungen

Das [Diagramm des Näherungsalarms von Tag
4](../../diagrams/proximity-alarm-de.html) kombiniert den geschützten Sensor und
den über einen Transistor angesteuerten Buzzer. Die
[Parkassistenten-Lektion von Tag 5](day-5-parking-assistant.md) behält den
NEOPS8 an GP16 und die gemeinsame 5-V-Schiene für Streifen, Sensor und
Buzzer bei. Die 3,3-V-Schiene bleibt davon getrennt.

| Bauteil | Signal | Stromversorgung |
|---|---|---|
| HC-SR04 | Trig GP19; geteiltes Echo an GP18 | 5 V und GND |
| Treiber für passiven Buzzer | GP14 über 1 kΩ zur Basis | 5 V und GND |
| `DIN` des NEOPS8 | GP16 | VBUS / 5 V und GND |

In diesem Plan gibt es keine GPIO-Konflikte.

## Quellenhinweis

Die Kursdiagramme sind eigenständige Vektorgrafiken, die sich an den
offiziellen Freenove-Lektionen orientieren. Quellenlinks und Bildnachweise sind
unter [Quellen, Bilder und Nachweise](../../SOURCES_AND_IMAGES.md)
zusammengefasst. Das offizielle HC-SR04-Bild dient nur als sachliche Referenz;
die Lernenden müssen das sicherere Kursdiagramm mit Echo-Spannungsteiler
verwenden.
