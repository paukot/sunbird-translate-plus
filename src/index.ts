/// <reference path="../docs/phoenix.d.ts" />

import {
  type LanguageEntry,
  type LanguageKey,
  type LanguageSlot,
  type Service,
  SETTINGS_INPUT_CODES,
  SETTINGS_INPUT_OPTIONS,
  SETTINGS_OUTPUT_CODES,
  SETTINGS_OUTPUT_OPTIONS,
  baseLanguage,
  filterLanguages,
  languagesFor,
} from "./languages.ts";
import { languageName, translateText } from "./translate.ts";

const MAX_NOTES = 512;
const ON_TINT = 0xff23a55a;

// Vencord's translate icon.
const ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 96 960 960"><path fill="#000" d="m475 976 181-480h82l186 480h-87l-41-126H604l-47 126h-82Zm151-196h142l-70-194h-2l-70 194Zm-466 76-55-55 204-204q-38-44-67.5-88.5T190 416h87q17 33 37.5 62.5T361 539q45-47 75-97.5T487 336H40v-80h280v-80h80v80h280v80H567q-22 69-58.5 135.5T419 598l98 99-30 81-127-122-200 200Z"/></svg>';

const LANGUAGES: readonly LanguageSlot[] = [
  {
    key: "receivedInput",
    input: true,
    title: "Language incoming messages are translated from",
    fallback: () => "auto",
  },
  {
    key: "receivedOutput",
    input: false,
    title: "Language incoming messages are translated to",
    fallback: () => {
      const target = String(settings.target || "").trim();
      return target || "en";
    },
  },
  {
    key: "sentInput",
    input: true,
    title: "Language your messages are translated from",
    fallback: () => "auto",
  },
  {
    key: "sentOutput",
    input: false,
    title: "Language your messages are translated to",
    fallback: () => "en",
  },
];

const isDesktop = (): boolean =>
  phoenix.platform === "linux" ||
  phoenix.platform === "windows" ||
  phoenix.platform === "macos";

const supportsPageControls = (): boolean =>
  typeof phoenix.ui.showFloatingPanel === "function";

const notes = new Map<string, string>();
let button: Phoenix.ButtonRemover | null = null;
let sendHook: Phoenix.Remover | null = null;
let page: Phoenix.PageHandle | null = null;
let panel: Phoenix.FloatingPanelHandle | null = null;
let filterQuery = "";

const settings = phoenix.settings.define({
  channels: {
    type: "text",
    title: "Channels",
    description: "Channel IDs to translate, separated by commas",
    default: "",
  },
  target: {
    type: "text",
    title: "Target language",
    description:
      "Language code to translate into, like en or de, until one is picked in the Translate panel",
    default: "en",
    onChange(val: string) {
      phoenix.storage.delete("receivedOutput");
      const trimmed = val.trim();
      if (SETTINGS_OUTPUT_CODES.has(trimmed)) {
        settings.receivedOutput = trimmed;
      }
    },
  },
  service: {
    type: "select",
    title: "Service",
    default: "google",
    options: [
      { value: "google", label: "Google Translate" },
      { value: "kagi", label: "Kagi, standard quality" },
      { value: "kagi-best", label: "Kagi, best quality (about 10x the usage)" },
    ],
    onChange() {
      for (const lang of LANGUAGES) {
        phoenix.storage.delete(lang.key);
      }
    },
  },
  receivedInput: {
    type: "select",
    title: "Language incoming messages are translated from",
    default: "auto",
    options: SETTINGS_INPUT_OPTIONS,
    onChange(picked: string) {
      phoenix.storage.set("receivedInput", picked);
    },
  },
  receivedOutput: {
    type: "select",
    title: "Language incoming messages are translated to",
    default: "en",
    options: SETTINGS_OUTPUT_OPTIONS,
    onChange(picked: string) {
      phoenix.storage.set("receivedOutput", picked);
    },
  },
  sentInput: {
    type: "select",
    title: "Language your messages are translated from",
    default: "auto",
    options: SETTINGS_INPUT_OPTIONS,
    onChange(picked: string) {
      phoenix.storage.set("sentInput", picked);
    },
  },
  sentOutput: {
    type: "select",
    title: "Language your messages are translated to",
    default: "en",
    options: SETTINGS_OUTPUT_OPTIONS,
    onChange(picked: string) {
      phoenix.storage.set("sentOutput", picked);
    },
  },
  kagiToken: {
    type: "secret",
    title: "Kagi session token",
    description: "The token from the Session Link in kagi.com/settings/user_details",
    default: "",
  },
  showButton: {
    type: "switch",
    title: "Show the chat bar button",
    description: "A button beside the message box that opens the Translate panel. Desktop only",
    default: true,
    onChange() {
      syncButton();
    },
  },
  autoTranslate: {
    type: "switch",
    title: "Auto Translate",
    description: "Automatically translate your messages before sending. Desktop only",
    default: false,
    onChange(on: boolean) {
      syncAutoTranslate(on);
    },
  },
});

function currentService(): Service {
  const s = settings.service;
  if (s === "kagi" || s === "kagi-best") return s;
  return "google";
}

function getSettingLanguage(key: LanguageKey): string {
  switch (key) {
    case "receivedInput":
      return settings.receivedInput;
    case "receivedOutput":
      return settings.receivedOutput;
    case "sentInput":
      return settings.sentInput;
    case "sentOutput":
      return settings.sentOutput;
  }
}

function setSettingLanguage(key: LanguageKey, code: string): void {
  switch (key) {
    case "receivedInput":
      settings.receivedInput = code;
      break;
    case "receivedOutput":
      settings.receivedOutput = code;
      break;
    case "sentInput":
      settings.sentInput = code;
      break;
    case "sentOutput":
      settings.sentOutput = code;
      break;
  }
}

function getLanguage(lang: LanguageSlot): string {
  const saved = phoenix.storage.get<unknown>(lang.key);
  if (typeof saved === "string" && saved.length > 0) {
    return saved;
  }
  const configured = getSettingLanguage(lang.key);
  if (configured.length > 0) {
    return configured;
  }
  return lang.fallback();
}

function setLanguage(lang: LanguageSlot, code: string): void {
  phoenix.storage.set(lang.key, code);
  const allowed = lang.input ? SETTINGS_INPUT_CODES : SETTINGS_OUTPUT_CODES;
  if (allowed.has(code)) {
    setSettingLanguage(lang.key, code);
  }
}

const accessory = phoenix.ui.addMessageAccessory({
  placement: "content",
  priority: 0,
  render(ctx) {
    return notes.get(ctx.messageId) ?? null;
  },
});

function showUnder(messageId: string, text: string): void {
  notes.delete(messageId);
  notes.set(messageId, text);
  while (notes.size > MAX_NOTES) {
    const oldest = notes.keys().next().value;
    if (oldest === undefined) break;
    notes.delete(oldest);
  }
  accessory.update?.(messageId);
}

function clearUnder(messageId: string): void {
  if (notes.delete(messageId)) {
    accessory.update?.(messageId);
  }
}

function formatError(err: unknown): string {
  if (err instanceof Error && err.message) return err.message;
  return String(err);
}

async function translateMessage(
  messageId: string,
  content: string | null | undefined,
  quiet: boolean,
): Promise<void> {
  const trimmed = String(content ?? "").trim();
  if (!trimmed) return;
  const source = getLanguage(LANGUAGES[0]);
  const target = getLanguage(LANGUAGES[1]);
  try {
    const result = await translateText(
      currentService(),
      settings.kagiToken,
      trimmed,
      source,
      target,
      true,
    );
    if (
      baseLanguage(result.from) === baseLanguage(target) ||
      result.text.trim() === trimmed
    ) {
      if (!quiet) {
        const name = await languageName(baseLanguage(target));
        showUnder(messageId, `Already in ${name}`);
      }
      return;
    }
    showUnder(
      messageId,
      result.label ? `${result.text} (${result.label})` : result.text,
    );
  } catch (err) {
    const message = formatError(err);
    if (!quiet) {
      showUnder(messageId, `Translation failed: ${message}`);
    } else {
      phoenix.log.warn(`translating ${messageId}: ${message}`);
    }
  }
}

async function pickLanguage(
  lang: LanguageSlot,
  slice: readonly LanguageEntry[],
): Promise<void> {
  try {
    const idx = await phoenix.ui.choose({
      title: lang.title,
      options: slice.map(([, label]) => label),
    });
    if (idx >= 0 && idx < slice.length) {
      setLanguage(lang, slice[idx][0]);
      openPanel();
    }
  } catch (err) {
    const message = formatError(err);
    phoenix.log.error(`choose failed: ${message}`);
    phoenix.ui.toast(`Language picker failed: ${message}`);
  }
}

function panelSections(): Phoenix.PageSection[] {
  const table = languagesFor(currentService());
  if (supportsPageControls()) {
    const sections: Phoenix.PageSection[] = [
      {
        type: "field",
        title: "Filter languages",
        value: filterQuery,
        onInput(text) {
          filterQuery = text;
          refreshPanel();
        },
      },
    ];
    for (const lang of LANGUAGES) {
      const slice = lang.input ? table : table.slice(1);
      const current = getLanguage(lang);
      const value = slice.some(([code]) => code === current) ? current : slice[0][0];
      const filtered = filterLanguages(slice, value, filterQuery);
      sections.push({
        type: "select",
        title: lang.title,
        value,
        options: filtered.map(([code, label]) => ({ value: code, label })),
        onChange(picked) {
          setLanguage(lang, picked);
          refreshPanel();
        },
      });
    }
    sections.push({
      type: "switch",
      title: "Auto Translate",
      description: "Automatically translate your messages before sending",
      value: settings.autoTranslate,
      onToggle(on) {
        settings.autoTranslate = on;
        syncAutoTranslate(on);
        refreshPanel();
      },
    });
    return sections;
  }

  const sections: Phoenix.PageSection[] = [];
  for (const lang of LANGUAGES) {
    const slice = lang.input ? table : table.slice(1);
    const current = getLanguage(lang);
    const currentEntry = slice.find(([code]) => code === current) ?? slice[0];
    sections.push({
      type: "text",
      text: lang.title,
    });
    sections.push({
      type: "buttons",
      buttons: [
        {
          label: currentEntry[1],
          onPress() {
            void pickLanguage(lang, slice);
          },
        },
      ],
    });
  }
  const autoOn = settings.autoTranslate;
  sections.push({
    type: "text",
    text: "Auto Translate",
  });
  sections.push({
    type: "buttons",
    buttons: [
      {
        label: autoOn ? "Auto Translate: On" : "Auto Translate: Off",
        onPress() {
          const next = !settings.autoTranslate;
          settings.autoTranslate = next;
          syncAutoTranslate(next);
          openPanel();
        },
      },
    ],
  });
  return sections;
}

function refreshPanel(): void {
  if (panel) {
    if (!panel.update({ title: "Translate", sections: panelSections() })) {
      panel = null;
    }
    return;
  }
  if (page) {
    openPanel();
  }
}

function openPanel(): void {
  try {
    if (supportsPageControls() && phoenix.ui.showFloatingPanel) {
      if (panel) {
        panel.close();
        panel = null;
        return;
      }
      filterQuery = "";
      const opened = phoenix.ui.showFloatingPanel({
        title: "Translate",
        sections: panelSections(),
        onClose() {
          panel = null;
          filterQuery = "";
        },
      });
      if (opened.minimize(false)) {
        panel = opened;
        return;
      }
    }
    page = phoenix.ui.openPage({
      title: "Translate",
      sections: panelSections(),
    });
  } catch (err) {
    const message = formatError(err);
    phoenix.log.error(`openPage failed: ${message}`);
    phoenix.ui.toast(`Translate panel failed: ${message}`);
  }
}

function syncButton(): void {
  if (!settings.showButton || !isDesktop()) {
    if (button) {
      button();
      button = null;
    }
    return;
  }
  const active = Boolean(sendHook);
  if (button) {
    button.update({ tint: active ? ON_TINT : null });
    return;
  }
  button = phoenix.ui.addComposerButton({
    icon: ICON,
    label: "Open Translate Panel",
    tint: active ? ON_TINT : undefined,
    onPress() {
      openPanel();
    },
  });
}

interface OutgoingMessagePayload {
  content?: unknown;
  [key: string]: unknown;
}

function syncAutoTranslate(on: boolean): void {
  if (!on || !isDesktop()) {
    if (sendHook) {
      sendHook();
      sendHook = null;
    }
    button?.update({ tint: null });
    return;
  }
  if (!sendHook) {
    sendHook = phoenix.discord.onRequest(
      { method: "POST", pathPrefix: "/channels/", pathSuffix: "/messages" },
      async (req) => {
        if (!settings.autoTranslate) return;
        const bare = req.path.split(/[?#]/)[0];
        if (!/^\/channels\/\d+\/messages$/.test(bare)) return;
        const payload = req.json<OutgoingMessagePayload | null>();
        if (!payload || typeof payload.content !== "string") return;
        const content = payload.content;
        if (!content.trim()) return;
        const source = getLanguage(LANGUAGES[2]);
        const target = getLanguage(LANGUAGES[3]);
        if (source !== "auto" && source.toLowerCase() === target.toLowerCase()) {
          return;
        }
        try {
          const result = await translateText(
            currentService(),
            settings.kagiToken,
            content,
            source,
            target,
            false,
          );
          if (result.text !== content) {
            return { body: { ...payload, content: result.text } };
          }
        } catch (err) {
          phoenix.ui.toast(`Translation failed: ${formatError(err)}`);
        }
      },
    );
  }
  button?.update({ tint: ON_TINT });
}

const action = phoenix.ui.addMessageAction({
  label: "Translate",
  priority: 0,
  visible(ctx) {
    return Boolean(ctx.message?.content?.trim());
  },
  onPress(ctx) {
    if (!ctx.messageId) return;
    if (notes.has(ctx.messageId)) {
      clearUnder(ctx.messageId);
      return;
    }
    void translateMessage(ctx.messageId, ctx.message?.content, false);
  },
});

phoenix.on(phoenix.gateway.messageCreate, (msg) => {
  if (!msg?.id || !msg.channel_id) return;
  const listed = settings.channels
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  if (!listed.includes(msg.channel_id)) return;
  void translateMessage(msg.id, msg.content, true);
});

syncAutoTranslate(settings.autoTranslate);
syncButton();

phoenix.onUnload(() => {
  if (panel) {
    panel.close();
    panel = null;
  }
  if (page) {
    page.close();
    page = null;
  }
  if (button) {
    button();
    button = null;
  }
  if (sendHook) {
    sendHook();
    sendHook = null;
  }
  accessory();
  action();
});
