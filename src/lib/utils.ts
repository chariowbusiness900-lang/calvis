import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function createId(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${random}`;
}

export function firstCharacters(text: string, count: number): string {
  return Array.from(text).slice(0, count).join("");
}

export function compactWhitespace(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function createChatTitle(text: string, maxLength: number): string {
  return firstCharacters(compactWhitespace(text), maxLength).trim();
}

/**
 * Masque générique : les 4 premiers caractères, trois points, les 4 derniers.
 * Aucun contrôle de format ni de longueur n'est effectué ici.
 */
export function maskApiKey(key: string): string {
  return `${key.slice(0, 4)}...${key.slice(-4)}`;
}

export function isProModel(model: { id: string; displayName: string }): boolean {
  return /pro/i.test(model.id) || /pro/i.test(model.displayName);
}

const timeFormatter = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
});

const dayFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
});

const dayYearFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function formatTime(timestamp: number): string {
  return timeFormatter.format(new Date(timestamp));
}

export function formatChatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  if (date.toDateString() === now.toDateString()) {
    return timeFormatter.format(date);
  }
  if (date.getFullYear() === now.getFullYear()) {
    return dayFormatter.format(date);
  }
  return dayYearFormatter.format(date);
}

export function formatMessageCount(count: number): string {
  return `${count} ${count > 1 ? "messages" : "message"}`;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Le presse-papiers natif n'est pas disponible : on tente la méthode de secours.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}
