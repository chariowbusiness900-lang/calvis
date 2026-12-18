/**
 * Statut des modèles d'après la documentation de Google, relevé le 17/12/2026.
 * À revoir régulièrement : Google change souvent son catalogue.
 */
type ModelInfo = { status: string; text: string };

const FREE = "Gratuit (quota limité)";
const PAID = "Payant";
const DEAD = "Arrêté";

const MODEL_INFO: Record<string, ModelInfo> = {
  "gemini-4-hydrogen": { status: FREE, text: "Rapide, pour le quotidien et le code." },
  "gemini-4-neon": { status: PAID, text: "Gemini 4, plus rapide que Carbon." },
  "gemini-4-carbon": { status: PAID, text: "Le plus puissant, pour les tâches complexes." },
  "gemini-4-argon": { status: "Redirigé, payant", text: "Répondu par Gemini 4 Carbon." },
  "gemini-3.8-flash": { status: FREE, text: "Flash avancé, pour le code et les longues tâches." },
  "gemini-3.7-flash": { status: "Redirigé, gratuit", text: "Répondu par Gemini 3.8 Flash." },
  "gemini-3.6-flash": { status: FREE, text: "Flash polyvalent." },
  "gemini-3.5-flash": { status: "Redirigé, gratuit", text: "Répondu par Gemini 3.6 Flash." },
  "gemini-3.5-flash-lite": { status: FREE, text: "Léger et économique." },
  "gemini-3.1-flash-lite": { status: FREE, text: "Léger. Arrêt possible dès le 07/05/2027." },
  "gemini-3.1-pro-preview": { status: PAID, text: "Modèle Pro en préversion." },
  "gemini-3.1-pro-preview-customtools": { status: PAID, text: "Variante Pro pour développeurs." },
  "gemini-3-flash-preview": { status: FREE, text: "Préversion de Gemini 3 Flash." },
  "gemini-3-pro-preview": { status: DEAD, text: "Arrêté le 09/03/2026." },
  "gemini-3.1-flash-lite-preview": { status: DEAD, text: "Arrêté le 25/05/2026." },
  "gemini-2.5-pro": { status: "Redirigé, gratuit", text: "Répondu par Gemini 3.8 Flash." },
  "gemini-2.5-flash": { status: "Redirigé, gratuit", text: "Répondu par Gemini 3.5 Flash-Lite." },
  "gemini-2.5-flash-lite": { status: "Accès limité", text: "Réservé aux anciens utilisateurs." },
  "gemini-2.0-flash": { status: DEAD, text: "Arrêté le 01/06/2026." },
  "gemini-2.0-flash-001": { status: DEAD, text: "Arrêté le 01/06/2026." },
  "gemini-2.0-flash-lite": { status: DEAD, text: "Arrêté le 01/06/2026." },
  "gemini-2.0-flash-lite-001": { status: DEAD, text: "Arrêté le 01/06/2026." },
  "gemma-4-31b-it": { status: FREE, text: "Modèle ouvert de Google." },
  "gemma-4-26b-a4b-it": { status: FREE, text: "Modèle ouvert de Google, plus léger." },
};

export function describeModel(modelId: string): string {
  const info = MODEL_INFO[modelId];
  return info ? `${info.status} - ${info.text}` : "Statut non vérifié";
}
