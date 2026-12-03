"use strict";

const QUESTION_DURATION_SEC = 15;
const BASE_POINTS = 100;
const TIME_BONUS_PER_SEC = 5;
const STREAK_BONUS_STEP = 15;
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 24;

const MODES = {
  EN_ES: {
    id: "EN_ES",
    badge: "EN → ES",
    hint: "Elige el significado más preciso en español",
  },
  ES_EN: {
    id: "ES_EN",
    badge: "ES → EN",
    hint: "Selecciona el término o idiom exacto en inglés",
  },
};

/**
 * Banco curado de 12 preguntas de nivel High School:
 * 6 expresiones idiomáticas (idioms) y 6 términos de vocabulario académico avanzado.
 */
const QUESTION_BANK = [
  {
    id: "idiom-break-the-ice",
    category: "Idiom",
    en: "Break the ice",
    es: "Romper el hielo y aliviar la tensión inicial",
    enContext: "The debate captain told a quick joke to break the ice before the finals.",
    esContext: "La capitana del equipo contó algo breve para iniciar el diálogo con confianza.",
    esDistractors: [
      "Evitar un tema incómodo durante la clase",
      "Cancelar un acuerdo en el último minuto",
      "Tomar una decisión sin consultar al grupo",
    ],
    enDistractors: [
      "Bite the bullet",
      "Miss the boat",
      "Cut corners",
    ],
    explanation:
      "«Break the ice» significa iniciar una conversación o dinámica para reducir la incomodidad inicial en un grupo.",
  },
  {
    id: "idiom-hit-the-nail",
    category: "Idiom",
    en: "Hit the nail on the head",
    es: "Dar justo en el clavo con un análisis",
    enContext: "Your thesis statement hit the nail on the head regarding urban transit.",
    esContext: "Tu argumento central dio exactamente con la causa real del problema.",
    esDistractors: [
      "Cometer un error que era fácil de evitar",
      "Aplazar una tarea hasta la madrugada",
      "Exagerar una crítica sin tener pruebas",
    ],
    enDistractors: [
      "Beat around the bush",
      "Spill the beans",
      "Pull someone's leg",
    ],
    explanation:
      "«Hit the nail on the head» describe identificar con total exactitud la causa o solución de un asunto.",
  },
  {
    id: "idiom-midnight-oil",
    category: "Idiom",
    en: "Burn the midnight oil",
    es: "Trasnochar estudiando o trabajando duro",
    enContext: "She had to burn the midnight oil to polish her AP History essay.",
    esContext: "Tuvo que quedarse despierta hasta tarde perfeccionando su ensayo.",
    esDistractors: [
      "Desperdiciar recursos por falta de plan",
      "Descansar después de un examen difícil",
      "Improvisar una exposición sin diapositivas",
    ],
    enDistractors: [
      "Call it a day",
      "Hit the sack",
      "Take a rain check",
    ],
    explanation:
      "«Burn the midnight oil» alude a trabajar o estudiar hasta altas horas de la noche (viene de las antiguas lámparas de aceite).",
  },
  {
    id: "idiom-blue-moon",
    category: "Idiom",
    en: "Once in a blue moon",
    es: "Muy de vez en cuando; casi nunca",
    enContext: "Our strict chemistry teacher cancels a lab quiz once in a blue moon.",
    esContext: "Ese fenómeno ocurre en contadas ocasiones a lo largo del año.",
    esDistractors: [
      "De forma constante todas las semanas",
      "Justo antes de que cierre el plazo",
      "Con demasiada prisa y poco cuidado",
    ],
    enDistractors: [
      "Around the clock",
      "In the nick of time",
      "Out of the blue",
    ],
    explanation:
      "«Once in a blue moon» expresa que algo sucede muy rara vez o con poquísima frecuencia.",
  },
  {
    id: "idiom-same-page",
    category: "Idiom",
    en: "On the same page",
    es: "Estar de acuerdo y compartir criterio",
    enContext: "Let's review the rubric together so everyone is on the same page.",
    esContext: "Revisemos la rúbrica para que todo el equipo comparta los mismos objetivos.",
    esDistractors: [
      "Competir por el liderazgo del proyecto",
      "Cambiar de postura sin previo aviso",
      "Leer en voz alta frente al auditorio",
    ],
    enDistractors: [
      "Up in the air",
      "Out of the loop",
      "Under the weather",
    ],
    explanation:
      "Estar «on the same page» significa tener entendimiento común y estar alineados sobre qué se debe hacer.",
  },
  {
    id: "idiom-blessing-disguise",
    category: "Idiom",
    en: "A blessing in disguise",
    es: "Un mal aparente que trae algo bueno",
    enContext: "Missing the early bus was a blessing in disguise because I found my ID.",
    esContext: "Aquella dificultad inicial terminó siendo una oportunidad favorable.",
    esDistractors: [
      "Una ventaja oculta que nadie merece",
      "Un secreto revelado antes de tiempo",
      "Un favor que luego se cobra muy caro",
    ],
    enDistractors: [
      "A penny for your thoughts",
      "The tip of the iceberg",
      "A piece of cake",
    ],
    explanation:
      "«A blessing in disguise» se refiere a una situación que al principio parece negativa, pero genera un resultado positivo.",
  },
  {
    id: "acad-synthesize",
    category: "Vocabulario Académico",
    en: "Synthesize",
    es: "Sintetizar e integrar ideas de varias fuentes",
    enContext: "Strong research papers synthesize evidence from primary and secondary texts.",
    esContext: "Un buen ensayo logra combinar hallazgos de distintos autores en una postura coherente.",
    esDistractors: [
      "Contradecir una hipótesis sin evidencias",
      "Memorizar definiciones al pie de la letra",
      "Separar un documento en partes inconexas",
    ],
    enDistractors: [
      "Refute",
      "Disseminate",
      "Fragment",
    ],
    explanation:
      "«Synthesize» (sintetizar) implica combinar información y perspectivas diversas para construir una idea unificada y nueva.",
  },
  {
    id: "acad-corroborate",
    category: "Vocabulario Académico",
    en: "Corroborate",
    es: "Corroborar o confirmar con nueva evidencia",
    enContext: "Two independent experiments corroborated the climate team's initial data.",
    esContext: "Los registros históricos confirmaron la veracidad del testimonio presentado.",
    esDistractors: [
      "Omitir datos relevantes de un informe",
      "Poner en duda la validez de una fuente",
      "Sustituir hechos por una simple opinión",
    ],
    enDistractors: [
      "Fabricate",
      "Undermine",
      "Speculate",
    ],
    explanation:
      "«Corroborate» significa respaldar o confirmar una afirmación, teoría o hallazgo mediante pruebas adicionales.",
  },
  {
    id: "acad-ambiguous",
    category: "Vocabulario Académico",
    en: "Ambiguous",
    es: "Ambiguo; abierto a varias interpretaciones",
    enContext: "The prompt was ambiguous, so students interpreted the question differently.",
    esContext: "La consigna admitía dos lecturas distintas y generó dudas en la evaluación.",
    esDistractors: [
      "Irrefutable por ausencia de excepciones",
      "Redactado con total precisión técnica",
      "Obsoleto frente a los estándares actuales",
    ],
    enDistractors: [
      "Explicit",
      "Unanimous",
      "Redundant",
    ],
    explanation:
      "Algo «ambiguous» (ambiguo) carece de un único significado claro y puede entenderse de más de una manera.",
  },
  {
    id: "acad-mitigate",
    category: "Vocabulario Académico",
    en: "Mitigate",
    es: "Mitigar o reducir la gravedad de un daño",
    enContext: "Coastal wetlands help mitigate the impact of seasonal flooding.",
    esContext: "El plan busca disminuir los efectos negativos de la sequía en los cultivos.",
    esDistractors: [
      "Acelerar la expansión de un problema",
      "Medir con exactitud una variable física",
      "Ignorar las consecuencias de una medida",
    ],
    enDistractors: [
      "Exacerbate",
      "Proliferate",
      "Substantiate",
    ],
    explanation:
      "«Mitigate» (mitigar) significa hacer menos severo, dañino o doloroso un problema, riesgo o impacto.",
  },
  {
    id: "acad-ubiquitous",
    category: "Vocabulario Académico",
    en: "Ubiquitous",
    es: "Ubicuo; presente en todas partes a la vez",
    enContext: "Algorithmic recommendations have become ubiquitous across digital media.",
    esContext: "El uso de sensores inteligentes es hoy omnipresente en las ciudades modernas.",
    esDistractors: [
      "Exclusivo de un grupo muy reducido",
      "Imposible de observar en laboratorio",
      "Pasajero y de duración muy breve",
    ],
    enDistractors: [
      "Scarce",
      "Obsolete",
      "Sporadic",
    ],
    explanation:
      "«Ubiquitous» (ubicuo) describe aquello que parece estar en todas partes al mismo tiempo por lo extendido de su presencia.",
  },
  {
    id: "acad-pragmatic",
    category: "Vocabulario Académico",
    en: "Pragmatic",
    es: "Pragmático; enfocado en soluciones prácticas",
    enContext: "The committee adopted a pragmatic budget to fund the science lab.",
    esContext: "El consejo propuso una salida realista y aplicable de inmediato.",
    esDistractors: [
      "Basado únicamente en teoría abstracta",
      "Guiado por impulsos y emociones del momento",
      "Inflexible ante cualquier cambio de escenario",
    ],
    enDistractors: [
      "Idealistic",
      "Dogmatic",
      "Arbitrary",
    ],
    explanation:
      "Ser «pragmatic» (pragmático) implica abordar los problemas con criterio práctico y realista, priorizando lo que funciona.",
  },
];

const state = {
  mode: "EN_ES",
  deck: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  correctCount: 0,
  timeLeft: QUESTION_DURATION_SEC,
  timerId: null,
  questionStartedAt: 0,
  isLocked: false,
  history: [],
};

const dom = {};

function cacheDom() {
  dom.screens = {
    start: document.getElementById("start-screen"),
    game: document.getElementById("game-screen"),
    result: document.getElementById("result-screen"),
  };

  dom.modeCards = Array.from(document.querySelectorAll(".mode-card"));
  dom.startBtn = document.getElementById("start-btn");

  dom.questionCounter = document.getElementById("question-counter");
  dom.progressFill = document.getElementById("progress-fill");
  dom.categoryBadge = document.getElementById("category-badge");
  dom.streakPill = document.getElementById("streak-pill");
  dom.streakValue = document.getElementById("streak-value");
  dom.scoreValue = document.getElementById("score-value");

  dom.timerWidget = document.getElementById("timer-widget");
  dom.timerRingProgress = document.getElementById("timer-ring-progress");
  dom.timerValue = document.getElementById("timer-value");

  dom.directionPill = document.getElementById("direction-pill");
  dom.promptHint = document.getElementById("question-prompt-hint");
  dom.questionTerm = document.getElementById("question-term");
  dom.questionContext = document.getElementById("question-context");
  dom.optionsGrid = document.getElementById("options-grid");

  dom.feedbackPanel = document.getElementById("feedback-panel");
  dom.feedbackIcon = document.getElementById("feedback-icon");
  dom.feedbackTitle = document.getElementById("feedback-title");
  dom.feedbackPoints = document.getElementById("feedback-points");
  dom.feedbackExplanation = document.getElementById("feedback-explanation");
  dom.nextBtn = document.getElementById("next-btn");

  dom.resultRankBadge = document.getElementById("result-rank-badge");
  dom.resultHeadline = document.getElementById("result-headline");
  dom.resultSubtext = document.getElementById("result-subtext");
  dom.finalScore = document.getElementById("final-score");
  dom.finalAccuracy = document.getElementById("final-accuracy");
  dom.finalBestStreak = document.getElementById("final-best-streak");
  dom.finalAvgTime = document.getElementById("final-avg-time");
  dom.reviewList = document.getElementById("review-list");
  dom.restartSameBtn = document.getElementById("restart-same-btn");
  dom.changeModeBtn = document.getElementById("change-mode-btn");
}

function shuffleArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function showScreen(targetKey) {
  Object.entries(dom.screens).forEach(([key, section]) => {
    const active = key === targetKey;
    section.hidden = !active;
    section.classList.toggle("is-active", active);
  });
}

function selectMode(modeId) {
  if (!MODES[modeId]) return;
  state.mode = modeId;

  dom.modeCards.forEach((card) => {
    const selected = card.dataset.mode === modeId;
    card.classList.toggle("is-selected", selected);
    card.setAttribute("aria-checked", String(selected));
  });
}

function stopTimer() {
  if (state.timerId !== null) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
}

function updateTimerVisual(remainingMs) {
  const totalMs = QUESTION_DURATION_SEC * 1000;
  const clampedMs = Math.max(0, Math.min(totalMs, remainingMs));
  const secondsDisplay = Math.ceil(clampedMs / 1000);
  const fraction = clampedMs / totalMs;

  state.timeLeft = secondsDisplay;
  dom.timerValue.textContent = String(secondsDisplay);
  dom.timerRingProgress.style.strokeDashoffset = String(TIMER_CIRCUMFERENCE * (1 - fraction));

  dom.timerWidget.classList.toggle("is-warning", secondsDisplay <= 5 && secondsDisplay > 2);
  dom.timerWidget.classList.toggle("is-danger", secondsDisplay <= 2);
}

function startTimer() {
  stopTimer();
  state.questionStartedAt = Date.now();
  const totalMs = QUESTION_DURATION_SEC * 1000;

  updateTimerVisual(totalMs);

  state.timerId = window.setInterval(() => {
    const elapsedMs = Date.now() - state.questionStartedAt;
    const remainingMs = totalMs - elapsedMs;

    if (remainingMs <= 0) {
      updateTimerVisual(0);
      stopTimer();
      handleTimeout();
      return;
    }

    updateTimerVisual(remainingMs);
  }, 100);
}

function updateHud() {
  const total = state.deck.length;
  const step = state.currentIndex + 1;

  dom.questionCounter.textContent = `${step} / ${total}`;
  dom.progressFill.style.width = `${(step / total) * 100}%`;
  dom.streakValue.textContent = String(state.streak);
  dom.streakPill.classList.toggle("is-hot", state.streak >= 2);
  dom.scoreValue.textContent = String(state.score);
}

function buildRoundOptions(item, mode) {
  const isEnToEs = mode === "EN_ES";
  const correctText = isEnToEs ? item.es : item.en;
  const distractors = isEnToEs ? item.esDistractors : item.enDistractors;

  const options = [
    { text: correctText, isCorrect: true },
    ...distractors.map((text) => ({ text, isCorrect: false })),
  ];

  return shuffleArray(options);
}

function renderQuestion() {
  const item = state.deck[state.currentIndex];
  const modeMeta = MODES[state.mode];
  const isEnToEs = state.mode === "EN_ES";

  state.isLocked = false;

  updateHud();
  dom.categoryBadge.textContent = item.category;
  dom.directionPill.textContent = modeMeta.badge;
  dom.promptHint.textContent = modeMeta.hint;
  dom.questionTerm.textContent = isEnToEs ? item.en : item.es;
  dom.questionContext.textContent = isEnToEs ? `“${item.enContext}”` : `“${item.esContext}”`;

  dom.feedbackPanel.hidden = true;
  dom.feedbackPanel.classList.remove("is-correct", "is-wrong");

  const options = buildRoundOptions(item, state.mode);
  dom.optionsGrid.replaceChildren();

  options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.correct = String(option.isCorrect);

    const keyBadge = document.createElement("span");
    keyBadge.className = "option-key";
    keyBadge.textContent = String(index + 1);

    const textSpan = document.createElement("span");
    textSpan.className = "option-text";
    textSpan.textContent = option.text;

    btn.append(keyBadge, textSpan);
    btn.addEventListener("click", () => handleOptionSelect(btn));
    dom.optionsGrid.appendChild(btn);
  });

  startTimer();
}

function revealAnswersAndFeedback({ isCorrect, isTimeout, selectedBtn, pointsEarned, item }) {
  const buttons = Array.from(dom.optionsGrid.querySelectorAll(".option-btn"));

  buttons.forEach((btn) => {
    btn.disabled = true;
    const optionIsCorrect = btn.dataset.correct === "true";

    if (optionIsCorrect) {
      btn.classList.add("is-correct");
    } else if (btn === selectedBtn && !isCorrect) {
      btn.classList.add("is-wrong");
    } else {
      btn.classList.add("is-dimmed");
    }
  });

  dom.feedbackPanel.hidden = false;
  dom.feedbackPanel.classList.toggle("is-correct", isCorrect);
  dom.feedbackPanel.classList.toggle("is-wrong", !isCorrect);

  if (isCorrect) {
    dom.feedbackIcon.textContent = "✓";
    dom.feedbackTitle.textContent = state.streak >= 3 ? `¡Correcto! Racha de ${state.streak}` : "¡Correcto!";
    dom.feedbackPoints.textContent = `+${pointsEarned} pts`;
  } else if (isTimeout) {
    dom.feedbackIcon.textContent = "!";
    dom.feedbackTitle.textContent = "¡Tiempo agotado!";
    dom.feedbackPoints.textContent = "+0 pts · Racha reiniciada";
  } else {
    dom.feedbackIcon.textContent = "✕";
    dom.feedbackTitle.textContent = "Respuesta incorrecta";
    dom.feedbackPoints.textContent = "+0 pts · Racha reiniciada";
  }

  dom.feedbackExplanation.textContent = item.explanation;

  const isLast = state.currentIndex === state.deck.length - 1;
  dom.nextBtn.textContent = isLast ? "Ver resultados finales →" : "Siguiente pregunta →";
}

function recordRoundOutcome(item, isCorrect, isTimeout, elapsedSec) {
  const promptText = state.mode === "EN_ES" ? item.en : item.es;
  const correctAnswer = state.mode === "EN_ES" ? item.es : item.en;

  state.history.push({
    promptText,
    correctAnswer,
    explanation: item.explanation,
    isCorrect,
    isTimeout,
    elapsedSec,
  });
}

function handleOptionSelect(selectedBtn) {
  if (state.isLocked) return;
  state.isLocked = true;
  stopTimer();

  const item = state.deck[state.currentIndex];
  const isCorrect = selectedBtn.dataset.correct === "true";
  const elapsedSec = Math.min(
    QUESTION_DURATION_SEC,
    Math.max(0.2, (Date.now() - state.questionStartedAt) / 1000)
  );

  let pointsEarned = 0;

  if (isCorrect) {
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correctCount += 1;

    const speedBonus = state.timeLeft * TIME_BONUS_PER_SEC;
    const streakBonus = (state.streak - 1) * STREAK_BONUS_STEP;
    pointsEarned = BASE_POINTS + speedBonus + streakBonus;
    state.score += pointsEarned;
  } else {
    state.streak = 0;
  }

  updateHud();
  recordRoundOutcome(item, isCorrect, false, elapsedSec);
  revealAnswersAndFeedback({
    isCorrect,
    isTimeout: false,
    selectedBtn,
    pointsEarned,
    item,
  });
}

function handleTimeout() {
  if (state.isLocked) return;
  state.isLocked = true;
  state.streak = 0;

  const item = state.deck[state.currentIndex];
  updateHud();
  recordRoundOutcome(item, false, true, QUESTION_DURATION_SEC);
  revealAnswersAndFeedback({
    isCorrect: false,
    isTimeout: true,
    selectedBtn: null,
    pointsEarned: 0,
    item,
  });
}

function getPerformanceRank(accuracyPct) {
  if (accuracyPct >= 90) {
    return {
      badge: "Maestro Bilingüe",
      subtext: "Dominio sobresaliente de idioms y léxico académico bajo presión.",
    };
  }
  if (accuracyPct >= 75) {
    return {
      badge: "Estratega Académico",
      subtext: "Excelente agilidad bilingüe; estás muy cerca de la perfección.",
    };
  }
  if (accuracyPct >= 50) {
    return {
      badge: "Competidor Promesa",
      subtext: "Buen ritmo base. Repasa las explicaciones para consolidar tu racha.",
    };
  }
  return {
    badge: "En Entrenamiento",
    subtext: "Cada ronda suma vocabulario nuevo. ¡Vuelve a intentarlo!",
  };
}

function finishGame() {
  stopTimer();
  const total = state.deck.length;
  const accuracyPct = Math.round((state.correctCount / total) * 100);
  const rank = getPerformanceRank(accuracyPct);

  const totalTime = state.history.reduce((acc, entry) => acc + entry.elapsedSec, 0);
  const avgTime = total > 0 ? totalTime / total : 0;

  dom.resultRankBadge.textContent = rank.badge;
  dom.resultSubtext.textContent = rank.subtext;
  dom.finalScore.textContent = String(state.score);
  dom.finalAccuracy.textContent = `${state.correctCount} / ${total} (${accuracyPct}%)`;
  dom.finalBestStreak.textContent = String(state.bestStreak);
  dom.finalAvgTime.textContent = `${avgTime.toFixed(1)}s`;

  dom.reviewList.replaceChildren();
  state.history.forEach((entry, index) => {
    const li = document.createElement("li");
    li.className = `review-item ${entry.isCorrect ? "is-correct" : "is-wrong"}`;

    const head = document.createElement("div");
    head.className = "review-item-head";

    const termSpan = document.createElement("span");
    termSpan.textContent = `${index + 1}. ${entry.promptText}`;

    const statusSpan = document.createElement("span");
    statusSpan.textContent = entry.isCorrect
      ? `✓ Correcta (${entry.elapsedSec.toFixed(1)}s)`
      : entry.isTimeout
        ? "⏱ Tiempo agotado"
        : "✕ Incorrecta";

    head.append(termSpan, statusSpan);

    const answerLine = document.createElement("div");
    answerLine.className = "review-item-answer";
    answerLine.textContent = `Equivalente: ${entry.correctAnswer}`;

    const noteLine = document.createElement("div");
    noteLine.className = "review-item-note";
    noteLine.textContent = entry.explanation;

    li.append(head, answerLine, noteLine);
    dom.reviewList.appendChild(li);
  });

  showScreen("result");
}

function nextQuestion() {
  if (state.currentIndex + 1 < state.deck.length) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    finishGame();
  }
}

function startGame() {
  stopTimer();
  state.deck = shuffleArray(QUESTION_BANK);
  state.currentIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.correctCount = 0;
  state.timeLeft = QUESTION_DURATION_SEC;
  state.isLocked = false;
  state.history = [];

  showScreen("game");
  renderQuestion();
}

function handleKeyboardShortcut(event) {
  if (dom.screens.game.hidden) return;

  if (!state.isLocked && ["1", "2", "3", "4"].includes(event.key)) {
    const index = Number(event.key) - 1;
    const buttons = dom.optionsGrid.querySelectorAll(".option-btn");
    if (buttons[index]) {
      event.preventDefault();
      handleOptionSelect(buttons[index]);
    }
    return;
  }

  if (state.isLocked && !dom.feedbackPanel.hidden && (event.key === "Enter" || event.key === " ")) {
    if (document.activeElement !== dom.nextBtn) {
      event.preventDefault();
      nextQuestion();
    }
  }
}

function bindEvents() {
  dom.modeCards.forEach((card) => {
    card.addEventListener("click", () => selectMode(card.dataset.mode));
  });

  dom.startBtn.addEventListener("click", startGame);
  dom.nextBtn.addEventListener("click", nextQuestion);
  dom.restartSameBtn.addEventListener("click", startGame);
  dom.changeModeBtn.addEventListener("click", () => {
    stopTimer();
    showScreen("start");
  });

  document.addEventListener("keydown", handleKeyboardShortcut);
}

function init() {
  cacheDom();
  bindEvents();
  selectMode(state.mode);
  showScreen("start");
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", init);
}
