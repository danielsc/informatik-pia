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

function startWorkshopMidquiz(deck) {
  const slide = document.querySelector("[data-midquiz]");
  const main = slide.querySelector(".midquiz-content");
  const language = document.documentElement.lang === "de" ? "de" : "en";
  const text = (de, en) => midquizText(de, en)[language];
  const cookieName = "pico-day2-midquiz-v1";
  const cookiePath = new URL("../../", location.href).pathname;
  const answers = new Map();
  let questionIndex = 0;
  let completed = readCompletion();

  function readCompletion() {
    try {
      return document.cookie.split(";").some(value => value.trim() === `${cookieName}=done`);
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== "SecurityError") throw error;
      console.warn("Workshop quiz cookie cannot be read.", error);
      return false;
    }
  }

  function saveCompletion() {
    try {
      document.cookie = `${cookieName}=done; Path=${cookiePath}; Max-Age=2592000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
      return readCompletion();
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== "SecurityError") throw error;
      console.warn("Workshop quiz cookie cannot be saved.", error);
      return false;
    }
  }

  function guardNavigation() {
    if (!completed && deck.getIndices().h > deck.getIndices(slide).h) {
      deck.slide(deck.getIndices(slide).h);
      main.querySelector("legend, h3").focus();
    }
  }

  function showResult(saved, showAnswers) {
    const heading = checkpointElement("h3", "", text("Alle Fragen beantwortet", "All questions answered"));
    heading.tabIndex = -1;
    const message = checkpointElement("p", "", saved
      ? text("Der Abschluss ist für 30 Tage in diesem Browser gespeichert. Ihr könnt weitergehen.", "Completion is saved in this browser for 30 days. You can continue.")
      : text("Der Browser konnte das Cookie nicht speichern. Ihr könnt jetzt weitergehen; beim erneuten Öffnen müsst ihr den Test wiederholen.", "The browser could not save the cookie. You can continue now; reopening the deck will require the quiz again."));
    const result = checkpointElement("div", "midquiz-result");
    if (showAnswers) {
      let correct = 0;
      workshopMidquizQuestions.forEach((question, index) => {
        const right = answers.get(index) === question.correct;
        if (right) correct += 1;
        result.append(checkpointElement("p", "", `${index + 1}. ${right ? "✓" : "↻"} ${question.explanation[language]}`));
      });
      result.prepend(checkpointElement("p", "", text(
        `${correct} von ${workshopMidquizQuestions.length} richtig. Besprecht das Feedback zu zweit.`,
        `${correct} of ${workshopMidquizQuestions.length} correct. Discuss the feedback with your partner.`
      )));
    }
    const next = checkpointElement("button", "checkpoint-button", text("Weiter zu Zufall und Zeitmessung", "Continue to randomness and timing"));
    next.type = "button";
    next.addEventListener("click", () => deck.slide(deck.getIndices(slide).h + 1));
    main.replaceChildren(heading, message, result, next);
    deck.layout();
    if (showAnswers) heading.focus();
  }

  function showQuestion(focus = false) {
    const question = workshopMidquizQuestions[questionIndex];
    const form = checkpointElement("form", "midquiz-form");
    const progress = checkpointElement("p", "tiny", text(
      `Frage ${questionIndex + 1} von ${workshopMidquizQuestions.length} · Alle beantworten, dann abgeben`,
      `Question ${questionIndex + 1} of ${workshopMidquizQuestions.length} · Answer all, then submit`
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
    const submit = checkpointElement("button", "checkpoint-button", questionIndex === workshopMidquizQuestions.length - 1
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
      if (questionIndex < workshopMidquizQuestions.length - 1) {
        questionIndex += 1;
        showQuestion(true);
        return;
      }
      if (answers.size !== workshopMidquizQuestions.length) {
        throw new Error("Every mid-lesson quiz question must have an answer.");
      }
      completed = true;
      const saved = saveCompletion();
      if (!saved) console.warn("Workshop quiz completion is only remembered for this page.");
      showResult(saved, true);
    });
    main.replaceChildren(form);
    deck.layout();
    if (focus) legend.focus();
  }

  if (completed) showResult(true, false);
  else showQuestion();
  deck.on("ready", guardNavigation);
  deck.on("slidechanged", guardNavigation);
  guardNavigation();
}
