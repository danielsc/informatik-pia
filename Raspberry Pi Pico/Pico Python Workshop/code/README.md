# Workshop Code

## Sprachversionen

Deutsche Materialien verlinken Python-Dateien mit deutschen Kommentaren und
Textausgaben (`*_de.py`). Die passenden englischen Dateien stehen im selben Ordner
ohne diesen Zusatz. Programmlogik, Bezeichner und technische Strings sind identisch;
natürlichsprachliche Strings werden übersetzt.
Auch Dateien ohne Kommentare haben beide Download-Versionen, damit die
Dateiauswahl im Unterricht einheitlich bleibt.

## Language versions

The [German](../workshop/de/) materials link `*_de.py` files with German
comments and messages. The matching files without that suffix have English
comments and messages and are linked from the [English](../workshop/en/)
materials. Logic, identifiers and technical strings match; natural-language
strings are translated. Files without comments also have both download versions
for a consistent classroom workflow.

Filenames start with the day and a zero-padded activity number, for example
`day2_01_values_casting.py`. All downloads can share the computer's Downloads
folder without confusing files from different days. German files such as
`day2_01_values_casting_de.py` also stay distinct. English filenames are listed
below. For each project, filenames
sort in teaching order: `1_starter`, then
`2_solution`, then an optional `3_extension`. Open the starter first; solutions
are teacher/recovery references, not the normal student workflow.

Start Day 1 with the download link for
[`day1_00_first_script.py`](day-1/day1_00_first_script.py) in the first script activity and save it to
**Downloads**. In Thonny's **Files pane on the left**, open the **Downloads**
folder on your computer and double-click **`day1_00_first_script.py`**.
If the pane is hidden, choose **View → Files**. Select **Local Python 3**
and click the **green play button (Run)**. This first script needs no Pico.

For the hardware programs, switch the interpreter to
**MicroPython (Raspberry Pi Pico)** after connecting the Pico by USB.

All day-program files have direct downloads in the matching English and German
slides; no clone or ZIP is needed. Examples and starters are linked at their
activities, including component tests reused on Day 5. Solutions are clearly
labelled teacher/recovery references at the end of Days 1, 2, 3, and 5; Day 2's
extension is optional after the baseline works. Day 4 uses the complete alarm
example. These files are self-contained and use built-in Python or MicroPython modules;
there are no extra helper files to download. Day 1 also links the known-good
[`GP15 LED test`](teacher-tests/day1_04_external_led_test.py) in its troubleshooting activity.

| Folder | Programs |
|---|---|
| [`day-1`](day-1/) | first desktop script, Pico output, variables, Secret Signal starter and solution |
| [`day-2`](day-2/) | downloadable concept experiments, button decisions, potentiometer/PWM, scaffolded reaction game |
| [`day-3`](day-3/) | hardware-free functions/loops, RGB pixels, reusable functions, Pixel Pet |
| [`day-4`](day-4/) | hardware-free measurements/settings, timeout-safe distance, buzzer test, proximity alarm |
| [`day-5`](day-5/) | hardware-free colour lookup, parking-assistant starter and complete reference |
| [`teacher-tests`](teacher-tests/) | preparation checks that are not part of the student sequence |

## Day 2 opening samples

These come before any new wiring. Download from their matching slides.

| Sample | Interpreter | What to change or observe |
|---|---|---|
| [`day2_01_values_casting.py`](day-2/day2_01_values_casting.py) | Local Python 3 | change `raw_value`; compare the types and percent |
| [`day2_02_boolean_decisions.py`](day-2/day2_02_boolean_decisions.py) | Local Python 3 | change fixed values; predict comparisons and branches |
| [`day2_02_if_basics.py`](day-2/day2_02_if_basics.py) | Local Python 3 | change `ready`; distinguish indented and unindented instructions |
| [`day2_03_led_brightness.py`](day-2/day2_03_led_brightness.py) | MicroPython | reuse Day 1's GP15 LED; change only `percent` |
| [`day2_04_while_conditions.py`](day-2/day2_04_while_conditions.py) | Local Python 3 | change the countdown; name its exit condition |
| [`day2_05_lists.py`](day-2/day2_05_lists.py) | Local Python 3 | change the appended result; predict count and minimum |
| [`day2_06_random_timing.py`](day-2/day2_06_random_timing.py) | MicroPython | compare chosen and measured waits; no new wiring |

The reaction-game starter supplies a working one-round measurement. Students
add score storage and classification, then wrap the tested round in a bounded
three-round loop. Timing uses `ticks_diff` so clock wrap is handled correctly.

## Days 3–5 opening samples

Run these with **Local Python 3**, before any independent circuit work.
Each is linked directly from the corresponding English and German slides.

| Sample | What to change or observe |
|---|---|
| [`day3_00_functions_and_loops.py`](day-3/day3_00_functions_and_loops.py) | match definitions to calls; change `GREEN` or `range(8)`; predict nested-loop output |
| [`day4_00_measurements_and_settings.py`](day-4/day4_00_measurements_and_settings.py) | compare a fixed distance with `None`; change a dictionary setting and predict lookup results |
| [`day5_00_zone_colours.py`](day-5/day5_00_zone_colours.py) | change the selected state key and predict its RGB tuple; no pixel hardware is used |

Before teaching Day 3, run
[`teacher-tests/potentiometer_pixel_spinner.py`](teacher-tests/potentiometer_pixel_spinner.py)
to test the potentiometer and all eight RGB pixels together. The centre
position stops the light; each side selects a direction, and turning farther
from the centre increases the rotation speed.

Stop endless loops with Thonny's red **Stop** button or `Ctrl+C`. Programs that
use PWM or RGB LEDs include cleanup code so outputs are left off.
Student programs use `try`/`finally`, introduced on Day 1. Cleanup runs on
normal completion, errors, and `Ctrl+C`; it does not suppress the interruption.

The button on GP13 is active-high (10 kΩ pull-down to GND, button to 3.3 V).
The ordinary LED uses GP15; buzzer control uses GP14 through its transistor
driver, so the two outputs can coexist.
