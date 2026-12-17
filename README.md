# sunbird-translate-plus

Standalone TypeScript plugin for [Sunbird](https://github.com/sunbird-tools/sunbird) (Phoenix Unlock) that translates Discord messages via Google Translate or Kagi Translate, bundled to [dist/translate-plus.js](./dist/translate-plus.js).

## Features

- **Message context menu (`Translate`):** Right-click or long-press any message with text to show its translation directly underneath via `phoenix.ui.addMessageAccessory`. Press `Translate` again to dismiss the note. Already-target-language messages report `"Already in <Language>"`.
- **Incoming channel auto-translate:** Automatically translates new `MESSAGE_CREATE` messages in comma-separated channel IDs configured in Settings.
- **Outgoing Auto Translate (Desktop):** Intercepts `POST /channels/*/messages` requests via `phoenix.discord.onRequest` and translates outgoing message text before sending.
- **Chat bar button (Desktop):** Adds a Translate icon beside the emoji button that opens the Translate controls and turns Discord green (`0xff23a55a`) while Auto Translate is enabled.
- **Providers:**
  - **Google Translate** (134 input languages, 133 output languages)
  - **Kagi Translate** (`standard` and `best` models, 276 languages, with automatic fallback to Google Translate and mapped language codes on HTTP 429 or missing token)

## Install in Sunbird

Open **Discord -> Settings -> Sunbird -> Plugins** and use one of these options (replace `<owner>/<repo>` with your GitHub fork or repository):

- **+ URL (direct install):** Paste any of these links:
  - Raw `main` bundle: `https://raw.githubusercontent.com/<owner>/<repo>/main/dist/translate-plus.js`
  - GitHub file page (Sunbird converts `blob` links to raw automatically): `https://github.com/<owner>/<repo>/blob/main/dist/translate-plus.js`
  - Tag-pinned bundle: `https://raw.githubusercontent.com/<owner>/<repo>/v0.4.0/dist/translate-plus.js`
- **+ File:** Pick [dist/translate-plus.js](./dist/translate-plus.js) from a local clone.
- **Custom plugin repository (auto-updates from GitHub Releases):** Add `<owner>/<repo>` as a plugin repository in Sunbird. Sunbird reads `external.json` from the latest GitHub Release and verifies `dist/translate-plus.js` against its SHA-256.

> **Note:** GitHub Release asset links (`.../releases/latest/download/translate-plus.js`) are rejected by Sunbird's **+ URL** dialog because `github.com` URLs must use `/blob/` or `/raw/`. Use `raw.githubusercontent.com` or `/blob/` for **+ URL**, or add `<owner>/<repo>` as a custom plugin repository to pull from Releases.

## Sunbird Version Behavior (`v0.8.4` vs `v0.8.5+`)

`translate-plus` adapts automatically at runtime based on which UI APIs your Sunbird build exposes:

| Feature | Sunbird `v0.8.4` (current stable) | Sunbird `v0.8.5+` |
|---|---|---|
| Chat bar button click | Opens `phoenix.ui.openPage` modal with 13.5px `text` labels, interactive `buttons`, and `phoenix.ui.choose` language pickers | Opens `phoenix.ui.showFloatingPanel` (or falls back to `openPage`) with a live `Filter languages` search `field`, 4 native `select` dropdowns, and a native `switch` |
| Settings page (`Settings -> Sunbird -> Plugins`) | Native `select` dropdowns for all 4 language slots, `service`, plus `channels`, `target`, `kagiToken` (`secret`), `showButton`, and `autoTranslate` | Same Settings page, synced bidirectionally with the floating panel |

## Settings Reference

| Key | Type | Default | Purpose |
|---|---|---|---|
| `channels` | `text` | `""` | Comma-separated channel IDs to auto-translate incoming messages in. |
| `target` | `text` | `"en"` | Default incoming target language code (synced into `receivedOutput` when valid). |
| `service` | `select` | `"google"` | `google`, `kagi` (standard), or `kagi-best` (best quality). Switching services clears per-slot overrides. |
| `receivedInput` | `select` | `"auto"` | Source language for incoming messages. |
| `receivedOutput` | `select` | `"en"` | Target language for incoming messages. |
| `sentInput` | `select` | `"auto"` | Source language for outgoing Auto Translate. |
| `sentOutput` | `select` | `"en"` | Target language for outgoing Auto Translate. |
| `kagiToken` | `secret` | `""` | Kagi session token from `kagi.com/settings/user_details` (masked and scrubbed from logs). |
| `showButton` | `switch` | `true` | Shows or hides the Desktop chat bar button. |
| `autoTranslate` | `switch` | `false` | Enables or disables outgoing Auto Translate (Desktop only). |

## Permissions

Declared in [manifest.ts](./manifest.ts):

- `gateway`: Subscribes to `phoenix.gateway.messageCreate` for channel auto-translation.
- `http`: Calls Google Translate (`translate-pa.googleapis.com`) and Kagi Translate (`translate.kagi.com`) via `phoenix.fetch`.
- `discord-write`: Hooks outgoing `POST /channels/*/messages` requests via `phoenix.discord.onRequest` for Auto Translate.

## Development and Build

Requires [Deno](https://deno.com/) 2.x (includes TypeScript 6 type-checking and bundling).

```sh
# Strict TypeScript check against docs/phoenix.d.ts
deno task check

# Build dist/translate-plus.js with // @ banner headers
deno task build

# Optional syntax check with Node
node --check dist/translate-plus.js
```

## Repository Structure

- [manifest.ts](./manifest.ts): Plugin metadata (`Phoenix.Manifest`) used to generate the `// @` header banner.
- [src/index.ts](./src/index.ts): Settings, UI registration (`addComposerButton`, `addMessageAction`, `addMessageAccessory`, `showFloatingPanel`/`openPage`), gateway listener, outgoing request hook, and `onUnload` cleanup.
- [src/languages.ts](./src/languages.ts): Google and Kagi language tables, Kagi-to-Google code mapping, Settings option definitions, and language filter/lookup helpers.
- [src/translate.ts](./src/translate.ts): Google and Kagi translation HTTP requests and fallback logic.
- [build.ts](./build.ts): Bundles `src/index.ts` as an ES2023 IIFE with the `// @` banner into [dist/translate-plus.js](./dist/translate-plus.js) and generates [dist/external.json](./dist/external.json) with its SHA-256.
- [dist/external.json](./dist/external.json): Custom plugin repository manifest attached to releases for `<owner>/<repo>` updates.
- [docs/sunbird-plugins.md](./docs/sunbird-plugins.md): Complete Sunbird JS/TS plugin authoring guide.
- [docs/phoenix.d.ts](./docs/phoenix.d.ts): Full TypeScript declaration file for Sunbird's `phoenix` runtime API.
- [.github/workflows/build.yml](./.github/workflows/build.yml): CI workflow that runs `deno task check`, `deno task build`, `node --check`, verifies `dist/external.json`, uploads artifacts, and attaches `dist/translate-plus.js` and `dist/external.json` to tagged GitHub releases.
