export type Temperature = 0 | 0.7 | 1;

export type GeminiModel = {
  id: string;
  displayName: string;
  description?: string;
  version?: string;
  inputTokenLimit?: number;
  outputTokenLimit?: number;
  supportedGenerationMethods: string[];
};

export type GeminiContent = {
  role: "user" | "model";
  parts: { text: string }[];
};

export type GeminiErrorKind =
  | "invalid_key"
  | "quota"
  | "network"
  | "server"
  | "blocked"
  | "empty_response"
  | "model_unavailable"
  | "unknown";

export type GeminiErrorInfo = {
  kind: GeminiErrorKind;
  message: string;
};

export type ChatError = {
  kind: GeminiErrorKind | "configuration";
  message: string;
};

export type ModelSource = "api" | "fallback";

export type ModelsStatus = "idle" | "loading" | "ready" | "error";
