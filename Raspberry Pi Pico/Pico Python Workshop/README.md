# Raspberry Pi Pico Python workshop

Workshop materials are available in English and German.

| Language | Workshop Markdown | Presentation slides |
|---|---|---|
| Deutsch (führende Sprache) | [`workshop/de/`](workshop/de/) | [`slides/de/`](slides/de/) |
| English (translation) | [`workshop/en/`](workshop/en/) | [`slides/en/`](slides/en/) |

**Hosted website:** <https://danielsc.github.io/informatik-pia/>

Deutsch ist die führende Sprache. Inhalte werden anhand der Nutzeranweisungen
zuerst auf Deutsch erstellt und dann ins Englische übersetzt. Python-Dateien
haben deutsche (`*_de.py`) und englische Kommentare und Textausgaben;
Programmlogik, Bezeichner und technische Strings sind identisch. Schaltbilder
und technische Assets bleiben gemeinsam.

German is the leading language: create content in German first, based on the
user's instructions, then translate it into English. Python files have German
(`*_de.py`) and English comments and messages, with matching logic, identifiers
and technical strings.
Diagrams and technical assets remain shared. See
[`TRANSLATION_PRINCIPLES.md`](TRANSLATION_PRINCIPLES.md) for the complete
maintenance rules.

## Shared material

| Location | Contents |
|---|---|
| [`code/`](code/) | paired German/English-commented examples, starters, solutions and extensions |
| [`diagrams/`](diagrams/) | canonical circuit diagrams and PNG previews |
| [`slides/assets/`](slides/assets/) | shared slide images |
| [`slides/workshop-slides.css`](slides/workshop-slides.css) | shared presentation design |
| [`slides/workshop-slides.js`](slides/workshop-slides.js) | shared Reveal.js configuration |
| [`SOURCES_AND_IMAGES.md`](SOURCES_AND_IMAGES.md) | sources, licences, and image attribution |
| [`OPTIMIERTE_EINKAUFSLISTE.md`](OPTIMIERTE_EINKAUFSLISTE.md) | optimized German purchasing list for 40 workshop kits, grouped by supplier |
| [`CONRAD_EINKAUFSLISTE.md`](CONRAD_EINKAUFSLISTE.md) | detailed German Conrad supplier research |
| [`BERRYBASE_EINKAUFSLISTE.md`](BERRYBASE_EINKAUFSLISTE.md) | detailed German BerryBase supplier research |
## Teacher component tests

The [`code/teacher-tests/`](code/teacher-tests/) folder contains one small
physical-hardware test for every programmable workshop component. Its
[component-test guide](code/teacher-tests/README.md) links each Python file to
an exact breadboard diagram and a PNG preview.

Stop the program and disconnect USB before moving any wire or component. The
passive buzzer test uses the transistor driver, and the HC-SR04 test uses the
Echo voltage divider shown in their diagrams.

## Optional Wokwi experiment

The original combined potentiometer/pixel simulation remains parked in
[`wokwi/`](../../wokwi/) as an optional experiment. It is not part of the
physical component-test workflow.