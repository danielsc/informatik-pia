# Day 3: Make It Reusable

## Mission

Organise repeated code into functions and bring eight RGB pixels to life.

**Today's two phases:** about 30 minutes learning functions and loops together,
with Thonny examples and no new wiring. Then work in pairs at your own pace:
add and test RGB, followed by your main project, Pixel Pet. The slides announce
the end of the together phase and the project start; use their staged directions.

**Python:** imports, functions, parameters, return values, lists, tuples,
`for`, `range`, indexes, nested loops, local variables<br>
**Hardware:** Freenove 8-RGB LED module, potentiometer<br>
## 1. Meet the RGB module

Keep the Day 2 LED, button and potentiometer in place on the 65-column board.
Add only the RGB module and its three cables; the RGB test ignores GP13/GP15.

Look at the physical module first: it has eight individually controllable
RGB LEDs. Each can mix red, green, and blue, so the same component can show
colours, a moving light, or an animation.

Disconnect USB and follow the
[8-RGB wiring table](WIRING_AND_SAFETY.md#freenove-8-rgb-led-module).

Open the
[scalable, accessible 8-RGB module diagram](../../diagrams/rgb8-module.html) and use
the module header marked `IN`. Keep the module off the breadboard and use
three male-to-female jumper leads: sockets on the module's male header pins,
male ends in the breadboard. Check pin labels rather than wire order.

![Freenove square 8-RGB module IN header wired to GP16](../../diagrams/rgb8-module.png)

The official
[Freenove NeoPixel lesson](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/6_NeoPixel.html)
uses a custom library. Our code uses MicroPython's built-in `neopixel` module,
so no extra file is required.

Here is another Python type: a **tuple** groups values in a fixed order.
We use three values for one RGB colour, in the order red, green, blue:

```python
RED = (30, 0, 0)
GREEN = (0, 30, 0)
BLUE = (0, 0, 30)
```

In `GREEN`, red is `0`, green is `30`, and blue is `0`.
Keep values low; `255, 255, 255` is unnecessarily bright.

Run [`code/day-3/day3_01_neopixel_colours.py`](../../code/day-3/day3_01_neopixel_colours.py).

Create the hardware object before using `pixels`:

```python
from machine import Pin
from neopixel import NeoPixel

PIXEL_PIN = 16
PIXEL_COUNT = 8
pixels = NeoPixel(Pin(PIXEL_PIN), PIXEL_COUNT)
```

`pixels` is a `NeoPixel` object, not a normal list. It stores one RGB tuple
per LED and lets you use indexes like a list: `pixels[0]` is the first LED,
`pixels[7]` the last. `pixels.fill(colour)` changes all stored colours;
`pixels.write()` sends them to the physical LEDs.

The first program repeats the same fill-write-print-sleep pattern for each
colour. Leave that repetition visible for now; the next sections show how
functions and loops improve it.

## 2. Functions name reusable jobs

You have already called built-in and hardware functions such as `print(...)`,
`sleep_ms(...)`, and `pixels.fill(...)`. An **argument** is a value supplied
inside the parentheses.

A user-defined function starts with `def`:

```python
def level_to_colour(percent):
    if percent < 33:
        return (0, 0, 25)
    return (0, 25, 0)

colour = level_to_colour(20)
```

`percent` is a parameter: the local name that receives an argument. `return`
sends a value back to the calling code. It does not print the value.

Try this smaller function in the Shell before editing an animation:

```python
def doubled(number):
    return number * 2

print(doubled(4))
```

## 3. A `for` loop visits each item or index

First print a known sequence:

```python
for index in range(8):
    print(index)
```

`range(8)` produces 0 through 7. The indented line runs once for each value,
and `index` stores the current value. Those are exactly the valid pixel
indexes.

With `pixels` created as above, fill its eight entries with dim blue, then
send the colours to the module:

```python
for index in range(PIXEL_COUNT):
    pixels[index] = (0, 0, 20)
pixels.write()
```

Expected result: all eight LEDs glow dim blue. Change one index to a dim red
tuple and call `pixels.write()` again; exactly that LED should change.

What error do you predict for `pixels[8]`?

Run [`code/day-3/day3_02_pixel_functions.py`](../../code/day-3/day3_02_pixel_functions.py).
Find:

- a function with no parameter;
- a function with two parameters;
- a local variable;
- a `return` value;
- nested loops.

Explain why returning a colour is more reusable than printing a colour.

The final two loops in that file are nested: the inner loop finishes all its
work for each value chosen by the outer loop. Trace a two-item example on
paper before changing it.

## 4. Write one function at a time

Implement and test these one at a time:

```python
def show_colour(colour):
    ...

def chase(colour, delay_ms):
    ...

def level_to_colour(percent):
    ...
```

A function is a promise: given suitable inputs, it performs one named job.

## Daily build: Pixel Pet

Keep the RGB module on GP16 and Day 2's potentiometer on GP26 using 3.3 V and
GND. Keep the ordinary LED and button too; this program does not use them.

Use the complete
[NeoPixel-and-potentiometer diagram and connection table](../../diagrams/neopixel-and-potentiometer.html):

![Eight RGB pixels connected by jumper cables with a GP26 potentiometer](../../diagrams/neopixel-and-potentiometer.png)

Keep the three RGB connections and check the existing potentiometer connections:

| Potentiometer pin | Connection |
|---|---|
| `3V3` outer pin | the same powered 3.3 V rail as RGB `IN V` |
| centre `WIPER` | GP26 / ADC0 |
| `GND` outer pin | the same common GND rail as RGB `IN G` |

Stop the RGB test and disconnect USB. Partner-check the three RGB connections
and the three existing potentiometer connections without rebuilding them.
Reconnect and print raw ADC values before starting the Pixel Pet.

Start from [`code/day-3/day3_03_pixel_pet_1_starter.py`](../../code/day-3/day3_03_pixel_pet_1_starter.py).
The knob controls the pet's “energy”:

- 0-32%: sleepy, slow blue pulse;
- 33-65%: curious, green moving pixel;
- 66-100%: excited, quick colour changes.

Requirements:

- a function reads and returns energy percent;
- a function decides and returns the state;
- a function displays each state;
- at least one `for` loop visits all pixels;
- at least one animation uses a pixel index;
- the loop prints energy and state for debugging.

The supplied `try`/`finally` block turns all pixels off when the program stops.
It is the cleanup pattern from Day 1; leave it in place.

Use familiar loops for the animations: count with `range(6)` and set
`blue = step * 3` for a sleepy fade (blue intensities 0, 3, 6, 9, 12, 15).
Use `range(PIXEL_COUNT)` for a green
chase, and visit a list of RGB tuples for excited colour changes.
No three-argument `range()` or `%` operator is needed.

### Stretch ideas

- Define colours in a list and traverse it.
- Add a “hungry” warning if energy remains low for ten readings.
- Store the most recent five readings and display their average.
- Use nested loops for a two-lap chase.

### Demo checklist

- Show all three boundary regions.
- Explain one parameter and one return value.
- Explain why your functions are easier to test than one long loop.

## Exit ticket

Open the [five-question test](../../slides/exit-ticket.html?day=3&lang=en).
Answer all five questions before submitting. If the attempt is unsuccessful,
open the linked review slides in a separate tab, then return and start a fresh
attempt. Answers are blank each time; question variants and answer order change.
After five correct answers, write down the password for the Day 4 presentation.

Discuss afterwards:

What is the difference between:

```python
print(energy)
return energy
```

Which one lets another function make a decision using the value?
