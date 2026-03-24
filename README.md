# Shorts Blocker

> A browser extension that puts friction between you and addictive short-form video feeds.

![Shorts Blocker preview](assets/preview.png)

Shorts Blocker is a Manifest V3 extension for Chrome and Edge that intercepts short-video feeds before they open and replaces the instant dopamine hit with a deliberate pause screen.

Instead of dropping you straight into the algorithm, it shows a clean interstitial with a rotating message, a countdown timer, and a clear choice: go back, or open the feed anyway.

## Why this exists

Short-form video products are optimized to remove friction:

- one tap to enter
- endless autoplay
- aggressive novelty loops
- almost no natural stopping point

That makes them excellent at stealing attention in tiny chunks that add up fast.

This project adds friction back in.

Not by fully locking the user out, but by creating a moment of interruption long enough to break autopilot.

## What it blocks

Shorts Blocker can intercept:

- `YouTube Shorts`
- `Instagram Reels`
- `TikTok`
- `VK Video / VK Clips`

Each platform can be enabled or disabled independently in the extension settings.

## Core idea

The extension is intentionally opinionated:

- it does not silently hide feeds
- it does not pretend discipline will come from one toggle
- it does not force a full block unless you decide to extend it

Instead, it introduces a small but annoying decision point:

1. You try to open a short-video feed.
2. The extension catches the navigation.
3. A white interstitial screen appears.
4. A message rotates to remind you what you are about to do.
5. The "open anyway" button stays locked behind a countdown.
6. You either back out, or consciously continue.

That is the whole mechanism.

Simple, annoying, effective.

## Features

- Clean minimal interstitial screen instead of a silent redirect.
- Rotating anti-doomscroll messages.
- Multilingual UI: `ru`, `en`, `es`, `de`.
- Per-platform enable / disable settings.
- Per-platform countdown timers from `0` to `60` seconds.
- Custom phrase editor for every supported language.
- Dynamic placeholder support with `{platform}`.
- One-confirmation-per-tab behavior until you leave the feed.
- Local-only settings storage via Chrome extension storage.

## Screenshot

The current interstitial design:

![Shorts Blocker interstitial](assets/preview.png)

## How it works

The extension uses a background service worker to watch top-level navigations and SPA route changes:

- `webNavigation.onBeforeNavigate`
- `webNavigation.onHistoryStateUpdated`

When a supported target is detected, the original navigation is replaced with an internal extension page.

That page:

- reads the current platform
- picks a random phrase
- loads your preferred language
- loads your custom phrases
- applies the timer configured for that platform
- sends you forward only after explicit confirmation

The extension then remembers that approval for the current tab and stays out of the way until you leave the approved short-video context.

## Installation

### Chrome / Edge

1. Open `chrome://extensions` or `edge://extensions`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this folder

### From GitHub

```bash
git clone git@github.com:glesskij277-del/Shorts-video-blok-motivation.git
cd Shorts-video-blok-motivation
```

Then load the folder as an unpacked extension.

## Configuration

Open the extension settings page and configure:

- which platforms should be intercepted
- how long the countdown should be for each one
- which language the UI should use
- your own custom phrases for each language

Custom phrases support the `{platform}` token, so one phrase can adapt to YouTube, TikTok, Reels, or VK automatically.

Example:

```text
Another swipe through {platform}, another chunk of the day gone.
```

## Philosophy

This extension is not trying to be a perfect productivity system.

It is a practical anti-autopilot tool.

The goal is not:

- "never use short videos again"

The goal is:

- "stop entering them unconsciously"

That difference matters.

## Privacy

Shorts Blocker does not need a backend.

It does not send analytics anywhere.

It stores its settings locally in the browser:

- enabled targets
- timers
- selected language
- custom phrases
- tab/session approval state

## Project structure

```text
manifest.json         MV3 manifest
background.js         navigation interception and tab/session logic
shared.js             shared constants, targets, timer and phrase normalization
gate.html/css/js      interstitial screen
options.html/css/js   settings UI
_locales/             extension metadata translations
assets/preview.png    README screenshot
```

## Development

No build step is required.

The project is plain HTML, CSS, and JavaScript for a browser extension:

```bash
open -na "Google Chrome" --args \
  --user-data-dir=/tmp/shorts-blocker-dev \
  --disable-extensions-except="$PWD" \
  --load-extension="$PWD" \
  "https://www.youtube.com/shorts"
```

Useful local checks:

```bash
node --check background.js
node --check shared.js
node --check gate.js
node --check options.js
```

## Good use cases

- you open Shorts automatically without deciding to
- you want a softer intervention than a full website blocker
- you want different friction for different platforms
- you want your own messages instead of generic motivational text

## Not included yet

- sync between browsers / devices
- Firefox packaging
- export / import for settings
- per-platform phrase packs
- strict lockout mode

## Contributing

If you want to extend it, useful next directions are:

- stronger rule matching for mobile / alternate feed routes
- import/export for phrase packs
- stricter focus modes
- better screenshots and store-ready assets
- Firefox support

## License

No license file is included yet. If you want to publish this for contributions and reuse, add a license before inviting outside contributors.
