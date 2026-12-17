# Sunbird JavaScript and TypeScript Plugins

Sunbird runs plugins either as a single JavaScript file inside QuickJS or as a Rust crate compiled to WebAssembly (`sunbird-sdk`). For standalone plugins you keep yourself or share as a `.js` file or HTTPS URL, JavaScript/TypeScript needs no Rust toolchain and exposes the typed `phoenix` global documented in [docs/phoenix.d.ts](./phoenix.d.ts).

Note: Bundled plugins accepted into the upstream `sunbird-tools/sunbird` repository must be written in Rust; JavaScript/TypeScript plugins are for standalone distribution or personal use.

## Quick Start

Save a plugin as `<name>.js` with `// @` metadata lines at the top:

```ts
// @description Adds a word count below long messages
// @version 1.0.0
// @author you
// @permissions gateway

const settings = phoenix.settings.define({
  minWords: {
    type: "number",
    title: "Minimum words",
    description: "Only mark messages with at least this many words",
    default: 80,
  },
  includeBots: {
    type: "switch",
    title: "Include bots",
    default: false,
  },
});

phoenix.hook(phoenix.gateway.messageCreate, {
  before(message) {
    if (!settings.includeBots && message.author.bot) return;

    const words = message.content.trim().split(/\s+/).filter(Boolean).length;
    const minimum = Math.max(1, Math.round(settings.minWords));
    if (words < minimum) return;

    message.content += `\n-# ${words} words`;
  },
});
```

Settings appear on the plugin's page in **Settings -> Sunbird -> Plugins**. Read properties directly on `settings` when you need them (do not cache values), because each property getter returns the user's current choice.

- Use `phoenix.on(...)` to observe an event after Phoenix handles it.
- Use `phoenix.hook(...)` with `before` / `after` to modify payloads in `before` or drop an event by returning `false`.

## Installing, Editing, and Debugging

1. **Install:**
   - **Desktop:** Open **Settings -> Sunbird -> Plugins** and press **+ File** to pick a `.js` file, or **+ URL** for an HTTPS URL (including raw GitHub file links or gists).
   - **Mobile:** Paste the HTTPS URL into the install field on the Plugins page.
2. **Edit live:** Open the plugin's Settings page and press **Edit Code**, then **Save & Reload** to apply changes immediately.
3. **DevTools:** Press `Ctrl+Shift+X` (`Cmd+Shift+X` on macOS) to open Sunbird DevTools. The Console shows `phoenix.log` output and plugin errors, and the prompt at the bottom executes JavaScript in the same runtime (`Object.keys(phoenix)`, `phoenix.commands.list()`, etc.). The DevTools prompt runs with your Discord session.

## Getting TypeScript Types

Reference [docs/phoenix.d.ts](./phoenix.d.ts) in `.js` files with `// @ts-check`:

```js
// @description Example plugin
// @permissions gateway
// @ts-check
/// <reference path="./docs/phoenix.d.ts" />
```

Sunbird reads `// @` directives up to the first non-comment line, so those extra comment lines do not affect runtime loading.

When authoring in TypeScript (`.ts`), bundle into a single IIFE `.js` file targeting `es2023` and keep the `// @` lines at the top of the output file, for example:

```sh
esbuild src/index.ts --bundle --format=iife --target=es2023 --banner:js="..." --outfile=dist/plugin.js
```

Or in Deno (`deno bundle --format iife --platform browser`), as automated in [build.ts](../build.ts).

## Plugin Files and `// @` Directives

An installed JS plugin is a single `.js` file. Sunbird derives its name from the file name (or folder name for `index.js`). Supported top-of-file directives:

| Directive | Meaning |
|---|---|
| `// @description <text>` | Summary shown in Settings. |
| `// @version <semver>` | Version string used by updater checks. |
| `// @author <names>` | Author credit shown in Settings. |
| `// @permissions <list>` | Space-separated permissions requested by the plugin. |
| `// @platform <targets>` | Optional target filter, e.g. `desktop`, `mobile`, or `android,linux-x86_64`. |
| `// @enabled false` | Starts the plugin disabled on first install. |
| `// @warning <text>` | Warning shown before installing from a site index. |
| `// @min-sunbird <version>` | Minimum Sunbird loader build (e.g. `2026.11.27`). |
| `// @min-discord <YYYY-MM-DD>` | Minimum Discord build date (UTC day on Desktop; ignored on mobile). |
| `// @restart` | Indicates changes require restarting Discord. |

### `platform` values

- Groups: `desktop` (Windows, Linux, macOS), `mobile` (Android, iOS)
- OS names: `android`, `ios`, `windows`, `linux`, `macos`
- CPU family / architecture suffixes: `linux-x86`, `linux-arm`, `linux-x86_64`, `linux-arm64`, `android-armv7`, `android-i686` (`aarch64` is an alias for `arm64`)
- Omit `@platform` to allow every client. Unsupported targets show **Unsupported**.

## Permissions Reference

Declare only the permissions a plugin uses. Settings, storage, logging, slash commands, and basic UI require no permissions. Anything else is omitted from `phoenix` or refused unless declared in `// @permissions` (or `permissions` in `manifest.ts`):

| Permission | Access granted |
|---|---|
| `gateway` | Gateway events (`phoenix.gateway`, `phoenix.on`, `phoenix.hook`) and read-only SQL cache queries (`phoenix.stores`). |
| `discord` | Both `discord-read` and `discord-write` (Discord API calls as you, plus request/response interceptors). |
| `discord-read` | GET requests to Discord API endpoints and reading current user info. |
| `discord-write` | Mutating Discord API requests (`POST`/`PATCH`/`DELETE`), request/response interceptors (`onRequest`/`onResponse`), and voice actions. |
| `http` | `phoenix.fetch` requests to external hosts, plus remote images/links drawn by Discord. |
| `messages` | Reading and rewriting local message and composer text (`phoenix.messages`). |
| `gateway-send` | Modifying or dropping outgoing gateway frames (`phoenix.gateway.onSend`). |
| `hooks` | Android host modules (`phoenix.bridge`), raw view trees, plus all permissions above. |
| `native` | Loads the plugin's companion native library (`phoenix.native`) after user confirmation. |

Each plugin page in Settings shows all granted permissions. An update that requests more permissions than the installed copy is refused until the user removes and reinstalls the plugin.

## API Overview

See [docs/phoenix.d.ts](./phoenix.d.ts) for every interface, method signature, and platform note.

| API | Purpose |
|---|---|
| `phoenix.gateway`, `phoenix.on`, `phoenix.hook` | Observe, rewrite, or drop Discord gateway events. |
| `phoenix.ui` | Composer/header/account/server-list buttons, message accessories and context-menu actions, decorations, server tooltips, profile tabs/sections, `choose`, `showSheet`, `openPage`, `showFloatingPanel`, shortcuts, clipboard, toasts, and notifications. |
| `phoenix.commands` | Slash commands in the message box. |
| `phoenix.messages` | Local-only messages and outgoing text interceptors. |
| `phoenix.settings`, `phoenix.storage`, `phoenix.log` | Plugin Settings controls, per-plugin JSON key-value storage, and DevTools logs. |
| `phoenix.stores` | Read-only SQL over Phoenix's local SQLite cache (up to 10,000 rows). |
| `phoenix.discord` | Discord API calls using Phoenix's own session headers, plus `onRequest`/`onResponse` interceptors. |
| `phoenix.fetch` | HTTP client for non-Discord hosts (`res.text()` and `res.json()` are synchronous). |
| `phoenix.bridge` | Raw Android `GuestHost.invoke` module calls. |
| `phoenix.themes` | Inspect and manage `.theme.css` / `.theme.json` themes on Desktop Phoenix and phones. |

## Runtime Notes and Caveats

- **Optional / platform-specific APIs:** Members marked `?` in [docs/phoenix.d.ts](./phoenix.d.ts) may be absent on some OSes or older Sunbird releases. Check existence before calling (for example `typeof phoenix.ui.showFloatingPanel === "function"` or `phoenix.ui.addShortcut?.(...)`).
- **Credentials in settings:** Always use `type: "secret"` for tokens and API keys. Sunbird masks the input in UI and scrubs its value from console logs.
- **Large integer IDs:** Rewritten gateway payloads are re-serialized through JSON, so integers above `2^53` lose precision. Typed gateway payloads expose Discord snowflake IDs as strings.
- **Cleanup on unload:** Settings, hooks, and commands unregister automatically on unload/reload. Undo any other state or open handles (`button()`, `panel.close()`, `page.close()`, `accessory()`, `action()`) inside `phoenix.onUnload(...)`.
- **QuickJS environment:** QuickJS is not a browser or Node.js runtime. DOM APIs and Web globals such as `URLSearchParams`, `setTimeout`, or `fetch` (as a global) do not exist unless provided on `phoenix` (`phoenix.fetch`, `phoenix.sleep`, etc.).
- **Synchronous `FetchResponse` methods:** In Sunbird's QuickJS runtime, `res.text()` and `res.json()` return strings/parsed objects directly rather than Promises.
