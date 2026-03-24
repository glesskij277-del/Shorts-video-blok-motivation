const STORAGE_DEFAULTS = {
  preferredLanguage: "",
  lastPhraseIndexByLanguage: {},
  timerSecondsByTarget: BlockerShared.getDefaultTimerSecondsByTarget(),
  customPhrasesByLanguage: BlockerShared.getEmptyCustomPhrasesByLanguage()
};

const COPY = {
  ru: {
    eyebrow: "Пауза перед скроллом",
    subtitle:
      "Если тебе это правда нужно, лента никуда не денется. Пусть решение переживет хотя бы 15 секунд тишины.",
    sessionNote:
      "После подтверждения расширение не мешает повторно, пока ты не выйдешь из этого формата в текущей вкладке.",
    back: "Вернуться",
    continue: "Все равно открыть",
    continueBusy: "Открываем...",
    continueLocked: "Открыть через {seconds} c",
    error: "Не получилось открыть ленту. Попробуй еще раз.",
    language: "Язык",
    settings: "Что ловить",
    targetPrefix: "Цель",
    phrases: [
      "Ты уверен, что хочешь перейти в {platform} и стать еще беднее?",
      "Это не отдых. Это обмен часа жизни на карман дофамина из {platform}.",
      "Алгоритм {platform} не хочет твоего счастья. Он хочет еще минут двадцать.",
      "Еще один заход в {platform}, и твой фокус снова уйдет в аренду.",
      "{platform} не лечит усталость. Оно просто красиво ее маскирует.",
      "Заходишь в {platform} на минуту. Выходишь, когда уже потерял темп дня.",
      "Если это реально важно, оно переживет 15 секунд без твоего клика.",
      "Сейчас ты собираешься открыть не контент, а привычку под видом контента.",
      "Твой мозг просил передышку, а не очередной автомат с новизной из {platform}.",
      "Иногда {platform} ворует не деньги, а внимание. И это бывает дороже.",
      "Прежде чем открыть {platform}, ответь честно: ты выбираешь это сам или тебя уже ведут?",
      "{platform} уже приготовил следующую наживку. Вопрос только в том, клюнешь ли ты снова."
    ]
  },
  en: {
    eyebrow: "Pause before the scroll",
    subtitle:
      "If you really want it, the feed will still be there. Let the decision survive at least 15 quiet seconds.",
    sessionNote:
      "After one confirmation, the extension stays out of the way until you leave this format in the current tab.",
    back: "Go back",
    continue: "Open anyway",
    continueBusy: "Opening...",
    continueLocked: "Open in {seconds}s",
    error: "The feed could not be opened. Try again.",
    language: "Language",
    settings: "What to catch",
    targetPrefix: "Target",
    phrases: [
      "Are you sure you want to open {platform} and get even poorer?",
      "This is not rest. It is trading an hour of life for a pocket-size hit of dopamine from {platform}.",
      "The {platform} algorithm does not want your happiness. It wants another twenty minutes.",
      "One more visit to {platform}, and your focus is back on rent.",
      "{platform} does not cure exhaustion. It just makes it look stylish.",
      "You open {platform} for a minute and leave after the rhythm of the day is gone.",
      "If it really matters, it can survive 15 seconds without your click.",
      "Right now you are about to open not content, but a habit disguised as content.",
      "Your brain asked for relief, not another novelty vending machine from {platform}.",
      "Sometimes {platform} steals attention instead of money. That can be more expensive.",
      "Before you open {platform}, answer honestly: is this your choice or are you already being steered?",
      "{platform} already prepared the next bait. The only question is whether you bite again."
    ]
  },
  es: {
    eyebrow: "Pausa antes del scroll",
    subtitle:
      "Si de verdad lo quieres, el feed seguirá ahí. Deja que la decisión sobreviva al menos 15 segundos de calma.",
    sessionNote:
      "Después de una confirmación, la extensión deja de molestarte hasta que salgas de este formato en la pestaña actual.",
    back: "Volver",
    continue: "Abrir igual",
    continueBusy: "Abriendo...",
    continueLocked: "Abrir en {seconds}s",
    error: "No se pudo abrir el feed. Inténtalo otra vez.",
    language: "Idioma",
    settings: "Qué interceptar",
    targetPrefix: "Destino",
    phrases: [
      "¿Seguro que quieres abrir {platform} y volverte todavía más pobre?",
      "Esto no es descanso. Es cambiar una hora de vida por una dosis pequeña de dopamina de {platform}.",
      "El algoritmo de {platform} no quiere tu felicidad. Quiere otros veinte minutos.",
      "Una visita más a {platform} y tu enfoque vuelve a pagar alquiler.",
      "{platform} no cura el cansancio. Solo lo disfraza mejor.",
      "Entras a {platform} un minuto y sales cuando el ritmo del día ya desapareció.",
      "Si de verdad importa, puede sobrevivir 15 segundos sin tu clic.",
      "Ahora mismo no vas a abrir contenido, sino un hábito disfrazado de contenido.",
      "Tu cerebro pidió alivio, no otra máquina de novedad de {platform}.",
      "A veces {platform} roba atención en lugar de dinero. Eso puede costar más.",
      "Antes de abrir {platform}, responde con honestidad: ¿lo eliges tú o ya te están empujando?",
      "{platform} ya preparó el siguiente anzuelo. La única pregunta es si vuelves a morder."
    ]
  },
  de: {
    eyebrow: "Pause vor dem Scrollen",
    subtitle:
      "Wenn du es wirklich willst, ist der Feed noch da. Lass die Entscheidung wenigstens 15 ruhige Sekunden überleben.",
    sessionNote:
      "Nach einer Bestätigung hält sich die Erweiterung zurück, bis du dieses Format im aktuellen Tab wieder verlässt.",
    back: "Zurück",
    continue: "Trotzdem öffnen",
    continueBusy: "Wird geöffnet...",
    continueLocked: "Öffnen in {seconds}s",
    error: "Der Feed konnte nicht geöffnet werden. Versuch es noch einmal.",
    language: "Sprache",
    settings: "Was abfangen",
    targetPrefix: "Ziel",
    phrases: [
      "Bist du sicher, dass du {platform} öffnen und noch ärmer werden willst?",
      "Das ist keine Erholung. Das ist ein Tausch: eine Stunde Leben gegen eine kleine Dopamin-Dosis von {platform}.",
      "Der Algorithmus von {platform} will nicht dein Glück. Er will weitere zwanzig Minuten.",
      "Noch ein Besuch bei {platform}, und dein Fokus zahlt wieder Miete.",
      "{platform} heilt keine Erschöpfung. Es tarnt sie nur hübscher.",
      "Du öffnest {platform} für eine Minute und gehst erst raus, wenn der Takt des Tages weg ist.",
      "Wenn es wirklich wichtig ist, überlebt es 15 Sekunden ohne deinen Klick.",
      "Du öffnest gerade nicht Inhalt, sondern eine als Inhalt verkleidete Gewohnheit.",
      "Dein Gehirn wollte Entlastung, keinen weiteren Neuigkeitsautomaten von {platform}.",
      "Manchmal stiehlt {platform} keine Geldscheine, sondern Aufmerksamkeit. Das kann teurer sein.",
      "Bevor du {platform} öffnest, antworte ehrlich: ist das deine Wahl oder wirst du schon gelenkt?",
      "{platform} hat den nächsten Köder bereits vorbereitet. Die einzige Frage ist, ob du wieder anbeißt."
    ]
  }
};

const elements = {
  eyebrow: document.getElementById("eyebrow"),
  headline: document.getElementById("headline"),
  subtitle: document.getElementById("subtitle"),
  sessionNote: document.getElementById("sessionNote"),
  backButton: document.getElementById("backButton"),
  continueButton: document.getElementById("continueButton"),
  errorMessage: document.getElementById("errorMessage"),
  languageLabel: document.getElementById("languageLabel"),
  targetPill: document.getElementById("targetPill"),
  languageSwitcher: document.getElementById("languageSwitcher"),
  settingsButton: document.getElementById("settingsButton")
};

const params = new URLSearchParams(window.location.search);
const tabId = Number(params.get("tabId"));
const targetId = BlockerShared.getTargetById(params.get("targetId")) ? params.get("targetId") : "youtubeShorts";
const target = normalizeTarget(params.get("target"), targetId);
const fallbackUrl = getFallbackUrl(targetId);

let currentLanguage = "en";
let currentPhraseIndex = 0;
let currentPhrase = "";
let isBusy = false;
let timerSecondsByTarget = BlockerShared.getDefaultTimerSecondsByTarget();
let customPhrasesByLanguage = BlockerShared.getEmptyCustomPhrasesByLanguage();
let countdownSeconds = timerSecondsByTarget[targetId] || BlockerShared.COUNTDOWN_SECONDS;
let countdownDeadline = Date.now() + countdownSeconds * 1000;
let countdownTimerId = 0;

function normalizeTarget(rawTarget, expectedTargetId) {
  if (!rawTarget) {
    return getFallbackUrl(expectedTargetId);
  }

  try {
    const url = new URL(rawTarget);
    const byTargetId = {
      youtubeShorts(candidateUrl) {
        return ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(candidateUrl.hostname) &&
          (candidateUrl.pathname === "/shorts" || candidateUrl.pathname.startsWith("/shorts/"));
      },
      instagramReels(candidateUrl) {
        return ["instagram.com", "www.instagram.com", "m.instagram.com"].includes(candidateUrl.hostname) &&
          (
            candidateUrl.pathname === "/reels" ||
            candidateUrl.pathname === "/reels/" ||
            candidateUrl.pathname.startsWith("/reel/") ||
            candidateUrl.pathname.startsWith("/reels/")
          );
      },
      tiktok(candidateUrl) {
        return ["tiktok.com", "www.tiktok.com", "m.tiktok.com"].includes(candidateUrl.hostname) &&
          (
            candidateUrl.pathname === "/" ||
            candidateUrl.pathname.startsWith("/foryou") ||
            candidateUrl.pathname.startsWith("/@") ||
            candidateUrl.pathname.startsWith("/t/")
          );
      },
      vkVideo(candidateUrl) {
        return ["vk.com", "m.vk.com", "vkvideo.ru"].includes(candidateUrl.hostname) &&
          (
            candidateUrl.pathname.startsWith("/video") ||
            candidateUrl.pathname.startsWith("/videos") ||
            candidateUrl.pathname.startsWith("/clip") ||
            candidateUrl.pathname.startsWith("/clips")
          );
      }
    };

    if (byTargetId[expectedTargetId]?.(url)) {
      url.hash = "";
      return url.toString();
    }
  } catch {
    return getFallbackUrl(expectedTargetId);
  }

  return getFallbackUrl(expectedTargetId);
}

function getFallbackUrl(expectedTargetId) {
  const fallbacks = {
    youtubeShorts: "https://www.youtube.com/",
    instagramReels: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",
    vkVideo: "https://vk.com/video"
  };

  return fallbacks[expectedTargetId] || "https://www.youtube.com/";
}

function getBrowserLanguage() {
  const locale = chrome.i18n.getUILanguage().toLowerCase();
  const baseLanguage = locale.split("-")[0];
  return BlockerShared.SUPPORTED_LANGUAGES.includes(baseLanguage) ? baseLanguage : "en";
}

function getPlatformLabel(language) {
  return BlockerShared.getTargetLabel(targetId, language);
}

function formatTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function formatPhrase(language, phraseTemplate) {
  return formatTemplate(phraseTemplate, {
    platform: getPlatformLabel(language)
  });
}

function getPhrasePool(language) {
  return [
    ...COPY[language].phrases,
    ...customPhrasesByLanguage[language]
  ];
}

function pickPhraseIndex(language, lastPhraseIndexByLanguage) {
  const phrases = getPhrasePool(language);
  const previousIndex = lastPhraseIndexByLanguage[language];

  if (phrases.length <= 1) {
    return 0;
  }

  let nextIndex = Math.floor(Math.random() * phrases.length);
  while (nextIndex === previousIndex) {
    nextIndex = Math.floor(Math.random() * phrases.length);
  }

  return nextIndex;
}

function getSecondsRemaining() {
  return Math.max(0, Math.ceil((countdownDeadline - Date.now()) / 1000));
}

function updateContinueLabel() {
  if (isBusy) {
    elements.continueButton.textContent = COPY[currentLanguage].continueBusy;
    return;
  }

  const seconds = getSecondsRemaining();
  if (seconds > 0) {
    elements.continueButton.textContent = formatTemplate(COPY[currentLanguage].continueLocked, {
      seconds: String(seconds)
    });
    return;
  }

  elements.continueButton.textContent = COPY[currentLanguage].continue;
}

function setBusy(nextBusy) {
  isBusy = nextBusy;
  elements.backButton.disabled = nextBusy;
  elements.continueButton.disabled = nextBusy || getSecondsRemaining() > 0;
  updateContinueLabel();
}

function setError(message) {
  elements.errorMessage.hidden = !message;
  elements.errorMessage.textContent = message || "";
}

function formatTarget(language) {
  const url = new URL(target);
  const platform = getPlatformLabel(language);
  return `${COPY[language].targetPrefix}: ${platform} · ${url.hostname}`;
}

function updateLanguageButtons() {
  for (const button of elements.languageSwitcher.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === currentLanguage));
  }
}

function render() {
  const copy = COPY[currentLanguage];

  document.documentElement.lang = currentLanguage;
  elements.eyebrow.textContent = copy.eyebrow;
  elements.headline.textContent = currentPhrase;
  elements.subtitle.textContent = copy.subtitle;
  elements.sessionNote.textContent = copy.sessionNote;
  elements.backButton.textContent = copy.back;
  elements.languageLabel.textContent = copy.language;
  elements.targetPill.textContent = formatTarget(currentLanguage);
  elements.settingsButton.textContent = copy.settings;
  updateLanguageButtons();
  setBusy(isBusy);
}

function startCountdown() {
  countdownTimerId = window.setInterval(() => {
    const seconds = getSecondsRemaining();
    elements.continueButton.disabled = isBusy || seconds > 0;
    updateContinueLabel();

    if (seconds === 0) {
      window.clearInterval(countdownTimerId);
      countdownTimerId = 0;
    }
  }, 250);
}

async function loadPreferences() {
  const stored = await chrome.storage.local.get(STORAGE_DEFAULTS);
  const preferredLanguage = BlockerShared.SUPPORTED_LANGUAGES.includes(stored.preferredLanguage)
    ? stored.preferredLanguage
    : getBrowserLanguage();
  timerSecondsByTarget = BlockerShared.normalizeTimerSecondsByTarget(stored.timerSecondsByTarget);
  customPhrasesByLanguage = BlockerShared.normalizeCustomPhrasesByLanguage(stored.customPhrasesByLanguage);
  countdownSeconds = timerSecondsByTarget[targetId];
  countdownDeadline = Date.now() + countdownSeconds * 1000;

  currentLanguage = preferredLanguage;
  currentPhraseIndex = pickPhraseIndex(currentLanguage, stored.lastPhraseIndexByLanguage);
  currentPhrase = formatPhrase(currentLanguage, getPhrasePool(currentLanguage)[currentPhraseIndex]);

  await chrome.storage.local.set({
    preferredLanguage: currentLanguage,
    timerSecondsByTarget,
    customPhrasesByLanguage,
    lastPhraseIndexByLanguage: {
      ...stored.lastPhraseIndexByLanguage,
      [currentLanguage]: currentPhraseIndex
    }
  });
}

async function switchLanguage(nextLanguage) {
  if (!BlockerShared.SUPPORTED_LANGUAGES.includes(nextLanguage) || nextLanguage === currentLanguage) {
    return;
  }

  const stored = await chrome.storage.local.get(STORAGE_DEFAULTS);
  currentLanguage = nextLanguage;
  currentPhraseIndex = pickPhraseIndex(currentLanguage, stored.lastPhraseIndexByLanguage);
  customPhrasesByLanguage = BlockerShared.normalizeCustomPhrasesByLanguage(stored.customPhrasesByLanguage);
  currentPhrase = formatPhrase(currentLanguage, getPhrasePool(currentLanguage)[currentPhraseIndex]);
  setError("");
  render();

  await chrome.storage.local.set({
    preferredLanguage: currentLanguage,
    customPhrasesByLanguage,
    lastPhraseIndexByLanguage: {
      ...stored.lastPhraseIndexByLanguage,
      [currentLanguage]: currentPhraseIndex
    }
  });
}

async function continueToTarget() {
  if (isBusy || getSecondsRemaining() > 0) {
    return;
  }

  setError("");
  setBusy(true);

  try {
    const response = await chrome.runtime.sendMessage({
      type: "open-blocked-target",
      target,
      targetId,
      tabId
    });

    if (!response?.ok) {
      throw new Error(response?.error || "open_failed");
    }
  } catch {
    setBusy(false);
    setError(COPY[currentLanguage].error);
  }
}

function goBack() {
  if (window.history.length > 1) {
    window.history.back();
    window.setTimeout(() => {
      if (document.visibilityState === "visible") {
        window.location.replace(fallbackUrl);
      }
    }, 260);
    return;
  }

  window.location.replace(fallbackUrl);
}

async function openSettings() {
  await chrome.runtime.sendMessage({
    type: "open-options-page"
  });
}

async function bootstrap() {
  await loadPreferences();
  render();
  startCountdown();

  elements.backButton.addEventListener("click", goBack);
  elements.continueButton.addEventListener("click", () => {
    void continueToTarget();
  });
  elements.settingsButton.addEventListener("click", () => {
    void openSettings();
  });

  elements.languageSwitcher.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("button[data-lang]") : null;
    if (!button) {
      return;
    }

    void switchLanguage(button.dataset.lang);
  });
}

void bootstrap();
