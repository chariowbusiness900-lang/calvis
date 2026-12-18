export type ChatRole = "user" | "model";

export type ChatSource = { title: string; uri: string };

export type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
  modelId?: string;
  modelLabel?: string;
  sources?: ChatSource[];
  searchHtml?: string;
};

export type Chat = {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
};

export type ChatMessageDraft = {
  role: ChatRole;
  content: string;
  modelId?: string;
  modelLabel?: string;
  sources?: ChatSource[];
  searchHtml?: string;
};
