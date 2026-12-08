# Workshop slide principles

These slide rules apply in every language. See
[`../TRANSLATION_PRINCIPLES.md`](../TRANSLATION_PRINCIPLES.md) for the
German-first authoring workflow. Logic, identifiers and technical strings match
in both languages; comments, natural-language output and Python downloads follow
the language of the material.

These rules apply to every teacher-presented Reveal.js deck in this folder.
The slides provide the explicit teaching and guided practice. The daily
Markdown lesson provides the student lab, detailed wiring instructions, code
links, and extension work.

Start each day with an approximately 30-minute interactive concept session.
Teach all programming prerequisites for its examples and project before the
self-paced practical section. Opening activities use no new wiring: Local
Python 3, the onboard LED, or a checked circuit from a previous day. Every
runnable activity links a complete downloadable sample. Afterwards, slides
must provide visible, staged directions without relying on another class-wide
lecture; name the main project and its starting file explicitly.
Day 1 is the exception to self-paced hardware preparation: after the concept
opening, the teacher guides the first external-LED build, unplugged check and
test with the whole class. Allow additional shared build time and bring
everyone to a working LED before launching independent project work.

## Daily structure and transition map

Every deck opens with a visible two-phase overview: about 30 minutes learning
together, then independent work in pairs at their own pace. An explicit slide
ends the together phase and gives the first independent action. When hardware
preparation comes first, a separate slide announces the main-project start.
On Day 1, hardware preparation remains teacher-led: slide 20 introduces the
guided build, and slide 27 ends the together phase and launches Secret Signal.
All necessary programming explanations precede the independent-work boundary;
later slides guide application, component checks and incremental project work.
Safety checks and individual help do not constitute another class-wide lesson.

The same slide numbers apply to English and German:

| Day | Two-phase overview | Independent work begins | Main project begins |
|---|---|---|---|
| 1 | 3 | 27: after the guided external-LED build/check/test (slides 20–26) | 27: Secret Signal |
| 2 | 3 | 21: add/test button, then potentiometer | 31: three-round reaction game |
| 3 | 3 | 18: add/test the NEOPS8 strip | 23: Pixel Pet |
| 4 | 3 | 16: build/test protected sensor, then buzzer | 22: Proximity Alarm |
| 5 | 3 | 14: inspect/retest the retained circuit | 20: Parking Assistant implementation |

Keep this map current when changing slide order, along with semantic quiz
review targets. Audit visible directions and presenter notes, not just headings.

Day 2 adds `if` and indentation at slide 12, before the branching example
(13). ADC/PWM (14) now precedes the LED-brightness activity (15). The
completion-only mid-lesson quiz (19) comes immediately before randomness and
timing (20), the original slide 18. It checks only slides 1–18. All five answers
must be submitted, but correctness is not an unlock condition. Completion is
stored for 30 days in a workshop-scoped cookie shared by both languages.
Without completion, normal Reveal.js navigation past slide 19 redirects back;
earlier slides remain available. No slides are detached or reassembled.
This is a classroom reminder, not secure access control. The existing day-entry
password and day-end exit ticket remain separate. If cookies are blocked, a
visible warning explains that completion lasts only for the current page.

Day 3 uses the same completion-only flow at slide 11 (functions, parameters,
return and local scope) and slide 17 (loops, indexes and NeoPixel's colour
buffer/write). Day 4 checks measurement, `None`, dictionaries and boundaries
at slide 15. Each quiz has its own language-shared 30-day cookie; navigation
stops at the earliest unfinished quiz. The Day 2 cookie remains compatible.
Each quiz also stores answer indices in a companion `-answers` cookie with
the same 30-day lifetime and workshop path, so revisiting or changing language
shows the score and per-question feedback. Retaking is optional and does not
revoke completion; only a new full submission replaces the saved answers.
Legacy completions without answers remain unlocked, explain the missing
result and offer a retake. Invalid stored results are logged and handled the
same way, never displayed as a fabricated score. Blocked storage warns visibly.
Password-granting exit tickets are unaffected.
Day 3 has 33 slides and Day 4 has 26, with matching order in both languages.
The removed Echo-divider review slide's semantic ID now belongs to the
retained sensor-build slide, where the protection is still stated visibly.

Day 5 now has 31 slides in both languages: overview 3, independent-work transition 14 and main-project launch 20. The former voltage-review slide 16 is removed; its safety checks remain at the full diagram and component checks. Implementation is split across slides 22–26: classification, colour, sound, measurement and integration. Each uses an explicit Task label (Aufgabe in German), with tips/notes separated, a starter download, isolated tests and retained cleanup. Slide 27 assigns the written tests; optional improvements and presentation preparation follow at 28–29. Semantic quiz targets parking-states, isolated-tests and shutdown-tests are retained.

## 1. Write for students in the room

- Every visible heading, label, question, and instruction must make sense to a
  student seeing it for the first time.
- Treat a heading and the cards, bullets, or fragments beneath it as complete
  semantic units. Read each combination as one sentence and ensure it is
  grammatical in that language.
- Do not expose planning language such as “teaching content,” “lab launch,”
  “concept gate,” “pause point,” “scaffolding,” or curriculum mapping.
- Do not name TEALS or any other source curriculum in student-visible slides,
  lessons, navigation, or handouts. Students need the learning activity, not
  its curriculum provenance. Keep required attribution and adaptation notes in
  `SOURCES_AND_IMAGES.md`, the teacher guide, or other clearly teacher-facing
  repository documentation.
- Do not use a technical term before defining it in student language.
- Prefer a concrete action or example over an abstract teaching phrase.
  For example, say “Change only `pritn` to `print`, then run it again” rather
  than “make the smallest change that tests the hypothesis.”
- Keep curriculum mapping, expected answers, pacing, and teacher checkpoints in
  speaker notes or clearly teacher-facing documentation.

## 2. Make the classroom state explicit

When a slide changes what students should do, show one short activity label:

- **Watch and discuss** — students do not type or build.
- **Try in Thonny** — students type or run the displayed example.
- **Try together** — the teacher leads one shared run.
- **On paper** — students predict, trace, or design before touching code.
- **Build while unplugged** — students stop the program, disconnect USB, and
  follow the diagram.
- **Test the circuit** — students reconnect only after the stated check.

Never leave students guessing whether displayed code is an explanation or an
instruction to run it.

## 3. Teach before asking students to use

- Preserve the TEALS dependency order while adapting examples to Thonny and
  MicroPython.
- Define a concept, model it, let students predict or practise it, and only then
  require it in a Pico task.
- A slide must not silently rely on vocabulary introduced only in a later day.
- Identify supplied APIs and safety wrappers explicitly. Students may call a
  supplied hardware or timing API without being expected to reproduce its
  implementation.
- Introduce `try`/`finally` before its first use and keep the supplied cleanup
  in student programs. Do not introduce `try`/`except` for these activities.
  Hardware constructors and specialised timing tools remain supplied APIs;
  explain their purpose before asking students to call them.

## 4. Adapt TEALS teaching; replace TEALS labs

- Read the actual relevant TEALS slide decks, including speaker notes, rather
  than relying only on the curriculum map.
- Preserve useful definitions, misconceptions, prediction routines, and concept
  order.
- Paraphrase and redesign the material; do not reproduce a TEALS presentation.
- Replace TEALS console labs and projects with the workshop's Pico lab, wiring
  diagram, and coding task.
- Keep source-unit attribution in teacher-facing documentation, never on a
  slide that students can encounter in the deck.

## 5. Introduce every circuit with its task

Every circuit used that day must appear in the deck immediately before students
are asked to build or test it.

For each circuit:

1. State the purpose of the circuit and the exact code file it supports.
2. Tell students to stop the program and disconnect USB.
3. Show the complete course PNG without cropping important wires, rails,
   components, endpoint dots, or pre-power checks.
4. Provide a small link to the scalable HTML diagram and exact connection table.
5. Name the important pins, component orientation, voltage, and protection
   parts in student language.
6. State the unplugged partner or instructor check.
7. Only then tell students to reconnect and run the smallest test.

Combined circuits must be introduced as layered builds. Students retest each
known-working layer before running the combined program.

Use additive hardware transitions across days on the classroom's 63-column
breadboard. Introduce builder/checker roles before the Day 1 LED build. If a later task needs a
component that is already connected safely, keep it in place and add the next
component around it. Explicitly say when the current program ignores connected
hardware. Require dismantling only for safety, pin conflicts, space, or the
day's stated cleanup point.

The slides never replace the diagram's HTML connection table.

## 6. Use precise code demonstrations

- Code shown for tracing must match the linked workshop program or be labelled
  as a deliberately smaller example.
- Reveal every executable line in order; do not skip a state-changing line.
- Ask for a prediction that names a specific output or value.
- When debugging, give one concrete symptom and a sequence of tests. Explain
  what each result tells the student to inspect next.
- Avoid unexplained ellipses in code students are expected to run.
- Use the same variable and function names as the corresponding starter.

## 7. Launch labs with concrete steps

- State which starter file to open and what setup it already supplies.
- Name exactly what students must add, in a sensible build order.
- Replace generic instructions such as “predict, run, explain, change” with
  concrete edits and observable results.
- Keep solution files out of the main student workflow.
- Put teacher progress checks and role-swap timing in speaker notes.
- End with a short exit ticket that checks the day's central idea, not syntax
  trivia.

## 8. Presentation and accessibility

- Use a 16:9, 1280 × 720 Reveal.js canvas.
- Support Reveal's `F` key for fullscreen without adding a persistent control.
- Provide a small, persistent, language-aware link from every slide back to the
  corresponding days overview. Do not make users traverse slide history to
  choose another day.
- Include speaker notes on every slide and presenter-view instructions.
- Use large, high-contrast type suitable for projection.
- Do not rely on colour alone; pair colour with text labels.
- Give every image meaningful alternative text.
- Keep local workshop assets local. Pin any external Reveal.js dependency to a
  specific version.
- Avoid text or links over diagrams. Put diagram links beside the heading.
- Keep headings to one short idea. Do not put a long arrow-separated sequence
  in a heading when the same sequence is already shown below it.
- Never allow an arrow, slash, colon, or other separator to sit alone at the
  beginning or end of a line. Put process connectors in separate layout
  elements rather than in wrapping heading text.
- Do not use `<br>` to split a word or compound. Avoid manual line breaks in
  ordinary prose; when a designed break is necessary, place it between complete
  phrases and recheck it in every language.
- In a process flow, use short, parallel step labels with comparable detail.
  Give sibling boxes equal visual weight and keep arrows centred between them.
- Shorten or restructure content instead of reducing the font until crowded
  material happens to fit.
- Before putting a fixed number of cards, steps, or labels in one row, calculate
  whether every item fits inside the slide's content width after subtracting
  section padding, gaps, borders, and card padding. Include the intrinsic width
  of non-wrapping content such as inline code; `minmax(0, 1fr)` alone does not
  guarantee that grid children will fit.
- Keep both outer edges safe. At the target render size, inspect the first and
  last item in every fixed-count row and confirm that their complete border,
  label, and padding remain inside the slide content area. A clipped or only
  partially visible final item is an automatic formatting failure.
- Use `min-width: 0` on grid or flex children when intrinsic sizing could force
  a track wider than the available space. Do not use `overflow: hidden` to make
  an oversized layout appear to pass.
- As a default, place no more than four text-bearing cards in one projected row.
  A denser row is allowed only for short, repeated labels and only after it has
  been measured and rendered at 1280 × 720 in both English and German.
- If a fixed-count layout does not fit, shorten repeated labels or restructure
  it into balanced rows. Do not solve the problem by shrinking the deck's base
  font, letting content scroll horizontally, clipping an edge, or pushing an
  item outside the canvas.
- Render and visually inspect every slide at 1280 × 720 in Chromium. Automated
  overflow checks are necessary but do not detect ugly wrapping, orphaned
  separators, unbalanced boxes, or badly chosen manual line breaks.

## 9. Required structure

Each deck should contain:

1. student-facing mission and learning goals;
2. a visible route through the day;
3. explicit concept teaching and guided practice;
4. circuit-and-task introductions at the point of use;
5. a concrete daily challenge launch;
6. an exit ticket;
7. teacher references in speaker notes or separate teacher-facing
   documentation, not as a visible slide.

The number of sections and slides may vary. Clarity is more important than
matching another day's slide count.

## 10. Completion checks

Before calling a deck complete:

- confirm every slide has speaker notes;
- resolve every local image, code, lesson, and diagram link;
- confirm every required concept appears before its first student-owned use;
- confirm every circuit diagram appears directly before its build/test task;
- compare displayed pins, thresholds, values, and filenames with lesson and
  code;
- render every slide in Chromium at 1280 × 720;
- check that no content is clipped or hidden beneath controls;
- inspect the first and last items in fixed-count rows; reject partial edge
  visibility even when the page itself reports no horizontal overflow;
- check headings and process flows for awkward wrapping, orphaned separators,
  split words, and visibly unbalanced labels;
- check that student-facing text contains no undefined terms or teacher-only
  process language;
- confirm student-visible text does not name source curricula such as TEALS;
- run `git diff --check`.
