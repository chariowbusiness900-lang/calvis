import type { GeminiModel, Temperature } from "@/types/api";

export const APP_NAME = "Calvis";
export const COMPANY_NAME = "ASSVA Code";
export const TAGLINE = "Ton IA, ta clé, tes règles.";
export const PROJECT_LINE = "Un projet d'ASSVA Code";
export const COPYRIGHT_LINE = "© 2026 Calvis - Un projet d'ASSVA Code";

export const GOOGLE_AI_STUDIO_URL = "https://aistudio.google.com/apikey";
export const GEMINI_PRIVACY_URL = "https://policies.google.com/privacy";
export const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta";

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
  "Tu es Calvis, un assistant utile, clair et respectueux. Réponds en français sauf si l'utilisateur écrit dans une autre langue. Sois précis, concis et honnête lorsque tu ne sais pas.";

export const TITLE_MAX_LENGTH = 40;
export const EMPTY_CHAT_TITLE = "Nouvelle discussion";
export const MESSAGE_MAX_LENGTH = 12000;
export const MAX_CONTEXT_MESSAGES = 40;
export const CUSTOM_INSTRUCTION_MAX_LENGTH = 2000;

export const TEMPERATURE_OPTIONS: readonly Temperature[] = [0, 0.7, 1];

export const TEMPERATURE_LABELS: Record<Temperature, string> = {
  0: "Précis",
  0.7: "Équilibré",
  1: "Créatif",
};

export const FALLBACK_MODELS: GeminiModel[] = [
  {
    id: "gemini-3.8-flash",
    displayName: "Gemini 3.8 Flash",
    description: "Réponses rapides pour le quotidien.",
    supportedGenerationMethods: ["generateContent"],
  },
];

export const ERROR_MESSAGES = {
  emptyKey: "Colle ta clé API",
  invalidKey:
    "Clé invalide. Vérifie que tu as bien copié toute la clé sur aistudio.google.com/apikey",
  quotaExceeded: "Quota dépassé. Clique sur Changer de clé pour utiliser une nouvelle clé.",
  consentRequired:
    "Tu dois accepter les Conditions et la Confidentialité de Calvis pour continuer.",
  network: "Impossible de joindre Google. Vérifie ta connexion puis réessaie.",
  server: "Google rencontre un problème temporaire. Réessaie dans un instant.",
  blocked: "Réponse bloquée par les filtres de sécurité de Gemini. Reformule ta demande.",
  emptyResponse: "Calvis n'a pas reçu de réponse exploitable. Réessaie dans un instant.",
  modelUnavailable:
    "Le modèle choisi n'est pas disponible avec cette clé. Sélectionne un autre modèle ou actualise les modèles.",
  noModel: "Aucun modèle disponible. Actualise les modèles ou change de clé.",
  emptyModels:
    "Aucun modèle compatible n'a été trouvé pour ta clé. Une liste générique est utilisée ; certaines options peuvent être indisponibles.",
  modelsUnavailable:
    "Impossible de charger tes modèles pour le moment. Une liste générique est utilisée ; les appels peuvent échouer jusqu'à la prochaine actualisation.",
  searchUnsupported:
    "La requête avec recherche Google a été refusée. Désactive la recherche ou choisis un autre modèle.",
  generic: "Une erreur inattendue est survenue. Réessaie dans un instant.",
  storageFailed:
    "Impossible d'enregistrer l'historique dans ce navigateur (espace plein ou stockage bloqué). Cette discussion sera perdue au rechargement. Supprime d'anciennes discussions pour libérer de la place.",
} as const;
