# SVG Component Library

The canonical preview and source artwork is:

```text
templates/components.html
```

![Rendered component library](../templates/components.png)

It contains inline SVG `<symbol>` definitions. Copy the required symbol
definition into a standalone diagram's `<defs>`, then instantiate it with
`<use href="#component-id">`. Do not link finished course diagrams to the
gallery because every diagram must remain self-contained.

## Required workshop components

| Symbol ID | Workshop use | Required details |
|---|---|---|
| `component-pico` | every breadboard circuit | Exact `520 × 192 px` canonical footprint, board details, 40 pads, and all silkscreen labels from `wiring-diagram.html` |
| `component-led-5mm-red` | external LED and PWM activities | Translucent dome, flange, visible internals, long anode and short cathode |
| `component-button-6mm` | button and reaction game | `104 × 108 px` artwork; 6 × 6 mm body, left A pair, right B pair, four visible contacts |
| `component-resistor-220` | LED current limiting | red-red-brown-gold |
| `component-resistor-1k` | buzzer base, piezo charge equalization and Echo divider | brown-black-red-gold |
| `component-resistor-2k` | Echo divider | red-black-red-gold |
| `component-resistor-10k` | active-high button pull-down | brown-black-orange-gold |
| `component-potentiometer` | ADC and threshold activities | PENGLIN 3386P, 10 kΩ; staggered pins 3/2/1; pin 2 is the wiper |
| `component-rgb8-module` | historical Freenove kit reference | square black PCB, four mounting holes, eight radial pixels, and separate labelled S/V/G IN and OUT headers |
| `component-neops8` | current Pixel Pet and parking assistant | `442 × 90 px`; eight linear pixels, two mounting holes, four pads on each short edge; input GND/DIN/4–7VDC/GND, one GND unused |
| `component-passive-buzzer` | Reichelt 428982, 5 kHz / 5 Vpp, Ø13.8 mm | `180 × 145 px`; + at x38, − at x142; five hole positions including endpoints |
| `component-bc337` | buzzer driver | flat face, BC337-25 marking, and C/B/E labels |
| `component-hcsr04` | distance measurement | two transducers and VCC/Trig/Echo/GND labels |

The gallery also demonstrates the canonical breadboard appearance and jumper
wire colours.

The shared breadboard uses the workshop hardware's orientation: a–j runs
bottom-to-top, and both power-rail banks have blue (−) above red (+).
Its terminal fields contain exactly 63 columns at 26 px pitch, from `x=91`
to `x=1703`, within fields `x=78`, width `1638`. Each rail row has 50 holes
in ten groups of five: field `x=130`, width `1534`, pattern period `156`,
five hole centres at offsets `13,39,65,91,117`. Corner sign areas have no holes.
The gallery previews this complete foundation, not a shortened decorative
breadboard. Component cards below it are artwork samples, not extra parts
placed on that foundation.

## Canonical scale

Every component must be instantiated at the native width and height declared
by its symbol `viewBox`. Do not resize a component to make a particular layout
easier; move it or choose different breadboard holes instead.

All axial resistor symbols are exactly `104 × 24 px`. The tan body is `52 px`
long—two horizontal breadboard pitches. A light-grey metal lead extends
`26 px`, one pitch, from each side. The lead endpoints are therefore four
pitches (`104 px`) apart. Every resistor instance must use
`width="104" height="24"` without a scaling transform.

The 6 × 6 mm tactile button uses `104 × 108 px` artwork including its leads.
Its body is `61.42 × 63.78 px`, using the drawing's 26/27 px horizontal/vertical
pitches for the breadboard's nominal 2.54 mm spacing. Do not confuse the
complete symbol bounds with the body size. The four exposed contacts are
`(13,27)`, `(13,81)` for A and `(91,27)`, `(91,81)` for B. These depict legs
gently aligned to breadboard holes, not an exact PCB drilling pattern.
In every course circuit use origin `(676,283.5)`: A occupies f24/e24 and B
occupies f27/e27, immediately beside the centre channel. Neither contact is
under the body. The earlier g/d contacts and oversized body are obsolete.
Check the purchased sample's fit and permanent pairs while unplugged; never
force its legs into the board.

The breadboard-mounted 3386P trimmer uses `104 × 108 px` artwork, including
visible leads. Its blue body represents the approximately 9.5 × 5.4 mm
footprint. Pins 3 and 1 are two horizontal pitches apart; pin 2 is between
them and offset one row pitch, matching the supplied 2.5 mm staggered layout
on a nominal 2.54 mm breadboard. Leads are shown extended/bent so all three
contacts and separate jumper holes stay visible. Use the larger connection
labels and exact table, not a guessed left-to-right module header.
Pin 2 is the wiper; the other pins form the fixed 10 kΩ resistance.
The classroom orientation connects pin 3 to 3.3 V and pin 1 to GND.

## Placement rules

- Treat component artwork as the visual body, not as proof of connectivity.
- Draw diagram-specific leads in `#circuit-connections`.
- Put every breadboard-contacting endpoint exactly on a visible hole centre.
- Use each component at its canonical unscaled dimensions; do not override
  its native width or height.
- Do not recolour pins or polarity marks in a way that changes their meaning.
- Keep labels visible; move the whole component rather than hiding a label.
- For the LED, preserve the flat cathode side, shorter cathode lead, internal
  anvil/post, and explicit `A long` / `K short` labels.
- For the tactile button, preserve the left/right permanent-pair orientation.
- For the 8-RGB module, preserve the square PCB, radial eight-pixel layout,
  four mounting holes, and distinct IN/OUT headers. Do not render it as a
  linear LED strip.
- The separately named NEOPS8 is a different product, not a reskin of that
  Freenove module. Its four input pads belong to the short right edge.
  The LED view overlays rear labels explicitly: GND, DIN, 4–7VDC, GND from
  top to bottom as in the retailer's rear photo. Connect the lower GND,
  leave the upper GND free, and never use DOUT as the input.
  Its shape is simplified course artwork, not a soldering template.
  Supply 5 V from VBUS, keep the knob on 3.3 V, and follow the teacher's
  outstanding physical-validation gate for direct GP16 data.

The RGB module's physical organization is based on the
[official Freenove NeoPixel documentation](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/6_NeoPixel.html);
the SVG artwork is original and does not copy Freenove branding or pixels.

NEOPS8 terminal labels and short-edge placement are checked against the
[BerryBase product photos](https://www.berrybase.de/neopixel-stick-mit-8-ws2812-5050-rgb-leds).
No product-photo pixels are embedded in course artwork.
