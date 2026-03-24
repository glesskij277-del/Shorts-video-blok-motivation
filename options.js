const SETTINGS_DEFAULTS = {
  enabledTargets: BlockerShared.getDefaultEnabledTargets(),
  timerSecondsByTarget: BlockerShared.getDefaultTimerSecondsByTarget(),
  preferredLanguage: "",
  customPhrasesByLanguage: BlockerShared.getEmptyCustomPhrasesByLanguage()
};

const OPTIONS_COPY = {
  ru: {
    eyebrow: "Настройки перехвата",
    headline: "Выбери, где именно тебя бесить.",
    subtitle:
      "Включай только те ленты и форматы, которые реально тянут тебя в бессознательный скролл.",
    timerLabel: "Таймеры по площадкам",
    timerValue: "{min}-{max} секунд для каждой",
    language: "Язык",
    footer:
      "Переключатели и таймеры сохраняются сразу. Если выключить площадку, экран-прокладка для нее исчезнет.",
    reset: "Сбросить площадки и таймеры",
    targetTimerName: "Задержка",
    targetTimerHint: "От 0 до 60 секунд перед разблокировкой кнопки входа.",
    timerSuffix: "сек",
    phrasesEyebrow: "Редактор фраз",
    phrasesHeadline: "Добавь собственные уколы совести.",
    phrasesSubtitle:
      "Одна строка = одна дополнительная фраза для текущего языка. Они смешиваются с базовым набором и крутятся случайно.",
    phrasesLabel: "Пользовательские фразы для этого языка",
    phrasesHint:
      "Можно использовать {platform}, чтобы название площадки подставлялось автоматически. Пустые строки игнорируются.",
    phrasesMeta: "{count} своих фраз для языка {language}",
    phrasesPlaceholder:
      "Еще один свайп в {platform}, и день снова растворился.\nТы правда сюда по делу, а не по привычке?\nАлгоритм уже приготовил тебе новую наживку.",
    savePhrases: "Сохранить фразы",
    resetPhrases: "Очистить язык",
    phrasesSaved: "Фразы сохранены.",
    phrasesCleared: "Пользовательские фразы очищены.",
    phrasesDirty: "Есть несохраненные изменения."
  },
  en: {
    eyebrow: "Interception Settings",
    headline: "Choose exactly where to annoy yourself.",
    subtitle:
      "Keep the gate only on the feeds and formats that actually drag you into mindless scrolling.",
    timerLabel: "Per-platform delays",
    timerValue: "{min}-{max} seconds each",
    language: "Language",
    footer:
      "Toggles and timers save instantly. If you disable a platform, the interstitial disappears for it.",
    reset: "Reset platforms and timers",
    targetTimerName: "Delay",
    targetTimerHint: "From 0 to 60 seconds before the entry button unlocks.",
    timerSuffix: "sec",
    phrasesEyebrow: "Phrase Lab",
    phrasesHeadline: "Add your own guilt injections.",
    phrasesSubtitle:
      "One line = one extra phrase for the current language. They get mixed into the base pool and rotate randomly.",
    phrasesLabel: "Custom phrases for this language",
    phrasesHint:
      "You can use {platform} to inject the platform name automatically. Empty lines are ignored.",
    phrasesMeta: "{count} custom phrases for {language}",
    phrasesPlaceholder:
      "Another swipe through {platform}, another chunk of the day gone.\nAre you opening this on purpose or on autopilot?\nThe algorithm already baited the next clip.",
    savePhrases: "Save phrases",
    resetPhrases: "Clear language",
    phrasesSaved: "Phrases saved.",
    phrasesCleared: "Custom phrases cleared.",
    phrasesDirty: "There are unsaved changes."
  },
  es: {
    eyebrow: "Ajustes de intercepción",
    headline: "Elige exactamente dónde molestarte.",
    subtitle:
      "Activa la pantalla solo en los feeds y formatos que de verdad te arrastran al scroll automático.",
    timerLabel: "Tiempos por plataforma",
    timerValue: "{min}-{max} segundos cada una",
    language: "Idioma",
    footer:
      "Los interruptores y tiempos se guardan al instante. Si desactivas una plataforma, la pantalla dejará de aparecer para ella.",
    reset: "Restablecer plataformas y tiempos",
    targetTimerName: "Retraso",
    targetTimerHint: "De 0 a 60 segundos antes de desbloquear el botón de entrada.",
    timerSuffix: "seg",
    phrasesEyebrow: "Editor de frases",
    phrasesHeadline: "Añade tus propias punzadas de culpa.",
    phrasesSubtitle:
      "Una línea = una frase extra para el idioma actual. Se mezcla con la base y rota al azar.",
    phrasesLabel: "Frases personalizadas para este idioma",
    phrasesHint:
      "Puedes usar {platform} para insertar el nombre de la plataforma automáticamente. Las líneas vacías se ignoran.",
    phrasesMeta: "{count} frases propias para {language}",
    phrasesPlaceholder:
      "Otro swipe por {platform} y se fue otro trozo del día.\n¿Abres esto a propósito o por piloto automático?\nEl algoritmo ya dejó listo el siguiente anzuelo.",
    savePhrases: "Guardar frases",
    resetPhrases: "Limpiar idioma",
    phrasesSaved: "Frases guardadas.",
    phrasesCleared: "Las frases personalizadas se borraron.",
    phrasesDirty: "Hay cambios sin guardar."
  },
  de: {
    eyebrow: "Abfang-Einstellungen",
    headline: "Wähle genau aus, wo es dich nerven soll.",
    subtitle:
      "Lass den Zwischenschirm nur bei den Feeds und Formaten aktiv, die dich wirklich in stumpfes Scrollen ziehen.",
    timerLabel: "Verzögerungen pro Plattform",
    timerValue: "{min}-{max} Sekunden je Plattform",
    language: "Sprache",
    footer:
      "Schalter und Timer werden sofort gespeichert. Wenn du eine Plattform deaktivierst, verschwindet der Zwischenschirm dafür.",
    reset: "Plattformen und Timer zurücksetzen",
    targetTimerName: "Verzögerung",
    targetTimerHint: "Von 0 bis 60 Sekunden, bevor die Öffnen-Taste freigeschaltet wird.",
    timerSuffix: "sek",
    phrasesEyebrow: "Phrasen-Editor",
    phrasesHeadline: "Füge deine eigenen Gewissensstiche hinzu.",
    phrasesSubtitle:
      "Eine Zeile = eine zusätzliche Phrase für die aktuelle Sprache. Sie wird mit dem Grundbestand gemischt und zufällig rotiert.",
    phrasesLabel: "Eigene Phrasen für diese Sprache",
    phrasesHint:
      "Du kannst {platform} verwenden, damit der Plattformname automatisch eingesetzt wird. Leere Zeilen werden ignoriert.",
    phrasesMeta: "{count} eigene Phrasen für {language}",
    phrasesPlaceholder:
      "Noch ein Swipe durch {platform}, und wieder ist ein Teil des Tages weg.\nÖffnest du das bewusst oder auf Autopilot?\nDer Algorithmus hat den nächsten Köder schon vorbereitet.",
    savePhrases: "Phrasen speichern",
    resetPhrases: "Sprache leeren",
    phrasesSaved: "Phrasen gespeichert.",
    phrasesCleared: "Eigene Phrasen wurden gelöscht.",
    phrasesDirty: "Es gibt ungespeicherte Änderungen."
  }
};

const elements = {
  eyebrow: document.getElementById("eyebrow"),
  headline: document.getElementById("headline"),
  subtitle: document.getElementById("subtitle"),
  timerLabel: document.getElementById("timerLabel"),
  timerValue: document.getElementById("timerValue"),
  languageLabel: document.getElementById("languageLabel"),
  languageSwitcher: document.getElementById("languageSwitcher"),
  targetsContainer: document.getElementById("targetsContainer"),
  footerNote: document.getElementById("footerNote"),
  resetButton: document.getElementById("resetButton"),
  targetCardTemplate: document.getElementById("targetCardTemplate"),
  phrasesEyebrow: document.getElementById("phrasesEyebrow"),
  phrasesHeadline: document.getElementById("phrasesHeadline"),
  phrasesSubtitle: document.getElementById("phrasesSubtitle"),
  phrasesLabel: document.getElementById("phrasesLabel"),
  phrasesTextarea: document.getElementById("phrasesTextarea"),
  phrasesHint: document.getElementById("phrasesHint"),
  phrasesMeta: document.getElementById("phrasesMeta"),
  phrasesStatus: document.getElementById("phrasesStatus"),
  resetPhrasesButton: document.getElementById("resetPhrasesButton"),
  savePhrasesButton: document.getElementById("savePhrasesButton")
};

let currentLanguage = "en";
let enabledTargets = BlockerShared.getDefaultEnabledTargets();
let timerSecondsByTarget = BlockerShared.getDefaultTimerSecondsByTarget();
let customPhrasesByLanguage = BlockerShared.getEmptyCustomPhrasesByLanguage();
let phrasesDirty = false;

function getBrowserLanguage() {
  const locale = chrome.i18n.getUILanguage().toLowerCase();
  const baseLanguage = locale.split("-")[0];
  return BlockerShared.SUPPORTED_LANGUAGES.includes(baseLanguage) ? baseLanguage : "en";
}

function formatTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function getLanguageChip() {
  return currentLanguage.toUpperCase();
}

function parsePhraseTextarea() {
  return BlockerShared.normalizeCustomPhrasesByLanguage({
    [currentLanguage]: elements.phrasesTextarea.value.split(/\r?\n/)
  })[currentLanguage];
}

function setPhraseStatus(message) {
  elements.phrasesStatus.textContent = message;
}

function updateLanguageButtons() {
  for (const button of elements.languageSwitcher.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === currentLanguage));
  }
}

function renderStaticCopy() {
  const copy = OPTIONS_COPY[currentLanguage];

  document.documentElement.lang = currentLanguage;
  elements.eyebrow.textContent = copy.eyebrow;
  elements.headline.textContent = copy.headline;
  elements.subtitle.textContent = copy.subtitle;
  elements.timerLabel.textContent = copy.timerLabel;
  elements.timerValue.textContent = formatTemplate(copy.timerValue, {
    min: String(BlockerShared.MIN_TIMER_SECONDS),
    max: String(BlockerShared.MAX_TIMER_SECONDS)
  });
  elements.languageLabel.textContent = copy.language;
  elements.footerNote.textContent = copy.footer;
  elements.resetButton.textContent = copy.reset;
  elements.phrasesEyebrow.textContent = copy.phrasesEyebrow;
  elements.phrasesHeadline.textContent = copy.phrasesHeadline;
  elements.phrasesSubtitle.textContent = copy.phrasesSubtitle;
  elements.phrasesLabel.textContent = copy.phrasesLabel;
  elements.phrasesHint.textContent = copy.phrasesHint;
  elements.phrasesTextarea.placeholder = copy.phrasesPlaceholder;
  elements.savePhrasesButton.textContent = copy.savePhrases;
  elements.resetPhrasesButton.textContent = copy.resetPhrases;
  updateLanguageButtons();
}

function renderPhrasesMeta(lines) {
  const copy = OPTIONS_COPY[currentLanguage];
  elements.phrasesMeta.textContent = formatTemplate(copy.phrasesMeta, {
    count: String(lines.length),
    language: getLanguageChip()
  });
}

function renderPhraseEditor() {
  const lines = customPhrasesByLanguage[currentLanguage];
  elements.phrasesTextarea.value = lines.join("\n");
  renderPhrasesMeta(lines);
  phrasesDirty = false;
  setPhraseStatus("");
}

function buildTargetCard(target) {
  const fragment = elements.targetCardTemplate.content.cloneNode(true);
  const toggleInput = fragment.querySelector(".toggle-input");
  const name = fragment.querySelector(".target-name");
  const description = fragment.querySelector(".target-description");
  const timerName = fragment.querySelector(".timer-name");
  const timerHint = fragment.querySelector(".timer-hint");
  const timerInput = fragment.querySelector(".timer-input");
  const timerSuffix = fragment.querySelector(".timer-suffix");

  toggleInput.checked = enabledTargets[target.id];
  toggleInput.dataset.targetId = target.id;
  name.textContent = BlockerShared.getTargetLabel(target.id, currentLanguage);
  description.textContent = BlockerShared.getTargetDescription(target.id, currentLanguage);
  timerName.textContent = OPTIONS_COPY[currentLanguage].targetTimerName;
  timerHint.textContent = OPTIONS_COPY[currentLanguage].targetTimerHint;
  timerInput.value = String(timerSecondsByTarget[target.id]);
  timerInput.dataset.targetId = target.id;
  timerSuffix.textContent = OPTIONS_COPY[currentLanguage].timerSuffix;

  return fragment;
}

function renderTargets() {
  elements.targetsContainer.replaceChildren(
    ...BlockerShared.TARGETS.map((target) => buildTargetCard(target))
  );
}

async function persistTargetSettings() {
  await chrome.storage.local.set({
    enabledTargets,
    timerSecondsByTarget
  });
}

async function savePhrases({ silent = false } = {}) {
  const lines = parsePhraseTextarea();
  customPhrasesByLanguage = {
    ...customPhrasesByLanguage,
    [currentLanguage]: lines
  };

  await chrome.storage.local.set({
    customPhrasesByLanguage
  });

  elements.phrasesTextarea.value = lines.join("\n");
  renderPhrasesMeta(lines);
  phrasesDirty = false;

  if (!silent) {
    setPhraseStatus(OPTIONS_COPY[currentLanguage].phrasesSaved);
  }
}

async function switchLanguage(nextLanguage) {
  if (!BlockerShared.SUPPORTED_LANGUAGES.includes(nextLanguage) || nextLanguage === currentLanguage) {
    return;
  }

  if (phrasesDirty) {
    await savePhrases({ silent: true });
  }

  currentLanguage = nextLanguage;
  await chrome.storage.local.set({
    preferredLanguage: currentLanguage
  });

  renderStaticCopy();
  renderTargets();
  renderPhraseEditor();
}

async function handleTargetsChange(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) {
    return;
  }

  const toggleInput = target.closest(".toggle-input");
  if (toggleInput instanceof HTMLInputElement) {
    enabledTargets = {
      ...enabledTargets,
      [toggleInput.dataset.targetId]: toggleInput.checked
    };
    await persistTargetSettings();
    return;
  }

  const timerInput = target.closest(".timer-input");
  if (timerInput instanceof HTMLInputElement) {
    const clampedValue = BlockerShared.clampTimerSeconds(timerInput.value);
    timerInput.value = String(clampedValue);
    timerSecondsByTarget = {
      ...timerSecondsByTarget,
      [timerInput.dataset.targetId]: clampedValue
    };
    await persistTargetSettings();
  }
}

function handlePhrasesInput() {
  phrasesDirty = true;
  renderPhrasesMeta(parsePhraseTextarea());
  setPhraseStatus(OPTIONS_COPY[currentLanguage].phrasesDirty);
}

async function clearCurrentLanguagePhrases() {
  customPhrasesByLanguage = {
    ...customPhrasesByLanguage,
    [currentLanguage]: []
  };

  await chrome.storage.local.set({
    customPhrasesByLanguage
  });

  renderPhraseEditor();
  setPhraseStatus(OPTIONS_COPY[currentLanguage].phrasesCleared);
}

async function restoreDefaults() {
  enabledTargets = BlockerShared.getDefaultEnabledTargets();
  timerSecondsByTarget = BlockerShared.getDefaultTimerSecondsByTarget();
  await persistTargetSettings();
  renderTargets();
}

async function bootstrap() {
  const stored = await chrome.storage.local.get(SETTINGS_DEFAULTS);

  enabledTargets = {
    ...BlockerShared.getDefaultEnabledTargets(),
    ...stored.enabledTargets
  };
  timerSecondsByTarget = BlockerShared.normalizeTimerSecondsByTarget(stored.timerSecondsByTarget);
  customPhrasesByLanguage = BlockerShared.normalizeCustomPhrasesByLanguage(stored.customPhrasesByLanguage);
  currentLanguage = BlockerShared.SUPPORTED_LANGUAGES.includes(stored.preferredLanguage)
    ? stored.preferredLanguage
    : getBrowserLanguage();

  await chrome.storage.local.set({
    timerSecondsByTarget,
    customPhrasesByLanguage
  });

  renderStaticCopy();
  renderTargets();
  renderPhraseEditor();

  elements.languageSwitcher.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("button[data-lang]") : null;
    if (!button) {
      return;
    }

    void switchLanguage(button.dataset.lang);
  });

  elements.targetsContainer.addEventListener("change", (event) => {
    void handleTargetsChange(event);
  });

  elements.targetsContainer.addEventListener("blur", (event) => {
    void handleTargetsChange(event);
  }, true);

  elements.phrasesTextarea.addEventListener("input", handlePhrasesInput);

  elements.savePhrasesButton.addEventListener("click", () => {
    void savePhrases();
  });

  elements.resetPhrasesButton.addEventListener("click", () => {
    void clearCurrentLanguagePhrases();
  });

  elements.resetButton.addEventListener("click", () => {
    void restoreDefaults();
  });
}

void bootstrap();
