# Copilot instructions

## Repository architecture

- The main maintained project is the five-day Raspberry Pi Pico workshop under
  `Raspberry Pi Pico/Pico Python Workshop/`. Other root-level notes and source
  documents support the teaching material but are not part of the deployed site.
- The workshop is a static site. GitHub Pages deploys the workshop directory
  verbatim from `master`; there is no package-manager build step. `index.html`
  selects a language, `en/` and `de/` are language landing pages, and
  `slides/day-N.html` preserves old URLs by redirecting to the English decks.
- Each day spans several coupled surfaces:
  - `workshop/en/` and `workshop/de/`: detailed student labs and teacher guides;
  - `slides/en/` and `slides/de/`: Reveal.js teacher presentations;
  - `code/day-N/`: English Python files and German-commented `*_de.py` counterparts;
  - `diagrams/`: canonical standalone HTML/inline-SVG circuits and sibling PNGs.
  Treat the lesson, deck, program, wiring reference, and diagram as one system.
- `code/teacher-tests/` contains hardware-preparation checks, not a host-side
  unit-test suite. Programs run on a Pico through Thonny with the
  **MicroPython (Raspberry Pi Pico)** interpreter.
- `.github/skills/pico-wiring-diagrams` is a symlink to the tracked
  `github/skills/pico-wiring-diagrams/` implementation. It contains diagram
  templates, component artwork, rubrics, render tooling, and structural/
  geometry checkers.
- `wokwi/` is an optional potentiometer/RGB-pixel experiment. It is separate
  from the physical component-test workflow.

## Run and validate

Run commands from the repository root; quote workshop paths because they
contain spaces.

Serve the static site locally:

```bash
python3 -m http.server 8000
```

Then open
`http://localhost:8000/Raspberry%20Pi%20Pico/Pico%20Python%20Workshop/`.

Render one wiring diagram and update its committed PNG:

```bash
bash .github/skills/pico-wiring-diagrams/scripts/render-preview.sh \
  "Raspberry Pi Pico/Pico Python Workshop/diagrams/ordinary-led.html" \
  "Raspberry Pi Pico/Pico Python Workshop/diagrams/ordinary-led.png"
```

Run the checks for one diagram:

```bash
diagram="Raspberry Pi Pico/Pico Python Workshop/diagrams/ordinary-led.html"
python3 .github/skills/pico-wiring-diagrams/scripts/check-diagram.py "$diagram"
python3 .github/skills/pico-wiring-diagrams/scripts/check-breadboard-endpoints.py "$diagram"
python3 .github/skills/pico-wiring-diagrams/scripts/check-routing-overlaps.py "$diagram"
python3 .github/skills/pico-wiring-diagrams/scripts/check-rail-stripes.py "$diagram"
```

When changing the reusable wiring template, run its geometry checks:

```bash
template=.github/skills/pico-wiring-diagrams/templates/wiring-diagram.html
python3 .github/skills/pico-wiring-diagrams/scripts/check-pico-centering.py "$template"
python3 .github/skills/pico-wiring-diagrams/scripts/check-pico-pin-alignment.py "$template"
python3 .github/skills/pico-wiring-diagrams/scripts/check-pico-footprint.py "$template"
python3 .github/skills/pico-wiring-diagrams/scripts/check-breadboard-endpoints.py "$template"
python3 .github/skills/pico-wiring-diagrams/scripts/check-routing-overlaps.py "$template"
python3 .github/skills/pico-wiring-diagrams/scripts/check-rail-stripes.py "$template"
```

When changing the component gallery:

```bash
python3 .github/skills/pico-wiring-diagrams/scripts/check-component-library.py \
  .github/skills/pico-wiring-diagrams/templates/components.html
bash .github/skills/pico-wiring-diagrams/scripts/render-preview.sh \
  .github/skills/pico-wiring-diagrams/templates/components.html \
  .github/skills/pico-wiring-diagrams/templates/components.png
```

For one physical hardware test, build the linked circuit from
`code/teacher-tests/README.md`, open that single `.py` file in Thonny, and run
it on the Pico. Stop and disconnect USB before changing wiring. The optional
Wokwi pixel-spinner simulation is exposed as the VS Code task
`Wokwi: Run teacher pixel spinner`.

For slide changes, serve the site, render every affected English and German
deck in Chromium at 1280 x 720, inspect every slide and presenter notes, verify
local links/assets, and finish with:

```bash
git diff --check
```

## Project conventions

- German is the source language. Create and revise content in German first,
  based on the user's instructions, then translate the finalized German content
  into English in the same change. Do not draft in English and translate into
  German. Preserve matching section/slide order, activities, safety warnings,
  links, code blocks, and speaker notes.
- Do not translate Python keywords, filenames, paths, identifiers,
  technical strings (hardware names, dictionary keys, state identifiers),
  GPIO/pin names, electrical units, part numbers, commands,
  shortcuts, or URLs. Translate code comments into German in the `*_de.py`
  versions; also translate natural-language strings such as printed messages.
  Keep English comments and messages in the matching English files. Keep logic
  and technical strings identical, and synchronize visible output references,
  snippets and quiz answers. Both versions live together in `code/`, not in
  lesson or slide language directories. Diagrams use the existing English
  HTML/PNG paths and matching `-de.html`/`-de.png` German versions, with
  identical geometry and electrical connections. Other technical artwork stays shared.
- Keep student-facing material age-appropriate and free of curriculum-source
  provenance such as TEALS. Preserve required source and image attribution in
  `SOURCES_AND_IMAGES.md` and teacher-facing documentation.
- Slides teach concepts and guided practice; Markdown lessons contain the
  detailed lab, wiring, code links, and extensions. Every deck uses Reveal.js
  at 1280 x 720 through shared `workshop-slides.js`, includes speaker notes on
  every slide, and uses an explicit classroom-state label such as **Try in
  Thonny** or **Build while unplugged** when student activity changes.
- Introduce a circuit immediately before students build it: name its purpose
  and code file, require USB disconnection, show the complete PNG, link the
  scalable HTML/connection table, state pins/polarity/protection, require an
  unplugged check, and only then reconnect for the smallest test.
- Use the established course pin plan and safety design in
  `workshop/en/WIRING_AND_SAFETY.md`. In particular, GPIO is 3.3 V only,
  ordinary LEDs need current-limiting resistors, the buzzer uses its transistor
  driver, and HC-SR04 Echo reaches GP18 through the 1 kΩ/2 kΩ divider. Keep
  voltages, resistor values, thresholds, and pin assignments identical across
  code, lessons, slides, diagrams, and both languages.
- MicroPython examples use English identifiers and language-specific comments,
  named uppercase hardware
  constants, timeout-safe sensor reads, and `try`/`finally` cleanup for PWM,
  pixels, and outputs. Preserve starter/solution scaffolding and do not expose
  solution files as the normal student workflow.
- For diagram work, follow the `pico-wiring-diagrams` skill and its rubrics
  rather than inventing new SVG geometry or component artwork. Start from the
  canonical template/component library, keep the exact HTML connection table
  synchronized with the drawing and code, render with Chromium, inspect
  visually, and commit both the standalone `.html` and sibling `.png`.
- Existing local workshop assets stay local. Reveal.js is the intentional
  pinned external dependency. Preserve meaningful localized alt text and avoid
  links or text over circuit diagrams.

## Daily teaching and self-paced work

- Begin each day with a teacher-led, interactive concept session of roughly
  30 minutes, followed by self-paced practical work on Days 2–5. Day 1 is the
  exception: after the concepts, guide the whole class through the first
  external-LED placement, wiring, unplugged check and test. Bring everyone to
  a working LED before independent pair work begins with Secret Signal on
  slide 27. Allow additional shared time for this first build. Do not rely on bringing
  everyone back together later that day to introduce missing programming
  concepts; the next planned whole-class teaching session is the next day.
- Put a visible two-phase overview near the beginning of every deck: about
  30 minutes learning together, then independent work in pairs at their own
  pace. For Day 1, include the guided LED build/test in the together phase;
  the 30-minute estimate covers concepts, not that additional build time.
  Name the day's main project and explain any component build/test
  stages that come before it. Do not leave the pacing only in presenter notes.
- Use an explicit transition slide to say that the together phase is over,
  independent work starts now, and teams follow the next slides at their own
  pace. Give their first action. If practical setup precedes the main project,
  mark the main-project start separately; do not confuse these two boundaries.
- After that transition, **Watch and discuss** means reading and discussing
  with a partner, not resuming a whole-class lecture. Instructor safety checks,
  individual help, demonstrations and the exit ticket remain possible, but
  project progress must not depend on another shared concept lesson.
- When reviewing a day, record the overview, independent-work transition and
  main-project launch by slide number in `slides/SLIDE_PRINCIPLES.md`. Check the
  actual slide order, activity labels, code prerequisites and presenter notes
  in both languages. Update this map whenever slides move; check semantic quiz
  review links too. Do not merely relabel a deck that still teaches essential
  concepts after wiring has started.
- Front-load the programming concepts needed by that day's examples, starters,
  and main project. Audit the actual code for prerequisites, not just slide
  headings: loops, lists, randomness, and other constructs must be explained
  before students are expected to use them.
- The opening session must not require new breadboard wiring. Use the Shell,
  printed output, the onboard LED, or an already-built circuit from a previous
  day. For example, Day 2 can reuse the GP15 LED from Day 1, but cannot require
  a GP13 button before students have built its circuit. Hardware-free examples
  are preferable where the hardware adds nothing to the concept. On Day 1,
  follow this concept opening with the explicitly teacher-led first LED build;
  do not label that build as independent work.
- Interleave explanations with short, concrete **Try in Thonny** activities
  that students can finish while the teacher waits. State what to change or
  predict, what to run, and what to observe; use partner discussion and Thonny
  rather than an unexplained switch to paper exercises.
- Explain a concept generically before applying it to the project. Define the
  term, show its syntax, and give a small runnable example. For example, explain
  a list and its square brackets before storing reaction times; distinguish
  `append()` from built-in functions such as `min()`. In German, call a
  function a "Funktion" or "eingebaute Funktion", not a "Werkzeug".
- Make connections between concepts explicit. Both `if` and `while` evaluate
  Boolean conditions; explain that `while` repeats while its condition is true
  and stops when it becomes false. Teach this before button programs containing
  loops, not after students have already run them.
- Clearly mark the transition to independent work and name the **main project
  for the day**. Explain its goal, observable behavior, required existing/new
  hardware, starting file, and first step. Tell students that the following
  slides guide the individual stages.
- Practical slides must make sense without a live teacher explanation.
  Keep the full lab in Markdown, but include enough visible instructions,
  small code snippets, and links for students to know what to do next.
  Presenter notes cannot be the only place containing essential directions.
- Break the main project into achievable stages, connect each stage to the
  concepts taught earlier, and provide a useful starter rather than expecting
  beginners to invent unfamiliar plumbing. For a reaction game, explain
  randomness in the opening session and scaffold timeout-safe timing,
  conversion to milliseconds, and storing results with `append()`. Leave the
  intended learning decisions to students; do not replace the starter with
  the solution.

## Downloadable examples and incremental wiring

- Every runnable teaching example must have a contextual, direct download link
  to a complete Python sample that students can open in Thonny, run, and modify.
  A code snippet alone is not sufficient for an activity. Link all required
  starters and helper files too; students must not need Git or a repository
  clone. Keep solutions clearly labeled as references, separate from the
  normal student workflow.
- Student files share one Downloads directory. Prefix Python filenames with
  the day and a zero-padded sequence, for example
  `day2_01_values_casting.py`, so files from different days remain distinct
  and sort in teaching order. German-commented versions add `_de` before `.py`;
  German materials link those files, English materials the English counterparts.
  Keep both files synchronized, including comment line counts when activities
  refer to line numbers. When applying this convention, update actual
  filenames, download attributes, visible labels, code dependencies, and all
  lesson/deck/documentation references together in both languages.
- Build the hardware incrementally across days: students should normally leave
  completed components in place and extend the circuit. Plan the placement
  through the final project, not just the first isolated component.
- The classroom breadboard has 63 terminal columns and 830 contacts.
  Each rail row has 50 holes in ten groups of five; corner sign areas have
  no sockets. Use that geometry consistently in the canonical template,
  schematics, standalone diagrams, and rendered PNGs; do not squeeze the final
  build onto a smaller board.
- Prefer placements that avoid unnecessary bridging or crossing jumpers while
  preserving the established GPIO assignments, component connectivity, and
  electrical protection. Simpler appearance must not change the circuit's
  function or safety.
- Introduce the partner wiring procedure on Day 1, before the first external
  LED build, and use it consistently thereafter: disconnect USB; one student
  places components and wires; the other checks the unplugged circuit against
  the diagram and connection table; only then reconnect and run the smallest
  test. Do not first introduce this team check on Day 2.
