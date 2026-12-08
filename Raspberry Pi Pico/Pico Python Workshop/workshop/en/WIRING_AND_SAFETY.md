# Wiring and Safety Reference

Use this file as a shared safety and pin reference. It is **not** a second set
of build instructions. For each activity, follow the rendered diagram in that
day's lesson and use the exact connection table below the scalable HTML
diagram.

## Rules for every build

The shopping-list breadboard is Reichelt **282600**: **63 numbered terminal columns**, ten holes each, plus **50 holes per power-rail row** (830 contacts in total). The rails have groups of five holes with gaps; all four corners reserve space for +/− instead of 2 × 2 holes. These signs are not sockets. A visible gap does not prove an electrical break; check rail continuity with a meter only while unplugged.

The classroom board has **63 horizontal terminal columns**. Keep completed parts
in place and extend the build across days, using the full diagram for the
current stage. Isolated teacher-test diagrams are not instructions to dismantle
the student circuit. Introduce the builder/checker procedure before Day 1's
external LED: one student wires while unplugged, the other verifies every
connection, then they reconnect together.

1. Stop the program and disconnect USB before changing any wire or component.
2. Build only from the course diagram for the current activity.
3. Put one wire or component lead in each breadboard hole.
4. Ask a partner to compare every connection with the diagram's table.
5. Use a resistor in series with every ordinary LED.
6. Never connect VBUS (5 V) to a GPIO or directly to GND.
7. Make all grounds common when a circuit uses both 3.3 V and 5 V.
8. Stop immediately if anything becomes hot or smells unusual.
9. Do not hold a buzzer near an ear. Use short, quiet sounds.

The Pico's GPIO pins use **3.3 V logic and are not 5 V tolerant**.

## How to build from a course diagram

First identify the breadboard's internal connections in the
[marked template diagram](../../diagrams/breadboard-connectivity.html):

![Breadboard connectivity: five-hole groups, separate channel sides, and independent rail rows](../../diagrams/breadboard-connectivity.png)

The numbered markings show hidden metal strips, not jumper wires. Each a–e
or f–j column is a separate five-hole group; there is no internal connection
across the centre channel. Each rail row is separate. Check for rail splits
on your actual board with USB disconnected.

Match the workshop board's orientation: row letters run **a at the bottom to
j at the top**. In each power-rail bank, **blue (−) is above red (+)**.
These markings do not change the internal connections or supply a voltage.

Each coloured dot in a diagram marks the centre of one real breadboard hole.
A wire or component lead ends in that hole; two physical contacts never share
one hole.

1. **Gather parts.** Check resistor values and component names before placing
   anything.
2. **Orient the Pico.** Match the USB-left Pico shown in the course diagram.
3. **Place component bodies.** Put the button, LED, and transistor in the
   shown orientation. Keep the HC-SR04 and RGB module off the breadboard,
   connected by male-to-female leads: female sockets on module pins, male
   ends in breadboard holes. Leave the sensor's sound openings clear.
4. **Connect power and ground.** A coloured rail is not powered until a wire
   visibly connects it to Pico `3V3(OUT)`, `VBUS`, or `GND`.
5. **Add signal wires and resistors.** Follow each coloured route from one dot
   to the next. Use the HTML connection table when a route is hard to see.
6. **Check polarity and direction.** Look for LED `A/K`, transistor `C/B/E`,
   sensor pin names, and the NEOPS8's `DIN` input.
7. **Partner-check while unplugged.** Read the connection table aloud while a
   partner points to each physical contact.
8. **Connect USB and run the smallest test.** Stop and unplug again before
   correcting wiring.

## Power and signal quick reference

| Pico connection | Voltage or role | Safe use |
|---|---|---|
| `VBUS` | about 5 V from USB | NEOPS8, HC-SR04 and buzzer supply |
| `3V3(OUT)` | regulated 3.3 V | potentiometer, pressed button supply |
| GPIO | 3.3 V signal | input or output named by the program |
| `GND` | 0 V reference | shared return for every part of the circuit |

A red stripe does not determine a rail's voltage. Follow the diagram's
**3.3 V**, **5 V**, and **GND** labels and trace each rail's supply connection.
Never connect 3V3 and VBUS to the same connected rail. Some rails are split
halfway along; check continuity only with power disconnected.

## Pico pins used in this course

| Signal | GPIO name | Physical pin |
|---|---:|---:|
| onboard LED | `LED` | onboard |
| button input | GP13 | 17 |
| buzzer control | GP14 | 19 |
| external LED | GP15 | 20 |
| 8-RGB module data | GP16 | 21 |
| HC-SR04 Echo input | GP18 | 24 |
| HC-SR04 Trigger output | GP19 | 25 |
| potentiometer analogue input | GP26 / ADC0 | 31 |
| 3.3 V | 3V3(OUT) | 36 |
| USB 5 V | VBUS | 40 |
| diagram ground connections | GND | 13, 23, or 38 |

GPIO numbers are the names used in Python. Physical pin numbers identify the
positions around the board. Always use the exact pin named in the current
diagram.

## Onboard LED

The Pico's onboard LED needs no external components or jumper wires. The
[onboard-LED diagram](../../diagrams/onboard-led.html) highlights its location:

[![Pico with its onboard LED highlighted](../../diagrams/onboard-led.png)](../../diagrams/onboard-led.html)

## Ordinary LED

Build from the
[scalable ordinary-LED diagram](../../diagrams/ordinary-led.html) in
[Day 1](day-1-make-it-light.md#4-build-an-external-led).

| From | Through | To |
|---|---|---|
| GP15 | 220 Ω resistor | LED long anode leg |
| LED short cathode leg / flat edge | bottom GND rail | Pico GND |

Before power: confirm the resistor is present and the long LED leg faces the
resistor.

## Button

Build from the
[scalable button-and-LED diagram](../../diagrams/button-and-led.html) in
[Day 2](day-2-make-it-decide.md#1-a-button-is-a-boolean-question).
For the isolated teacher input test, use the
[button-only diagram](../../diagrams/button-only.html):

[![Button-only GP13 circuit](../../diagrams/button-only.png)](../../diagrams/button-only.html)

A four-leg tactile button has only two electrical terminals. The two legs in
terminal A are always connected; the two legs in terminal B are always
connected. Pressing joins A to B. The button must straddle the breadboard
centre channel in the orientation shown.

Use the **6 × 6 mm** button from the shopping list. The left A pair occupies
**f24/e24** and the right B pair **f27/e27**. With USB disconnected, gently
align the legs with the holes; do not force them into the board. Check the
actual part's fit and permanent pairs before applying power.

| Part | Connection |
|---|---|
| button signal | GP13 |
| pull-down | 10 kΩ from GP13 to GND |
| button other terminal | 3.3 V |
| external LED | GP15 through 220 Ω to LED, then GND |

Before power: use continuity mode if available. A pair in one terminal should
be connected while released; A and B should connect only while pressed.
This is **active-high**: released reads `0`, pressed reads `1`.

## Incremental button, potentiometer, and PWM LED

Build from the
[scalable potentiometer-and-LED diagram](../../diagrams/potentiometer-and-led.html)
in [Day 2](day-2-make-it-decide.md#2-from-analogue-world-to-numbers).
Keep the button circuit from the previous activity connected and add only the
potentiometer. The potentiometer program ignores GP13; the later reaction game
ignores GP26.

[![Button retained while the GP26 potentiometer is added](../../diagrams/potentiometer-and-led.png)](../../diagrams/potentiometer-and-led.html)

For the isolated teacher ADC test, use the
[potentiometer-only diagram](../../diagrams/potentiometer-only.html):

[![Potentiometer-only GP26 ADC0 circuit](../../diagrams/potentiometer-only.png)](../../diagrams/potentiometer-only.html)

| Part | Connection |
|---|---|
| PENGLIN 3386P 10 kΩ, pin 3 | 3.3 V |
| pin 2, changing voltage | GP26 / ADC0 |
| pin 1 | GND |
| button signal | GP13 with 10 kΩ pull-down to GND |
| button other terminal | 3.3 V |
| LED | GP15 through 220 Ω to LED, then GND |

Insert the 3386P directly into the breadboard. Its three staggered pins must
occupy **three separate terminal strips**: pin 3 at column 37, row i; pin 2 at
column 38, row h; pin 1 at column 39, row i. Each jumper uses a different hole
in the same strip. The drawing shows extended/bent leads to keep every contact
visible; check the actual fit without forcing the legs into place. Before use,
the teacher identifies pin 2 with power disconnected: the two end pins
remain about 10 kΩ apart, while resistance between pin 2 and an end pin changes
as the adjuster turns. Its travel is about 300°; do not turn it endlessly.

Use only 3.3 V across the potentiometer. Turning the shaft moves the centre
voltage at pin 2 between 0 V and 3.3 V.

## NEOPS8: Eight RGB LEDs in a row

Build from the
[scalable 8-RGB module diagram](../../diagrams/rgb8-module.html) in
[Day 3](day-3-make-it-reusable.md#1-meet-the-rgb-module).

The four terminals are on the **short input edge**. In BerryBase's rear-view
photo, that input is on the right; top to bottom:
**GND – DIN – 4–7VDC – GND**. The other end says `DOUT`, not `DIN`.
The drawing shows the LEDs with rear labels overlaid.
Always check the printed names on the actual strip.

| Module pin | Pico |
|---|---|
| upper `GND` | unused; internally connected to the other GND |
| `DIN` | GP16, directly |
| `4–7VDC` | bottom 5 V rail → VBUS, physical pin 40 |
| lower `GND` | shared GND rail |

**Only the strip receives 5 V.** The knob and upper 3.3 V rail remain on
`3V3(OUT)`. Never connect the two positive rails.

The examples deliberately use low RGB values to reduce glare and current.
Use three male-to-female cables to keep the module off the breadboard.
For Pixel Pet, use the complete
[RGB-and-potentiometer diagram](../../diagrams/neopixel-and-potentiometer.html):

[![RGB module with a GP26 potentiometer](../../diagrams/neopixel-and-potentiometer.png)](../../diagrams/neopixel-and-potentiometer.html)

## Passive buzzer with transistor driver

Use the **passive piezo sounder Reichelt 428982**, Ø13.8 mm, 80 dB at 5,000 Hz / 5 Vpp, and the **BC337-25 (M04-150)**. The drawing shows the BC337-25 facing its flat side, leads down: **C–B–E**. Do not copy the former S8050 orientation. The piezo leads use **d53 and d57**: five hole positions including both ends, or four pitches. Do not force the leads into the board.

In addition to the 1 kΩ base resistor, a **second 1 kΩ resistor goes across the piezo**, between positive and negative. It provides charge equalization when the transistor switches off; it does not replace the base resistor. With the transistor on, this parallel resistor carries about 5 mA; a 0.25 W resistor is sufficient.

**Before power:** BC337 collector to piezo negative, emitter to GND, base through 1 kΩ to GP14; piezo positive to VBUS / 5 V; parallel resistor present. GP14 is physical Pico pin 19. Check the datasheet against the actual part marking. The updated physical sample build and listening test remain outstanding.

Build from the
[scalable passive-buzzer diagram](../../diagrams/passive-buzzer.html) in
[Day 4](day-4-make-it-sense.md#3-test-the-passive-buzzer).

[![Piezo with C–B–E BC337-25, base resistor and additional parallel resistor](../../diagrams/passive-buzzer.png)](../../diagrams/passive-buzzer.html)

| From | Through | To |
|---|---|---|
| GP14 | 1 kΩ resistor | BC337-25 base `B` |
| VBUS / 5 V | passive buzzer | BC337-25 collector `C` |
| Piezo positive | additional 1 kΩ parallel resistor | Piezo negative / collector C |
| BC337-25 emitter `E` | GND rail | Pico GND |

Do not drive the buzzer directly from a GPIO. Check the flat face and `C/B/E`
order shown in the diagram before inserting the transistor.

## HC-SR04 distance sensor: safer Echo connection

Build from the
[scalable safe HC-SR04 diagram](../../diagrams/distance-sensor.html) in
[Day 4](day-4-make-it-sense.md#safety-gate).

The HC-SR04 uses 5 V, so Echo can rise close to 5 V. This course intentionally
replaces the official direct Echo wire with a voltage divider:

| HC-SR04 pin | Connection |
|---|---|
| VCC | VBUS / 5 V, physical pin 40 |
| Trig | GP19, physical pin 25 |
| Echo | through **1 kΩ** to the divider junction |
| divider junction | GP18 and **2 kΩ** to GND |
| GND | Pico GND |

The divider produces approximately `5 V × 2/(1+2) = 3.33 V`. An instructor
should inspect every unpowered sensor circuit before USB is connected.

Keep the sensor off the breadboard using four male-to-female leads. Read
the actual header labels: reversing Trig and Echo will prevent measurement.

**No 2 kΩ resistor in your kit?** Replace only the lower 2 kΩ leg with two
1 kΩ resistors in series:

```text
Echo -- 1 kΩ -- junction -- GP18
                  |
                 1 kΩ
                  |
                 1 kΩ
                  |
                 GND
```

Use separate holes in connected terminal strips to join the resistors;
their middle junction has no other connection. This needs three 1 kΩ
resistors for the sensor divider and another for the buzzer driver. Ask
an instructor to check the alternative while unplugged. Never use two
1 kΩ resistors in parallel here, and never omit the divider.

## Combined builds

The [Day 4 proximity-alarm diagram](../../diagrams/proximity-alarm.html) combines
the protected sensor and transistor-driven buzzer. The
[Day 5 parking-assistant lesson](day-5-parking-assistant.md) retains the
NEOPS8 on GP16 and the shared 5 V rail for strip, sensor and buzzer.
The 3.3 V rail remains separate.

| Component | Signal | Power |
|---|---|---|
| HC-SR04 | Trig GP19; divided Echo to GP18 | 5 V and GND |
| passive buzzer driver | GP14 through 1 kΩ to base | 5 V and GND |
| NEOPS8 `DIN` | GP16 | VBUS / 5 V and GND |

There are no GPIO conflicts in this plan.

## Source note

The course diagrams are original vector artwork informed by the official
Freenove lessons. Source links and attribution are collected in
[Sources, Images, and Attribution](../../SOURCES_AND_IMAGES.md). The official
HC-SR04 image is a factual reference only; students must use the safer course
diagram with the Echo divider.
