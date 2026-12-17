/// <reference path="../docs/phoenix.d.ts" />

import { type Service, googleCode, knownLanguageName } from "./languages.ts";

export const GOOGLE_KEY = "AIzaSyDLEeFI5OtFBwYBIoK_jj5m32rZK5CkCXA";

export interface Translation {
  readonly text: string;
  readonly from: string;
  readonly label: string;
}

interface GoogleSupportedLanguagesResponse {
  readonly sourceLanguages?: readonly {
    readonly language?: string;
    readonly name?: string;
  }[];
}

interface GoogleTranslateResponse {
  readonly translation?: unknown;
  readonly sourceLanguage?: unknown;
}

interface KagiDetectedLanguage {
  readonly iso?: string;
  readonly label?: string;
}

interface KagiTranslateResponse {
  readonly translation?: unknown;
  readonly detected_language?: KagiDetectedLanguage;
}

let cachedLanguageNames: Readonly<Record<string, string>> | null = null;

async function fetchLanguageNames(): Promise<Readonly<Record<string, string>>> {
  if (cachedLanguageNames) {
    return cachedLanguageNames;
  }
  try {
    const res = await phoenix.fetch(
      `https://translate-pa.googleapis.com/v1/supportedLanguages?client=gtx&display_language=en&key=${GOOGLE_KEY}`,
    );
    if (res.status !== 200) return {};
    const parsed = res.json<GoogleSupportedLanguagesResponse>();
    const map: Record<string, string> = {};
    if (parsed && Array.isArray(parsed.sourceLanguages)) {
      for (const entry of parsed.sourceLanguages) {
        if (entry && entry.language && entry.name) {
          map[entry.language] = entry.name;
        }
      }
    }
    cachedLanguageNames = map;
    return map;
  } catch {
    return {};
  }
}

export async function languageName(code: string): Promise<string> {
  const known = knownLanguageName(code);
  if (known) return known;
  if (!code) return "";
  const map = await fetchLanguageNames();
  return map[code] ?? code;
}

export async function translateGoogle(
  text: string,
  source: string,
  target: string,
  needLabel: boolean,
): Promise<Translation> {
  const query = [
    ["params.client", "gtx"],
    ["dataTypes", "TRANSLATION"],
    ["key", GOOGLE_KEY],
    ["query.sourceLanguage", source],
    ["query.targetLanguage", target],
    ["query.text", text],
  ]
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join("&");
  const res = await phoenix.fetch(
    `https://translate-pa.googleapis.com/v1/translate?${query}`,
  );
  if (res.status !== 200) {
    throw new Error(`Google answered ${res.status}`);
  }
  let parsed: GoogleTranslateResponse;
  try {
    parsed = res.json<GoogleTranslateResponse>();
  } catch {
    throw new Error("Google answered something that is not JSON");
  }
  if (!parsed || typeof parsed.translation !== "string") {
    throw new Error("Google answered something that is not JSON");
  }
  const from = typeof parsed.sourceLanguage === "string" ? parsed.sourceLanguage : "";
  const label = needLabel ? await languageName(from) : "";
  return { text: parsed.translation, from, label };
}

export async function translateKagi(
  token: string,
  best: boolean,
  text: string,
  source: string,
  target: string,
  needLabel: boolean,
): Promise<Translation> {
  const res = await phoenix.fetch(
    `https://translate.kagi.com/api/translate?token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        source_lang: source,
        target_lang: target,
        skip_definition: true,
        model: best ? "best" : "standard",
      }),
    },
  );
  if (res.status === 429) {
    phoenix.log.warn("Kagi quota exceeded, using Google");
    return translateGoogle(text, googleCode(source), googleCode(target), needLabel);
  }
  if (res.status === 401 || res.status === 403) {
    throw new Error("Kagi rejected the session token");
  }
  if (res.status !== 200) {
    const snippet = String(res.text() || "").trim();
    if (snippet) {
      phoenix.log.warn(`Kagi answered ${res.status}: ${snippet}`);
    }
    throw new Error(`Kagi answered ${res.status}`);
  }
  let parsed: KagiTranslateResponse;
  try {
    parsed = res.json<KagiTranslateResponse>();
  } catch {
    throw new Error("Kagi answered something that is not JSON");
  }
  if (!parsed || typeof parsed.translation !== "string") {
    throw new Error("Kagi answered something that is not JSON");
  }
  let from = "";
  let label = "";
  if (parsed.detected_language) {
    from = parsed.detected_language.iso ?? "";
    label = parsed.detected_language.label ?? "";
  } else if (source !== "auto") {
    from = source;
    label = needLabel ? await languageName(from) : "";
  }
  return { text: parsed.translation, from, label };
}

export async function translateText(
  service: Service,
  kagiToken: string,
  text: string,
  source: string,
  target: string,
  needLabel: boolean,
): Promise<Translation> {
  if (service === "google") {
    return translateGoogle(text, source, target, needLabel);
  }
  const token = kagiToken.trim();
  if (!token) {
    phoenix.log.warn("Kagi is selected without a session token, using Google");
    return translateGoogle(text, googleCode(source), googleCode(target), needLabel);
  }
  return translateKagi(token, service === "kagi-best", text, source, target, needLabel);
}
