const midquizText = (de, en) => ({ de, en });
const workshopMidquizQuestions = [
  {
    prompt: midquizText("Was gibt Python aus?", "What does Python print?"),
    code: "fraction = 0.5\npercent = int(fraction * 100)\nprint(percent)",
    answers: [
      midquizText("0.5", "0.5"), midquizText("50", "50"),
      midquizText("100", "100")
    ],
    correct: 1,
    explanation: midquizText("int(...) erzeugt eine ganze Zahl: hier 50.", "int(...) produces a whole number: here 50.")
  },
  {
    prompt: midquizText("Was ergibt die AND-Aussage?", "What does the AND statement produce?"),
    code: "waiting = True\npressed = True\nprint(waiting and not pressed)",
    answers: [
      midquizText("True", "True"), midquizText("False", "False"),
      midquizText("Das Programm wartet auf einen Taster.", "The program waits for a button.")
    ],
    correct: 1,
    explanation: midquizText("not pressed ist False. AND braucht zwei wahre Teilaussagen.", "not pressed is False. AND needs both parts to be true.")
  },
  {
    prompt: midquizText("Welche Zeile wird bei 70 ausgegeben?", "Which line is printed at 70?"),
    code: midquizText(
      'percent = 70\nif percent < 20:\n    print("aus")\nelif percent <= 70:\n    print("schwach")\nelse:\n    print("hell")',
      'percent = 70\nif percent < 20:\n    print("off")\nelif percent <= 70:\n    print("dim")\nelse:\n    print("bright")'
    ),
    answers: [
      midquizText("aus", "off"), midquizText("schwach", "dim"),
      midquizText("hell", "bright")
    ],
    correct: 1,
    explanation: midquizText("70 <= 70 ist True. Nur der elif-Block läuft.", "70 <= 70 is True. Only the elif block runs.")
  },
  {
    prompt: midquizText("Wann endet die Schleife?", "When does the loop end?"),
    code: "remaining = 3\nwhile remaining > 0:\n    remaining = remaining - 1",
    answers: [
      midquizText("Nach einer Wiederholung.", "After one repetition."),
      midquizText("Wenn remaining den Wert 0 erreicht.", "When remaining reaches 0."),
      midquizText("Nie: Jede while-Schleife läuft endlos.", "Never: every while loop runs forever.")
    ],
    correct: 1,
    explanation: midquizText("Bei 0 ist remaining > 0 falsch; die Schleife endet.", "At 0, remaining > 0 is false; the loop ends.")
  },
  {
    prompt: midquizText("Wie viele Elemente enthält times danach?", "How many items does times contain afterwards?"),
    code: "times = [410, 375]\ntimes.append(330)\nprint(len(times))",
    answers: [
      midquizText("2", "2"), midquizText("3", "3"),
      midquizText("330", "330")
    ],
    correct: 1,
    explanation: midquizText("append ergänzt ein Element; len zählt jetzt drei Elemente.", "append adds an item; len now counts three items.")
  }
];

const workshopMidquizSets = {
  midquiz: workshopMidquizQuestions,
  "day3-functions": [
    {
      prompt: midquizText("Welchen Namen hat der Parameter?", "What is the parameter called?"),
      code: "GREEN = (0, 30, 0)\ndef show_colour(colour):\n    print(colour)\nshow_colour(GREEN)",
      answers: [midquizText("GREEN", "GREEN"), midquizText("colour", "colour"), midquizText("print", "print")],
      correct: 1,
      explanation: midquizText("Der Parameter heißt colour. Beim Aufruf erhält er den Wert von GREEN.", "The parameter is called colour. The call passes it the value of GREEN.")
    },
    {
      prompt: midquizText("Welchen Wert speichert answer?", "Which value does answer store?"),
      code: "def doubled(number):\n    return number * 2\nanswer = doubled(4)",
      answers: [midquizText("4", "4"), midquizText("8", "8"), midquizText("number", "number")],
      correct: 1,
      explanation: midquizText("return gibt 8 an den Aufruf zurück; answer speichert diesen Wert.", "return hands 8 back to the call; answer stores that value.")
    },
    {
      prompt: midquizText("Welcher Befehl würde unter diesem Code funktionieren?", "Which command would work below this code?"),
      code: "def make_blue():\n    intensity = 25\n    return (0, 0, intensity)\ncolour = make_blue()",
      answers: [midquizText("print(intensity)", "print(intensity)"), midquizText("print(colour)", "print(colour)"), midquizText("print(number)", "print(number)")],
      correct: 1,
      explanation: midquizText("colour enthält das Tupel (0, 0, 25). intensity gilt nur innerhalb der Funktion.", "colour contains (0, 0, 25). intensity is local to the function.")
    }
  ],
  "day3-loops": [
    {
      prompt: midquizText("Welcher Index ist bei acht Pixeln ungültig?", "Which index is invalid for eight pixels?"),
      code: "PIXEL_COUNT = 8\nfor index in range(PIXEL_COUNT):\n    print(index)",
      answers: [midquizText("0", "0"), midquizText("8", "8"), midquizText("7", "7")],
      correct: 1,
      explanation: midquizText("range(8) liefert 0 bis 7, nicht 8.", "range(8) produces 0 through 7, not 8.")
    },
    {
      prompt: midquizText("Was sendet die gespeicherten Farben an die LEDs?", "What sends the stored colours to the LEDs?"),
      code: "pixels[0] = (0, 20, 0)\npixels.fill((0, 0, 20))\npixels.write()",
      answers: [midquizText("pixels.fill(...)", "pixels.fill(...)"), midquizText("pixels.write()", "pixels.write()"), midquizText("Eine normale Liste", "An ordinary list")],
      correct: 1,
      explanation: midquizText("Zuweisung und fill ändern den Farbspeicher; write sendet ihn an die Hardware.", "Assignment and fill change stored colours; write sends them to the hardware.")
    },
    {
      prompt: midquizText("Was folgt unmittelbar auf 0 grün?", "What immediately follows 0 green?"),
      code: midquizText('for lap in range(2):\n    for colour in ["rot", "grün"]:\n        print(lap, colour)', 'for lap in range(2):\n    for colour in ["red", "green"]:\n        print(lap, colour)'),
      answers: [midquizText("0 rot", "0 red"), midquizText("1 rot", "1 red"), midquizText("1 grün", "1 green")],
      correct: 1,
      explanation: midquizText("Nach der inneren Schleife wird lap zu 1; die innere Schleife beginnt wieder mit rot.", "After the inner loop finishes, lap becomes 1; the inner loop starts again with red.")
    }
  ],
  "day4-sensing": [
    {
      prompt: midquizText("Warum None statt 0 bei fehlendem Echo?", "Why use None rather than 0 for a missing echo?"),
      code: "distance = None",
      answers: [midquizText("None bedeutet 0 cm.", "None means 0 cm."), midquizText("None bedeutet: kein brauchbarer Messwert.", "None means no usable measurement."), midquizText("None löst immer Alarm aus.", "None always triggers the alarm.")],
      correct: 1,
      explanation: midquizText("0 wäre eine Entfernung; None kennzeichnet fehlende Daten.", "0 would be a distance; None marks missing data.")
    },
    {
      prompt: midquizText("Welchen Wert erhält pause?", "Which value does pause receive?"),
      code: 'ZONE_CONFIG = {\n    "caution": {"pause_ms": 520}\n}\npause = ZONE_CONFIG["caution"]["pause_ms"]',
      answers: [midquizText("caution", "caution"), midquizText("520", "520"), midquizText("pause_ms", "pause_ms")],
      correct: 1,
      explanation: midquizText("Erst caution wählen, dann darin pause_ms lesen: 520.", "Select caution, then read pause_ms inside it: 520.")
    },
    {
      prompt: midquizText("Welcher Zustand gehört bei diesen Regeln zu 60 cm?", "Which state matches 60 cm under these rules?"),
      code: midquizText('distance = 60\n# > 60: safe\n# > 25 bis 60: caution\n# <= 25: stop', 'distance = 60\n# > 60: safe\n# > 25 to 60: caution\n# <= 25: stop'),
      answers: [midquizText("safe", "safe"), midquizText("caution", "caution"), midquizText("stop", "stop")],
      correct: 1,
      explanation: midquizText("Genau 60 ist nicht größer als 60, aber größer als 25: caution.", "Exactly 60 is not above 60, but is above 25: caution.")
    }
  ]
};

function startWorkshopMidquizzes(deck) {
  const quizzes = [];
  function guardNavigation() {
    const blocked = quizzes.find(quiz => !quiz.isCompleted() && deck.getIndices().h > deck.getIndices(quiz.slide).h);
    if (blocked) {
      deck.slide(deck.getIndices(blocked.slide).h);
      blocked.slide.querySelector("legend, h3").focus();
    }
  }
  document.querySelectorAll("[data-midquiz]").forEach(slide => {
    const key = slide.dataset.midquiz || slide.id;
    const questions = workshopMidquizSets[key];
    if (!questions) throw new Error(`Unknown workshop midquiz: ${key}`);
    quizzes.push({ slide, isCompleted: startWorkshopMidquiz(deck, slide, key, questions) });
  });
  deck.on("slidechanged", guardNavigation);
  guardNavigation();
}

function startWorkshopMidquiz(deck, slide, key, questions) {
  const main = slide.querySelector(".midquiz-content");
  const language = document.documentElement.lang === "de" ? "de" : "en";
  const text = (de, en) => midquizText(de, en)[language];
  const cookieName = key === "midquiz" ? "pico-day2-midquiz-v1" : `pico-${key}-v1`;
  const resultsCookieName = `${cookieName}-answers`;
  const cookiePath = new URL("../../", location.href).pathname;
  const answers = new Map();
  let questionIndex = 0;
  let completed = readCookie(cookieName) === "done";

  function readCookie(name) {
    try {
      const prefix = `${name}=`;
      const cookie = document.cookie.split(";").map(value => value.trim())
        .find(value => value.startsWith(prefix));
      return cookie ? cookie.slice(prefix.length) : null;
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== "SecurityError") throw error;
      console.warn("Workshop quiz cookie cannot be read.", error);
      return null;
    }
  }

  function saveCookie(name, value) {
    try {
      document.cookie = `${name}=${value}; Path=${cookiePath}; Max-Age=2592000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
      return readCookie(name) === value;
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== "SecurityError") throw error;
      console.warn("Workshop quiz cookie cannot be saved.", error);
      return false;
    }
  }

  function readSavedAnswers() {
    const stored = readCookie(resultsCookieName);
    if (stored === null) return null;
    const indices = stored.split(",").map(Number);
    if (!/^\d+(,\d+)*$/.test(stored) || indices.length !== questions.length
      || indices.some((answer, index) => !Number.isInteger(answer)
        || answer < 0 || answer >= questions[index].answers.length)) {
      console.warn("Workshop quiz results are invalid or no longer match the questions.");
      return null;
    }
    return indices;
  }

  function showResult({ completionSaved, resultsSaved }, focus = false) {
    const hasAnswers = answers.size === questions.length;
    const heading = checkpointElement("h3", "", text("Alle Fragen beantwortet", "All questions answered"));
    heading.tabIndex = -1;
    let status;
    if (!completionSaved) {
      status = text("Der Browser konnte das Cookie nicht speichern. Ihr könnt jetzt weitergehen; beim erneuten Öffnen müsst ihr den Test wiederholen.", "The browser could not save the cookie. You can continue now; reopening the deck will require the quiz again.");
    } else if (!hasAnswers) {
      status = text("Ihr habt diesen Test bereits abgeschlossen und könnt weitergehen. Zu diesem Abschluss sind keine Antworten gespeichert. Wiederholt den Test, um ein Ergebnis zu speichern.", "You have already completed this quiz and can continue. No answers were saved for this completion. Retake the quiz to save a result.");
    } else if (!resultsSaved) {
      status = text("Der Abschluss ist gespeichert, aber der Browser konnte das Ergebnis nicht speichern. Ihr könnt weitergehen; beim erneuten Öffnen ist dieses Ergebnis nicht verfügbar.", "Completion is saved, but the browser could not save the result. You can continue; this result will not be available after reopening the deck.");
    } else {
      status = text("Abschluss und Ergebnis sind für 30 Tage in diesem Browser gespeichert. Ihr müsst den Test nicht erneut beantworten und könnt weitergehen oder ihn freiwillig wiederholen.", "Completion and results are saved in this browser for 30 days. You do not need to answer again; you can continue or choose to retake the quiz.");
    }
    const message = checkpointElement("p", "", status);
    const result = checkpointElement("div", "midquiz-result");
    if (hasAnswers) {
      let correct = 0;
      questions.forEach((question, index) => {
        const right = answers.get(index) === question.correct;
        if (right) correct += 1;
        result.append(checkpointElement("p", "", `${index + 1}. ${right ? "✓" : "↻"} ${question.explanation[language]}`));
      });
      result.prepend(checkpointElement("p", "", text(
        `${correct} von ${questions.length} richtig. Besprecht das Feedback zu zweit.`,
        `${correct} of ${questions.length} correct. Discuss the feedback with your partner.`
      )));
    }
    const next = checkpointElement("button", "checkpoint-button", key === "midquiz"
      ? text("Weiter zu Zufall und Zeitmessung", "Continue to randomness and timing")
      : text("Weiter zur nächsten Folie", "Continue to the next slide"));
    next.type = "button";
    next.addEventListener("click", () => deck.slide(deck.getIndices(slide).h + 1));
    const retry = checkpointElement("button", "checkpoint-button", text("Test wiederholen", "Retake quiz"));
    retry.type = "button";
    retry.addEventListener("click", () => {
      answers.clear();
      questionIndex = 0;
      showQuestion(true);
    });
    const actions = checkpointElement("div", "midquiz-actions");
    actions.append(retry, next);
    main.replaceChildren(heading, message, result, actions);
    deck.layout();
    if (focus) heading.focus();
  }

  function showQuestion(focus = false) {
    const question = questions[questionIndex];
    const form = checkpointElement("form", "midquiz-form");
    const progress = checkpointElement("p", "tiny", text(
      `Frage ${questionIndex + 1} von ${questions.length} · Alle beantworten, dann abgeben`,
      `Question ${questionIndex + 1} of ${questions.length} · Answer all, then submit`
    ));
    const fieldset = checkpointElement("fieldset", "");
    const legend = checkpointElement("legend", "", question.prompt[language]);
    legend.tabIndex = -1;
    const pre = checkpointElement("pre", "");
    pre.append(checkpointElement("code", "", typeof question.code === "string" ? question.code : question.code[language]));
    const choices = checkpointElement("div", "midquiz-answers");
    checkpointShuffle(question.answers.map((label, index) => ({ label, index }))).forEach(({ label, index }) => {
      const option = checkpointElement("label", "checkpoint-answer");
      const radio = checkpointElement("input", "");
      radio.type = "radio";
      radio.name = "midquiz-answer";
      radio.value = String(index);
      radio.checked = answers.get(questionIndex) === index;
      radio.addEventListener("change", () => answers.set(questionIndex, index));
      option.append(radio, checkpointElement("span", "", label[language]));
      choices.append(option);
    });
    const columns = checkpointElement("div", "grid-2");
    columns.append(pre, choices);
    fieldset.append(legend, columns);
    const feedback = checkpointElement("p", "checkpoint-feedback");
    feedback.setAttribute("role", "alert");
    const actions = checkpointElement("div", "midquiz-actions");
    if (questionIndex > 0) {
      const previous = checkpointElement("button", "checkpoint-button", text("Zurück", "Back"));
      previous.type = "button";
      previous.addEventListener("click", () => { questionIndex -= 1; showQuestion(true); });
      actions.append(previous);
    }
    const submit = checkpointElement("button", "checkpoint-button", questionIndex === questions.length - 1
      ? text("Alle Antworten abgeben", "Submit all answers") : text("Nächste Frage", "Next question"));
    submit.type = "submit";
    actions.append(submit);
    form.append(progress, fieldset, feedback, actions);
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!answers.has(questionIndex)) {
        feedback.textContent = text("Wählt zuerst eine Antwort.", "Choose an answer first.");
        choices.querySelector("input").focus();
        return;
      }
      if (questionIndex < questions.length - 1) {
        questionIndex += 1;
        showQuestion(true);
        return;
      }
      if (answers.size !== questions.length) {
        throw new Error("Every mid-lesson quiz question must have an answer.");
      }
      completed = true;
      const resultsSaved = saveCookie(resultsCookieName, questions.map((_, index) => answers.get(index)).join(","));
      const completionSaved = saveCookie(cookieName, "done");
      if (!resultsSaved) console.warn("Workshop quiz results are only remembered for this page.");
      if (!completionSaved) console.warn("Workshop quiz completion is only remembered for this page.");
      showResult({ completionSaved, resultsSaved }, true);
    });
    main.replaceChildren(form);
    deck.layout();
    if (focus) legend.focus();
  }

  if (completed) {
    const stored = readSavedAnswers();
    if (stored) stored.forEach((answer, index) => answers.set(index, answer));
    showResult({ completionSaved: true, resultsSaved: stored !== null });
  } else showQuestion();
  return () => completed;
}
