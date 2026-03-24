const BlockerShared = (() => {
  const COUNTDOWN_SECONDS = 15;
  const MIN_TIMER_SECONDS = 0;
  const MAX_TIMER_SECONDS = 60;
  const TARGETS = [
    {
      id: "youtubeShorts",
      labels: {
        ru: "YouTube Shorts",
        en: "YouTube Shorts",
        es: "YouTube Shorts",
        de: "YouTube Shorts"
      },
      descriptions: {
        ru: "Лента Shorts и прямые ссылки на Shorts-видео.",
        en: "Shorts feed and direct Shorts video links.",
        es: "Feed de Shorts y enlaces directos a videos de Shorts.",
        de: "Shorts-Feed und direkte Links zu Shorts-Videos."
      }
    },
    {
      id: "instagramReels",
      labels: {
        ru: "Instagram Reels",
        en: "Instagram Reels",
        es: "Instagram Reels",
        de: "Instagram Reels"
      },
      descriptions: {
        ru: "Reels-лента и прямые ссылки на рилсы.",
        en: "Reels feed and direct reel links.",
        es: "Feed de Reels y enlaces directos a reels.",
        de: "Reels-Feed und direkte Reel-Links."
      }
    },
    {
      id: "tiktok",
      labels: {
        ru: "TikTok",
        en: "TikTok",
        es: "TikTok",
        de: "TikTok"
      },
      descriptions: {
        ru: "Главная лента TikTok и прямые ссылки на видео.",
        en: "TikTok home feed and direct video links.",
        es: "Feed principal de TikTok y enlaces directos a videos.",
        de: "TikTok-Startfeed und direkte Videolinks."
      }
    },
    {
      id: "vkVideo",
      labels: {
        ru: "VK Видео",
        en: "VK Video",
        es: "VK Video",
        de: "VK Video"
      },
      descriptions: {
        ru: "VK Видео и VK Clips на `vk.com` и `vkvideo.ru`.",
        en: "VK Video and VK Clips on `vk.com` and `vkvideo.ru`.",
        es: "VK Video y VK Clips en `vk.com` y `vkvideo.ru`.",
        de: "VK Video und VK Clips auf `vk.com` und `vkvideo.ru`."
      }
    }
  ];
  const SUPPORTED_LANGUAGES = ["ru", "en", "es", "de"];

  function getDefaultEnabledTargets() {
    return Object.fromEntries(TARGETS.map((target) => [target.id, true]));
  }

  function getDefaultTimerSecondsByTarget() {
    return Object.fromEntries(TARGETS.map((target) => [target.id, COUNTDOWN_SECONDS]));
  }

  function getEmptyCustomPhrasesByLanguage() {
    return Object.fromEntries(SUPPORTED_LANGUAGES.map((language) => [language, []]));
  }

  function clampTimerSeconds(rawValue) {
    const numericValue = Number.parseInt(String(rawValue), 10);
    if (!Number.isFinite(numericValue)) {
      return COUNTDOWN_SECONDS;
    }

    return Math.min(MAX_TIMER_SECONDS, Math.max(MIN_TIMER_SECONDS, numericValue));
  }

  function normalizeTimerSecondsByTarget(rawTimers) {
    const defaults = getDefaultTimerSecondsByTarget();

    for (const target of TARGETS) {
      defaults[target.id] = clampTimerSeconds(rawTimers?.[target.id]);
    }

    return defaults;
  }

  function sanitizePhraseLine(rawLine) {
    if (typeof rawLine !== "string") {
      return "";
    }

    return rawLine.replace(/\s+/g, " ").trim().slice(0, 220);
  }

  function normalizeCustomPhrasesByLanguage(rawPhrases) {
    const defaults = getEmptyCustomPhrasesByLanguage();

    for (const language of SUPPORTED_LANGUAGES) {
      const source = Array.isArray(rawPhrases?.[language]) ? rawPhrases[language] : [];
      const uniqueLines = [];
      const seen = new Set();

      for (const rawLine of source) {
        const line = sanitizePhraseLine(rawLine);
        if (!line || seen.has(line)) {
          continue;
        }

        seen.add(line);
        uniqueLines.push(line);

        if (uniqueLines.length >= 40) {
          break;
        }
      }

      defaults[language] = uniqueLines;
    }

    return defaults;
  }

  function getTargetById(targetId) {
    return TARGETS.find((target) => target.id === targetId) || null;
  }

  function getTargetLabel(targetId, language) {
    const target = getTargetById(targetId);
    if (!target) {
      return targetId;
    }

    return target.labels[language] || target.labels.en;
  }

  function getTargetDescription(targetId, language) {
    const target = getTargetById(targetId);
    if (!target) {
      return "";
    }

    return target.descriptions[language] || target.descriptions.en;
  }

  return {
    COUNTDOWN_SECONDS,
    MIN_TIMER_SECONDS,
    MAX_TIMER_SECONDS,
    SUPPORTED_LANGUAGES,
    TARGETS,
    clampTimerSeconds,
    getDefaultEnabledTargets,
    getDefaultTimerSecondsByTarget,
    getEmptyCustomPhrasesByLanguage,
    getTargetById,
    getTargetLabel,
    getTargetDescription,
    normalizeCustomPhrasesByLanguage,
    normalizeTimerSecondsByTarget,
    sanitizePhraseLine
  };
})();
