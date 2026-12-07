const questions = [
      {
        prompt: "Which line completes the proof?",
        given: ["1.  P → Q", "2.  P"],
        conclusion: "Q",
        choices: [
          ["3.  Q     1, 2   MP"],
          ["3.  Q     1, 2   MT"],
          ["3.  ¬Q    1, 2   MT"],
          ["3.  P → Q 1, 2   HS"]
        ],
        answer: 0,
        explanation: "Modus Ponens: P → Q and P let you conclude Q."
      },
      {
        prompt: "Choose the valid derivation.",
        given: ["1.  A ∨ B", "2.  ¬A", "3.  B → C", "4.  C → D"],
        conclusion: "D",
        conclusionLabel: "REQUIRED CONCLUSION",
        choices: [
          ["5.  A     1, 2   DS", "6.  C     3, 5   MP", "7.  D     4, 6   MP"],
          ["5.  B     1, 2   DS", "6.  C     3, 5   MP", "7.  D     4, 6   MP"],
          ["5.  B     1, 2   MP", "6.  C     3, 5   MP", "7.  D     4, 6   MP"],
          ["5.  ¬B    1, 2   DS", "6.  ¬C    3, 5   MT", "7.  D     4, 6   MP"]
        ],
        answer: 1,
        explanation: "Disjunctive Syllogism gives B from A ∨ B and ¬A; then use Modus Ponens twice."
      },
      {
        prompt: "Find the proof with a valid chain.",
        given: ["1.  X → Y", "2.  Y → Z", "3.  Z → W", "4.  ¬W"],
        conclusion: "¬X",
        choices: [
          ["5.  X → Z  1, 2   HS", "6.  X → W  5, 3   HS", "7.  ¬X     6, 4   MT"],
          ["5.  X → Z  1, 2   HS", "6.  X → W  5, 3   HS", "7.  X      6, 4   MP"],
          ["5.  Y → W  2, 3   HS", "6.  ¬Y     5, 4   MT", "7.  X      1, 6   MP"],
          ["5.  X → W  1, 3   HS", "6.  ¬W     5, 4   MT", "7.  ¬X     6, 4   MT"]
        ],
        answer: 0,
        explanation: "Chain the conditionals with Hypothetical Syllogism, then use Modus Tollens with ¬W."
      },
      {
        prompt: "Which transformation is correct?",
        given: ["1.  ¬(P ∧ Q)"],
        conclusion: "¬P ∨ ¬Q",
        conclusionLabel: "REQUIRED RESULT",
        choices: [
          ["2.  ¬P ∧ ¬Q     1   DM"],
          ["2.  ¬P ∨ ¬Q     1   DM"],
          ["2.  P ∨ Q       1   DN"],
          ["2.  ¬P ∨ Q      1   Impl"]
        ],
        answer: 1,
        explanation: "De Morgan’s law changes the conjunction to a disjunction and negates both terms."
      },
      {
        prompt: "Choose the correct transformation sequence.",
        given: ["1.  P ∨ (Q ∨ R)"],
        conclusion: "(Q ∨ P) ∨ R",
        conclusionLabel: "REQUIRED RESULT",
        choices: [
          ["2.  (P ∨ Q) ∨ R  1   Assoc", "3.  (Q ∨ P) ∨ R  2   Comm"],
          ["2.  (P ∨ Q) ∨ R  1   Comm", "3.  (Q ∨ P) ∨ R  2   Assoc"],
          ["2.  P ∨ (R ∨ Q)  1   Assoc", "3.  (Q ∨ P) ∨ R  2   Comm"],
          ["2.  (P ∧ Q) ∨ R  1   Dist", "3.  (Q ∨ P) ∨ R  2   Comm"]
        ],
        answer: 0,
        explanation: "First regroup with Association, then swap P and Q with Commutation."
      },
      {
        prompt: "Which transformation is correct?",
        given: ["1.  P ∧ (Q ∨ R)"],
        conclusion: "(P ∧ Q) ∨ (P ∧ R)",
        conclusionLabel: "REQUIRED RESULT",
        choices: [
          ["2.  (P ∧ Q) ∧ (P ∧ R)  1   Assoc"],
          ["2.  (P ∨ Q) ∧ (P ∨ R)  1   Dist"],
          ["2.  (P ∧ Q) ∨ (P ∧ R)  1   Dist"],
          ["2.  (P ∧ R) ∨ (P ∧ Q)  1   Assoc"]
        ],
        answer: 2,
        explanation: "The Distributive Law expands P ∧ (Q ∨ R) into (P ∧ Q) ∨ (P ∧ R)."
      },
      {
        prompt: "Choose the correct transformation sequence.",
        given: ["1.  ¬¬(M ∨ M)"],
        conclusion: "M",
        conclusionLabel: "REQUIRED RESULT",
        choices: [
          ["2.  M ∨ M  1   DN", "3.  M      2   Tau"],
          ["2.  ¬(M ∨ M)  1   DN", "3.  M        2   Tau"],
          ["2.  M ∧ M  1   DN", "3.  M      2   Tau"],
          ["2.  M ∨ M  1   DM", "3.  M      2   Comm"]
        ],
        answer: 0,
        explanation: "Double Negation removes ¬¬, then the Tautology rule reduces M ∨ M to M."
      },
      {
        prompt: "Which derivation correctly proves ¬B?",
        given: ["1.  A → ¬(B ∧ C)", "2.  A ∧ C"],
        conclusion: "¬B",
        conclusionLabel: "REQUIRED RESULT",
        choices: [
          ["3.  A            2   Simp", "4.  ¬(B ∧ C)  1, 3 MP", "5.  ¬B ∨ ¬C   4   DM", "6.  C            2   Simp", "7.  ¬¬C          6   DN", "8.  ¬B         5, 7 DS"],
          ["3.  A            2   Simp", "4.  ¬(B ∧ C)  1, 3 MP", "5.  ¬B ∧ ¬C   4   DM", "6.  ¬B           5   Simp"],
          ["3.  C            2   Simp", "4.  ¬(B ∧ C)  1, 3 MP", "5.  ¬B ∨ ¬C   4   DM", "6.  ¬B         5, 3 MP"],
          ["3.  A            2   Simp", "4.  ¬(B ∧ C)  1, 3 MP", "5.  B ∨ C       4   DN", "6.  ¬B         5, 2"]
        ],
        answer: 0,
        explanation: "Use A to derive ¬(B ∧ C), apply De Morgan’s Law, then eliminate ¬C using C from the second premise."
      },
      {
        prompt: "Which derivation correctly proves P ∨ Q?",
        given: ["1.  P ∨ (Q ∨ R)", "2.  ¬R"],
        conclusion: "P ∨ Q",
        conclusionLabel: "REQUIRED RESULT",
        choices: [
          ["3.  (P ∨ Q) ∨ R  1   Assoc", "4.  R ∨ (P ∨ Q)  3   Comm", "5.  P ∨ Q        4, 2 DS"],
          ["3.  P ∨ (R ∨ Q)  1   Comm", "4.  (P ∨ R) ∨ Q  3   Assoc", "5.  P ∨ Q        4, 2 DS"],
          ["3.  (P ∨ Q) ∧ R  1   Dist", "4.  P ∨ Q        3   Simp"],
          ["3.  (P ∨ Q) ∨ R  1   Assoc", "4.  R ∨ (P ∨ Q)  3   Comm", "5.  P ∧ Q        4, 2 DS"]
        ],
        answer: 0,
        explanation: "Regroup and commute the disjunction so ¬R can eliminate R by Disjunctive Syllogism."
      },
      {
        prompt: "Which derivation correctly proves E?",
        given: ["1.  (A ∧ B) ∨ (A ∧ C)", "2.  (A ∨ D) → E"],
        conclusion: "E",
        conclusionLabel: "REQUIRED RESULT",
        choices: [
          ["3.  A ∧ (B ∨ C)  1   Dist", "4.  A              3   Simp", "5.  A ∨ D          4   Add", "6.  E            2, 5 MP"],
          ["3.  (A ∨ B) ∧ (A ∨ C)  1   Dist", "4.  A ∨ D               3   Add", "5.  E                 2, 4 MP"],
          ["3.  A ∧ (B ∨ C)  1   Dist", "4.  B ∨ C          3   Simp", "5.  A ∨ D          4   Add", "6.  E            2, 5 MP"],
          ["3.  A ∨ (B ∧ C)  1   Dist", "4.  A              3   Simp", "5.  A ∨ D          4   Add", "6.  E            2, 5 MP"]
        ],
        answer: 0,
        explanation: "Distribute to get A ∧ (B ∨ C), simplify to A, add D, then apply Modus Ponens."
      }
    ];

    const letters = ["A", "B", "C", "D"];
    const HISTORY_STORAGE_KEY = "logicloop-assessment-history";
    let gameQuestions = [];
    const state = {
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correct: 0,
      answered: 0,
      results: [],
      selectedAnswers: [],
      locked: false,
      started: false
    };

    function shuffle(items) {
      const shuffled = [...items];
      for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
      }
      return shuffled;
    }

    function createGameQuestions() {
      const shuffledQuestions = shuffle(questions);
      let previousAnswerPosition = -1;

      return shuffledQuestions.map((question) => {
        const correctChoice = question.choices[question.answer];
        const incorrectChoices = shuffle(
          question.choices.filter((_, index) => index !== question.answer)
        );
        const answerPositions = [0, 1, 2, 3].filter(
          (position) => position !== previousAnswerPosition
        );
        const answerPosition =
          answerPositions[Math.floor(Math.random() * answerPositions.length)];
        let incorrectIndex = 0;
        const choices = [0, 1, 2, 3].map((position) =>
          position === answerPosition ? correctChoice : incorrectChoices[incorrectIndex++]
        );

        previousAnswerPosition = answerPosition;
        return { ...question, choices, answer: answerPosition };
      });
    }

    function initAmbientBackground() {
      const canvas = document.getElementById("ambient-canvas");
      const context = canvas.getContext("2d");
      if (!context) {
        console.error("The interactive background could not initialize a 2D canvas context.");
        return () => {};
      }

      const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
      const pointer = { x: 0, y: 0, active: false };
      let particles = [];
      let width = 0;
      let height = 0;
      let frameId = null;
      let lastFrameTime = 0;

      function render(advanceParticles) {
        context.clearRect(0, 0, width, height);
        const styles = getComputedStyle(document.documentElement);
        const accent = styles.getPropertyValue("--lime").trim();

        if (pointer.active) {
          const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 190);
          glow.addColorStop(0, accent);
          glow.addColorStop(1, "transparent");
          context.globalAlpha = .1;
          context.fillStyle = glow;
          context.fillRect(pointer.x - 190, pointer.y - 190, 380, 380);
        }

        for (let first = 0; first < particles.length; first += 1) {
          const particle = particles[first];
          if (advanceParticles) {
            particle.x += particle.vx;
            particle.y += particle.vy;
            if (particle.x < -10) particle.x = width + 10;
            if (particle.x > width + 10) particle.x = -10;
            if (particle.y < -10) particle.y = height + 10;
            if (particle.y > height + 10) particle.y = -10;
          }

          for (let second = first + 1; second < particles.length; second += 1) {
            const neighbor = particles[second];
            const distance = Math.hypot(particle.x - neighbor.x, particle.y - neighbor.y);
            if (distance < 150) {
              context.beginPath();
              context.moveTo(particle.x, particle.y);
              context.lineTo(neighbor.x, neighbor.y);
              context.globalAlpha = (1 - distance / 150) * .16;
              context.strokeStyle = accent;
              context.lineWidth = 1;
              context.stroke();
            }
          }

          if (pointer.active) {
            const distance = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
            if (distance < 190) {
              context.beginPath();
              context.moveTo(particle.x, particle.y);
              context.lineTo(pointer.x, pointer.y);
              context.globalAlpha = (1 - distance / 190) * .24;
              context.strokeStyle = accent;
              context.lineWidth = 1;
              context.stroke();
            }
          }

          context.beginPath();
          context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          context.globalAlpha = .38;
          context.fillStyle = accent;
          context.fill();
        }
        context.globalAlpha = 1;
      }

      function animate(timestamp) {
        frameId = window.requestAnimationFrame(animate);
        if (timestamp - lastFrameTime < 1000 / 30) return;
        lastFrameTime = timestamp;
        render(true);
      }

      function resumeAnimation() {
        if (frameId !== null) window.cancelAnimationFrame(frameId);
        frameId = null;
        render(false);
        if (!document.hidden && !motionPreference.matches) {
          frameId = window.requestAnimationFrame(animate);
        }
      }

      function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const particleCount = Math.min(42, Math.max(14, Math.floor((width * height) / 35000)));
        particles = Array.from({ length: particleCount }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - .5) * .28,
          vy: (Math.random() - .5) * .28,
          radius: Math.random() * 1.2 + .8
        }));
        resumeAnimation();
      }

      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("pointermove", (event) => {
        if (motionPreference.matches) return;
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      }, { passive: true });
      window.addEventListener("pointerleave", () => {
        pointer.active = false;
      });
      window.addEventListener("blur", () => {
        pointer.active = false;
      });
      document.addEventListener("visibilitychange", resumeAnimation);
      motionPreference.addEventListener("change", resumeAnimation);
      resize();
      return () => render(false);
    }

    const refreshAmbientBackground = initAmbientBackground();

    const screens = {
      briefing: document.getElementById("briefing-screen"),
      rules: document.getElementById("rules-screen"),
      arena: document.getElementById("arena-screen"),
      results: document.getElementById("results-screen"),
      history: document.getElementById("history-screen")
    };

    const themeToggle = document.getElementById("theme-toggle");
    function setTheme(theme) {
      const isLight = theme === "light";
      document.documentElement.dataset.theme = isLight ? "light" : "dark";
      document.getElementById("theme-icon").textContent = isLight ? "☾" : "☼";
      document.getElementById("theme-label").textContent = isLight ? "Dark mode" : "Light mode";
      themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} mode`);
      document.querySelector('meta[name="theme-color"]').content = isLight ? "#f3f5f8" : "#0c1524";
      refreshAmbientBackground();
    }

    themeToggle.addEventListener("click", () => {
      setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });

    function isValidAttempt(attempt) {
      return attempt &&
        typeof attempt.id === "string" &&
        typeof attempt.completedAt === "string" &&
        Number.isFinite(Date.parse(attempt.completedAt)) &&
        Number.isFinite(attempt.score) &&
        Number.isInteger(attempt.correct) &&
        Number.isInteger(attempt.total) &&
        Number.isInteger(attempt.accuracy) &&
        Number.isInteger(attempt.bestStreak) &&
        Array.isArray(attempt.questions) &&
        attempt.questions.length === attempt.total &&
        attempt.questions.every((question) =>
          question &&
          typeof question.prompt === "string" &&
          Array.isArray(question.given) &&
          question.given.every((line) => typeof line === "string") &&
          typeof question.conclusion === "string" &&
          Array.isArray(question.choices) &&
          question.choices.length === letters.length &&
          question.choices.every((choice) =>
            Array.isArray(choice) && choice.every((line) => typeof line === "string")
          ) &&
          Number.isInteger(question.correctAnswer) &&
          question.correctAnswer >= 0 &&
          question.correctAnswer < question.choices.length &&
          Number.isInteger(question.selectedAnswer) &&
          question.selectedAnswer >= 0 &&
          question.selectedAnswer < question.choices.length &&
          typeof question.explanation === "string" &&
          typeof question.wasCorrect === "boolean"
        );
    }

    function readAttemptHistory() {
      try {
        const saved = window.localStorage.getItem(HISTORY_STORAGE_KEY);
        if (saved === null) return { attempts: [], error: null };
        const attempts = JSON.parse(saved);
        if (!Array.isArray(attempts) || !attempts.every(isValidAttempt)) {
          throw new TypeError("Saved assessment history has an unexpected format.");
        }
        return { attempts, error: null };
      } catch (error) {
        console.error("Could not read the saved assessment history.", error);
        return { attempts: [], error: "Saved history could not be read from this browser." };
      }
    }

    function saveCompletedAttempt() {
      const history = readAttemptHistory();
      if (history.error) return false;

      const attempt = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        completedAt: new Date().toISOString(),
        score: state.score,
        correct: state.correct,
        total: gameQuestions.length,
        accuracy: Math.round((state.correct / gameQuestions.length) * 100),
        bestStreak: state.bestStreak,
        questions: gameQuestions.map((question, index) => ({
          prompt: question.prompt,
          given: question.given,
          conclusion: question.conclusion,
          conclusionLabel: question.conclusionLabel || "REQUIRED CONCLUSION",
          choices: question.choices,
          correctAnswer: question.answer,
          selectedAnswer: state.selectedAnswers[index],
          explanation: question.explanation,
          wasCorrect: state.results[index] === true
        }))
      };

      try {
        history.attempts.unshift(attempt);
        window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.attempts));
        return true;
      } catch (error) {
        console.error("Could not save the completed assessment.", error);
        return false;
      }
    }

    function renderHistory() {
      const history = readAttemptHistory();
      const list = document.getElementById("history-list");
      const empty = document.getElementById("history-empty");
      const message = document.getElementById("history-message");
      const review = document.getElementById("attempt-review");
      list.replaceChildren();
      review.hidden = true;
      list.hidden = history.attempts.length === 0;
      empty.hidden = history.attempts.length > 0 || Boolean(history.error);
      message.textContent = history.error ||
        (history.attempts.length
          ? "Select an attempt to see each response, the correct answer, and its reasoning."
          : "Completed assessments are saved locally in this browser.");
      message.classList.toggle("is-error", Boolean(history.error));

      document.getElementById("history-attempt-count").textContent = String(history.attempts.length);
      if (history.attempts.length) {
        const average = Math.round(
          history.attempts.reduce((sum, attempt) => sum + attempt.accuracy, 0) /
          history.attempts.length
        );
        const bestScore = Math.max(...history.attempts.map((attempt) => attempt.score));
        document.getElementById("history-average-accuracy").textContent = `${average}%`;
        document.getElementById("history-best-score").textContent = String(bestScore);
      } else {
        document.getElementById("history-average-accuracy").textContent = "—";
        document.getElementById("history-best-score").textContent = "—";
      }

      history.attempts.forEach((attempt, index) => {
        const item = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "history-entry";
        button.setAttribute(
          "aria-label",
          `Review attempt ${index + 1}: ${attempt.correct} of ${attempt.total} correct, ${attempt.accuracy}% accuracy`
        );
        const header = document.createElement("span");
        header.className = "history-entry-header";
        addText(header, "strong", "", `Attempt ${history.attempts.length - index}`);
        addText(
          header,
          "time",
          "",
          new Date(attempt.completedAt).toLocaleString(undefined, {
            dateStyle: "medium",
            timeStyle: "short"
          })
        );
        button.appendChild(header);

        const metrics = document.createElement("span");
        metrics.className = "history-entry-metrics";
        addText(metrics, "span", "", `${attempt.correct}/${attempt.total} correct`);
        addText(metrics, "span", "", `${attempt.accuracy}% accuracy`);
        addText(metrics, "span", "", `${attempt.score} points`);
        button.appendChild(metrics);
        addText(button, "span", "history-entry-action", "Review answers →");
        button.addEventListener("click", () => showAttemptReview(attempt.id));
        item.appendChild(button);
        list.appendChild(item);
      });
    }

    function addReviewAnswer(parent, title, choiceIndex, lines, className) {
      const answer = addText(parent, "section", `review-answer ${className}`, "");
      addText(answer, "span", "review-answer-label", title);
      if (choiceIndex === null) {
        addText(answer, "p", "review-no-answer", "No response recorded");
        return;
      }
      const response = document.createElement("div");
      response.className = "review-choice";
      addText(response, "span", "review-choice-letter", letters[choiceIndex]);
      const choiceLines = document.createElement("span");
      choiceLines.className = "review-choice-lines";
      lines.forEach((line) => addText(choiceLines, "span", "", line));
      response.appendChild(choiceLines);
      answer.appendChild(response);
    }

    function showAttemptReview(attemptId) {
      const history = readAttemptHistory();
      const attempt = history.attempts.find((entry) => entry.id === attemptId);
      if (!attempt) {
        const message = document.getElementById("history-message");
        message.textContent = history.error || "That saved attempt could not be found.";
        message.classList.add("is-error");
        return;
      }

      document.getElementById("history-list").hidden = true;
      document.getElementById("history-empty").hidden = true;
      document.getElementById("history-message").textContent = "";
      const review = document.getElementById("attempt-review");
      review.hidden = false;
      document.getElementById("attempt-review-title").textContent =
        `Attempt review · ${attempt.correct}/${attempt.total} correct`;
      document.getElementById("attempt-review-meta").textContent =
        `${new Date(attempt.completedAt).toLocaleString()} · ${attempt.accuracy}% accuracy · ${attempt.score} points`;

      const questions = document.getElementById("review-questions");
      questions.replaceChildren();
      attempt.questions.forEach((question, index) => {
        const article = addText(
          questions,
          "article",
          `review-question ${question.wasCorrect ? "is-correct" : "is-incorrect"}`,
          ""
        );
        const header = document.createElement("div");
        header.className = "review-question-header";
        addText(header, "span", "review-question-number", `QUESTION ${String(index + 1).padStart(2, "0")}`);
        addText(
          header,
          "span",
          `review-status ${question.wasCorrect ? "is-correct" : "is-incorrect"}`,
          question.wasCorrect ? "Correct" : "Review this answer"
        );
        article.appendChild(header);
        addText(article, "h3", "review-prompt", question.prompt);

        const proof = addText(article, "div", "review-proof", "");
        const premises = addText(proof, "div", "review-premises", "");
        addText(premises, "span", "review-label", "PREMISES");
        const lines = document.createElement("div");
        lines.className = "review-proof-lines";
        question.given.forEach((line) => addText(lines, "span", "", line));
        premises.appendChild(lines);
        const conclusion = addText(proof, "div", "review-conclusion", "");
        addText(conclusion, "span", "review-label", question.conclusionLabel);
        addText(conclusion, "strong", "", question.conclusion);

        const answers = addText(article, "div", "review-answer-grid", "");
        addReviewAnswer(
          answers,
          "Your response",
          question.selectedAnswer,
          question.choices[question.selectedAnswer],
          question.wasCorrect ? "is-correct" : "is-incorrect"
        );
        addReviewAnswer(
          answers,
          "Correct answer",
          question.correctAnswer,
          question.choices[question.correctAnswer],
          "is-correct"
        );

        const explanation = addText(article, "div", "review-explanation", "");
        addText(explanation, "strong", "", "Reasoning");
        addText(explanation, "p", "", question.explanation);
      });
      review.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function showScreen(name) {
      Object.entries(screens).forEach(([key, screen]) => {
        screen.classList.toggle("active", key === name);
      });
      document.querySelectorAll(".nav-button").forEach((button) => {
        const navScreen = button.dataset.screen === "arena" ? "arena" : button.dataset.screen;
        button.classList.toggle("active", navScreen === name);
      });
      if (name === "arena" && !state.started) startGame();
      if (name === "history") renderHistory();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function resetGame() {
      gameQuestions = createGameQuestions();
      state.index = 0;
      state.score = 0;
      state.streak = 0;
      state.bestStreak = 0;
      state.correct = 0;
      state.answered = 0;
      state.results = [];
      state.selectedAnswers = [];
      state.locked = false;
      state.started = true;
    }

    function startGame() {
      resetGame();
      showScreen("arena");
      renderQuestion();
    }

    function addText(parent, tag, className, value) {
      const element = document.createElement(tag);
      if (className) element.className = className;
      element.textContent = value;
      parent.appendChild(element);
      return element;
    }

    function renderQuestion() {
      const question = gameQuestions[state.index];
      document.getElementById("challenge-label").textContent = `QUESTION ${String(state.index + 1).padStart(2, "0")}`;
      document.getElementById("question-count").textContent = `${state.index + 1} / ${gameQuestions.length}`;
      const progress = document.getElementById("progress-fill");
      progress.style.width = `${((state.index + 1) / gameQuestions.length) * 100}%`;
      const progressBar = document.querySelector('[role="progressbar"]');
      progressBar.setAttribute("aria-valuenow", String(state.index + 1));
      document.getElementById("question-title").textContent = question.prompt;
      document.getElementById("conclusion").textContent = question.conclusion;
      document.getElementById("conclusion-label").textContent = question.conclusionLabel || "REQUIRED CONCLUSION";
      document.getElementById("streak-value").textContent = `×${state.streak}`;
      document.getElementById("xp-value").textContent = String(state.score);
      document.getElementById("feedback").hidden = true;
      document.getElementById("feedback").classList.remove("is-correct");

      const given = document.getElementById("given-lines");
      given.replaceChildren();
      question.given.forEach((line) => addText(given, "div", "given-line", line));

      const choices = document.getElementById("choices");
      choices.replaceChildren();
      question.choices.forEach((lines, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice";
        button.setAttribute("aria-label", `Choice ${letters[index]}: ${lines.join(". ")}`);
        button.addEventListener("click", () => selectAnswer(index));
        addText(button, "span", "choice-letter", letters[index]);
        const copy = document.createElement("span");
        copy.className = "choice-lines";
        lines.forEach((line) => addText(copy, "span", "", line));
        button.appendChild(copy);
        addText(button, "span", "choice-key", String(index + 1));
        const mark = addText(button, "span", "choice-mark", "");
        mark.setAttribute("aria-hidden", "true");
        choices.appendChild(button);
      });

      renderRunMap();
    }

    function renderRunMap() {
      const list = document.getElementById("run-list");
      list.replaceChildren();
      gameQuestions.forEach((question, index) => {
        const item = document.createElement("li");
        const status = state.results[index];
        item.className = "run-item";
        if (index === state.index) item.classList.add("active");
        if (status === true) item.classList.add("correct");
        if (status === false) item.classList.add("incorrect");
        addText(item, "span", "run-dot", status === true ? "✓" : status === false ? "×" : String(index + 1));
        addText(item, "span", "", `Q${String(index + 1).padStart(2, "0")}`);
        addText(item, "span", "active-word", "ACTIVE");
        list.appendChild(item);
      });
    }

    function selectAnswer(selected) {
      if (state.locked) return;
      state.locked = true;
      const question = gameQuestions[state.index];
      const isCorrect = selected === question.answer;
      const choiceButtons = [...document.querySelectorAll(".choice")];
      choiceButtons.forEach((button, index) => {
        button.disabled = true;
        if (index === question.answer) {
          button.classList.add("correct");
          button.querySelector(".choice-mark").textContent = "✓";
        } else if (index === selected) {
          button.classList.add("incorrect");
          button.querySelector(".choice-mark").textContent = "×";
        } else {
          button.classList.add("dimmed");
        }
      });

      state.answered += 1;
      state.results[state.index] = isCorrect;
      state.selectedAnswers[state.index] = selected;
      if (isCorrect) {
        state.correct += 1;
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        state.score += 150 + Math.min((state.streak - 1) * 25, 100);
      } else {
        state.streak = 0;
      }

      document.getElementById("streak-value").textContent = `×${state.streak}`;
      document.getElementById("xp-value").textContent = String(state.score);
      renderRunMap();

      const feedback = document.getElementById("feedback");
      feedback.hidden = false;
      feedback.classList.toggle("is-correct", isCorrect);
      document.getElementById("feedback-icon").textContent = isCorrect ? "✓" : "!";
      document.getElementById("feedback-title").textContent = isCorrect ? "Correct" : "Not quite";
      document.getElementById("feedback-detail").textContent = question.explanation;
      const next = document.getElementById("next-button");
      const isOver = state.index === gameQuestions.length - 1;
      next.innerHTML = isOver ? 'See results <span aria-hidden="true">→</span>' : 'Next question <span aria-hidden="true">→</span>';
      next.focus();
    }

    function advance() {
      if (!state.locked) return;
      if (state.index === gameQuestions.length - 1) {
        showResults();
        return;
      }
      state.index += 1;
      state.locked = false;
      renderQuestion();
      document.getElementById("question-title").focus?.();
    }

    function showResults() {
      state.started = false;
      const saved = saveCompletedAttempt();
      const saveStatus = document.getElementById("history-save-status");
      saveStatus.hidden = false;
      saveStatus.classList.toggle("is-error", !saved);
      saveStatus.textContent = saved
        ? "This completed attempt has been saved to your local assessment history."
        : "Assessment complete, but this attempt could not be saved in browser storage.";
      const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
      let verdict = "Keep Building Your Proof Skills";
      let message = "Review the explanations, then try another randomized assessment.";
      if (accuracy === 100) {
        verdict = "Excellent Work";
        message = "You demonstrated precise command of the rules of inference.";
      } else if (accuracy >= 70) {
        verdict = "Strong Progress";
        message = "Your reasoning is developing well. Review any missed derivations.";
      } else if (accuracy >= 40) {
        verdict = "A Good Foundation";
        message = "Revisit the rule reference and practice applying each rule step by step.";
      }
      document.getElementById("results-title").textContent = verdict;
      document.getElementById("result-subtitle").textContent = message;
      document.getElementById("final-xp").textContent = String(state.score);
      document.getElementById("accuracy-value").textContent = `${accuracy}%`;
      document.getElementById("best-streak-value").textContent = `×${state.bestStreak}`;
      document.getElementById("correct-value").textContent = `${state.correct}/${gameQuestions.length}`;

      const dots = document.getElementById("result-dots");
      dots.replaceChildren();
      gameQuestions.forEach((question, index) => {
        const status = state.results[index];
        const dot = addText(dots, "span", `result-dot${status === true ? " correct" : status === false ? " incorrect" : ""}`, String(index + 1));
        dot.title = status === true ? `Question ${index + 1}: correct` : status === false ? `Question ${index + 1}: incorrect` : `Question ${index + 1}: not reached`;
      });
      showScreen("results");
    }

    document.querySelectorAll("[data-screen]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.dataset.screen;
        if (target === "arena" && !state.started) startGame();
        else showScreen(target);
      });
    });
    document.querySelectorAll("[data-start-game]").forEach((button) => button.addEventListener("click", startGame));
    document.getElementById("brand-home").addEventListener("click", (event) => {
      event.preventDefault();
      showScreen("briefing");
    });
    document.getElementById("next-button").addEventListener("click", advance);
    document.getElementById("restart-button").addEventListener("click", startGame);
    document.getElementById("return-to-history").addEventListener("click", renderHistory);

    const helpOverlay = document.getElementById("help-overlay");
    function closeHelp() {
      helpOverlay.hidden = true;
      document.getElementById("help-button").focus();
    }
    document.getElementById("help-button").addEventListener("click", () => {
      helpOverlay.hidden = false;
      document.getElementById("close-help").focus();
    });
    document.getElementById("close-help").addEventListener("click", closeHelp);
    document.getElementById("help-done").addEventListener("click", closeHelp);
    helpOverlay.addEventListener("click", (event) => {
      if (event.target === helpOverlay) closeHelp();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !helpOverlay.hidden) {
        closeHelp();
        return;
      }
      if (!helpOverlay.hidden || !screens.arena.classList.contains("active")) return;
      if (["1", "2", "3", "4"].includes(event.key)) selectAnswer(Number(event.key) - 1);
      if (event.key === "Enter" && state.locked) advance();
    });
