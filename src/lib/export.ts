import type { Chat } from "@/types/chat";

export function downloadChatMarkdown(chat: Chat): void {
  const lines = [`# ${chat.title}`, ""];
  for (const message of chat.messages) {
    lines.push(`## ${message.role === "user" ? "Toi" : (message.modelLabel ?? "Gemini")}`, "");
    lines.push(message.content, "");
  }

  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const name = chat.title.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
  link.href = url;
  link.download = `${name.slice(0, 60) || "discussion"}.md`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
