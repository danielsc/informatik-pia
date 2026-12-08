# Wiring Diagram Quality Rubric

## Current audit: purchased 63-column board and piezo driver

The 26 bilingual circuit drawings, canonical template and component gallery
now use the purchased 830-contact board: **63 × 10 terminal holes plus four
rows of 50 rail holes**. Each rail row has ten groups of five, one-position
gaps between groups, and unperforated corner sign areas. Visible gaps do not
establish electrical rail continuity; verify the sample unplugged.

The purchased piezo is Reichelt 428982, Ø13.8 mm, 80 dB at 5 kHz / 5 Vpp.
Its contacts span five hole positions including endpoints: d53 (+) to d57
(−), four pitches. The BC337-25 (user-supplied identifier M04-150) replaces
the former S8050 drawing: flat face toward the viewer, leads down **C–B–E**.
The supplier-linked CDIL datasheet confirms that orientation; check the
actual supplied manufacturer. Collector is column 61, base 62, emitter 63.
The additional **1 kΩ across the piezo** provides charge equalization; the
separate 1-kΩ base resistor and protected HC-SR04 divider are retained.

All 26 circuits pass structure, endpoints, routing and rail-stripe checks;
the template passes its six geometry checks, and the gallery checker checks
the rendered transistor terminal labels and piezo lead spacing. Breadboard
net checks cover separate supplies, GPIO isolation, prior-stage continuity,
collector/base/emitter, the parallel resistor and the protected Echo node.
PNG previews use Chromium and the complete SVG viewBox.

Critical schematic categories are **4/4**. Physical-reference resemblance,
buildability and dense full-board readability remain **3/4**: supplied
component fit, actual pin identification, rail continuity and the physical
listening test are still outstanding. The 5 kHz nominal resonance does not
mean other frequencies cannot produce sound. Diagnostics use brief 80 ms
tones at 4/5/6 kHz with 50% duty and an explicit sound warning; project
programs retain their lower duty setting. Do not equate these schematic
checks with a successful hardware test.

## Current audit: actual 6 × 6 mm button

The canonical `component-button-6mm` now has a **6 × 6 mm body**, not the
previous 94 px-wide body (about 9.2 mm). Its native symbol is `104 × 108 px`
including leads. The body measures `61.42 × 63.78 px`, accounting for the
26/27 px drawing pitches representing nominal 2.54 mm breadboard spacing.
The metal cap, black actuator and four bent metal leads remain distinguishable.

All nine button circuits in both languages use the same origin `(676,283.5)`
and new contact holes: A **f24/e24**, B **f27/e27**. Each pair crosses the
centre channel; pressing alone joins A and B. The body obscures
`697.29,305.61,758.71,369.39`, leaving all four contacts exposed.
The 3.3 V, GP13 and 10 kΩ pull-down jumper/resistor positions are unchanged:
the contacts use the same connected columns as before, but sit immediately
beside the channel rather than on rows g/d. Subsequent stages retain them.
Exact HTML tables, captions and the Day 2 wiring guidance name the new holes.

Lead alignment is schematic, not a claim about a manufacturer's unbent PCB
pitch. The purchased sample must fit without force and its permanent pairs
must pass an unplugged continuity check. This remains a 3/4 physical-buildability
limitation, not a completed hardware test. Required schematic electrical,
pin, component, orientation and safety categories remain 4/4; dense full-board
labels retain their existing 3/4 readability limitation.

All 18 changed circuits pass structure, endpoint, routing and rail-stripe
checks (72 checks): zero contact error, shared holes, obscured contacts or
routing conflicts. The gallery checker measures the body against the physical
6 mm requirement and rejects the former oversized body and shifted contacts.
Every standalone button matches the canonical symbol; released/pressed net
checks confirm GP13's active-high behaviour and unchanged non-button wiring.
The 18 circuit PNGs and gallery were rendered in Chromium and inspected;
all eight affected Day 2–5 decks render at 1280 × 720 without slide overflow.

## Current audit: bilingual NEOPS8 and raised 3386P

All 13 course circuits have an English HTML/PNG pair at the existing URLs and
a German `-de.html`/`-de.png` pair. Geometry and circuit routes are identical;
titles, accessible descriptions, labels, warnings and exact connection tables
are localized. The PCB's printed technical labels remain literal.

The new, separate `component-neops8` is a `442 × 90 px` linear eight-pixel
symbol at `(546,-190)`, not the historical square Freenove artwork. Its four
input contacts are on the short right edge, top to bottom
**GND / DIN / 4–7VDC / GND**, confirmed from BerryBase's rear product photo.
The LED view explicitly overlays rear labels. The lower GND connects to the
upper GND rail at `(1001,121.5)`; the upper GND is unused. DIN connects
directly to the GP16 strip at `(585,202.5)`. The supply cable reaches the
separate bottom 5 V rail at `(1105,553.5)`, fed from VBUS pin 40.
The supply cable uses a thinner stroke in the narrow corridor beside the
sensor supply, leaving visible separation from both neighbouring conductors.
There are no conductor intersections, bridges or shared contact holes.

The eight circuits containing a 3386P move its body two rows upward:
origin `(1001,148.5)`, pin 3 `(1027,229.5)` / i37, pin 2
`(1053,256.5)` / h38, pin 1 `(1079,229.5)` / i39.
All three existing jumper routes and holes stay unchanged. These changes
apply from Day 2 onwards so incremental builds never require a later move.
The RGB-stage VBUS feed and all earlier parts remain in subsequent stages.

**Physical approval is outstanding.** The selected 5 V supply with direct
3.3 V GP16 data is the user's explicit test assumption, not a verified
guarantee for every WS2812 variant. See the teacher guide before classroom
use. No series resistor or level shifter is drawn or claimed to be present.
The knob stays on 3.3 V. Schematic checks do not replace the hardware gate.

All 26 HTML diagrams pass the structural, breadboard-endpoint,
routing-overlap and rail-stripe checkers (104 checks); the component gallery
passes its own checker. All 27 PNGs were rendered with Chromium and inspected.
Paired SVG geometry is identical, and a breadboard-strip connectivity check
confirms the separate supply rails, three knob connections, direct GP16 data,
protected Echo node and transistor-driver nets.

The score table below applies to this revision: critical schematic categories
are **4/4**; physical component fidelity and full-build text density remain
**3/4** for the stated limitations. Reliability of the selected direct-data
hardware arrangement is not a rubric result or a completed physical test.

## Previous audit: breadboard-mounted PENGLIN 3386P

The eight diagrams containing a potentiometer now use the original canonical
3386P 10 kΩ symbol (`104 × 108 px`) at `(1001,202.5)`. Every later stage retains
this placement. Pin 3 reaches 3.3 V, pin 2 reaches GP26/ADC0, and pin 1 reaches
GND, each through its own strip and separate jumper hole. The 63-column board,
all GPIO assignments and all other component placements remain unchanged.

Structure, endpoints, routing and rail stripes are checked for these eight
diagrams; the canonical component gallery is checked and rendered too. All
affected HTML files have updated native PNGs. Extended/bent leads expose the
staggered contacts; physical fit and pin identification still require an
unplugged check with the actual part. Required electrical/safety categories
remain 4; physical-reference resemblance and buildability are 3 because the
visible lead extension is illustrative, not a manufacturer lead-length claim.

## Previous audit: 63-column incremental workshop build

This audit supersedes the earlier shortened-board and isolated student-circuit
audits. The typography revision renders all 13 standalone diagrams and the
reusable template in Chromium, with complete native PNG and 1280 × 720
presentation-fit inspection. The component gallery is unchanged from the
previous geometry audit. PNGs capture the complete SVG, not the HTML page/table.
No circuit, rail, lead, contact, label, legend or safety inset is cropped.
The renderer uses native viewBox dimensions. This typography pass checks
browser SVG text bounds and complete-PNG presentation fits; it does not repeat
the previous audit's pixel-difference comparison between separate captures.

## Scale and required categories

4 = excellent; 3 = correct and usable with a minor presentation limitation;
2 = revise; 1 = major revision; 0 = unsafe or unusable.

| # | Category | Required evidence | Threshold |
|---:|---|---|---:|
| 1 | Physical-reference resemblance | Landscape physical breadboard, canonical USB-left Pico and component proportions, coloured jumper routes; original vector artwork | 3 |
| 2 | Electrical net correctness | Correct power, grounds, GPIO nodes and protection, without shorts or missing required connections | **4** |
| 3 | Pico pin accuracy | Official 40-pad order, GPIO names and physical pins agree with code | **4** |
| 4 | Breadboard buildability | Distinct visible hole contacts, traceable paths and plausible component orientation | 3 |
| 5 | Component accuracy | Canonical dimensions, resistor bands/values, polarity and terminal names | **4** |
| 6 | Interaction/orientation clarity | Button pairs/states, ADC pin 2, NEOPS8 DIN versus DOUT and spare GND, sensor pins and transistor C/B/E are explicit | **4** |
| 7 | Readability | Legible labels without collisions or ambiguous crossings; colour has text support | 3 |
| 8 | Safety | USB disconnection, 3.3 V-only GPIO, protected LED/Echo/buzzer, separate supplies and common ground | **4** |
| 9 | Accessibility/portability | Inline SVG, title/description/ARIA, print CSS, caption and exact HTML table | 3 |
| 10 | Independence/attribution | Original canonical artwork and explicit official Freenove source link, without copied pixels or endorsement | **4** |

Automatic failures include unsafe voltage, missing protection, wrong GPIO,
reversed polarity, a permanently closed button, ambiguous conductor crossings,
stacked contacts, obscured/off-grid contacts, missing or wrong-colour dots,
noncanonical component scaling, and failure to render and inspect.

## Exact board and geometry audit

| Check | Result |
|---|---|
| Horizontal columns | Exactly **63** in each terminal field of all 26 course diagrams; **50** holes per rail row |
| Horizontal pitch | **26 px**; terminal fields `x=78`, width `1638`; rail fields `x=130`, width `1534`, five holes every `156 px` |
| First/last hole | Terminal `x=91` / `1703`; rail `x=143` / `1651`; no corner sockets |
| Breadboard bounds | `x=38`, `y=96`, width `1722`, height `500` |
| Rows and channel | a–j bottom-to-top; complete five-hole fields on opposite sides of the channel |
| Rails | Blue above red in both banks; two complete rows; stripe spacing **13.5 px**, no error |
| Pico centring | Centre `y=346`, offset **0 px** |
| All 40 Pico pads | Maximum hole-alignment error **0.00 px**, correct upper/lower header order |
| Pico footprint | `520 × 192 px`, **0.00 px** overflow; clip and metadata preserved |
| Component dimensions | Unscaled canonical symbol dimensions; resistor `104 × 24 px` and correct bands |
| Physical contacts | Maximum axis error **0.00 px**; zero shared holes, obscured contacts or dot errors |
| Routing | Zero collinear overlaps or conductor intersections; no bridge exceptions needed |

**Typography revision: 94 passing checks.** These comprise every diagram's
structure, endpoint, routing and rail checks; all applicable Pico geometry
checks; and the template's six geometry checks. The gallery was not changed or
re-tested in this revision (its seven prior checks made the geometry audit's
total 101). The empty template deliberately retains its `REPLACE`
authoring placeholders, so the finished-diagram structural check does not
apply to it.

Additional assertions checked actual horizontal hole counts, exact-coordinate
subset continuity between student stages, distinct 3.3 V/5 V/GND/GPIO nodes,
and the LED, active-high button, RGB, protected Echo and transistor netlists.
These checks complement rather than replace the visual and electrical audit.

## Fixed component placement and incremental continuity

Coordinates below are native SVG coordinates, independent of preview height.

| Added stage | Component/body origin and invariant contacts |
|---|---|
| Day 1 LED | LED `(872,250)`; 220 Ω resistor `(819,433.5)`; resistor contacts `819/923` on lower row `y=445.5`; cathode strip `x=975`; GP15 pin 20 |
| Day 2 button | 6 × 6 mm body, symbol `(676,283.5)`; left A pair f24/e24 (`x=689`) on 3.3 V; right B pair f27/e27 (`x=767`) on GP13 pin 17; 10 kΩ resistor `(663,217.5)` with GND left / signal right |
| Day 2 knob | 3386P `(1001,148.5)`; pin 3 `(1027,229.5)` / i37; pin 2 `(1053,256.5)` / h38; pin 1 `(1079,229.5)` / i39; unchanged jumper holes connect to 3.3 V, GP26 strip `(325,229.5)` and GND |
| Day 3 RGB | Off-board NEOPS8 `(546,-190)`; DIN directly to GP16 j20; lower GND to top GND rail; upper GND unused; 4–7VDC cable to bottom VBUS / 5 V rail |
| Day 4 sensor | Off-board HC-SR04 `(1005,-150)`; VCC/Trig/Echo strips `1131/1157/1183`; 1 kΩ `(1183,217.5)` and 2 kΩ `(1287,244.5)`; GP18 junction `x=1287`; Trig GP19 pin 25 / Echo GP18 pin 24 |
| Day 4 buzzer | Piezo `(1405,251.5)`, d53 (+) / d57 (−); BC337-25 `(1610,214.5)` with C/B/E strips `1651/1677/1703`; 1 kΩ base resistor `(1573,433.5)`; 1 kΩ parallel resistor `(1443,433.5)`; GP14 pin 19; positive strip `1443`, collector strip `1547` |
| Day 5 final | Identical complete circuit to the Day 4 buzzer/proximity build; nothing removed or moved |

`ordinary-led → button-and-led → potentiometer-and-led → rgb8-module →
neopixel-and-potentiometer → distance-sensor → passive-buzzer →
proximity-alarm → parking-assistant` retains every prior component body,
lead, jumper, endpoint and contact dot at exactly the same coordinate.
The later programs may ignore retained inputs/outputs.
Only `button-only` and `potentiometer-only` remain isolated teacher tests;
`onboard-led` and `breadboard-connectivity` intentionally have no external
circuit. All still depict the same 63-column board.

The button's former blue jumper above the resistor is gone. GP13 is on
the right-hand B pair and shares a five-hole strip with the resistor's right
end; the ground end is on the left. Released A/B are separate and read 0;
pressed A joins B and reads 1. Each permanent pair crosses the centre channel.
Pair A is red for 3.3 V and B blue for GP13; the circuit's labelled
red/blue contact dots identify actual power/signal roles.

## Electrical and safety audit

- GP15 reaches the ordinary LED only through **220 Ω**; A/K and ground return
  are shown. The onboard LED remains independently identified.
- The active-high GP13 button has **10 kΩ to GND**, 3.3 V on its other pair,
  and no software pull-up substitution.
- GP26/ADC0 sees the potentiometer wiper; its outer leads land on the labelled
  rails, not on unrelated GPIO strips.
- NEOPS8 uses **DIN directly from GP16**, VBUS / **5 V** and one GND.
  The spare GND is unused; DOUT is not the input. Direct-data reliability
  remains subject to the explicitly documented physical test.
- HC-SR04 uses VBUS **5 V**; raw Echo passes through **1 kΩ**, then the GP18
  junction with **2 kΩ to GND**. Trig is GP19. No direct 5 V Echo-to-GPIO wire.
- GP14 reaches BC337-25 **B through 1 kΩ**; buzzer + uses 5 V, − uses C, E uses
  GND. Visible C/B/E and +/− labels are outside their connector dots.
- Top red is 3.3 V, bottom red becomes 5 V when NEOPS8 is
  added. The VBUS perimeter feed is separate from 3V3. Both used ground rails
  have visible Pico feeds. Unused rails are identified as unpowered.
- USB disconnection, one contact per hole, GPIO voltage limits, partner checks
  and real rail-split checks remain visible inside each circuit SVG.

## Per-diagram quality scores

| Diagram | #1 | #2 | #3 | #4 | #5 | #6 | #7 | #8 | #9 | #10 | Outcome |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| breadboard-connectivity | 4 | 4 | 4* | 4 | 4* | 4 | 3 | 4 | 4 | 4 | PASS |
| onboard-led | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| ordinary-led | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| button-only | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| button-and-led | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| potentiometer-only | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| potentiometer-and-led | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| rgb8-module | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| neopixel-and-potentiometer | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| distance-sensor | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| passive-buzzer | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| proximity-alarm | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |
| parking-assistant | 3 | 4 | 4 | 3 | 4 | 4 | 3 | 4 | 4 | 4 | PASS |

\* No Pico or components appear in the empty connectivity illustration; these
categories pass by omission, not by asserting nonexistent hardware accuracy.

Routing rubric: **conductor separation 4/4, power-rail use 4/4, rail-stripe
geometry 4/4** for every applicable diagram. The template and gallery retain
4/4 for centring, pin alignment, footprint, endpoints and rail geometry.
The gallery also passes the component-library checker.

### Honest presentation and hardware limitations

The 3/4 scores reflect a long 63-column board, schematic extended component
leads, and fine canonical silkscreen/component detail, not unresolved electrical
or geometry errors. The potentiometer body covers unused upper holes and its
leads are shown extended to separate visible rail/ADC contacts. Module cable
lengths and the VBUS perimeter route are illustrative. The HTML table is the
authoritative electrical specification; actual lead lengths, transistor pin
order and rail splits require an unplugged physical check.

At a 1196 × 460 diagram area within a 1280 × 720 presentation frame, the
combined circuit's whole-image fit is approximately **715 px wide** after
adding 40 px of footer canvas. Fine Pico silkscreen (12 px native), component
artwork labels (8–13 px), individual transistor pins and contact details still
need the scalable HTML at zoom or a classroom close-up. This is **not** a claim
that every label is readable from the back of a classroom. Never crop the
canonical PNG to hide rails or earlier components. No hardware test was run
on a Pico.

### Typography revision evidence

All 12 Pico/circuit diagrams and the reusable template now use larger teaching
text, without changing board, Pico, component or conductor geometry. The
connectivity illustration already had 18–32 px labels; its typography is
unchanged and its complete PNG was re-rendered/inspected as a control.

| Text role | Before, native | After, native | At 1196 × 460, simple / combined |
|---|---:|---:|---:|
| Column/row/channel markings | 9 px | **18 px bold** | 8.8 / 7.0 px |
| Relevant GPIO/physical-pin/value callouts | 9 px | **22 px bold** | 10.8 / 8.5 px |
| Supplies / legend / stage checks | 12 px | **24 px** | 11.7 / 9.3 px |
| USB-off / partner-check instruction | 13 px | **28 px bold** | 13.7 / 10.8 px |
| Title / subtitle | 28 / 15 px | **36 / 24 px** | 17.6 / 11.7 and 13.9 / 9.3 px |

The original 900/1150 px-high images projected 9 px callouts at **4.6/3.6 px**
and 12 px checks at **6.1/4.8 px**. Essential external text is now approximately
**1.9–2.4× larger** at the same whole-image fit. The slightly taller canvas is
solely footer space: no board/route/module is scaled or cropped.

The wire legend is split into two columns below the VBUS perimeter route.
Safety checks are specific to installed parts, with a second line for combined
builds. The LED's long A/short K, active-high button/pull-down, knob/RGB 3.3 V,
RGB IN direction, protected Echo path and buzzer C/B/E/base-resistor checks
remain explicit. Early/isolated stages no longer list uninstalled sensor or
buzzer checks. Component micro-labels are unchanged; essential C/B/E and
polarity information is repeated in larger callouts/checks instead.

Browser bounding-box checks found **zero clipped visible text, zero
title/callout/legend/check collisions, and zero teaching-text intersections
with declared conductor centrelines**, including channel text. PNG visual
review complements those checks; they do not prove physical back-row
legibility. Exact baseline comparison preserved all four hole fields,
breadboard metadata, every `circuit-connections` element and all HTML netlists.
The canonical geometry/endpoint/routing checks remain passing. Readability
stays honestly **3/4**, with critical electrical/pin/component/orientation/
safety categories **4/4**; no hardware execution is claimed.

## SVG-only PNG framing and dimensions

| Preview | Native pixels |
|---|---|
| breadboard-connectivity | **2470 × 580** |
| onboard-led, ordinary-led, button-only, button-and-led, potentiometer-only, potentiometer-and-led | **1850 × 940** |
| rgb8-module, neopixel-and-potentiometer, distance-sensor, passive-buzzer, proximity-alarm, parking-assistant | **1850 × 1190** |
| reusable wiring-diagram template | **1850 × 760** |
| component gallery | **1850 × 1700** |

`render-preview.sh` extracts exactly one SVG with a positive viewBox, retains
the original head styles, and renders an SVG-only wrapper with Chromium at
native dimensions. It removes the adjacent wrapper automatically and defaults
to the sibling PNG. It neither screenshots the table nor clips the SVG.
The table remains below the scalable drawing in the original standalone HTML.
