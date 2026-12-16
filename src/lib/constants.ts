export const APP_NAME = 'Calvis';
export const COMPANY_NAME = 'ASSVA Code';
export const TAGLINE = 'Ton IA, ta clé, tes rèules.';

export const STORAGE_KEYS = {
  apiKey: 'calvis_api_key',
  chats: 'calvis_chats',
  theme: 'calvis_theme',
  consent: 'calvis_consent',
  model: 'calvis_model',
} as const;

export const API_BASE = 'https://generativelanguage.googleapis.com/v1beta';

export const GET_KEY_URL = 'https://aistudio.google.com/apikey';
export const GOOGLE_PRIVACY_URL = 'https://policies.google.com/privacy';

export const DEFAULT_TEMPERATURES = [0, 0.7, 1] as const;
