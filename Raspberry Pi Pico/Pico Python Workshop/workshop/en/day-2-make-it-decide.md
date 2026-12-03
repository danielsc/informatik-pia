# Day 2: Make It Decide

## Mission

Turn physical input into decisions, then build a reaction-time challenge.

**Python:** Boolean values, comparisons, casting, `if`/`elif`/`else`, `while`,
lists, indexes, `append`, `len`, `min`, `randint`, `ticks_ms`, `ticks_diff`<br>
**Hardware:** button, ADC, potentiometer, PWM LED<br>
## 1. Learn together before building

Begin with about 30 minutes of teacher-led explanations and short Thonny
experiments. **Do not add any breadboard components yet.** Most examples use
**Local Python 3** without a Pico. The LED and clock examples use
**MicroPython (Raspberry Pi Pico)**; reuse the checked GP15 LED and 220 Ω
resistor from Day 1. Do not use a button or potentiometer before its build.

### Types and casting

Download [day2_01_values_casting.py](../../code/day-2/day2_01_values_casting.py).
Predict the outputs, run with Local Python 3, then change `raw_value` from
`32768` to `65535`:

```python
raw_value = 32768
fraction = raw_value / 65535
percent = int(fraction * 100)
```

An `int` is a whole number; a `float` has a decimal part. Division produces a
float. Casting with `int(...)` creates a whole number by dropping the decimal
part. Use `print(type(percent))` to check.

### Boolean conditions and branches

Download [day2_02_boolean_decisions.py](../../code/day-2/day2_02_boolean_decisions.py).
Use Local Python 3. A comparison produces `True` or `False`, a Boolean value.
`=` assigns; `==` compares equality; `!=` compares inequality. Predict
`score < 350` for `score = 347`, then for `score = 350`.

`not` reverses a truth value; `and` needs both conditions; `or` needs at
least one. The sample's `pressed`, `ready` and `waiting` are invented values,
not hardware readings. Change one and discuss how the answer changes.

Before branching, download
[day2_02_if_basics.py](../../code/day-2/day2_02_if_basics.py).
`if ready:` means “if ready is true, then …”. The colon and the four spaces
before each instruction mark the conditional block; Python has no `then`
keyword. Predict and test the output for `ready = True`, then change it to
`False`. The unindented `print("Finished")` runs in both cases.

`if` tests a condition, `elif` tests another if needed, and `else` handles
the remaining case. Only the first matching branch runs:

```python
percent = 45
if percent < 20:
    print("off")
elif percent <= 70:
    print("dim")
else:
    print("bright")
```

Test 10, 45 and 92, then exactly 20 and 70. Indentation groups a branch's
instructions. To apply these branches without new wiring, download
[day2_03_led_brightness.py](../../code/day-2/day2_03_led_brightness.py),
switch to MicroPython, and change only `percent`. The checked Day 1 LED shows
the chosen brightness for three seconds and then turns off.

**PWM (Pulse-Width Modulation)** rapidly switches an output on and off.
Its duty cycle is the proportion of on-time: more on-time makes the LED
brighter. `duty_u16(0)` is off, `20000` dim, `65535` fully on. GPIO still
switches between 0 V and 3.3 V, not a steady intermediate voltage.
**ADC (Analog-to-Digital Converter)** does the opposite job: it reads an input
voltage as a number. Later the GP26 knob reading represents roughly 0–3.3 V
as `0`–`65535`. The knob must never use VBUS/5 V.

### While repeats while a Boolean condition is true

Download [day2_04_while_conditions.py](../../code/day-2/day2_04_while_conditions.py).
Use Local Python 3. Predict the output, then change 3 to 5:

```python
remaining = 3
while remaining > 0:
    print(remaining)
    remaining = remaining - 1
print("Finished")
```

Like `if`, `while` tests a Boolean condition. Unlike `if`, it checks again
after repeating its indented block. The changing `remaining` value makes
the condition false and ends this loop. `while True` never becomes false:
the later component tests repeat until Stop or `Ctrl+C`.

### Lists store several values in order

Download [day2_05_lists.py](../../code/day-2/day2_05_lists.py).
Use Local Python 3. Square brackets surround a list, commas separate items,
and `[]` is an empty list:

```python
times = [410, 375, 522]
print(times[0])
times.append(330)
print(len(times))
print(min(times))
```

An index selects an item: `0` is first; `-1` is last. `times.append(330)`
adds one item at the end. The built-in function `len(times)` returns the
count; `min(times)` returns the smallest item, the fastest reaction time.
Predict the count and minimum, then replace 330 with 390 and try again.
Do not index an empty list or call `min` before it contains a result.

### Randomness and elapsed milliseconds

First complete the **mid-lesson quiz on slide 19** of the
[Day 2 presentation](../../slides/en/day-2.html#/midquiz). Answer all five
questions and submit them. This quiz needs no password; incorrect answers
do not prevent you from continuing. Discuss the feedback. Cookies remember
completion and answers for 30 days in the same browser, including after
switching languages. Returning shows your result and feedback again. Use
“Retake quiz” for an optional fresh attempt; completion stays unlocked.
Until completion, navigation to later slides returns to the quiz.

Download [day2_06_random_timing.py](../../code/day-2/day2_06_random_timing.py).
Use MicroPython; no new wiring is needed. `randint(1000, 3000)` chooses a
whole number including both endpoints. **1000 ms = 1 second**, so the
random wait lasts 1–3 seconds:

```python
wait_ms = randint(1000, 3000)
start_ms = ticks_ms()
sleep_ms(wait_ms)
end_ms = ticks_ms()
elapsed_ms = ticks_diff(end_ms, start_ms)
```

The file supplies imports and prints the chosen and measured wait. Run twice
and compare; randomness can still choose the same number. `ticks_ms()` reads
the clock; `ticks_diff(end, start)` calculates elapsed milliseconds even when
the clock wraps. This sample measures the wait. In the game, start the clock
only when the LED lights, **after** the random wait.

## 2. Independent work: add the button

<a id="1-a-button-is-a-boolean-question"></a>


Disconnect USB and keep the GP15 LED and its 220 Ω resistor from Day 1.
Gather the tactile button, one 10 kΩ resistor and jumper wires.

[Open the course's scalable HTML wiring diagram](../../diagrams/button-and-led.html).
It shows the Pico connections, breadboard orientation, internal button
contacts, and pre-power checks.

![Button and LED breadboard wiring](../../diagrams/button-and-led.png)

Build in this order:

1. Match the Pico's USB-left orientation.
2. Place the 6 × 6 mm button across the centre channel: A in f24/e24,
   B in f27/e27. Gently align the legs without forcing them into the board;
   check the actual part's fit.
3. Add the 10 kΩ pull-down; keep the existing 220 Ω LED resistor.
4. Add the button's power, ground and GP13 wires; leave GP15 unchanged.
5. Read the HTML connection table aloud while a partner points to each hole.

A four-leg tactile button contains only two electrical terminals. The two left
legs marked A in the diagram are always connected, and the two right legs marked
B are always connected. Pressing joins A to B.

Before connecting USB, use a multimeter in continuity mode if available:

1. Two legs in the same terminal should beep even when released.
2. One A leg and one B leg should not beep while released.
3. The A-to-B test should beep only while the button is pressed.

Rotating the button 90 degrees in the same holes can make the input appear
permanently pressed. If the program always prints `Pressed: 1`, disconnect
USB and check orientation before changing the code.

Run [`code/day-2/day2_07_button_decisions.py`](../../code/day-2/day2_07_button_decisions.py).
The course circuit is active-high:

```python
pressed = button.value()

if pressed:
    led.on()
else:
    led.off()
```

`if` chooses one path when its Boolean condition is `True`; `else` chooses the
other path. The supplied `while True` keeps asking the button question until
you press Stop or `Ctrl+C`.

The 10 kΩ pull-down resistor connects GP13 to GND and makes it read `0` while
the button is released. Pressing connects GP13 to 3.3 V, making it read `1`.
Python treats `0` as false and `1` as true in a condition, so `if pressed:`
directly means “if the button is pressed”. The pin detects voltage, not current.

`not` reverses a truth value: `not True` is `False`, and `not False` is `True`.
Thus `not pressed` means “the button is not pressed”. `and` requires both
conditions to be true; `or` requires at least one. For the examples below,
first set `score = 1` and `time_is_up = False`.

Predict these expressions before trying them:

```python
pressed == True
not pressed
pressed and score > 0
pressed or time_is_up
```

### Apply the while condition to the checked button

Download a separate copy of the button test. Keep its imports, setup and
`finally`; replace only the contents of `try` with one loop below, followed
by `print("Finished waiting")` outside the loop. Test, change the button state,
then compare the other loop. Keep the original test for debugging.

```python
while button.value():
    sleep_ms(10)
```

This repeats while pressed and stops on release.

```python
while not button.value():
    sleep_ms(10)
```

This repeats while released and stops on a press. Discuss which Boolean
condition is true before running. Stop or `Ctrl+C` interrupts a wait.

<a id="2-from-analogue-world-to-numbers"></a>

## 3. Keep the button; add the potentiometer

Use the **PENGLIN 3386P, 10 kΩ**, mounted directly on the breadboard. Its three
staggered pins must use separate terminal strips: **pin 3 → 3.3 V,
pin 2 (wiper) → GP26/ADC0, pin 1 → GND**. Never use VBUS/5 V.
Follow the [fit and pin checks](WIRING_AND_SAFETY.md#incremental-button-potentiometer-and-pwm-led).
One partner builds; the other checks the unplugged circuit against the diagram,
table and pins. Reconnect USB only after this check, then run the smallest test.

A digital input has two states. A potentiometer can produce many values.
Disconnect USB, **leave the button and LED circuit in place**, and add only the
potentiometer's three connections shown below.

Open the
[scalable, accessible potentiometer-and-LED diagram](../../diagrams/potentiometer-and-led.html)
for exact breadboard contacts and the connection table.

![Incremental Day 2 circuit with the button retained and a potentiometer added on ADC0](../../diagrams/potentiometer-and-led.png)

The next program does not use GP13, so the connected button does not affect
the potentiometer test.

Run [`code/day-2/day2_08_potentiometer_led.py`](../../code/day-2/day2_08_potentiometer_led.py).

The Pico reads a number from 0 to 65535:

```python
raw_value = knob.read_u16()
percent = int(raw_value / 65535 * 100)
```

### ADC and PWM quick reference

**ADC = Analog-to-Digital Converter.** It turns an input voltage into a
number. The potentiometer changes the voltage at GP26; `knob.read_u16()`
represents roughly 0–3.3 V as a number from `0` to `65535`.

**PWM = Pulse-Width Modulation.** It rapidly switches an output off and on.
The **duty cycle** is the proportion of time it stays on: 10% gives a dim LED,
90% a bright one. `led.duty_u16(...)` sets that proportion using `0` to `65535`.
The pin switches between about 0 V and 3.3 V; it does not produce a steady
intermediate voltage. **ADC reads the knob; PWM controls the brightness.**

Reading GP26 with `Pin(..., Pin.IN).value()` instead would give only `0` or
`1`, not the knob position. Its threshold is not guaranteed to be halfway.
Use `knob.read_u16() >= 32768` if you want an explicit upper-half test.

Here `int(...)` casts a float to an integer. Record values near 0%, 25%, 50%,
75%, and 100%. Real measurements will not be exact.

PWM brightness uses a value from 0 to 65535:

```python
led.duty_u16(0)      # off
led.duty_u16(20000)  # dim
led.duty_u16(65535)  # full brightness
```

An `elif` adds another possible path. Python runs only the first branch whose
condition is true:

```python
if points >= 10:
    print("gold")
elif points >= 5:
    print("silver")
else:
    print("bronze")
```

### Threshold challenge

Change the program so the LED is:

- off below 20%;
- dim from 20% to 70%;
- bright above 70%.

Use `if`, `elif`, and `else`.

## Daily build: Reaction-Time Challenge

Keep the complete circuit connected. The reaction-game program uses the button
on GP13 and LED on GP15; it simply ignores the potentiometer on GP26. Start from
[`code/day-2/day2_09_reaction_game_1_starter.py`](../../code/day-2/day2_09_reaction_game_1_starter.py).
The starter supplies imports, pin setup, an empty `scores` list, safe LED
cleanup, and a **working one-round measurement**. Run that first, then complete
the TODOs for storing scores, choosing a message and repeating three rounds.
The following steps guide your independent work.

### How the game works

Release the button and wait. When the LED lights, press as quickly as you can.
Holding the button down when the random wait ends is a **false start**: that
attempt earns no score and you try again. Complete three valid rounds and compare your reaction times.
The first version uses two result categories.

### Step 1: run the round and discuss its plan

Hold the button down and start the starter in Thonny. Find these steps in the
supplied code, explain their order and add `#` comments describing each line's job:

- wait until the button is released;
- choose a random wait, print `Get ready...`, then wait;
- then check the button; if still pressed, report a false start without a score;
- turn on the LED and remember the start time;
- wait while the button is released;
- calculate the elapsed time and turn off the LED;
- print the reaction time.

Test a valid measurement and a false start. Add storage, classification and
three rounds in the next stages.

### Step 2: understand the timing and store the result

These functions were introduced in the opening session:

- `randint(1000, 3000)` chooses the wait in milliseconds;
- `sleep_ms(wait_ms)` performs that wait;
- `sleep_ms(1)` pauses briefly between checks;
- `ticks_ms()` records a clock reading;
- `ticks_diff(end, start)` calculates elapsed milliseconds.

Test the supplied round before adding the outer game loop. The LED must turn
off after the press, and the Shell must print a believable reaction time.
Remember that this active-high button reads `0` when released and `1` when
pressed; use one `while` loop to wait for release and another to wait for the
press.

Keep the random wait simple, then check the button before lighting the LED:

```python
sleep_ms(wait_ms)
```

After the wait, check `if button.value():` to report a false start. The LED and reaction timing already belong to the `else` branch. Add
`scores.append(reaction_ms)` there for TODO 1, never in the false-start branch. This baseline detects a
button held at the start; a press released during the wait is not detected.

Print the `scores` list with a suitable `print()` call. Check again: how does
the list change after a false start and after a valid measurement?

### Step 3: add a decision

Write your own `if`/`else`:

- below 350 ms prints `Quick!`;
- 350 ms or more prints `Keep practising!`.

Discuss 349, 350 and 351 ms with your partner first. Insert the decision into
the valid branch and test it. Does 350 ms feel too fast or too slow? Adjust
the boundary and predict which results will change.

### Step 4: turn one round into three

Wrap the working round in:

```python
while len(scores) < ROUNDS:
    # your tested one-round code goes here
```

This is a bounded loop, not an endless loop. It stops as soon as the list
contains three scores. The button-wait loops stop when the button changes
state.

Append each `reaction_ms` to `scores`. When the loop finishes, print the whole
list and the fastest result with `min(scores)`.

The supplied `try`/`finally` wrapper uses the cleanup pattern introduced on
Day 1. Leave it in place. Use
[`code/day-2/day2_09_reaction_game_2_solution.py`](../../code/day-2/day2_09_reaction_game_2_solution.py)
only for recovery or comparison after your three-round version works.

### Extensions

Choose one only after the baseline works:

- calculate the average with `sum(scores) / len(scores)`;
- add a third result category with `elif`;
- celebrate a personal best;
- increase the game to five rounds;
- create a two-player version.

The optional
[`code/day-2/day2_09_reaction_game_3_extension.py`](../../code/day-2/day2_09_reaction_game_3_extension.py)
adds five rounds, a third result category, and an average after the baseline
works. It also monitors the random wait to detect presses released before the
wait ends; this extra logic is optional.

### Demo checklist

- Show one complete timed round.
- Show all three stored scores.
- Demonstrate a false start and show that it does not add a score.
- Explain why the main program needs a `while` loop.
- Point to the Boolean expression that ends a wait.
- Explain why each score is an integer.

## Exit ticket

Open the [five-question test](../../slides/exit-ticket.html?day=2&lang=en).
Answer all five questions before submitting. If the attempt is unsuccessful,
open the linked review slides in a separate tab, then return and start a fresh
attempt. Answers are blank each time; question variants and answer order change.
After five correct answers, write down the password for the Day 3 presentation.

Discuss afterwards:

Write a condition that is true when `reaction_ms` is at least 200 and below
500. Then describe what values lie exactly on each boundary.
