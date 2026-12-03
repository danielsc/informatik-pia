# Teacher slides · Präsentationsfolien

These Reveal.js decks contain the explicit teaching and guided-practice portion
of each workshop day. The daily Markdown lessons contain the student lab,
wiring diagrams, and coding tasks.

## View online

Open the hosted workshop at:

<https://danielsc.github.io/informatik-pia/>

The site is deployed automatically from `master` by GitHub Actions whenever
the workshop materials or deployment workflow change.

## Choose a language

| Language | Slides | Workshop Markdown |
|---|---|---|
| Deutsch (führende Sprache) | [`de/`](de/) | [`../workshop/de/`](../workshop/de/) |
| English (translation) | [`en/`](en/) | [`../workshop/en/`](../workshop/en/) |

German is the leading language: write German first, then translate into English. Follow
[`../TRANSLATION_PRINCIPLES.md`](../TRANSLATION_PRINCIPLES.md) when changing
or translating workshop content.

## Present an English deck

Choose the deck for the current day:

| Day | Teacher deck | Student lab |
|---|---|---|
| 1 | [`en/day-1.html`](en/day-1.html) | [`../workshop/en/day-1-make-it-light.md`](../workshop/en/day-1-make-it-light.md) |
| 2 | [`en/day-2.html`](en/day-2.html) | [`../workshop/en/day-2-make-it-decide.md`](../workshop/en/day-2-make-it-decide.md) |
| 3 | [`en/day-3.html`](en/day-3.html) | [`../workshop/en/day-3-make-it-reusable.md`](../workshop/en/day-3-make-it-reusable.md) |
| 4 | [`en/day-4.html`](en/day-4.html) | [`../workshop/en/day-4-make-it-sense.md`](../workshop/en/day-4-make-it-sense.md) |
| 5 | [`en/day-5.html`](en/day-5.html) | [`../workshop/en/day-5-parking-assistant.md`](../workshop/en/day-5-parking-assistant.md) |

## Deutsche Foliensätze

| Tag | Präsentation | Arbeitsblatt |
|---|---|---|
| 1 | [`de/day-1.html`](de/day-1.html) | [`../workshop/de/day-1-make-it-light.md`](../workshop/de/day-1-make-it-light.md) |
| 2 | [`de/day-2.html`](de/day-2.html) | [`../workshop/de/day-2-make-it-decide.md`](../workshop/de/day-2-make-it-decide.md) |
| 3 | [`de/day-3.html`](de/day-3.html) | [`../workshop/de/day-3-make-it-reusable.md`](../workshop/de/day-3-make-it-reusable.md) |
| 4 | [`de/day-4.html`](de/day-4.html) | [`../workshop/de/day-4-make-it-sense.md`](../workshop/de/day-4-make-it-sense.md) |
| 5 | [`de/day-5.html`](de/day-5.html) | [`../workshop/de/day-5-parking-assistant.md`](../workshop/de/day-5-parking-assistant.md) |

The decks load a pinned version of Reveal.js from jsDelivr and keep workshop
images local. The shared design and authoring rules are documented in
[`SLIDE_PRINCIPLES.md`](SLIDE_PRINCIPLES.md).

Useful controls:

| Key | Action |
|---|---|
| arrow keys or Space | move through slides and reveals |
| **Days overview** link | return directly to the five-day deck list |
| `S` | open the presenter view with speaker notes and timer |
| `F` | enter fullscreen |
| `O` or Esc | show the slide overview |
| `?` | show Reveal.js keyboard help |

To serve the whole workshop locally from its root:

```bash
python3 -m http.server 8000
```

Then open, for example:

```text
http://localhost:8000/Raspberry%20Pi%20Pico/Pico%20Python%20Workshop/en/
```

Add `?print-pdf` to the URL and use the browser's print dialog to create a PDF
handout.

## Exit tickets and passwords · Abschlusstickets und Passwörter

Each final classroom slide links to a five-question multiple-choice test.
Students answer all five questions and can review or change their choices
before submitting the whole attempt. There is no per-question correctness
feedback. An unsuccessful attempt shows the score and links to the relevant
teaching slides, not the correct choices. Those links open in separate tabs
with `?review=1`, showing all slide fragments immediately for reading.
Students return to the result page and choose **Try again** for a fresh, blank
test: all five topics are tested again, using the other of two equivalent
variants per topic and shuffled answer positions. No correct answers carry over.
There is no time limit, attempt limit, or teacher retry code. Five correct
answers in a single attempt reveal the next day's password; Day 5 reveals a
completion code instead. Have each student answer and explain what the review
clarified, rather than one person clicking for the whole pair.

Day 1 is open. Days 2–5 require the previous day's password, including when
opened through a saved link, a slide hash, or a legacy redirect. Finishing the
test does **not** enter the password automatically. A successful manual entry
is remembered for that day in the current browser tab's session, in either
language. Passwords ignore letter case and surrounding spaces. A new browser
session needs the password again; reloading a quiz starts a fresh random attempt.
Same-origin review tabs inherit an existing day unlock from the quiz tab.
Opening a quiz directly does not bypass the review presentation's day gate.
JavaScript must be enabled. Labs, Python downloads, and diagrams are not gated.

This is a simple classroom learning checkpoint, **not access security**:
passwords and answers are visible in the static source. Teacher presentation
codes are documented in the [English teacher guide](../workshop/en/TEACHER_GUIDE.md#exit-tickets-and-day-passwords)
and [German teacher guide](../workshop/de/TEACHER_GUIDE.md#abschlusstickets-und-tagespasswörter).
The shared question variants, review-slide IDs, and codes live in `workshop-checkpoints.js`;
`exit-ticket.html?day=1&lang=en` selects a day and language. Serve these pages
over HTTP, as above.

Jede letzte Unterrichtsfolie verlinkt einen Multiple-Choice-Test mit fünf
Fragen. Pro Frage ist eine Antwort richtig. Die Lernenden beantworten alle
fünf, prüfen ihre Auswahl und geben den gesamten Versuch ab. Währenddessen
gibt es keine Richtig-/Falsch-Rückmeldung. Ein nicht bestandener Versuch zeigt
die Punktzahl und Links zu passenden Unterrichtsfolien, nicht die richtigen
Auswahlantworten. Die Links öffnen neue Tabs mit `?review=1`; alle Einblendungen
der Folien sind zum Nachlesen sofort sichtbar. Zurück auf der Ergebnisseite
startet **Erneut versuchen** einen leeren Test: Alle fünf Themen werden erneut
geprüft, jeweils mit der anderen von zwei gleichwertigen Varianten und
gemischter Antwortreihenfolge. Richtige Antworten werden nicht übernommen.
Es gibt kein Zeitlimit, keine Versuchsbegrenzung und keinen Lehrkraft-Code für
neue Versuche. Erst nach fünf richtigen Antworten in einem Versuch erscheint
das Passwort für den nächsten Tag, an Tag 5 stattdessen ein Abschlusscode.
Jede Person antwortet selbst und erklärt, was beim Nachlesen klarer wurde.

Tag 1 ist offen. Tag 2–5 fragen auch bei gespeicherten Links, direkten
Folienlinks und alten Weiterleitungsadressen nach dem Passwort des Vortags.
Der Test trägt das Passwort **nicht automatisch** ein. Nach richtiger Eingabe
merkt sich der Browser die Freigabe für diesen Tag während der aktuellen
Tab-Sitzung, auch sprachübergreifend. Groß-/Kleinschreibung und Leerzeichen am
Anfang und Ende spielen keine Rolle. In einer neuen Browser-Sitzung wird
erneut gefragt; das Neuladen eines Tests startet einen neuen zufälligen Versuch.
Folien-Tabs derselben Website übernehmen eine vorhandene Tagesfreigabe aus
dem Test-Tab. Ein direkter Test-Link umgeht nicht die Sperre der Präsentation
zum Nachlesen.
JavaScript muss eingeschaltet sein. Arbeitsblätter, Python-Downloads und
Schaltbilder bleiben frei. Dies ist eine einfache Lernhürde, **kein
Zugriffsschutz**; Antworten und Passwörter stehen im statischen Quelltext.
Die Lehrkraft-Codes stehen in den oben verlinkten Leitfäden.

## Program downloads · Programme herunterladen

Deutsche Folien verlinken `*_de.py` mit deutschen Kommentaren und Textausgaben;
englische Folien die passende Datei ohne diesen Zusatz. Programmlogik,
Bezeichner und technische Strings bleiben identisch. English decks link files
with English comments and messages; German decks link the matching localized
`*_de.py` downloads. Snippets, expected output and quiz answers follow the same language.

Every program used in the decks has a direct filename download link at its
activity, including starters and the component tests reused on Day 5.
Click the filename, save the `.py` file to **Downloads**, then open it from
Thonny's **Files pane on the left**, under the computer's Downloads folder.
Use **Local Python 3** for Day 1's opening desktop script and **MicroPython
(Raspberry Pi Pico)** for hardware programs. Click the **green play button**
only after the matching circuit has been checked. No clone or ZIP is needed.
If you already downloaded a file, reopen that copy rather than downloading
duplicates.

Jedes in den Folien verwendete Programm hat bei seiner Aktivität einen
direkten Download-Link, auch Starter und an Tag 5 erneut verwendete Bauteiltests.
Dateinamen anklicken, die `.py`-Datei nach **Downloads** herunterladen und in
Thonny **links unter Dateien** im Downloads-Ordner des Computers öffnen.
Für das erste Computer-Skript an Tag 1 **Lokales Python 3**, für Hardware
**MicroPython (Raspberry Pi Pico)** verwenden. Den **grünen Play-Button**
erst nach der passenden Schaltungsprüfung anklicken. Kein Klonen und kein ZIP
nötig. Bereits heruntergeladene Dateien wieder öffnen, statt doppelte Kopien
herunterzuladen.

Solutions are labelled teacher/recovery references after the final classroom
slide on Days 1, 2, 3, and 5, not the normal student starting files. Day 2's
separate extension download is optional after the three-round game works.
Day 4 uses a complete alarm example rather than a separate starter/solution
pair. Workshop programs are self-contained; their imports use built-in
MicroPython modules, so there are no extra helper files to copy onto the Pico.

Lösungen stehen an Tag 1, 2, 3 und 5 nach der letzten Unterrichtsfolie als
klar markierte Referenzen für Lehrkräfte, gemeinsamen Neustart oder Vergleich,
nicht als normale Startdateien. Die eigene Erweiterungsdatei an Tag 2 ist
optional nach dem funktionierenden Spiel mit drei Runden. Tag 4 verwendet ein
vollständiges Alarmbeispiel statt eines Starter-/Lösungspaars. Die Programme
sind eigenständig und importieren eingebaute MicroPython-Module; es müssen
keine zusätzlichen Hilfsdateien auf den Pico kopiert werden.

## Day 2 mid-lesson quiz · Zwischentest an Tag 2

Vor Zufall und Zeitmessung steht auf Folie 19 ein kurzer Test zum bisherigen
Stoff. Alle fünf Fragen beantworten und abgeben genügt; ein Passwort oder
fünf richtige Antworten sind nicht erforderlich. Nach der Abgabe erscheint
Feedback. Cookies merken Abschluss und Antworten für 30 Tage in beiden Sprachen.
Beim erneuten Besuch erscheinen wieder Punktzahl und Rückmeldungen.
„Test wiederholen“ startet freiwillig einen neuen Versuch, ohne die bestehende
Freigabe zurückzunehmen; die nächste vollständige Abgabe ersetzt das Ergebnis.
Bei älteren Abschlüssen ohne gespeicherte Antworten wird dies erklärt und
ebenfalls eine Wiederholung angeboten. Das gilt auch für die Zwischentests
an Tag 3 und 4, nicht für die passwortgebenden Abschlusstests.
Frühere Folien bleiben zugänglich; die Navigation zu späteren Folien führt
vor dem Abschluss zum Test zurück. Es werden keine Folien aus dem Deck entfernt.
Bei gesperrten Cookies gilt die Freigabe nur für die aktuelle Seite, mit
sichtbarer Warnung. Tagespasswort und Abschlussticket bleiben unverändert.

Slide 19, before randomness and timing, checks only concepts already taught.
Submitting all five answers is enough; no password or perfect score is needed.
Feedback follows submission, and cookies remember completion and answers for
30 days in both languages. Revisiting shows the score and feedback again.
“Retake quiz” starts an optional fresh attempt without revoking completion;
the next full submission replaces the saved result. Older completions without
saved answers show an explanation and offer a retake too. This also applies
to the Day 3 and 4 mid-lesson quizzes, not the password-granting exit tickets.
Earlier slides remain accessible; navigation past the quiz
redirects back until completion. No slides are detached or reassembled.
If cookies are blocked, a visible warning explains that the unlock lasts only
for the current page. Day-entry passwords and exit tickets are unchanged.
Like the existing checkpoints, this is not secure access control.

## Teaching sources

The decks adapt the teaching progression from the actual TEALS lesson decks
and lesson documents. TEALS labs are replaced by the workshop's Pico builds and
coding tasks. Hardware imports, constructors, specialised timing calls, and
safety cleanup are presented as supplied API vocabulary rather than syntax
students must reproduce from memory.
