# Workshop translation principles

## Source of truth

- German (`de`) is the leading language. Create and revise content in German
  first, based on the user's instructions.
- Translate the finalized German content into English (`en`) in the same
  change. Do not draft in English and translate into German.
- Keep both versions structurally parallel: matching days, slide order,
  headings, activities, safety warnings, links, and speaker notes.

## What is translated

Translate language used to teach, guide, or assess:

- slide titles, explanations, prompts, activity labels, and speaker notes;
- daily lesson instructions, questions, checklists, and rubrics;
- teacher guidance and wiring/safety explanations;
- navigation, page descriptions, alternative text, and interface labels that
  describe the workshop;
- student-visible labels around code and circuit diagrams.
- Python comments in the German `*_de.py` files and German code snippets.
- Natural-language Python strings, including printed messages and display labels.
  Update the matching lesson output, snippets, quiz answers and speaker notes.

Do not surface the workshop's source-curriculum provenance in either language's
student-facing lessons, slides, navigation, or handouts. In particular, do not
name TEALS there. Preserve required attribution in shared source notes and
teacher-facing guides rather than translating it into student material.

Do not translate material whose exact spelling is part of the technical task:

- Python and MicroPython syntax and program logic;
- filenames and paths;
- variable, constant, function, class, module, and API names;
- technical strings such as hardware names, dictionary keys and state identifiers;
- GPIO names, pin names, component identifiers, electrical units, and part
  numbers;
- command-line commands, keyboard shortcuts, and URLs.

Translate ordinary output strings in the German file and every reference to
that output in German material. Keep the English file and English references
unchanged. Strings used as technical keys or state identifiers stay English
even when printed; explain their meaning around the code.

## German style

- Use clear, age-appropriate standard German suitable for eighth-grade
  students.
- Translate each complete semantic unit, not isolated text boxes. A heading,
  lead-in, card, bullet, label, or fragment may form one sentence with nearby
  text even when the HTML stores the pieces separately.
- Read every heading-plus-item combination aloud as a complete German
  sentence. Check grammar, case, number, verb position, and register across the
  visual boundary.
- When a heading supplies a modal frame such as `Am Ende könnt ihr …`, every
  item must complete it with an infinitive construction: `… Werte
  unterscheiden`, not the imperative `… Unterscheidet Werte`.
- If parallel items cannot all complete the same sentence naturally, rewrite
  the heading as a standalone label such as `Das lernt ihr heute` instead of
  forcing a literal translation.
- Address students consistently with informal plural forms such as `ihr`,
  `euch`, and direct imperatives.
- Prefer short, concrete instructions over literal translations of English
  idioms.
- Reflow the translated slide deliberately. Do not preserve English `<br>`
  positions when German words or phrases have different lengths, and never
  split a German compound with a manual `<br>`.
- If translated text makes a heading or process step wrap awkwardly, shorten
  or restructure the complete idea rather than shrinking the type or accepting
  an orphaned word or separator.
- Use established German classroom terms, but retain the English technical
  term where students see it in Thonny or Python. For example:
  - Editor, Shell, Files;
  - Variable, Boolean value, list, dictionary, function, loop;
  - Run, Stop, MicroPython, GPIO, PWM, RGB.
- Introduce an English technical term with a short German explanation when it
  first appears. Do not invent German replacements that make the software or
  code harder to recognise.
- Preserve the distinction between instructions to watch, discuss, type,
  build while unplugged, test, and answer on paper.

## Code and identifiers

- Variable and function names remain English in every language.
- English files keep English comments. German counterparts use German comments
  and add `_de` before `.py`, for example `day2_07_button_decisions_de.py`.
  Both versions live in the same `code/day-N/` directory; preparation tests use
  the same convention in `code/teacher-tests/`.
- German materials link German files, and English materials link English files.
  Filenames remain literal in download attributes, labels and instructions.
- Keep logic, identifiers, technical strings and TODO numbers identical.
  Comments and natural-language strings follow the material's language.
  Match each code block and expected output to its language-specific file.
- Keep comment line counts aligned when teaching activities cite line numbers.
- Never translate Python keywords such as `if`, `else`, `while`, `for`,
  `return`, `True`, `False`, or `None`.

## Shared technical material

- `code/` holds both language versions. `slides/assets/` holds shared artwork.
- `diagrams/name.html` and `.png` retain the English URLs; matching
  `diagrams/name-de.html` and `name-de.png` contain German labels, descriptions,
  safety text and connection tables. German materials link the `-de` pair.
  Keep the canonical geometry, connections and electrical design identical.
- `SOURCES_AND_IMAGES.md`, diagram rubrics, and repository-maintenance files
  remain shared unless a translated version provides clear classroom value.
- Safety facts, voltages, resistor values, pin assignments, and test criteria
  must be identical in every language.

## Paths and public website

- English slides live in `slides/en/`; German slides live in `slides/de/`.
- English workshop Markdown lives in `workshop/en/`; German Markdown lives in
  `workshop/de/`.
- Shared assets are referenced with relative paths; do not duplicate them in
  language folders.
- The GitHub Pages root offers a language choice.
- Public language landing pages live at `/en/` and `/de/`.
- Existing `/slides/day-N.html` URLs redirect to the corresponding English
  deck for backward compatibility.

## Translation review

For each matching English/German pair:

1. Confirm the same number and order of slides or lesson sections.
2. Confirm executable code, identifiers, pin names, values and output strings
   match. Check localized comments and the correct downloadable file version.
3. Confirm all local links resolve from the language subfolder.
4. Confirm every image retains meaningful alternative text in that language.
5. Render every translated slide at 1280 × 720. Check not only clipping but
   also awkward wraps, orphaned separators, split compounds, and uneven process
   steps.
6. Read sentence fragments together with the headings, labels, or prompts that
   introduce them; reject any combination that is not grammatically correct,
   natural German.
7. Confirm speaker notes exist for every slide in both languages.
8. Recheck safety wording and electrical values independently of prose quality.
