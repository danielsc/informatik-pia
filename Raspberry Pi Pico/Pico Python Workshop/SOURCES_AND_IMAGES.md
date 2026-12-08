# Sources, Images, and Attribution

This workshop contains original teaching text and original example code. It was
informed by the sources below. Circuit images are linked from their official
web locations rather than copied into this repository.

## Teaching sequence

- [TEALS Second Semester Introduction to Computer Science][teals-map]
- [TEALS repository and licence statement][teals-repo]

TEALS material is licensed
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
The source repository is archived and no longer maintained. This workshop
adapts the concept sequence, omits EarSketch, and replaces screen-only examples
with physical computing activities.

The [teacher Reveal.js decks](slides/README.md) were developed from the actual
TEALS slide decks and lesson documents:

- Day 1: Unit 1 lessons 1.01-1.05;
- Day 2: Unit 2 lessons 2.01-2.06;
- Day 3: Unit 3 lessons 3.01-3.04 and Unit 4 lessons 4.01-4.04;
- Day 4: Unit 3 return-value material, Unit 6 dictionary lessons, and Unit 8
  planning material;
- Day 5: Unit 8 lesson documents, final-project organizer, development plan,
  and rubric.

The workshop decks paraphrase and reorganise the teaching sequence. They do
not copy the original TEALS slides, and their Pico labs replace the TEALS labs.

[teals-map]: https://tealsk12.github.io/2nd-semester-introduction-to-computer-science/curriculum_map.md.html
[teals-repo]: https://github.com/TEALSK12/2nd-semester-introduction-to-computer-science

## Hardware source

- The shopping lists specify a four-pin **6 × 6 mm tactile button**:
  [Reichelt TASTER 3301](https://www.reichelt.de/de/de/shop/produkt/kurzhubtaster_6x6mm_hoehe_4_3mm_12v_vertikal-27892)
  lists a 6 × 6 mm body and 4.3 mm height; the BerryBase candidate is listed
  with a 5 mm height. The original course symbol uses this body footprint,
  not the full lead span as its body size. Its bent leads are shown aligned
  to the breadboard; this is not a manufacturer PCB footprint. Sample fit
  and permanent contact pairs still require an unplugged check.

- BerryBase [NEOPS8: eight-WS2812 NeoPixel stick](https://www.berrybase.de/neopixel-stick-mit-8-ws2812-5050-rgb-leds).
  Specifications list a 4–7 V supply and approximately 54 × 10.5 mm board.
  The retailer's rear photograph confirms four pads on each short edge:
  input GND/DIN/4–7VDC/GND, output GND/DOUT/4–7VDC/GND.
  The course connects one input GND and leaves the other unused.
  `component-neops8` and `slides/assets/neops8-component.svg` are original
  simplified vector artwork, with the rear labels explicitly overlaid on
  the LED view; no retailer image pixels are embedded. This strip is distinct
  from the square Freenove module retained in the historical component gallery.
  The selected course circuit supplies VBUS / 5 V and connects GP16 directly
  to DIN, subject to the pending physical preparation check in the teacher guide.
  This supply choice does not assert universal 3.3 V data compatibility.
  English diagram URLs remain unchanged; `-de.html`/`-de.png` siblings provide
  German labels, accessible descriptions and exact connection tables.

- PENGLIN 3386P 10 kΩ trimmer: [user-supplied product listing](https://www.amazon.de/dp/B0D4L6PPV9),
  photographs and mechanical drawing. The listing was unavailable during
  implementation; specifications were supplied by the user: three staggered
  pins, approximately 9.5 × 9.5 × 5.4 mm body, 300° ± 10° travel,
  ±10% resistance tolerance, 0.5 W rating. The blue trimmer artwork is original,
  not copied product imagery. Pin 2 is the wiper; the diagram shows extended/bent
  leads for visible hole contacts. Real fit and pin identification require an
  unplugged hardware check before classroom use.

- [Freenove FNK0063 documentation][freenove-docs]
- [Freenove FNK0063 source repository and licence][freenove-repo]
- Local reference PDF: [`../Python_Tutorial.pdf`](../Python_Tutorial.pdf)

Freenove repository materials are licensed
[CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/).
Freenove's name and logo remain their property. Linking does not imply
endorsement.

[freenove-docs]: https://docs.freenove.com/projects/fnk0063/en/latest/
[freenove-repo]: https://github.com/Freenove/Freenove_Super_Starter_Kit_for_Raspberry_Pi_Pico

The Day 1 Thonny interface slide uses the
[Thonny/Pico screenshot](https://www.schaerens.ch/wp-content/uploads/2022/07/Thonny01.png)
provided by schaerens.ch. A local copy is stored at
`slides/assets/thonny-pico-interface.png` so the classroom deck does not depend
on a network request for the image.

The Day 1 component pictures, `slides/assets/led-red.svg` and
`slides/assets/resistor-220.svg`, reuse the original course artwork from
`github/skills/pico-wiring-diagrams/templates/components.html`. They show the
LED's unequal legs and the 220 Ω resistor's red-red-brown-gold bands; they
are illustrations, not third-party photographs.

The Day 1 Pico introduction uses the user-supplied pinout illustration stored
unchanged at `slides/assets/raspberry-pi-pico-pinout.png`. Its original source
and licence were not supplied; no additional reuse licence is asserted here.

## Visual reference index

| Topic | Lesson | Schematic | Hardware image |
|---|---|---|---|
| LED | [lesson](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/1_LED_%28Important%29.html) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter01_19.png) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter01_20.png) |
| Button & LED | [lesson](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/2_Button_%26_LED.html) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter02_03.png) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter02_04.png) |
| Potentiometer & LED | [lesson](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/10_Potentiometer_%26_LED.html) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter10_00.png) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter10_01.png) |
| 8-RGB module | [lesson](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/6_NeoPixel.html) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter06_04.png) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter06_05.png) |
| Passive buzzer | [lesson](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/7_Buzzer.html) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter07_11.png) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter07_12.png) |
| HC-SR04 | [lesson](https://docs.freenove.com/projects/fnk0063/en/latest/fnk0063/codes/Python/22_Ultrasonic_Ranging.html) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter22_05.png) | [image](https://docs.freenove.com/projects/fnk0063/en/latest/_images/Chapter22_06.png) |

## Safety-related modification

The linked Freenove HC-SR04 circuit connects Echo directly to GP18. This course
does **not** reproduce that connection. It adds a 1 kΩ/2 kΩ divider because the
HC-SR04 Echo is a 5 V signal and RP2040 GPIO is 3.3 V-only. See
[Wiring and safety in English](workshop/en/WIRING_AND_SAFETY.md) or
[German](workshop/de/WIRING_AND_SAFETY.md).

## Reuse

If this workshop is distributed as an adaptation of TEALS or Freenove
materials, preserve the relevant attribution, non-commercial, and share-alike
terms. This note is practical attribution guidance, not legal advice.

## Hardware correction: purchased classroom parts

- Breadboard: [Reichelt 282600](https://www.reichelt.de/de/de/shop/produkt/experimentier-steckboard_830_kontakte-282600), 165 × 55 × 10 mm; product photo checked for 63 terminal columns and 50 holes per rail row in groups of five, with unperforated corner sign areas. No photo pixels are embedded in artwork.
- Piezo: [Reichelt 428982](https://www.reichelt.de/de/de/shop/produkt/piezo-signalgeber_piezoelektrisch_80_5000_hz_5_0_vpp_13_8-428982), ECON CONNECT, 80 dB at 5,000 Hz / 5 Vpp, Ø13.8 mm. Five-position contact span is the user's supplied physical observation (four intervals), not a newly measured manufacturer footprint.
- Transistor: user identifies M04-150 BC337-25; [Reichelt BC337-25](https://www.reichelt.de/de/de/shop/produkt/bipolartransistor_npn_45v_0_8a_0_625w_to-92-4986). The linked [CDIL datasheet, page 3](https://cdn-reichelt.de/documents/datenblatt/A100/BC327_28_BC337_38-CDIL.pdf) labels pins 1 E, 2 B, 3 C and shows 3–2–1 facing the flat side: C–B–E. Confirm actual supplier markings; the stock identifier alone does not establish manufacturer.
- A separate 1 kΩ resistor across the capacitive piezo provides charge equalization in the low-side NPN driver; the 1 kΩ base resistor is retained. At 5 V the parallel resistor dissipates at most about 25 mW. Electrical drawing review is not a completed physical listening test.
