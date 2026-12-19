import type { GeminiModel, Temperature } from "@/types/api";

export const APP_NAME = "Calvis";
export const COMPANY_NAME = "ASSVA Code";
export const TAGLINE = "Ton IA, ta clÃ©, tes rÃ¨gles.";
export const PROJECT_LINE = "Un projet d'ASSVA Code";
export const COPYRIGHT_LINE = "Â© 2026 Calvis - Un projet d'ASSVA Code";

export const GOOGLE_AI_STUDIO_URL = "https://aistudio.google.com/apikey";
export const GEMINI_PRIVACY_URL = "https://policies.google.com/privacy";
export const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta";
export const GEMINI_API_REVISION = "2026-05-20";

export const STORAGE_KEYS = {
  apiKey: "calvis_api_key",
  chats: "calvis_chats",
  consent: "calvis_consent",
  theme: "calvis_theme",
  model: "calvis_model",
  temperature: "calvis_temperature",
  instruction: "calvis_instruction",
  webSearch: "calvis_web_search",
} as const;

export const SYSTEM_INSTRUCTION =
  "Tu es Calvis, un assistant utile, clair et respectueux. RÃ©ponds en franÃ§ais sauf si l'utilisateur Ã©crit dans une autre langue. Sois prÃ©cis, concis et honnÃªte lorsque tu ne sais pas.";

export const TITLE_MAX_LENGTH = 40;
export const EMPTY_CHAT_TITLE = "Nouvelle discussion";
export const MESSAGE_MAX_LENGTH = 12000;
export const MAX_CONTEXT_MESSAGES = 40;
export const CUSTOM_INSTRUCTION_MAX_LENGTH = 2000;

export const TEMPERATURE_OPTIONS: readonly Temperature[] = [0, 0.7, 1];

export const TEMPERATURE_LABELS: Record<Temperature, string> = {
  0: "PrÃ©cis",
  0.7: "ÃquilibrÃ©",
  1: "CrÃ©atif",
};

export const FALLBACK_MODELS: GeminiModel[] = [
  {
    id: "gemini-3.8-flash",
    displayName: "Gemini 3.8 Flash",
    description: "RÃ©ponses rapides pour le quotidien.",
    supportedGenerationMethods: ["generateContent"],
  },
];

export const ERROR_MESSAGES = {
  emptyKey: "Colle ta clÃ© API",
  invalidKey:
    "ClÃ© invalide. VÃ©rifie que tu as bien copiÃ© toute la clÃ© sur aistudio.google.com/apikey",
  quotaExceeded: "Quota dÃ©passÃ©. Clique sur Changer de clÃ© pour utiliser une nouvelle clÃ©.",
  consentRequired:
    "Tu dois accepter les Conditions et la ConfidentialitÃ© de Calvis pour continuer.",
  network: "Impossible de joindre Google. VÃ©rifie ta connexion puis rÃ©essaie.",
  server: "Google rencontre un problÃ¨me temporaire. RÃ©essaie dans un instant.",
  blocked: "RÃ©ponse bloquÃ©e par les filtres de sÃ©curitÃ© de Gemini. Reformule ta demande.",
  emptyResponse: "Calvis n'a pas reÃ§u de rÃ©ponse exploitable. RÃ©essaie dans un instant.",
  modelUnavailable:
    "Le modÃ¨le choisi n'est pas disponible avec cette clÃ©. SÃ©lectionne un autre modÃ¨le ou actualise les modÃ¨les.",
  noModel: "Aucun modÃ¨le disponible. Actualise les modÃ¨les ou change de clÃ©.",
  emptyModels:
    "Aucun modÃ¨le compatible n'a Ã©tÃ© trouvÃ© pour ta clÃ©. Une liste gÃ©nÃ©rique est utilisÃ©e ; certaines options peuvent Ãªtre indisponibles.",
  modelsUnavailable:
    "Impossible de charger tes modÃ¨les pour le moment. Une liste gÃ©nÃ©rique est utilisÃ©e ; les appels peuvent Ã©chouer jusqu'Ã  la prochaine actualisation.",
  searchUnsupported:
    "La requÃªte avec recherche Google a Ã©tÃ© refusÃ©e. DÃ©sactive la recherche ou choisis un autre modÃ¨le.",
  generic: "Une erreur inattendue est survenue. RÃ©essaie dans un instant.",
  storageFailed:
    "Impossible d'enregistrer l'historique dans ce navigateur (espace plein ou stockage bloquÃ©). Cette discussion sera perdue au rechargement. Supprime d'anciennes discussions pour libÃ©rer de la place.",
} as const;
