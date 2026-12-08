# Teacher component tests

These small programs test one workshop component at a time before it is used
in a combined project. Stop the program and disconnect USB before changing
the circuit. Build each physical circuit from the linked scalable diagram and
its exact connection table.

Alle Tests gibt es auch mit deutschen Kommentaren und Textausgaben als `*_de.py`;
Programmlogik, Bezeichner und technische Strings bleiben gleich. Each test also
has a localized `*_de.py` version with German comments and messages; logic,
identifiers and technical strings remain unchanged.

| Deutsche Datei | English file |
|---|---|
| [01_onboard_led_de.py](01_onboard_led_de.py) | [01_onboard_led.py](01_onboard_led.py) |
| [day1_04_external_led_test_de.py](day1_04_external_led_test_de.py) | [day1_04_external_led_test.py](day1_04_external_led_test.py) |
| [03_button_de.py](03_button_de.py) | [03_button.py](03_button.py) |
| [04_potentiometer_de.py](04_potentiometer_de.py) | [04_potentiometer.py](04_potentiometer.py) |
| [05_rgb_pixels_de.py](05_rgb_pixels_de.py) | [05_rgb_pixels.py](05_rgb_pixels.py) |
| [06_passive_buzzer_de.py](06_passive_buzzer_de.py) | [06_passive_buzzer.py](06_passive_buzzer.py) |
| [07_distance_sensor_de.py](07_distance_sensor_de.py) | [07_distance_sensor.py](07_distance_sensor.py) |
| [potentiometer_pixel_spinner_de.py](potentiometer_pixel_spinner_de.py) | [potentiometer_pixel_spinner.py](potentiometer_pixel_spinner.py) |

| Test | Component and expected result | Build diagram |
|---|---|---|
| [`01_onboard_led.py`](01_onboard_led.py) | onboard LED blinks | [Pico only; no external wiring](../../diagrams/onboard-led.html) |
| [`day1_04_external_led_test.py`](day1_04_external_led_test.py) | ordinary LED on GP15 blinks | [ordinary LED](../../diagrams/ordinary-led.html) |
| [`03_button.py`](03_button.py) | GP13 reports each press and release | [button only](../../diagrams/button-only.html) |
| [`04_potentiometer.py`](04_potentiometer.py) | GP26 reports raw and percentage values | [potentiometer only](../../diagrams/potentiometer-only.html) |
| [`05_rgb_pixels.py`](05_rgb_pixels.py) | one GP16 pixel moves and changes colour | [8-RGB module](../../diagrams/rgb8-module.html) |
| [`06_passive_buzzer.py`](06_passive_buzzer.py) | GP14 plays three repeating pitches | [passive buzzer and transistor](../../diagrams/passive-buzzer.html) |
| [`07_distance_sensor.py`](07_distance_sensor.py) | GP19/GP18 report distance or `No echo` | [HC-SR04 with Echo divider](../../diagrams/distance-sensor.html) |

### 01 · Onboard LED

[![Pico with the onboard LED highlighted](../../diagrams/onboard-led.png)](../../diagrams/onboard-led.html)

### 02 · External LED

[![Ordinary LED connected safely to GP15](../../diagrams/ordinary-led.png)](../../diagrams/ordinary-led.html)

### 03 · Button

[![Active-high button connected to GP13 with a 10 kΩ pull-down](../../diagrams/button-only.png)](../../diagrams/button-only.html)

### 04 · Potentiometer

Use the breadboard-mounted PENGLIN 3386P 10 kΩ: pin 3 → 3.3 V,
pin 2 (wiper) → GP26, pin 1 → GND. Check the actual staggered pin layout and
fit while unplugged, following the [safety reference](../../workshop/en/WIRING_AND_SAFETY.md#incremental-button-potentiometer-and-pwm-led).

[![Potentiometer connected to GP26 ADC0](../../diagrams/potentiometer-only.png)](../../diagrams/potentiometer-only.html)

### 05 · RGB pixels

The selected strip is the **NEOPS8**, not the square Freenove module:
`4–7VDC` → bottom VBUS / 5 V rail, `GND` → shared GND, `DIN` → GP16 directly.
Keep the knob on 3.3 V. Physical validation of direct 3.3 V data at 5 V power
is pending; follow the [teacher preparation gate](../../workshop/en/TEACHER_GUIDE.md#before-the-week).
Check every unit before class, including USB power cycles and an extended
low-brightness run. A series resistor is not fitted in the selected circuit
and would not perform level conversion.

Deutsche Schaltpläne: [NEOPS8](../../diagrams/rgb8-module-de.html) und
[NEOPS8 mit Drehknopf](../../diagrams/neopixel-and-potentiometer-de.html).

[![Eight-pixel RGB module connected to GP16](../../diagrams/rgb8-module.png)](../../diagrams/rgb8-module.html)

### 06 · Passive buzzer

[![Passive buzzer connected through a BC337-25 transistor driver](../../diagrams/passive-buzzer.png)](../../diagrams/passive-buzzer.html)

The component test uses 80 ms tones at 4,000, 5,000 and 6,000 Hz with 50% duty.
It may be loud; project examples retain a lower duty value.
The physical buzzer must use the 1 kΩ base resistor and BC337-25 transistor driver
shown in the diagram, plus an additional 1 kΩ resistor across the piezo.
Use the purchased Reichelt 428982 piezo and BC337-25 (M04-150):
flat face toward you, leads down, C–B–E. Piezo contacts span five hole
positions (four pitches), d53 to d57. Do not copy the former S8050 orientation.
The updated physical sample and listening test remain outstanding. Do not connect the physical buzzer directly to GP14 and
do not hold it near an ear.

### 07 · Distance sensor

[![HC-SR04 connected with a safe Echo voltage divider](../../diagrams/distance-sensor.png)](../../diagrams/distance-sensor.html)

The HC-SR04 physical circuit must use the 1 kΩ/2 kΩ Echo divider so its
5 V Echo signal never reaches GP18 directly.
Use four male-to-female leads to keep the sensor off the breadboard. If the
kit has no 2 kΩ resistor, use two 1 kΩ in series for the lower divider leg,
with a separate 1 kΩ upper leg; get an unplugged check against the
[alternative connection reference](../../workshop/en/WIRING_AND_SAFETY.md#hc-sr04-distance-sensor-safer-echo-connection).

Resistors and the BC337-25 transistor do not receive software commands of their
own. They are tested as part of the external-LED, button, buzzer, and sensor
circuits where they limit current, establish a known input level, switch the
buzzer supply, or protect the Echo input.

The separate combined potentiometer/pixel demonstration remains in
[`potentiometer_pixel_spinner.py`](potentiometer_pixel_spinner.py); build it
from the complete [RGB-and-potentiometer diagram](../../diagrams/neopixel-and-potentiometer.html)
and its connection table. The retained LED and button are not used by this
program. GP26 and GP16 do not conflict.
