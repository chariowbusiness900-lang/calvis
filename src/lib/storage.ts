import { z } from "zod";
import { idbGet, idbSet } from "@/lib/db";
import { STORAGE_KEYS, TEMPERATURE_OPTIONS } from "@/lib/constants";
import type { Temperature } from "@/types/api";
import type { Chat, ChatMessage } from "@/types/chat";
import type { Theme } from "@/types/ui";

const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "model"]),
  content: z.string(),
  createdAt: z.number(),
  modelId: z.string().optional(),
  modelLabel: z.string().optional(),
  sources: z.array(z.object({ title: z.string(), uri: z.string() })).optional(),
  searchHtml: z.string().optional(),
});

const chatSchema = z.object({
  id: z.string(),
  title: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
  messages: z.array(chatMessageSchema),
});

const chatsSchema = z.array(chatSchema);

const THEMES: readonly Theme[] = ["light", "dark", "system"];

function getItem(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setItem(key: string, value: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function removeItem(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Le stockage peut être indisponible (navigation privée, politique du navigateur).
  }
}

export function readApiKey(): string | null {
  const value = getItem(STORAGE_KEYS.apiKey);
  return value === null || value === "" ? null : value;
}

export function writeApiKey(key: string): boolean {
  return setItem(STORAGE_KEYS.apiKey, key);
}

export function clearApiKey(): void {
  removeItem(STORAGE_KEYS.apiKey);
}

function parseChats(value: unknown): Chat[] {
  const result = chatsSchema.safeParse(value);
  if (!result.success) return [];
  return result.data.map((chat) => ({
    ...chat,
    messages: chat.messages.map((message): ChatMessage => ({ ...message })),
  }));
}

/** Historique écrit par les versions précédentes dans localStorage. */
function readLegacyChats(): Chat[] {
  const raw = getItem(STORAGE_KEYS.chats);
  if (!raw) return [];
  try {
    return parseChats(JSON.parse(raw));
  } catch {
    return [];
  }
}

// Si la lecture échoue, on n'écrit plus : cela écraserait un historique encore présent.
let chatsReadFailed = false;

export async function readChats(): Promise<Chat[]> {
  try {
    const stored = await idbGet(STORAGE_KEYS.chats);
    if (stored !== undefined) return parseChats(stored);
  } catch {
    chatsReadFailed = true;
    return readLegacyChats();
  }
  const legacy = readLegacyChats();
  // L'ancienne copie n'est supprimée qu'une fois la nouvelle enregistrée.
  if (legacy.length > 0 && (await writeChats(legacy))) removeItem(STORAGE_KEYS.chats);
  return legacy;
}

export async function writeChats(chats: Chat[]): Promise<boolean> {
  if (chatsReadFailed) return false;
  try {
    await idbSet(STORAGE_KEYS.chats, chatsSchema.parse(chats));
    return true;
  } catch {
    return false;
  }
}

export function readWebSearch(): boolean {
  return getItem(STORAGE_KEYS.webSearch) === "1";
}

export function writeWebSearch(enabled: boolean): boolean {
  return setItem(STORAGE_KEYS.webSearch, enabled ? "1" : "0");
}

export function readInstruction(): string {
  return getItem(STORAGE_KEYS.instruction) ?? "";
}

export function writeInstruction(value: string): boolean {
  return setItem(STORAGE_KEYS.instruction, value);
}

export function readConsent(): boolean {
  return getItem(STORAGE_KEYS.consent) === "1";
}

export function writeConsent(): boolean {
  return setItem(STORAGE_KEYS.consent, "1");
}

export function readTheme(): Theme {
  const value = getItem(STORAGE_KEYS.theme);
  return THEMES.includes(value as Theme) ? (value as Theme) : "system";
}

export function writeTheme(theme: Theme): boolean {
  return setItem(STORAGE_KEYS.theme, theme);
}

export function readModelPreference(): string | null {
  const value = getItem(STORAGE_KEYS.model);
  return value === null || value === "" ? null : value;
}

export function writeModelPreference(modelId: string): boolean {
  return setItem(STORAGE_KEYS.model, modelId);
}

export function readTemperaturePreference(): Temperature {
  const raw = getItem(STORAGE_KEYS.temperature);
  if (raw === null) return 0.7;
  return TEMPERATURE_OPTIONS.find((option) => option === Number(raw)) ?? 0.7;
}

export function writeTemperaturePreference(temperature: Temperature): boolean {
  return setItem(STORAGE_KEYS.temperature, String(temperature));
}
