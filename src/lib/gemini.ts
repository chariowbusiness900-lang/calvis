import {
  ERROR_MESSAGES,
  GEMINI_API_BASE,
  MAX_CONTEXT_MESSAGES,
  SYSTEM_INSTRUCTION,
} from "@/lib/constants";
import type {
  GeminiContent,
  GeminiErrorInfo,
  GeminiErrorKind,
  GeminiModel,
  Temperature,
} from "@/types/api";
import type { ChatMessage, ChatSource } from "@/types/chat";

const EXCLUDED_MODEL_TERMS = ["embedding", "image", "tts", "veo"] as const;
const SAFETY_FINISH_REASONS = new Set([
  "SAFETY",
  "RECITATION",
  "BLOCKLIST",
  "PROHIBITED_CONTENT",
  "SPII",
  "IMAGE_SAFETY",
]);

export class GeminiApiError extends Error {
  readonly kind: GeminiErrorKind;
  readonly status?: number;

  constructor(kind: GeminiErrorKind, message: string, status?: number) {
    super(message);
    this.name = "GeminiApiError";
    this.kind = kind;
    this.status = status;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function asNumber(value: unknown): number | undefined {
  return typeof value === "number" ? value : undefined;
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return (await response.json()) as unknown;
  } catch {
    return null;
  }
}

function apiUrl(path: string): string {
  return `${GEMINI_API_BASE}/${path}`;
}

function throwForStatus(status: number): never {
  if (status === 400 || status === 401 || status === 403) {
    throw new GeminiApiError("invalid_key", ERROR_MESSAGES.invalidKey, status);
  }
  if (status === 429) {
    throw new GeminiApiError("quota", ERROR_MESSAGES.quotaExceeded, status);
  }
  if (status === 404) {
    throw new GeminiApiError("model_unavailable", ERROR_MESSAGES.modelUnavailable, status);
  }
  if (status >= 500) {
    throw new GeminiApiError("server", ERROR_MESSAGES.server, status);
  }
  throw new GeminiApiError("unknown", ERROR_MESSAGES.generic, status);
}

/**
 * La clé voyage dans l'en-tête x-goog-api-key et non dans l'URL :
 * une URL finit dans les historiques, les journaux et les outils de développement.
 */
async function request(
  url: string,
  key: string,
  init: RequestInit & { headers: Record<string, string> },
): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers: { ...init.headers, "x-goog-api-key": key },
    });
  } catch {
    throw new GeminiApiError("network", ERROR_MESSAGES.network);
  }

  const payload = await readJson(response);
  if (response.ok) return payload;
  return throwForStatus(response.status);
}

function isExcludedModel(id: string, displayName: string): boolean {
  const haystack = `${id} ${displayName}`.toLowerCase();
  return EXCLUDED_MODEL_TERMS.some((term) => haystack.includes(term));
}

function sortModels(models: GeminiModel[]): GeminiModel[] {
  return [...models].sort((a, b) => {
    const aIs35 = a.id.includes("3.5");
    const bIs35 = b.id.includes("3.5");
    if (aIs35 !== bIs35) return aIs35 ? -1 : 1;
    return a.id.localeCompare(b.id);
  });
}

export async function fetchModels(key: string): Promise<GeminiModel[]> {
  const payload = await request(`${apiUrl("models")}?pageSize=1000`, key, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  const rawModels: readonly unknown[] =
    isRecord(payload) && Array.isArray(payload.models) ? payload.models : [];

  const models: GeminiModel[] = [];
  const seen = new Set<string>();

  for (const item of rawModels) {
    if (!isRecord(item)) continue;
    const name = asString(item.name);
    if (!name) continue;

    const methods: string[] = Array.isArray(item.supportedGenerationMethods)
      ? item.supportedGenerationMethods.filter(
          (method): method is string => typeof method === "string",
        )
      : [];
    if (!methods.includes("generateContent")) continue;

    const id = name.startsWith("models/") ? name.slice("models/".length) : name;
    const displayName = asString(item.displayName) ?? id;
    if (!id || seen.has(id) || isExcludedModel(id, displayName)) continue;
    seen.add(id);

    const model: GeminiModel = { id, displayName, supportedGenerationMethods: methods };
    const description = asString(item.description);
    const version = asString(item.version);
    const inputTokenLimit = asNumber(item.inputTokenLimit);
    const outputTokenLimit = asNumber(item.outputTokenLimit);
    if (description !== undefined) model.description = description;
    if (version !== undefined) model.version = version;
    if (inputTokenLimit !== undefined) model.inputTokenLimit = inputTokenLimit;
    if (outputTokenLimit !== undefined) model.outputTokenLimit = outputTokenLimit;
    models.push(model);
  }

  return sortModels(models);
}

function toContents(messages: ChatMessage[]): GeminiContent[] {
  const merged: GeminiContent[] = [];
  for (const message of messages.slice(-MAX_CONTEXT_MESSAGES)) {
    if (message.content.trim() === "") continue;
    const role: GeminiContent["role"] = message.role === "model" ? "model" : "user";
    const last = merged[merged.length - 1];
    if (last && last.role === role) {
      last.parts.push({ text: message.content });
      continue;
    }
    merged.push({ role, parts: [{ text: message.content }] });
  }
  while (merged[0]?.role === "model") merged.shift();
  return merged;
}

function extractText(payload: unknown): string | null {
  if (!isRecord(payload)) return null;

  const feedback = isRecord(payload.promptFeedback) ? payload.promptFeedback : null;
  if (feedback && asString(feedback.blockReason)) return null;

  const candidates: readonly unknown[] = Array.isArray(payload.candidates)
    ? payload.candidates
    : [];
  const first = candidates[0];
  if (!isRecord(first)) return null;

  const finishReason = asString(first.finishReason);
  if (finishReason && SAFETY_FINISH_REASONS.has(finishReason)) return null;

  const content = isRecord(first.content) ? first.content : null;
  const parts: readonly unknown[] = content && Array.isArray(content.parts) ? content.parts : [];
  const text = parts
    .filter(isRecord)
    .map((part) => asString(part.text) ?? "")
    .join("");

  return text === "" ? null : text;
}

export type GeminiReply = { text: string; sources?: ChatSource[]; searchHtml?: string };

/** Sources et suggestions de recherche renvoyées quand Gemini a consulté Google. */
function extractGrounding(payload: unknown): { sources: ChatSource[]; searchHtml?: string } {
  const candidate: unknown =
    isRecord(payload) && Array.isArray(payload.candidates) ? payload.candidates[0] : null;
  const metadata =
    isRecord(candidate) && isRecord(candidate.groundingMetadata)
      ? candidate.groundingMetadata
      : null;
  const chunks: readonly unknown[] =
    metadata && Array.isArray(metadata.groundingChunks) ? metadata.groundingChunks : [];

  const sources: ChatSource[] = [];
  for (const chunk of chunks) {
    if (!isRecord(chunk) || !isRecord(chunk.web)) continue;
    const uri = asString(chunk.web.uri);
    if (!uri?.startsWith("https://")) continue;
    sources.push({ uri, title: asString(chunk.web.title) ?? uri });
  }

  const entry = metadata && isRecord(metadata.searchEntryPoint) ? metadata.searchEntryPoint : null;
  return { sources, searchHtml: entry ? asString(entry.renderedContent) : undefined };
}

function buildSystemInstruction(customInstruction: string): string {
  return customInstruction === ""
    ? SYSTEM_INSTRUCTION
    : `${SYSTEM_INSTRUCTION}\n\nInstructions de l'utilisateur :\n${customInstruction}`;
}

/**
 * Appelle streamGenerateContent (SSE) et renvoie le texte complet.
 * onText reçoit le texte cumulé à chaque morceau reçu. Si signal est annulé,
 * l'erreur d'annulation d'origine est relancée : l'appelant garde le texte partiel.
 */
export async function streamContent(
  key: string,
  model: string,
  messages: ChatMessage[],
  temperature: Temperature,
  customInstruction: string,
  webSearch: boolean,
  onText: (text: string) => void,
  signal: AbortSignal,
): Promise<GeminiReply> {
  const contents = toContents(messages);
  if (contents.length === 0) {
    throw new GeminiApiError("empty_response", ERROR_MESSAGES.emptyResponse);
  }

  let response: Response;
  try {
    response = await fetch(
      `${apiUrl(`models/${encodeURIComponent(model)}:streamGenerateContent`)}?alt=sse`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: buildSystemInstruction(customInstruction) }] },
          generationConfig: { temperature },
          ...(webSearch ? { tools: [{ google_search: {} }] } : {}),
        }),
        signal,
      },
    );
  } catch (cause) {
    if (signal.aborted) throw cause;
    throw new GeminiApiError("network", ERROR_MESSAGES.network);
  }
  if (webSearch && response.status === 400) {
    // Google renvoie aussi 400 pour une clé invalide : on lit le corps pour ne pas
    // diagnostiquer à tort un refus de la recherche Google.
    const payload = await readJson(response);
    const statusMessage =
      isRecord(payload) && isRecord(payload.error) ? asString(payload.error.message) : undefined;
    if (statusMessage && /api key/i.test(statusMessage)) {
      throw new GeminiApiError("invalid_key", ERROR_MESSAGES.invalidKey, 400);
    }
    throw new GeminiApiError("model_unavailable", ERROR_MESSAGES.searchUnsupported, 400);
  }
  if (!response.ok) throwForStatus(response.status);
  if (!response.body) {
    throw new GeminiApiError("empty_response", ERROR_MESSAGES.emptyResponse);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let full = "";
  const sources = new Map<string, ChatSource>();
  let searchHtml: string | undefined;

  const handleEvent = (rawEvent: string) => {
    for (const line of rawEvent.split(/\r?\n/)) {
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (data === "") continue;
      let parsed: unknown;
      try {
        parsed = JSON.parse(data);
      } catch {
        continue;
      }
      const grounding = extractGrounding(parsed);
      for (const source of grounding.sources) sources.set(source.uri, source);
      searchHtml = grounding.searchHtml ?? searchHtml;
      const chunk = extractText(parsed);
      if (chunk !== null) {
        full += chunk;
        onText(full);
      }
    }
  };

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split(/\r?\n\r?\n/);
      buffer = events.pop() ?? "";
      events.forEach(handleEvent);
    }
    buffer += decoder.decode();
    if (buffer.trim() !== "") handleEvent(buffer);
  } catch (cause) {
    if (signal.aborted) throw cause;
    throw new GeminiApiError("network", ERROR_MESSAGES.network);
  }

  if (full.trim() === "") {
    throw new GeminiApiError("empty_response", ERROR_MESSAGES.emptyResponse);
  }
  return {
    text: full,
    sources: sources.size > 0 ? [...sources.values()] : undefined,
    searchHtml,
  };
}

export function getErrorInfo(cause: unknown): GeminiErrorInfo {
  if (cause instanceof GeminiApiError) {
    return { kind: cause.kind, message: cause.message };
  }
  return { kind: "unknown", message: ERROR_MESSAGES.generic };
}
