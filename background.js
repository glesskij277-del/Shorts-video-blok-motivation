importScripts("shared.js");

const GATE_PAGE = "gate.html";
const SETTINGS_DEFAULTS = {
  enabledTargets: BlockerShared.getDefaultEnabledTargets()
};
const STATE_DEFAULTS = {
  approvedTargetsByTab: {},
  bypassedTargetsByTab: {},
  recentRedirects: {}
};
const BYPASS_TTL_MS = 15_000;
const REDIRECT_TTL_MS = 2_000;

function parseUrl(rawUrl) {
  try {
    return new URL(rawUrl);
  } catch {
    return null;
  }
}

function isGateUrl(rawUrl) {
  return typeof rawUrl === "string" && rawUrl.startsWith(chrome.runtime.getURL(GATE_PAGE));
}

function normalizeYouTubeShorts(url) {
  if (!["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
    return null;
  }

  if (url.pathname !== "/shorts" && !url.pathname.startsWith("/shorts/")) {
    return null;
  }

  url.hash = "";
  return url.toString();
}

function normalizeInstagramReel(url) {
  if (!["instagram.com", "www.instagram.com", "m.instagram.com"].includes(url.hostname)) {
    return null;
  }

  if (
    url.pathname === "/reels/" ||
    url.pathname === "/reels" ||
    url.pathname.startsWith("/reel/") ||
    url.pathname.startsWith("/reels/")
  ) {
    url.hash = "";
    return url.toString();
  }

  return null;
}

function normalizeTikTok(url) {
  if (!["tiktok.com", "www.tiktok.com", "m.tiktok.com"].includes(url.hostname)) {
    return null;
  }

  if (
    url.pathname === "/" ||
    url.pathname.startsWith("/foryou") ||
    url.pathname.startsWith("/@") ||
    url.pathname.startsWith("/t/")
  ) {
    url.hash = "";
    return url.toString();
  }

  return null;
}

function normalizeVkVideo(url) {
  const isVk = ["vk.com", "m.vk.com"].includes(url.hostname);
  const isVkVideo = url.hostname === "vkvideo.ru";
  if (!isVk && !isVkVideo) {
    return null;
  }

  if (
    url.pathname.startsWith("/video") ||
    url.pathname.startsWith("/videos") ||
    url.pathname.startsWith("/clip") ||
    url.pathname.startsWith("/clips")
  ) {
    url.hash = "";
    return url.toString();
  }

  return null;
}

const MATCHERS = [
  {
    id: "youtubeShorts",
    normalize: normalizeYouTubeShorts
  },
  {
    id: "instagramReels",
    normalize: normalizeInstagramReel
  },
  {
    id: "tiktok",
    normalize: normalizeTikTok
  },
  {
    id: "vkVideo",
    normalize: normalizeVkVideo
  }
];

function pruneState(state) {
  const now = Date.now();
  let didChange = false;

  for (const [tabId, bypass] of Object.entries(state.bypassedTargetsByTab)) {
    if (!bypass || bypass.expiresAt <= now) {
      delete state.bypassedTargetsByTab[tabId];
      didChange = true;
    }
  }

  for (const [tabId, redirect] of Object.entries(state.recentRedirects)) {
    if (!redirect || redirect.expiresAt <= now) {
      delete state.recentRedirects[tabId];
      didChange = true;
    }
  }

  return didChange;
}

async function readState() {
  const state = await chrome.storage.session.get(STATE_DEFAULTS);
  if (pruneState(state)) {
    await chrome.storage.session.set(state);
  }
  return state;
}

async function readSettings() {
  const stored = await chrome.storage.local.get(SETTINGS_DEFAULTS);
  return {
    enabledTargets: {
      ...BlockerShared.getDefaultEnabledTargets(),
      ...stored.enabledTargets
    }
  };
}

async function updateState(mutator) {
  const state = await readState();
  mutator(state);
  pruneState(state);
  await chrome.storage.session.set(state);
  return state;
}

function clearTabState(state, tabId) {
  const key = String(tabId);
  delete state.approvedTargetsByTab[key];
  delete state.bypassedTargetsByTab[key];
  delete state.recentRedirects[key];
}

function buildGateUrl(target, tabId, targetId) {
  const params = new URLSearchParams({
    target,
    tabId: String(tabId),
    targetId
  });

  return chrome.runtime.getURL(`${GATE_PAGE}?${params.toString()}`);
}

function matchInterceptTarget(rawUrl, enabledTargets) {
  const url = parseUrl(rawUrl);
  if (!url) {
    return null;
  }

  for (const matcher of MATCHERS) {
    if (!enabledTargets[matcher.id]) {
      continue;
    }

    const normalized = matcher.normalize(new URL(url.toString()));
    if (normalized) {
      return {
        targetId: matcher.id,
        url: normalized
      };
    }
  }

  return null;
}

function matchKnownTarget(rawUrl) {
  const url = parseUrl(rawUrl);
  if (!url) {
    return null;
  }

  for (const matcher of MATCHERS) {
    const normalized = matcher.normalize(new URL(url.toString()));
    if (normalized) {
      return {
        targetId: matcher.id,
        url: normalized
      };
    }
  }

  return null;
}

async function clearSessionIfNeeded(tabId, url) {
  if (isGateUrl(url)) {
    await updateState((state) => {
      delete state.recentRedirects[String(tabId)];
    });
    return;
  }

  const settings = await readSettings();
  if (matchInterceptTarget(url, settings.enabledTargets)) {
    return;
  }

  await updateState((state) => {
    clearTabState(state, tabId);
  });
}

async function routeToGate(tabId, interceptTarget) {
  const key = String(tabId);

  await updateState((state) => {
    state.recentRedirects[key] = {
      ...interceptTarget,
      expiresAt: Date.now() + REDIRECT_TTL_MS
    };
    delete state.approvedTargetsByTab[key];
    delete state.bypassedTargetsByTab[key];
  });

  try {
    await chrome.tabs.update(tabId, {
      url: buildGateUrl(interceptTarget.url, tabId, interceptTarget.targetId)
    });
  } catch {
    await updateState((state) => {
      delete state.recentRedirects[key];
    });
  }
}

async function maybeInterceptNavigation(details) {
  if (details.frameId !== 0 || details.tabId < 0 || !details.url) {
    return;
  }

  if (isGateUrl(details.url)) {
    return;
  }

  const settings = await readSettings();
  const interceptTarget = matchInterceptTarget(details.url, settings.enabledTargets);
  if (!interceptTarget) {
    await clearSessionIfNeeded(details.tabId, details.url);
    return;
  }

  const state = await readState();
  const key = String(details.tabId);

  const bypass = state.bypassedTargetsByTab[key];
  if (bypass && bypass.url === interceptTarget.url && bypass.targetId === interceptTarget.targetId) {
    await updateState((draft) => {
      draft.approvedTargetsByTab[key] = interceptTarget.targetId;
      delete draft.bypassedTargetsByTab[key];
      delete draft.recentRedirects[key];
    });
    return;
  }

  if (state.approvedTargetsByTab[key] === interceptTarget.targetId) {
    return;
  }

  const recentRedirect = state.recentRedirects[key];
  if (
    recentRedirect &&
    recentRedirect.url === interceptTarget.url &&
    recentRedirect.targetId === interceptTarget.targetId
  ) {
    return;
  }

  await routeToGate(details.tabId, interceptTarget);
}

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  void maybeInterceptNavigation(details);
});

chrome.webNavigation.onHistoryStateUpdated.addListener((details) => {
  void maybeInterceptNavigation(details);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (!changeInfo.url) {
    return;
  }

  void clearSessionIfNeeded(tabId, changeInfo.url);
});

chrome.tabs.onRemoved.addListener((tabId) => {
  void updateState((state) => {
    clearTabState(state, tabId);
  });
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "open-blocked-target") {
    void (async () => {
      const tabId = Number(message.tabId);
      const interceptTarget = matchKnownTarget(message.target);

      if (!Number.isInteger(tabId) || !interceptTarget || interceptTarget.targetId !== message.targetId) {
        sendResponse({
          ok: false,
          error: "invalid_target"
        });
        return;
      }

      const key = String(tabId);

      await updateState((state) => {
        state.approvedTargetsByTab[key] = interceptTarget.targetId;
        state.bypassedTargetsByTab[key] = {
          ...interceptTarget,
          expiresAt: Date.now() + BYPASS_TTL_MS
        };
        delete state.recentRedirects[key];
      });

      try {
        await chrome.tabs.update(tabId, {
          url: interceptTarget.url
        });
        sendResponse({
          ok: true
        });
      } catch (error) {
        await updateState((state) => {
          clearTabState(state, tabId);
        });

        sendResponse({
          ok: false,
          error: error instanceof Error ? error.message : "tab_update_failed"
        });
      }
    })();

    return true;
  }

  if (message?.type === "open-options-page") {
    void chrome.runtime.openOptionsPage();
    sendResponse({
      ok: true
    });
    return false;
  }

  return false;
});
