# Teacher Guide

## Course intent

This workshop compresses selected ideas from a semester-long TEALS course into
five project days. It prioritises durable understanding over covering every
topic. EarSketch is omitted; physical computing provides the creative context.
Object-oriented programming is an optional extension, not a core outcome.

The rhythm for each activity is:

1. **Predict** what the circuit or code will do.
2. **Build** with USB power disconnected.
3. **Run** the smallest possible test.
4. **Explain** the input-process-output chain.
5. **Change** one thing and predict again.
6. **Challenge** students to combine ideas without copying a full solution.

Use the [teacher Reveal.js slides](../../slides/README.md) for the explicit teaching
and guided-practice portion. The daily Markdown lesson remains the student lab
sheet with wiring diagrams, code links, and build criteria.

## Before the week

**NEOPS8: physical approval is still pending.** As agreed, the course assumes
the available strips work reliably with **VBUS / 5 V**, shared GND and
**GP16 connected directly to DIN**. This has not been confirmed on hardware
here. The advertised supply range is 4–7 V; 3.3 V data at a 5 V supply is not
guaranteed for every WS2812 variant. Before class, check every unit with the
colour test, chase, an extended run and repeated USB power cycles at low
brightness. The knob stays on 3.3 V; only the strip supply uses the 5 V rail.
If that test fails, the planned next trial is a 330–470 Ω series resistor
close to DIN. It can damp signal disturbances but does not raise the logic
level. It is **not** included in this circuit; if operation remains unreliable,
do not distribute the strips to students until data-level compatibility is
resolved separately. Teacher checks of 5 V wiring now begin on Day 3.

- Install current Thonny and MicroPython firmware on every Pico.
- Run `code/day-1/day1_01_hello_pico.py` on every workstation.
- Inventory each kit against the component lists in the daily lessons.
- Identify the supplied piezo: Reichelt 428982, 80 dB at 5,000 Hz / 5 Vpp,
  Ø13.8 mm. The BC337-25 (M04-150) is shown flat face forward, leads down,
  C–B–E. Check the datasheet against the actual marking; do not copy the
  former S8050 orientation.
- Test the updated physical sample and listen before class: 1 kΩ at the base
  plus an additional 1 kΩ across the piezo. The component test uses 80 ms
  tones at 50% duty and may be loud.
- Inventory `220 Ω`, `1 kΩ`, `2 kΩ`, and `10 kΩ` resistors; not every kit
  contains 2 kΩ. Prepare the documented two-series-1-kΩ alternative if needed.
  Each kit needs three 1 kΩ resistors normally, or five with that divider alternative.
- Pack ten male-to-female leads per kit (seven used, three spare); confirm
  module headers are fitted before students connect off-board RGB and HC-SR04.
- Print or display a Pico physical pinout.
- Build and test one complete parking assistant.
- Confirm the 8-RGB module works with MicroPython's built-in `neopixel` module.
- Use masking tape to mark 15 cm, 30 cm, 60 cm, and 100 cm on tables.
- Decide whether students may connect 5 V circuits themselves. Instructor
  inspection before USB connection is strongly recommended on Days 3, 4 and 5.

## Suggested daily timetable

| Time | Activity |
|---|---|
| 09:00-09:25 | hook, demo, retrieval questions |
| 09:25-10:20 | guided concept and first build |
| 10:20-10:35 | break |
| 10:35-11:35 | investigation and code changes |
| 11:35-12:15 | mini-lesson and debugging clinic |
| 12:15-13:00 | lunch |
| 13:00-14:30 | daily build challenge |
| 14:30-15:00 | demos, code reading, reflection, reset kits |

Keep teacher explanation short. A visible failure followed by systematic
debugging is often more valuable than a polished lecture.

## Curriculum map

| Workshop | Approximate TEALS alignment | Deliberate emphasis |
|---|---|---|
| Day 1 | Unit 1: Introduction to Python | interpreter, scripts, strings, numbers, variables, comments, errors, cleanup |
| Day 2 | Unit 2: Data Types and Conditionals | casting, Booleans, comparisons, conditionals, lists, `while` |
| Day 3 | Units 3 and 4: Functions; Nested Loops and Lists | RGB tuples, imports, abstraction, parameters, returns, `for`, `range`, indexes |
| Day 4 | Unit 6 and Unit 8 preparation | `None` for missing measurements, dictionaries as configuration, decomposition, requirements, testing |
| Day 5 | Unit 8: Final Project | integration, scope, iterative implementation, test evidence |

## Concept gates

The TEALS source course spends several class periods on each unit. This
five-day workshop compresses that sequence, so every day needs a short,
explicit teach-practise-apply cycle. Do not treat syntax found only in supplied
scaffolding as already learned.

| Before students are asked to use... | Teach and practise first |
|---|---|
| variables in the Day 1 signal | strings, integers, floats, assignment, and changing one value |
| first `try`/`finally` program | activity in `try`; cleanup in `finally` on completion, error, or Ctrl+C |
| first breadboard build | five-hole strips, centre-channel separation, powered and possibly split rails |
| conditions in the Day 2 challenge | Boolean expressions followed by `if`/`elif`/`else` |
| lists in the reaction game | creation, index 0, `append`, `len`, and `min` |
| `while` in the reaction game | a visible condition that changes from true to false |
| user-defined functions on Day 3 | calls, arguments, parameters, and `return` |
| RGB colour values on Day 3 | introduce a tuple as one ordered group: red, green, blue |
| `for` and `range` on Day 3 | print 0-7 before using those indexes on pixels |
| nested loops in animations | trace a tiny two-by-two example on paper |
| dictionaries on Day 4 | create, access, and update one flat dictionary |
| missing distance readings on Day 4 | introduce `None` as no usable measurement, not zero |
| integrated Day 5 logic | rerun one known-working test for each hardware layer |

The TEALS progression teaches Unit 1 fundamentals, Unit 2
Booleans/conditionals/lists/`while`, Unit 3 functions, Unit 4 `for` and nested
loops, Unit 6 dictionaries, and Unit 8 project planning. This workshop keeps
that dependency order even though several units share a single workshop day.

`try`/`finally`, hardware constructors, and timing-library details are
provided safety scaffolds. Introduce `try`/`finally` explicitly on Day 1 before
its first use; no `try`/`except` lesson is needed. Point out what the supplied
constructors and timing tools accomplish, but do not assess
students on reproducing them.

Day 1 deliberately leaves repeated flash blocks visible. Day 3 should refer
back to that code when functions and loops are introduced: students first see
the problem, then learn the abstraction that solves it.

## Formative assessment

Use these prompts while circulating:

- What is the input? What is the output?
- Which line changes the physical world?
- What type of value is this?
- What values make this condition true?
- Why is a loop needed here?
- What does this function receive and return?
- Is this a code problem, wiring problem, or measurement problem?
- What is the smallest test that could distinguish those possibilities?

### Exit tickets and day passwords

Reserve about ten minutes for the five-question multiple-choice test linked
from each day's final classroom slide. Each student answers all five
questions and can change their selections before submitting the whole attempt.
There is no feedback on individual choices during the test. After submission,
an unsuccessful attempt shows the score and links to the topics to review, not
the correct answers or which selections were right. The links open the relevant
slides in a separate tab with all fragments visible, leaving the result page available.

Every retry is a fresh, blank five-question test. Each topic has two equivalent
variants; successive attempts switch variants and shuffle the answer positions.
Correct answers are not carried over. Ask students to explain what they learned
from the review. There is no timer, attempt limit, or teacher retry code.
The day password appears only after five correct answers in one attempt.

| Test | Concepts checked | Code awarded |
|---|---|---|
| Day 1 | variables, comments, LED protection, Pico interpreter | `COMET` opens Day 2 |
| Day 2 | comparisons, button input, boundaries, lists, `while` | `BUTTON` opens Day 3 |
| Day 3 | parameters, returns, RGB, indexes, nested loops | `PIXEL` opens Day 4 |
| Day 4 | `None`, Echo divider, dictionaries, alarm states | `ECHO` opens Day 5 |
| Day 5 | requirements, isolated tests, boundaries, invalid input, cleanup | `MAKER` is the completion code |

Have students write down the code. Day 1 is open; presentations for Days 2–5
require manual password entry, even through direct links. Completing a quiz
does not automatically unlock another presentation. For teacher presentation,
enter the appropriate code above. The same codes work in both languages;
letter case and surrounding spaces are ignored. A successful entry is
remembered per day for the current browser tab's session. A new browser session
needs the code again; reloading a quiz starts a fresh, randomly selected attempt.
Same-origin review tabs inherit an existing day unlock from the quiz tab.
When opening a quiz directly without first unlocking its day, the review
presentation still requires the previous day's password.

Only the presentations are gated. Labs, programs, and diagrams stay open.
This is deliberately a lightweight learning checkpoint, not security or proof
of individual attainment: static source contains the codes and answers, and
students can share them. No accounts or results are collected. Use observation
and students' explanations to check understanding. Keep oral reflection after
the Day 5 test, then stop outputs, unplug USB, and inventory the kit.

## Daily project checkpoints

### Day 1: Secret Signal Machine

Minimum: a named message, at least two timing variables, and a recognisable LED
pattern on the checked external LED. Strong work adds comments that explain intent.
Use [`slides/day-1.html`](../../slides/en/day-1.html) for about 30 minutes of
whole-class concepts and short Thonny experiments, then allow additional time
for the first guided breadboard build. Part 3 (slide 20) keeps the class
together: model component placement and each wire, wait at every step, check
the unplugged circuits, then lead the LED test. Resolve problems together
until every pair has a working external LED. Part 4 (slide 27) explicitly
ends shared work and launches independent Secret Signal projects in pairs.
Do not depend on another whole-class lesson afterwards. Speaker notes supply questions,
demonstrations, expected answers and safety reminders.

Keep the Picos with the teacher during the opening Python exercises. Use
Thonny's **Local Python 3** (built-in Python) for Shell work, types, expressions,
errors, saved scripts, and the text-only countdown trace. Hand out the boards
only at “What is the Raspberry Pi Pico?”. Introduce the board while unplugged,
then connect USB and switch to **MicroPython (Raspberry Pi Pico)** with
**automatic port detection**. Guide the first Pico run explicitly: download
`day1_01_hello_pico.py` to Downloads, open it from the computer's left Files pane,
check the MicroPython interpreter, and click the green play button.
Briefly explain the supplied `try`/`finally` cleanup before that first run.
Observe text and light first; then unpack `Pin` and `led.on()`/`led.off()`.
Keep the supplied cleanup when students edit the program.
Do not run `machine.Pin` examples in local Python.

### Day 2: Reaction-Time Challenge

Minimum: students understand the supplied random wait and one-round measurement, classify a press
with `if`/`else`, repeat for three rounds with `while`, append each score, and
report the fastest. Check the button once after the random wait, before lighting
the LED: a held button is a false start and must not add a score. A press released
during the wait is not detected in the baseline. Strong work adds `elif` or an average. Do not require students to reproduce the supplied hardware setup or
cleanup wrapper.

Before releasing the starter, check that students can explain
`while len(scores) < ROUNDS` and both button-state wait loops. None is endless:
the score loop stops at three items, and each button loop stops when the input
changes. `randint`, `ticks_ms`, and `ticks_diff` are provided APIs, not
implementation objectives.

Present the opening of [`slides/day-2.html`](../../slides/en/day-2.html) together
for about 30 minutes: types/casting, Boolean expressions, branches, conditional
`while`, lists, randomness and elapsed milliseconds. Use the seven downloadable
concept samples, Local Python 3 for hardware-free examples and MicroPython for
the existing GP15 LED and clock examples. No new wiring belongs in this phase.
Slide 19 holds the midpoint quiz before randomness and timing. Each student
answers and submits all five questions; correctness is not required to unlock.
A cookie remembers completion for 30 days across both languages. Without
completion, later navigation returns to the quiz; earlier slides remain
available. If cookies are blocked, a visible warning explains that completion
lasts only for the current page. This is not secure access control and does
not replace the day password or exit ticket.
Then pairs follow the practical slides independently; do not depend on another
whole-class concept session. The starter supplies a working timed round;
students add `append`, classification and the bounded three-round loop.
Keep the button and LED connected when
students add the potentiometer. The potentiometer program ignores GP13, and the
reaction-game program later ignores GP26, so no Day 2 circuit rebuild is needed.

### Day 3: Pixel Pet

Minimum: three states selected by potentiometer input and displayed by
functions on the RGB module. Strong work gives each state a short animation
using indexed pixels.

Teach the opening of [`slides/day-3.html`](../../slides/en/day-3.html) together
for about 30 minutes: functions, parameters, tuples, return values, local
variables, indexes and loops. Use the hardware-free opening sample with
Local Python 3; discuss the supplied pixel API without connecting the module.
Slide 16 ends the together phase. Pairs independently add/test RGB, then
slide 21 launches Pixel Pet using the retained knob and the linked starter.
The remaining slides guide their stages without another whole-class lesson.

### Day 4: Proximity Alarm Prototype

Minimum: valid distance measurement, safe/caution/stop classification, and
different buzzer behaviour. Strong work handles no echo without freezing and
records calibration evidence.

Teach the opening of [`slides/day-4.html`](../../slides/en/day-4.html) together
for about 30 minutes: measurement, `None`, timeouts, dictionary lookup/update,
states and boundary tests. Use fixed values and the hardware-free sample in
Local Python 3; explain the timing API without running an unbuilt sensor.
Slide 15 ends the together phase. Pairs independently build/check/test the
protected sensor, then the buzzer. Slide 23 launches the Proximity Alarm with
the complete example, not an invented starter. Each safety diagram stays at
its point of use. Later tracing and calibration are partner work, not lectures.

### Day 5: Parking Assistant

Teach the opening of [`slides/day-5.html`](../../slides/en/day-5.html) together
for about 30 minutes: requirements, expected results, decomposition, the data
pipeline, configuration lookup and shutdown. Practise colour lookup with the
hardware-free Local Python 3 sample; predict classification tests without
calling unfinished starter functions. Slide 14 ends the together phase.
Pairs inspect and retest the retained circuit independently; slide 20 starts
Parking Assistant implementation with the starter. Slides 22–26 guide
classification, colour, sound, measurement and integration; slide 27 assigns
the written tests and slide 29 the final presentation. Teams follow all steps
at their own pace. For isolated tests, replace only the loop inside `try`;
keep `finally` intact.

Minimum acceptance criteria:

- safe, caution, stop, and invalid states are distinguishable;
- visual output always works, including in muted mode;
- beep rate becomes more urgent as distance decreases;
- missing echo does not freeze the program;
- students can explain each function and demonstrate four test cases;
- the program turns outputs off when stopped with `Ctrl+C`.

## Differentiation

**Support**

- Provide the complete wiring table but hide solution files until requested.
- Ask students to modify one constant before writing new control flow.
- Use code cards: import, setup, input, decision, output, delay.
- Let one pair compare a known-working component against an uncertain one.
- Allow students to start from the `_starter.py` files.

**Extension**

- Calculate mean and median reaction time.
- Smooth distance using the most recent five valid readings.
- Let the potentiometer configure the safe threshold.
- Use each RGB pixel as a distance bar.
- Store state configuration in a dictionary containing dictionaries.
- Build a `ParkingAssistant` class only after the function-based version works.

## Debugging protocol

Students should say the symptom before changing anything:

1. Stop the program.
2. Disconnect USB before touching wires.
3. Compare one wire at a time with the pin table.
4. Check component orientation and resistor values.
5. Reconnect and run the smallest component test.
6. Print raw input values.
7. Test the condition at its boundaries.
8. Combine components only after each passes alone.

Discourage random rewiring and changing several lines at once.

## End-of-week assessment rubric

| Criterion | Beginning | Developing | Secure | Advanced |
|---|---|---|---|---|
| Python reasoning | reads code with help | explains variables and conditions | explains loops, functions, and state | justifies abstractions and trade-offs |
| Physical system | one component works | several parts work separately | integrated system meets criteria | robust calibration or extension |
| Debugging | guesses | checks code or circuit | isolates problems with small tests | records evidence and boundary cases |
| Communication | shows output | describes behaviour | explains input-process-output and functions | connects design decisions to user needs |
| Teamwork | uneven participation | shares some tasks | swaps driver/navigator roles | supports other teams without taking over |

## Reset and storage

At the end of each day:

- stop the running script;
- turn off PWM and RGB LEDs;
- unplug USB;
- retain the ordinary LED, button, potentiometer and later RGB module in their
  existing positions on the 63-column board; extend the build across days;
- add the protected Day 4 sensor and buzzer without dismantling Day 3;
  keep 5 V and 3.3 V supplies separate and get an unplugged instructor check;
- count components and store resistors separately by value.
