const checkpointText = (en, de) => ({ en, de });

const workshopQuizDays = [
  {
    password: "COMET",
    questions: [
      {
        review: { slide: "variables", topic: checkpointText("Variables and their values", "Variablen und ihre Werte") },
        alternative: {
          prompt: checkpointText("What appears in the Shell after both assignments?", "Was erscheint nach beiden Zuweisungen in der Shell?"),
          code: checkpointText('message = "Team Comet"\nmessage = "Team Rocket"\nprint(message)', 'message = "Team Komet"\nmessage = "Team Rakete"\nprint(message)'),
          answers: [
            checkpointText("Team Comet", "Team Komet"),
            checkpointText("Team Rocket", "Team Rakete"),
            checkpointText("message", "message"),
            checkpointText("Both team names", "Beide Teamnamen")
          ],
          correct: 1
        },
        prompt: checkpointText("What appears in the Shell?", "Was erscheint in der Shell?"),
        code: checkpointText('message = "Team Comet"\nprint(message)', 'message = "Team Komet"\nprint(message)'),
        answers: [
          checkpointText("message", "message"),
          checkpointText("Team Comet", "Team Komet"),
          checkpointText("Nothing: a variable cannot be printed.", "Nichts: Eine Variable kann nicht ausgegeben werden."),
          checkpointText("The LED turns on instead.", "Stattdessen geht die LED an.")
        ],
        correct: 1,
      },
      {
        review: { slide: "variable-reuse", topic: checkpointText("Reusing timing variables", "Zeitvariablen mehrfach verwenden") },
        alternative: {
          prompt: checkpointText("Three flashes each use sleep(on_time) while ON and sleep(off_time) while OFF. You change only off_time from 0.35 to 1.0. What changes?", "Drei Lichtsignale nutzen jeweils sleep(on_time) im EIN-Zustand und sleep(off_time) im AUS-Zustand. Ihr ändert nur off_time von 0.35 auf 1.0. Was ändert sich?"),
          answers: [
            checkpointText("Only the first OFF pause changes.", "Nur die erste AUS-Pause ändert sich."),
            checkpointText("All ON pauses become 1.0 seconds.", "Alle EIN-Pausen dauern 1.0 Sekunden."),
            checkpointText("All three OFF pauses become 1.0 seconds; on_time stays unchanged.", "Alle drei AUS-Pausen dauern 1.0 Sekunden; on_time bleibt unverändert."),
            checkpointText("Both timing variables change.", "Beide Zeitvariablen ändern sich.")
          ],
          correct: 2
        },
        prompt: checkpointText("Three flashes use sleep(on_time). You change only on_time from 0.15 to 1.5. What changes?", "Drei Lichtsignale nutzen sleep(on_time). Ihr ändert nur on_time von 0.15 auf 1.5. Was ändert sich?"),
        answers: [
          checkpointText("Only the first flash lasts longer.", "Nur das erste Lichtsignal dauert länger."),
          checkpointText("The OFF pauses also become 1.5 seconds.", "Die AUS-Pausen dauern ebenfalls 1.5 Sekunden."),
          checkpointText("All three ON pauses become 1.5 seconds; off_time stays unchanged.", "Alle drei EIN-Pausen dauern 1.5 Sekunden; off_time bleibt unverändert."),
          checkpointText("Nothing until all three sleep calls are edited.", "Nichts, solange nicht alle drei sleep-Aufrufe geändert werden.")
        ],
        correct: 2,
      },
      {
        review: { slide: "comments", topic: checkpointText("Comments versus instructions", "Kommentare und Anweisungen") },
        alternative: {
          prompt: checkpointText("Which text does Python print?", "Welchen Text gibt Python aus?"),
          code: checkpointText('# Say hello to the team\nprint("Ready")', '# Begrüße das Team\nprint("Bereit")'),
          answers: [
            checkpointText("Say hello to the team", "Begrüße das Team"),
            checkpointText("Both lines of text", "Den Text beider Zeilen"),
            checkpointText("Nothing: # disables both lines.", "Nichts: # deaktiviert beide Zeilen."),
            checkpointText("Ready", "Bereit")
          ],
          correct: 3
        },
        prompt: checkpointText("What does Python do with the line beginning with #?", "Was macht Python mit der Zeile, die mit # beginnt?"),
        code: checkpointText("# A short flash starts our signal\nled.on()", "# Ein kurzer Blitz startet unser Signal\nled.on()"),
        answers: [
          checkpointText("It prints that line in the Shell.", "Es gibt diese Zeile in der Shell aus."),
          checkpointText("It ignores the whole program.", "Es ignoriert das ganze Programm."),
          checkpointText("It treats # as a variable name.", "Es verwendet # als Variablennamen."),
          checkpointText("It ignores the comment, then runs led.on().", "Es ignoriert den Kommentar und führt danach led.on() aus.")
        ],
        correct: 3,
      },
      {
        review: { slide: "led-safety", topic: checkpointText("Safe external LED wiring", "Die externe LED sicher anschließen") },
        alternative: {
          prompt: checkpointText("A partner wants to remove the 220 Ω resistor from the GP15 LED circuit. What should you do?", "Eine Person im Team möchte den 220-Ω-Widerstand aus der GP15-LED-Schaltung entfernen. Was sollt ihr tun?"),
          answers: [
            checkpointText("Stop and unplug USB; keep the resistor because it limits LED current.", "Stop drücken und USB trennen; den Widerstand behalten, weil er den LED-Strom begrenzt."),
            checkpointText("Remove it: shorter wires provide the same protection.", "Entfernen: Kürzere Kabel bieten denselben Schutz."),
            checkpointText("Remove it if sleep(on_time) is short.", "Entfernen, wenn sleep(on_time) kurz ist."),
            checkpointText("Use print() to protect the circuit while rewiring with USB connected.", "Beim Umstecken mit verbundenem USB die Schaltung durch print() schützen.")
          ],
          correct: 0
        },
        prompt: checkpointText("How do you safely move the blinking signal to the external LED on GP15?", "Wie übertragt ihr das Blinksignal sicher auf die externe LED an GP15?"),
        answers: [
          checkpointText('Unplug USB, check the LED circuit with its 220 Ω resistor, and use Pin(15, Pin.OUT) in a copy.', 'USB trennen, die LED-Schaltung mit 220-Ω-Widerstand prüfen und in einer Kopie Pin(15, Pin.OUT) verwenden.'),
          checkpointText('Leave Pin("LED", Pin.OUT) unchanged; it also controls GP15.', 'Pin("LED", Pin.OUT) unverändert lassen; damit wird auch GP15 gesteuert.'),
          checkpointText("Change only the printed team name.", "Nur den ausgegebenen Teamnamen ändern."),
          checkpointText("Rewire while the program runs so the result is visible immediately.", "Bei laufendem Programm umstecken, damit das Ergebnis sofort sichtbar ist.")
        ],
        correct: 0,
      },
      {
        review: { slide: "pico-connection", topic: checkpointText("Connecting the Pico in Thonny", "Den Pico in Thonny verbinden") },
        alternative: {
          prompt: checkpointText("Your text-only script runs with Local Python 3. You now want to control the Pico's LED. What must change?", "Euer reines Textprogramm läuft mit lokalem Python 3. Jetzt wollt ihr die LED des Pico steuern. Was müsst ihr ändern?"),
          answers: [
            checkpointText("Only rename the script.", "Nur das Skript umbenennen."),
            checkpointText("Connect the Pico by USB and select MicroPython (Raspberry Pi Pico) with automatic port detection.", "Den Pico per USB verbinden und MicroPython (Raspberry Pi Pico) mit automatischer Port-Erkennung wählen."),
            checkpointText("Keep Local Python 3; downloading the script connects the Pico.", "Lokales Python 3 behalten; das Herunterladen verbindet den Pico."),
            checkpointText("Close the Files pane to switch execution to the Pico.", "Die Dateienansicht schließen, damit das Programm auf dem Pico läuft.")
          ],
          correct: 1
        },
        prompt: checkpointText("You are about to run day1_01_hello_pico.py on the Pico. Which Thonny setup is correct?", "Ihr wollt day1_01_hello_pico_de.py auf dem Pico ausführen. Welche Thonny-Einstellung passt?"),
        answers: [
          checkpointText("Local Python 3; no USB connection is needed.", "Lokales Python 3; USB ist nicht nötig."),
          checkpointText("MicroPython (Raspberry Pi Pico), Pico connected by USB, automatic port detection.", "MicroPython (Raspberry Pi Pico), Pico per USB verbunden, automatische Port-Erkennung."),
          checkpointText("Any interpreter, as long as the file is in Downloads.", "Ein beliebiger Interpreter, solange die Datei in Downloads liegt."),
          checkpointText("Only the Shell can run programs on the Pico.", "Nur die Shell kann Programme auf dem Pico ausführen.")
        ],
        correct: 1,
      }
    ]
  },
  {
    password: "BUTTON",
    questions: [
      {
        review: { slide: "comparisons", topic: checkpointText("Reading comparisons", "Vergleiche lesen") },
        alternative: {
          prompt: checkpointText("Which two answers does this version print, in order?", "Welche beiden Antworten gibt diese Version nacheinander aus?"),
          code: "score = 410\nprint(score < 350)\nprint(score == 350)",
          answers: [
            checkpointText("True, then True", "True, dann True"),
            checkpointText("True, then False", "True, dann False"),
            checkpointText("False, then True", "False, dann True"),
            checkpointText("False, then False", "False, dann False")
          ],
          correct: 3
        },
        prompt: checkpointText("Which two answers does Python print, in order?", "Welche beiden Antworten gibt Python nacheinander aus?"),
        code: "score = 350\nprint(score < 350)\nprint(score == 350)",
        answers: [
          checkpointText("True, then True", "True, dann True"),
          checkpointText("True, then False", "True, dann False"),
          checkpointText("False, then True", "False, dann True"),
          checkpointText("False, then False", "False, dann False")
        ],
        correct: 2,
      },
      {
        review: { slide: "button-values", topic: checkpointText("Button values and not", "Tasterwerte und not") },
        alternative: {
          prompt: checkpointText("The active-high button is pressed. What are button.value() and not button.value()?", "Der Active-high-Taster ist gedrückt. Was ergeben button.value() und not button.value()?"),
          answers: [
            checkpointText("0 and True", "0 und True"),
            checkpointText("1 and False", "1 und False"),
            checkpointText("0 and False", "0 und False"),
            checkpointText("1 and True", "1 und True")
          ],
          correct: 1
        },
        prompt: checkpointText("The active-high button is released. What are button.value() and not button.value()?", "Der Active-high-Taster ist losgelassen. Was ergeben button.value() und not button.value()?"),
        answers: [
          checkpointText("0 and True", "0 und True"),
          checkpointText("1 and False", "1 und False"),
          checkpointText("0 and False", "0 und False"),
          checkpointText("1 and True", "1 und True")
        ],
        correct: 0,
      },
      {
        review: { slide: "brightness-zones", topic: checkpointText("Conditional branches and boundaries", "Bedingungszweige und Grenzwerte") },
        alternative: {
          prompt: checkpointText("Which word is printed at 19 percent?", "Welches Wort wird bei 19 Prozent ausgegeben?"),
          code: checkpointText('percent = 19\nif percent < 20:\n    print("off")\nelif percent <= 70:\n    print("dim")\nelse:\n    print("bright")', 'percent = 19\nif percent < 20:\n    print("aus")\nelif percent <= 70:\n    print("schwach")\nelse:\n    print("hell")'),
          answers: [
            checkpointText("off", "aus"),
            checkpointText("bright", "hell"),
            checkpointText("Both off and dim", "Sowohl aus als auch schwach"),
            checkpointText("dim", "schwach")
          ],
          correct: 0
        },
        prompt: checkpointText("Which word is printed at exactly 70 percent?", "Welches Wort wird bei genau 70 Prozent ausgegeben?"),
        code: checkpointText('percent = 70\nif percent < 20:\n    print("off")\nelif percent <= 70:\n    print("dim")\nelse:\n    print("bright")', 'percent = 70\nif percent < 20:\n    print("aus")\nelif percent <= 70:\n    print("schwach")\nelse:\n    print("hell")'),
        answers: [
          checkpointText("off", "aus"),
          checkpointText("bright", "hell"),
          checkpointText("Both dim and bright", "Sowohl schwach als auch hell"),
          checkpointText("dim", "schwach")
        ],
        correct: 3,
      },
      {
        review: { slide: "list-results", topic: checkpointText("Adding and comparing list results", "Listenergebnisse ergänzen und vergleichen") },
        alternative: {
          prompt: checkpointText("After this append, how many scores are there and which is fastest?", "Wie viele Ergebnisse gibt es nach diesem append und welches ist das schnellste?"),
          code: "scores = [410, 375]\nscores.append(330)",
          answers: [
            checkpointText("Two scores; 375 ms", "Zwei Ergebnisse; 375 ms"),
            checkpointText("Three scores; 375 ms", "Drei Ergebnisse; 375 ms"),
            checkpointText("Three scores; 330 ms", "Drei Ergebnisse; 330 ms"),
            checkpointText("One score; 330 ms", "Ein Ergebnis; 330 ms")
          ],
          correct: 2
        },
        prompt: checkpointText("How many scores are there, and which is the fastest?", "Wie viele Ergebnisse sind gespeichert und welches ist das schnellste?"),
        code: "scores = [410, 375]\nscores.append(390)",
        answers: [
          checkpointText("Two scores; 375 ms", "Zwei Ergebnisse; 375 ms"),
          checkpointText("Three scores; 375 ms", "Drei Ergebnisse; 375 ms"),
          checkpointText("Three scores; 410 ms", "Drei Ergebnisse; 410 ms"),
          checkpointText("One score; 390 ms", "Ein Ergebnis; 390 ms")
        ],
        correct: 1,
      },
      {
        review: { slide: "while-conditions", topic: checkpointText("When a waiting loop ends", "Wann eine Warteschleife endet") },
        alternative: {
          prompt: checkpointText("The active-high button starts pressed. When does this loop end?", "Der Active-high-Taster ist anfangs gedrückt. Wann endet diese Schleife?"),
          code: "while button.value():\n    sleep_ms(1)",
          answers: [
            checkpointText("After exactly one millisecond.", "Nach genau einer Millisekunde."),
            checkpointText("When the button is released.", "Wenn der Taster losgelassen wird."),
            checkpointText("While the button remains pressed.", "Während der Taster gedrückt bleibt."),
            checkpointText("Only when the file is renamed.", "Nur wenn die Datei umbenannt wird.")
          ],
          correct: 1
        },
        prompt: checkpointText("When does this waiting loop end?", "Wann endet diese Warteschleife?"),
        code: "while not button.value():\n    sleep_ms(1)",
        answers: [
          checkpointText("After exactly one millisecond, whatever the button does.", "Nach genau einer Millisekunde, unabhängig vom Taster."),
          checkpointText("When the active-high button is released.", "Wenn der Active-high-Taster losgelassen wird."),
          checkpointText("When the active-high button is pressed.", "Wenn der Active-high-Taster gedrückt wird."),
          checkpointText("It cannot end because it is a while loop.", "Sie kann nicht enden, weil es eine while-Schleife ist.")
        ],
        correct: 2,
      }
    ]
  },
  {
    password: "PIXEL",
    questions: [
      {
        review: { slide: "return-values", topic: checkpointText("Returning a value versus printing it", "Einen Wert zurückgeben oder ausgeben") },
        alternative: {
          prompt: checkpointText("Which function gives 40 back to the code that calls it?", "Welche Funktion gibt 40 an den aufrufenden Code zurück?"),
          code: "def show_energy():\n    print(40)\n\ndef read_energy():\n    return 40",
          answers: [
            checkpointText("show_energy()", "show_energy()"),
            checkpointText("read_energy()", "read_energy()"),
            checkpointText("Both functions", "Beide Funktionen"),
            checkpointText("Neither function", "Keine der beiden Funktionen")
          ],
          correct: 1
        },
        prompt: checkpointText("Which line lets another function use the energy value to make a decision?", "Welche Zeile ermöglicht einer anderen Funktion, den Energiewert für eine Entscheidung zu nutzen?"),
        answers: [
          checkpointText("print(energy), because displayed text is automatically passed on.", "print(energy), weil angezeigter Text automatisch weitergegeben wird."),
          checkpointText("return energy, because it gives the value back to the calling code.", "return energy, weil der Wert an den aufrufenden Code zurückgegeben wird."),
          checkpointText("# energy, because comments store results.", "# energy, weil Kommentare Ergebnisse speichern."),
          checkpointText("sleep(energy), because waiting returns the value.", "sleep(energy), weil Warten den Wert zurückgibt.")
        ],
        correct: 1,
      },
      {
        review: { slide: "return-values", topic: checkpointText("Arguments, parameters, and returned values", "Argumente, Parameter und Rückgabewerte") },
        alternative: {
          prompt: checkpointText("What value does this call store in answer?", "Welchen Wert speichert dieser Aufruf in answer?"),
          code: "def tripled(number):\n    return number * 3\n\nanswer = tripled(4)",
          answers: [
            checkpointText("8", "8"),
            checkpointText("4", "4"),
            checkpointText("12", "12"),
            checkpointText("3", "3")
          ],
          correct: 2
        },
        prompt: checkpointText("What value is stored in answer?", "Welcher Wert wird in answer gespeichert?"),
        code: "def doubled(number):\n    return number * 2\n\nanswer = doubled(4)",
        answers: [
          checkpointText("8", "8"),
          checkpointText("4", "4"),
          checkpointText("2", "2"),
          checkpointText("The text number", "Der Text number")
        ],
        correct: 0,
      },
      {
        review: { slide: "rgb-tuples", topic: checkpointText("RGB tuple order", "Die Reihenfolge im RGB-Tupel") },
        alternative: {
          prompt: checkpointText("What colour does this different RGB tuple describe?", "Welche Farbe beschreibt dieses andere RGB-Tupel?"),
          code: "colour = (30, 0, 0)",
          answers: [
            checkpointText("Red", "Rot"),
            checkpointText("Blue", "Blau"),
            checkpointText("All pixels off", "Alle Pixel aus"),
            checkpointText("Green", "Grün")
          ],
          correct: 0
        },
        prompt: checkpointText("What colour does this RGB tuple describe?", "Welche Farbe beschreibt dieses RGB-Tupel?"),
        code: "colour = (0, 30, 0)",
        answers: [
          checkpointText("Red", "Rot"),
          checkpointText("Blue", "Blau"),
          checkpointText("All pixels off", "Alle Pixel aus"),
          checkpointText("Green", "Grün")
        ],
        correct: 3,
      },
      {
        review: { slide: "range-indexes", topic: checkpointText("range and zero-based indexes", "range und Indizes ab null") },
        alternative: {
          prompt: checkpointText("You want to visit only the first four pixels of the eight-pixel module. Which indexes does range(4) produce?", "Ihr wollt nur die ersten vier Pixel des Moduls mit acht Pixeln besuchen. Welche Indizes erzeugt range(4)?"),
          answers: [
            checkpointText("1 through 4", "1 bis 4"),
            checkpointText("0 through 4", "0 bis 4"),
            checkpointText("0 through 3", "0 bis 3"),
            checkpointText("Only index 4", "Nur Index 4")
          ],
          correct: 2
        },
        prompt: checkpointText("Which indexes does range(8) visit on the eight-pixel module?", "Welche Indizes besucht range(8) beim Modul mit acht Pixeln?"),
        answers: [
          checkpointText("1 through 8", "1 bis 8"),
          checkpointText("0 through 8", "0 bis 8"),
          checkpointText("0 through 7", "0 bis 7"),
          checkpointText("Only index 8", "Nur Index 8")
        ],
        correct: 2,
      },
      {
        review: { slide: "nested-loops", topic: checkpointText("Tracing nested loops", "Verschachtelte Schleifen verfolgen") },
        alternative: {
          prompt: checkpointText("What is printed immediately after 1 red?", "Was wird unmittelbar nach 1 rot ausgegeben?"),
          code: checkpointText('for lap in range(2):\n    for colour in ["red", "green"]:\n        print(lap, colour)', 'for lap in range(2):\n    for colour in ["rot", "grün"]:\n        print(lap, colour)'),
          answers: [
            checkpointText("0 green", "0 grün"),
            checkpointText("1 red", "1 rot"),
            checkpointText("1 green", "1 grün"),
            checkpointText("2 red", "2 rot")
          ],
          correct: 2
        },
        prompt: checkpointText("What is printed immediately after 0 green?", "Was wird unmittelbar nach 0 grün ausgegeben?"),
        code: checkpointText('for lap in range(2):\n    for colour in ["red", "green"]:\n        print(lap, colour)', 'for lap in range(2):\n    for colour in ["rot", "grün"]:\n        print(lap, colour)'),
        answers: [
          checkpointText("0 red", "0 rot"),
          checkpointText("1 red", "1 rot"),
          checkpointText("1 green", "1 grün"),
          checkpointText("Nothing: both loops are finished.", "Nichts: Beide Schleifen sind beendet.")
        ],
        correct: 1,
      }
    ]
  },
  {
    password: "ECHO",
    questions: [
      {
        review: { slide: "missing-measurements", topic: checkpointText("Missing measurements and None", "Fehlende Messungen und None") },
        alternative: {
          prompt: checkpointText("A measurement times out. A partner replaces None with 0. What mistaken conclusion could the alarm draw?", "Eine Messung läuft in einen Timeout. Eine Person ersetzt None durch 0. Welche falsche Schlussfolgerung könnte der Alarm ziehen?"),
          answers: [
            checkpointText("That an object was measured at 0 cm, even though no usable distance was measured.", "Dass ein Objekt bei 0 cm gemessen wurde, obwohl keine brauchbare Abstandsmessung vorliegt."),
            checkpointText("That the object is safely over 60 cm away.", "Dass das Objekt sicher mehr als 60 cm entfernt ist."),
            checkpointText("That the RGB module is disconnected.", "Dass das RGB-Modul nicht angeschlossen ist."),
            checkpointText("None and 0 always lead to the same correct state.", "None und 0 führen immer zum selben richtigen Zustand.")
          ],
          correct: 0
        },
        prompt: checkpointText("No useful echo returns before the timeout. Why return None instead of 0?", "Bis zum Timeout kommt kein brauchbares Echo zurück. Warum wird None statt 0 zurückgegeben?"),
        answers: [
          checkpointText("0 would falsely claim that the object is at zero distance; None means no usable measurement.", "0 würde fälschlich Abstand null melden; None steht für eine fehlende brauchbare Messung."),
          checkpointText("None means the same distance as 0 cm.", "None bedeutet denselben Abstand wie 0 cm."),
          checkpointText("None automatically retries forever.", "None wiederholt die Messung automatisch endlos."),
          checkpointText("A timeout always means the object is very close.", "Ein Timeout bedeutet immer, dass das Objekt sehr nah ist.")
        ],
        correct: 0,
      },
      {
        review: { slide: "echo-divider", topic: checkpointText("Protecting GP18 with the Echo divider", "GP18 mit dem Echo-Spannungsteiler schützen") },
        alternative: {
          prompt: checkpointText("Why does HC-SR04 Echo need the 1 kΩ/2 kΩ divider before GP18?", "Warum braucht HC-SR04 Echo vor GP18 den Spannungsteiler aus 1 kΩ und 2 kΩ?"),
          answers: [
            checkpointText("To make the buzzer louder.", "Damit der Buzzer lauter wird."),
            checkpointText("To turn GP18 into a 5 V output.", "Damit GP18 zu einem 5-V-Ausgang wird."),
            checkpointText("To reduce the approximately 5 V Echo signal to approximately 3.3 V for the Pico input.", "Um das Echo-Signal von etwa 5 V auf etwa 3.3 V für den Pico-Eingang zu reduzieren."),
            checkpointText("To make a missing echo count as 0 cm.", "Damit ein fehlendes Echo als 0 cm zählt.")
          ],
          correct: 2
        },
        prompt: checkpointText("Which Echo connection protects the Pico input?", "Welche Echo-Verbindung schützt den Pico-Eingang?"),
        answers: [
          checkpointText("Echo directly to GP18", "Echo direkt an GP18"),
          checkpointText("Echo to GP18 through only a wire to GND", "Echo an GP18 nur über ein Kabel zu GND"),
          checkpointText("Echo through 1 kΩ to the GP18 junction, then 2 kΩ from that junction to GND", "Echo über 1 kΩ zum GP18-Knotenpunkt, von dort 2 kΩ zu GND"),
          checkpointText("Echo to the buzzer transistor instead of GP18", "Echo statt an GP18 an den Buzzer-Transistor")
        ],
        correct: 2,
      },
      {
        review: { slide: "dictionary-settings", topic: checkpointText("Looking up and updating dictionary settings", "Dictionary-Einstellungen lesen und ändern") },
        alternative: {
          prompt: checkpointText("Which pause value is printed after the update?", "Welcher Pausenwert wird nach der Änderung ausgegeben?"),
          code: 'config = {"caution": {"pause_ms": 520}}\nconfig["caution"]["pause_ms"] = 300\nprint(config["caution"]["pause_ms"])',
          answers: [
            checkpointText("520", "520"),
            checkpointText("300", "300"),
            checkpointText("caution", "caution"),
            checkpointText("pause_ms", "pause_ms")
          ],
          correct: 1
        },
        prompt: checkpointText("What value is printed?", "Welcher Wert wird ausgegeben?"),
        code: 'config = {"caution": {"pause_ms": 520}}\nconfig["caution"]["pause_ms"] = 400\nprint(config["caution"]["pause_ms"])',
        answers: [
          checkpointText("520", "520"),
          checkpointText("400", "400"),
          checkpointText("caution", "caution"),
          checkpointText("pause_ms", "pause_ms")
        ],
        correct: 1,
      },
      {
        review: { slide: "distance-boundaries", topic: checkpointText("Distance-state boundaries", "Grenzwerte der Abstandszustände") },
        alternative: {
          prompt: checkpointText("The alarm rules say: safe over 60 cm, caution over 25 through 60 cm, stop at 25 cm or less. Which state applies at 26 cm?", "Die Alarmregeln lauten: safe über 60 cm, caution über 25 bis 60 cm, stop bei höchstens 25 cm. Welcher Zustand gilt bei 26 cm?"),
          answers: [
            checkpointText("safe", "safe"),
            checkpointText("caution", "caution"),
            checkpointText("invalid", "invalid"),
            checkpointText("stop", "stop")
          ],
          correct: 1
        },
        prompt: checkpointText("The alarm rules say: safe over 60 cm, caution over 25 through 60 cm, stop at 25 cm or less. Which state applies at exactly 25 cm?", "Die Alarmregeln lauten: safe über 60 cm, caution über 25 bis 60 cm, stop bei höchstens 25 cm. Welcher Zustand gilt bei genau 25 cm?"),
        answers: [
          checkpointText("safe", "safe"),
          checkpointText("caution", "caution"),
          checkpointText("invalid", "invalid"),
          checkpointText("stop", "stop")
        ],
        correct: 3,
      },
      {
        review: { slide: "alarm-states", topic: checkpointText("The proximity alarm's invalid state", "Der Zustand invalid beim Näherungsalarm") },
        alternative: {
          prompt: checkpointText("The Day 4 alarm sounded for a close object. Its next reading is None. Which behaviour is correct now?", "Der Alarm von Tag 4 hat vor einem nahen Objekt gewarnt. Die nächste Messung ergibt None. Welches Verhalten ist jetzt richtig?"),
          answers: [
            checkpointText("Keep warning because the previous object was close.", "Weiter warnen, weil das vorige Objekt nah war."),
            checkpointText("Call the reading safe and leave the onboard LED on.", "Die Messung safe nennen und die eingebaute LED eingeschaltet lassen."),
            checkpointText("Use invalid, turn the onboard LED off, and keep the buzzer silent.", "invalid verwenden, die eingebaute LED ausschalten und den Buzzer stumm lassen."),
            checkpointText("Wait forever instead of reporting invalid.", "Endlos warten, statt invalid zu melden.")
          ],
          correct: 2
        },
        prompt: checkpointText("The Day 4 proximity alarm receives None. What should happen?", "Der Näherungsalarm von Tag 4 erhält None. Was soll passieren?"),
        answers: [
          checkpointText("The stop alarm sounds continuously.", "Der Stopp-Alarm ertönt dauerhaft."),
          checkpointText("The last measured distance is always treated as current.", "Der letzte gemessene Abstand gilt immer als aktuell."),
          checkpointText("The state is invalid; the onboard LED is off and the buzzer is silent.", "Der Zustand ist invalid; die eingebaute LED ist aus und der Buzzer bleibt stumm."),
          checkpointText("The program waits forever for another echo.", "Das Programm wartet endlos auf ein weiteres Echo.")
        ],
        correct: 2,
      }
    ]
  },
  {
    password: "MAKER",
    questions: [
      {
        review: { slide: "testable-requirements", topic: checkpointText("Writing testable requirements", "Prüfbare Anforderungen formulieren") },
        alternative: {
          prompt: checkpointText("Which requirement gives you a clear input and an observable expected result?", "Welche Anforderung nennt eine klare Eingabe und ein beobachtbares Soll-Ergebnis?"),
          answers: [
            checkpointText("Use three functions.", "Drei Funktionen verwenden."),
            checkpointText("At 15 cm, show red pixels and rapid short beeps.", "Bei 15 cm rote Pixel und schnelle kurze Pieptöne anzeigen bzw. ausgeben."),
            checkpointText("Make the assistant better.", "Den Assistenten besser machen."),
            checkpointText("Name a variable distance.", "Eine Variable distance nennen.")
          ],
          correct: 1
        },
        prompt: checkpointText("Which statement is a testable requirement, rather than an implementation detail?", "Welche Aussage ist eine prüfbare Anforderung und kein Detail der Umsetzung?"),
        answers: [
          checkpointText("Use a function named show_zone.", "Eine Funktion namens show_zone verwenden."),
          checkpointText("At 100 cm, the RGB pixels are green and the buzzer is silent.", "Bei 100 cm leuchten die RGB-Pixel grün und der Buzzer bleibt stumm."),
          checkpointText("Write more lines of Python.", "Mehr Python-Zeilen schreiben."),
          checkpointText("Use a dictionary somewhere.", "Irgendwo ein Dictionary verwenden.")
        ],
        correct: 1,
      },
      {
        review: { slide: "isolated-tests", topic: checkpointText("Testing classification with fixed inputs", "Die Klassifikation mit festen Eingaben testen") },
        alternative: {
          prompt: checkpointText("You suspect the classification logic is wrong, but the sensor also gives unstable readings. Which test isolates the logic?", "Ihr vermutet einen Fehler in der Klassifikation, aber der Sensor liefert auch schwankende Messungen. Welcher Test prüft die Logik getrennt?"),
          answers: [
            checkpointText("Call classify_distance(40) and compare its result with the expected caution state.", "classify_distance(40) aufrufen und das Ergebnis mit dem erwarteten Zustand caution vergleichen."),
            checkpointText("Move the sensor and change all thresholds together.", "Den Sensor bewegen und alle Grenzwerte gleichzeitig ändern."),
            checkpointText("Run every hardware output before checking any function.", "Alle Hardware-Ausgänge einschalten, bevor eine Funktion geprüft wird."),
            checkpointText("Rename the file and assume the logic is fixed.", "Die Datei umbenennen und annehmen, dass die Logik repariert ist.")
          ],
          correct: 0
        },
        prompt: checkpointText("How should you first test classify_distance?", "Wie sollt ihr classify_distance zuerst testen?"),
        answers: [
          checkpointText("With fixed values such as 100, 40, 15, and None, before using live sensor input.", "Mit festen Werten wie 100, 40, 15 und None, bevor echte Sensormessungen verwendet werden."),
          checkpointText("Only by running the complete endless loop with every output active.", "Nur mit der vollständigen Endlosschleife und allen eingeschalteten Ausgängen."),
          checkpointText("By changing several wires and thresholds at once.", "Indem mehrere Kabel und Grenzwerte gleichzeitig geändert werden."),
          checkpointText("By checking whether the program contains enough functions.", "Indem geprüft wird, ob das Programm genügend Funktionen enthält.")
        ],
        correct: 0,
      },
      {
        review: { slide: "parking-states", topic: checkpointText("Parking-assistant states and boundaries", "Zustände und Grenzwerte beim Parkassistenten") },
        alternative: {
          prompt: checkpointText("With the baseline rules (safe over 60 cm, caution over 25 through 60 cm), what happens at 61 cm?", "Was passiert bei 61 cm mit den vorgegebenen Regeln (safe über 60 cm, caution über 25 bis 60 cm)?"),
          answers: [
            checkpointText("safe: green, silent", "safe: grün, stumm"),
            checkpointText("stop: red, rapid beeps", "stop: rot, schnelle Pieptöne"),
            checkpointText("invalid: blue, silent", "invalid: blau, stumm"),
            checkpointText("caution: amber, slow beeps", "caution: bernsteinfarben, langsame Pieptöne")
          ],
          correct: 0
        },
        prompt: checkpointText("With the baseline rules, what should happen at exactly 60 cm?", "Was soll mit den vorgegebenen Regeln bei genau 60 cm passieren?"),
        answers: [
          checkpointText("safe: green, silent", "safe: grün, stumm"),
          checkpointText("stop: red, rapid beeps", "stop: rot, schnelle Pieptöne"),
          checkpointText("invalid: blue, silent", "invalid: blau, stumm"),
          checkpointText("caution: amber, slow beeps", "caution: bernsteinfarben, langsame Pieptöne")
        ],
        correct: 3,
      },
      {
        review: { slide: "parking-colours", topic: checkpointText("The parking assistant's invalid output", "Die Ausgabe bei invalid im Parkassistenten") },
        alternative: {
          prompt: checkpointText("After a green safe reading, the final parking assistant gets None. What should replace the previous output?", "Nach einer grünen safe-Anzeige erhält der fertige Parkassistent None. Was soll die bisherige Ausgabe ersetzen?"),
          answers: [
            checkpointText("Keep green because the last reading was safe.", "Grün behalten, weil die letzte Messung safe war."),
            checkpointText("Red pixels and rapid beeps", "Rote Pixel und schnelle Pieptöne"),
            checkpointText("Blue pixels and silence", "Blaue Pixel und Stille"),
            checkpointText("Amber pixels and slow beeps", "Bernsteinfarbene Pixel und langsame Pieptöne")
          ],
          correct: 2
        },
        prompt: checkpointText("The final parking assistant gets no usable echo. Which output matches its invalid state?", "Der fertige Parkassistent erhält kein brauchbares Echo. Welche Ausgabe gehört zu seinem Zustand invalid?"),
        answers: [
          checkpointText("Red pixels and continuous sound", "Rote Pixel und Dauerton"),
          checkpointText("Green pixels and silence", "Grüne Pixel und Stille"),
          checkpointText("Blue pixels and silence", "Blaue Pixel und Stille"),
          checkpointText("No state change: show any previous result as current.", "Kein Zustandswechsel: Einen alten Wert weiter als aktuell anzeigen.")
        ],
        correct: 2,
      },
      {
        review: { slide: "shutdown-tests", topic: checkpointText("Testing Stop and cleanup", "Stop und Aufräumen testen") },
        alternative: {
          prompt: checkpointText("You press Stop in Thonny while the parking assistant is running. What observation confirms that the supplied cleanup worked?", "Ihr drückt in Thonny Stop, während der Parkassistent läuft. Welche Beobachtung bestätigt, dass der vorgegebene Aufräumcode funktioniert hat?"),
          answers: [
            checkpointText("The last colour remains on.", "Die letzte Farbe leuchtet weiter."),
            checkpointText("The RGB pixels are off and the buzzer is silent without unplugging USB.", "Die RGB-Pixel sind aus und der Buzzer ist stumm, ohne USB zu trennen."),
            checkpointText("Only the filename changes.", "Nur der Dateiname ändert sich."),
            checkpointText("The sound continues until USB is removed.", "Der Ton läuft weiter, bis USB getrennt wird.")
          ],
          correct: 1
        },
        prompt: checkpointText("Which shutdown test must the project pass?", "Welchen Abschalttest muss das Projekt bestehen?"),
        answers: [
          checkpointText("After Stop, the last colour and tone must remain active.", "Nach Stop müssen die letzte Farbe und der letzte Ton aktiv bleiben."),
          checkpointText("After Stop, the supplied finally cleanup turns RGB and PWM outputs off.", "Nach Stop schaltet das vorgegebene finally-Aufräumen RGB- und PWM-Ausgänge aus."),
          checkpointText("The only test is whether unplugging USB removes power.", "Es wird nur geprüft, ob das Trennen von USB die Stromversorgung beendet."),
          checkpointText("Shutdown does not matter if the normal distance tests pass.", "Abschalten ist unwichtig, wenn normale Abstandstests funktionieren.")
        ],
        correct: 1,
      }
    ]
  }
];

const checkpointCopy = {
  en: {
    overview: "Days overview",
    gateTitle: day => `Unlock Day ${day}`,
    gateIntro: day => `Enter the password from Day ${day - 1}'s exit ticket.`,
    password: "Password",
    unlock: "Open presentation",
    wrongPassword: "That password does not match. Check the code from the previous exit ticket.",
    storageWarning: "This browser cannot remember the unlock. You may need to enter the password again when reopening the presentation.",
    quizTitle: day => `Day ${day} · Exit ticket`,
    progress: (current, total) => `Question ${current} of ${total}`,
    quizIntro: "Answer all five questions, review your choices, then submit the whole test. Feedback appears only after submission. All five must be correct to receive your code.",
    choose: "Answer every question before submitting.",
    submit: "Submit all five answers",
    score: (correct, total) => `${correct} of ${total} answers correct`,
    reviewTitle: "Review these topics before trying again",
    reviewHelp: "The links open the relevant slides in a separate tab. Read them, then return here. Your next attempt starts blank, with different question variants and shuffled answers.",
    newTab: "opens in a new tab",
    retry: "Try again with five fresh questions",
    success: "All five questions answered correctly!",
    codeTitle: day => day === 5 ? "Your workshop completion code" : `Your password for Day ${day + 1}`,
    codeHelp: day => day === 5
      ? "Write down your code and show your teacher. Your classroom prototype is complete; it is not a real vehicle safety system."
      : "Write down the password. Enter it when you open the next day's presentation.",
    nextDay: day => `Open Day ${day + 1} and enter the password`,
    review: "Review this day's presentation",
    invalid: "This exit-ticket link is not valid. Choose a day from the overview."
  },
  de: {
    overview: "Tagesübersicht",
    gateTitle: day => `Tag ${day} freischalten`,
    gateIntro: day => `Gebt das Passwort aus dem Abschlussticket von Tag ${day - 1} ein.`,
    password: "Passwort",
    unlock: "Präsentation öffnen",
    wrongPassword: "Das Passwort stimmt nicht. Prüft den Code aus dem vorigen Abschlussticket.",
    storageWarning: "Dieser Browser kann sich die Freigabe nicht merken. Beim erneuten Öffnen müsst ihr das Passwort möglicherweise noch einmal eingeben.",
    quizTitle: day => `Tag ${day} · Abschlussticket`,
    progress: (current, total) => `Frage ${current} von ${total}`,
    quizIntro: "Beantwortet alle fünf Fragen, prüft eure Auswahl und gebt dann den ganzen Test ab. Erst danach erhaltet ihr eine Rückmeldung. Für euren Code müssen alle fünf Antworten richtig sein.",
    choose: "Beantwortet vor der Abgabe alle fünf Fragen.",
    submit: "Alle fünf Antworten abgeben",
    score: (correct, total) => `${correct} von ${total} Antworten richtig`,
    reviewTitle: "Schaut euch diese Themen vor dem nächsten Versuch noch einmal an",
    reviewHelp: "Die Links öffnen die passenden Folien in einem neuen Tab. Lest sie und kehrt dann hierher zurück. Der nächste Versuch startet ohne ausgefüllte Antworten, mit anderen Fragevarianten und gemischter Antwortreihenfolge.",
    newTab: "öffnet in einem neuen Tab",
    retry: "Mit fünf neuen Fragen erneut versuchen",
    success: "Alle fünf Fragen richtig beantwortet!",
    codeTitle: day => day === 5 ? "Euer Abschlusscode für den Workshop" : `Euer Passwort für Tag ${day + 1}`,
    codeHelp: day => day === 5
      ? "Notiert den Code und zeigt ihn eurer Lehrkraft. Euer Lernprototyp ist fertig; er ist kein Sicherheitssystem für echte Fahrzeuge."
      : "Notiert das Passwort. Gebt es ein, wenn ihr die Präsentation des nächsten Tages öffnet.",
    nextDay: day => `Tag ${day + 1} öffnen und Passwort eingeben`,
    review: "Zurück zur Präsentation dieses Tages",
    invalid: "Dieser Link zum Abschlussticket ist ungültig. Wählt einen Tag in der Tagesübersicht."
  }
};

function checkpointElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function checkpointShuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function checkpointSession(day, unlock = false) {
  try {
    const key = `pico-workshop-unlocked-day-${day}`;
    if (unlock) sessionStorage.setItem(key, "yes");
    return sessionStorage.getItem(key) === "yes";
  } catch (error) {
    if (!(error instanceof DOMException) ||
        !["SecurityError", "QuotaExceededError"].includes(error.name)) throw error;
    console.warn("Workshop unlock cannot be saved in this tab.", error);
    return false;
  }
}

function startWorkshopDay(startSlides) {
  const day = Number(document.documentElement.dataset.workshopDay);
  const language = document.documentElement.lang === "de" ? "de" : "en";
  const copy = checkpointCopy[language];
  if (!Number.isInteger(day) || day < 1 || day > 5) {
    throw new Error("Presentation must declare a workshop day from 1 to 5.");
  }
  const open = () => {
    document.documentElement.classList.add("workshop-unlocked");
    startSlides();
  };
  if (day === 1 || checkpointSession(day)) {
    open();
    return;
  }

  const shell = checkpointElement("main", "checkpoint-shell checkpoint-gate");
  const overview = checkpointElement("a", "checkpoint-overview", copy.overview);
  overview.href = `../../${language}/`;
  const heading = checkpointElement("h1", "", copy.gateTitle(day));
  const intro = checkpointElement("p", "", copy.gateIntro(day));
  const form = checkpointElement("form", "checkpoint-form");
  const label = checkpointElement("label", "", copy.password);
  label.htmlFor = "day-password";
  const input = checkpointElement("input", "checkpoint-password");
  input.id = "day-password";
  input.type = "password";
  input.autocomplete = "off";
  input.required = true;
  input.maxLength = 40;
  input.spellcheck = false;
  const feedback = checkpointElement("p", "checkpoint-feedback");
  feedback.id = "password-feedback";
  feedback.setAttribute("role", "alert");
  input.setAttribute("aria-describedby", feedback.id);
  const submit = checkpointElement("button", "checkpoint-button", copy.unlock);
  submit.type = "submit";
  form.append(label, input, feedback, submit);
  shell.append(overview, heading, intro, form);
  document.body.append(shell);
  input.focus();

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (input.value.trim().toUpperCase() !== workshopQuizDays[day - 2].password) {
      feedback.textContent = copy.wrongPassword;
      input.setAttribute("aria-invalid", "true");
      input.select();
      return;
    }
    if (!checkpointSession(day, true)) {
      window.alert(copy.storageWarning);
    }
    shell.remove();
    open();
  });
}

function startWorkshopQuiz() {
  const params = new URLSearchParams(location.search);
  const language = params.get("lang");
  const validLanguage = language === "en" || language === "de";
  const copy = checkpointCopy[validLanguage ? language : "en"];
  const dayText = params.get("day") || "";
  const validDay = /^[1-5]$/.test(dayText);
  const day = Number(dayText);
  const main = document.querySelector("#checkpoint");
  document.documentElement.lang = validLanguage ? language : "en";
  main.replaceChildren();

  const overview = checkpointElement("a", "checkpoint-overview", copy.overview);
  overview.href = `../${validLanguage ? language : "en"}/`;
  if (!validDay || !validLanguage) {
    document.title = copy.invalid;
    main.append(checkpointElement("h1", "", copy.invalid), overview);
    return;
  }

  document.title = copy.quizTitle(day);
  const quiz = workshopQuizDays[day - 1];
  let attempt = [];
  const heading = () => {
    const title = checkpointElement("h1", "", copy.quizTitle(day));
    title.tabIndex = -1;
    return title;
  };

  function showResult(missed) {
    const title = heading();
    const result = checkpointElement("section", "checkpoint-result");
    if (missed.length) {
      result.append(
        checkpointElement("h2", "", copy.score(attempt.length - missed.length, attempt.length)),
        checkpointElement("p", "", copy.reviewTitle),
        checkpointElement("p", "", copy.reviewHelp)
      );
      const links = checkpointElement("ul", "checkpoint-review-topics");
      missed.forEach(question => {
        const item = checkpointElement("li", "");
        const link = checkpointElement("a", "", question.review.topic[language]);
        link.href = `./${language}/day-${day}.html?review=1#/${question.review.slide}`;
        link.target = "_blank";
        // Same-origin review tabs inherit this tab's manual day unlock.
        link.rel = "opener";
        item.append(link, checkpointElement("span", "", ` (${copy.newTab})`));
        links.append(item);
      });
      const retry = checkpointElement("button", "checkpoint-button", copy.retry);
      retry.type = "button";
      retry.addEventListener("click", startAttempt);
      result.append(links, retry);
      main.replaceChildren(overview, title, result);
      title.focus();
      return;
    }
    const code = checkpointElement("code", "checkpoint-code", quiz.password);
    result.append(
      checkpointElement("p", "checkpoint-success", copy.success),
      checkpointElement("h2", "", copy.codeTitle(day)),
      code,
      checkpointElement("p", "", copy.codeHelp(day))
    );
    if (day < 5) {
      const next = checkpointElement("a", "checkpoint-button", copy.nextDay(day));
      next.href = `./${language}/day-${day + 1}.html`;
      result.append(next);
    }
    const review = checkpointElement("a", "checkpoint-review", copy.review);
    review.href = `./${language}/day-${day}.html`;
    main.replaceChildren(overview, title, result, review);
    title.focus();
  }

  function startAttempt() {
    attempt = quiz.questions.map((question, index) => {
      const variantIndex = attempt.length
        ? 1 - attempt[index].variantIndex : Math.floor(Math.random() * 2);
      const variant = variantIndex === 0 ? question : question.alternative;
      return {
        ...variant,
        review: question.review,
        variantIndex,
        options: checkpointShuffle(variant.answers.map((text, answerIndex) => ({
          text, answerIndex
        })))
      };
    });
    const title = heading();
    const intro = checkpointElement("p", "checkpoint-intro", copy.quizIntro);
    const form = checkpointElement("form", "checkpoint-form");
    attempt.forEach((question, questionIndex) => {
      const section = checkpointElement("section", "checkpoint-question");
      const progress = checkpointElement("p", "checkpoint-progress",
        copy.progress(questionIndex + 1, attempt.length));
      const fieldset = checkpointElement("fieldset", "");
      const legend = checkpointElement("legend", "", question.prompt[language]);
      fieldset.append(legend);
      if (question.code) {
        const pre = checkpointElement("pre", "");
        pre.append(checkpointElement("code", "", typeof question.code === "string" ? question.code : question.code[language]));
        fieldset.append(pre);
      }
      const answers = checkpointElement("div", "checkpoint-answers");
      question.options.forEach(({ text, answerIndex }) => {
        const label = checkpointElement("label", "checkpoint-answer");
        const radio = checkpointElement("input", "");
        radio.type = "radio";
        radio.name = `answer-${questionIndex}`;
        radio.value = String(answerIndex);
        label.append(radio, checkpointElement("span", "", text[language]));
        answers.append(label);
      });
      fieldset.append(answers);
      section.append(progress, fieldset);
      form.append(section);
    });
    const feedback = checkpointElement("p", "checkpoint-feedback");
    feedback.id = "quiz-feedback";
    feedback.setAttribute("role", "alert");
    form.setAttribute("aria-describedby", feedback.id);
    const submit = checkpointElement("button", "checkpoint-button", copy.submit);
    submit.type = "submit";
    form.append(feedback, submit);
    main.replaceChildren(overview, title, intro, form);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const answers = new FormData(form);
      const missing = attempt.findIndex((_, index) => !answers.has(`answer-${index}`));
      if (missing !== -1) {
        feedback.textContent = copy.choose;
        form.querySelector(`input[name="answer-${missing}"]`).focus();
        return;
      }
      const missed = attempt.filter((question, index) =>
        Number(answers.get(`answer-${index}`)) !== question.correct);
      showResult(missed);
    });
    title.focus();
  }

  startAttempt();
}

if (document.querySelector("#checkpoint")) startWorkshopQuiz();
