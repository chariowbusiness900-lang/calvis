import { API_BASE } from './constants';
import type { ChatMessage } from '../types/chat';
import type { GeminiModel } from '../types/api';

export class GeminiError extends Error {}

const EXCLUDED_PATTERNS = ['embedding', 'image', 'imagen', 'tts', 'veo', 'aqa', 'live'];

interface RawModel {
  name?: string;
  displayName?: string;
  description?: string;
  supportedGenerationMethods?: string[];
}

function modelRank(id: string): number {
  if (id.includes('2.5')) return 0;
  if (id.includes('2.0')) return 1;
  return 2;
}

function mapHttpError(status: number): string {
  if (status === 400 || status === 401 || status === 403) {
    return 'Clé invalide. Vérifie que tu as bien copié toute la clé sur aistudio.google.com/apikey';
  }
  if (status === 429) {
    return 'Quota dépassé. Clique sur Changer de clé pour utiliser une nouvelle clé.';
  }
  if (status === 404) {
    return 'Modèle introuvable pour ta clé. Essaie un autre modèle dans le sélecteur.';
  }
  return 'Erreur Google. Vérifie ta connexion puis réessaie.';
}

export async function fetchModels(key: string): Promise<GeminiModel[]> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/models?pageSize=1000&key=${encodeURIComponent(key)}`);
  } catch {
    throw new GeminiError('Connexion impossible à Google. Vérifie ta connexion internet.');
  }
  if (!res.ok) throw new GeminiError(mapHttpError(res.status));

  const data: { models?: RawModel[] } = await res.json();
  const models = (data.models ?? [])
    .filter((m) => m.supportedGenerationMethods?.includes('generateContent'))
    .filter((m) => {
      const id = (m.name ?? '').replace(/^models\//, '');
      return !EXCLUDED_PATTERNS.some((p) => id.includes(p));
    })
    .map((m) => ({
      id: (m.name ?? '').replace(/^models\//, ''),
      displayName: m.displayName ?? (m.name ?? '').replace(/^models\//, ''),
      description: m.description,
    }))
    .filter((m) => m.id !== '');

  models.sort((a, b) => modelRank(a.id) - modelRank(b.id) || b.id.localeCompare(a.id));
  return models;
}

export async function generateContent(
  key: string,
  model: string,
  messages: ChatMessage[],
  temperature: number,
): Promise<string> {
  const contents = messages.map((m) => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.content }],
  }));

  let res: Response;
  try {
    res = await fetch(`${API_BASE}/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: { temperature },
      }),
    });
  } catch {
    throw new GeminiError('Connexion impossible à Google. Vérifie ta connexion internet.');
  }
  if (!res.ok) throw new GeminiError(mapHttpError(res.status));

  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts ?? [];
  const text = parts
    .map((p: { text?: string }) => p.text ?? '')
    .join('')
    .trim();
  if (!text) {
    const reason = data?.promptFeedback?.blockReason;
    throw new GeminiError(
      reason ? `Réponse bloquée par Google (${reason}). Reformule ta demande.` : 'Réponse vide du modèle.',
    );
  }
  return text;
}
