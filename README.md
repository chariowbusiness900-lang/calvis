# Calvis

Calvis, un projet d'ASSVA Code.

**Ton IA, ta clé, tes règles.**

Calvis est une interface de discussion qui permet à chaque utilisateur de parler à Gemini avec sa
propre clé API Google AI Studio. L'application est 100 % frontend : aucun serveur Calvis, aucun
compte, aucun traceur et aucun cookie de suivi.

## Fonctionnalités

- Connexion avec une clé API Google AI Studio, stockée uniquement dans le `localStorage` du navigateur.
- Historique enregistré dans IndexedDB, et recherche Google activable (grounding Gemini).
- Détection automatique des modèles disponibles pour la clé, avec liste de secours en cas d'erreur réseau.
- Discussion avec Gemini, historique local, recherche, renommage et suppression des discussions.
- Réglage de la créativité (précis, équilibré ou créatif) et choix du modèle, mémorisés d'une visite à l'autre.
- Thèmes clair, sombre et système, avec détection de `prefers-color-scheme` et anti-flash au chargement.
- Pages légales : confidentialité, conditions d'utilisation, mentions légales.

## Stack

- Vite, React 19, TypeScript strict
- Tailwind CSS v4, tokens CSS clair/sombre
- React Router, Zustand, Zod pour la validation du `localStorage`
- Lucide React pour toutes les icônes
- Inter via `@fontsource-variable/inter`, polices auto-hébergées
- ESLint et Prettier

## Confidentialité et sécurité

- Aucune clé API n'est codée en dur dans le projet.
- La clé est stockée en clair dans `localStorage` sous `calvis_api_key`. Elle est envoyée uniquement à
  Google, directement depuis le navigateur, dans l'en-tête `x-goog-api-key` (jamais dans l'URL), pour
  lister les modèles et générer les réponses.
- L'historique est stocké sous `calvis_chats`. Le consentement et le thème utilisent `calvis_consent`
  et `calvis_theme`.
- Calvis ne compte aucun serveur intermédiaire : Google reçoit tes messages au clic sur Envoyer.
- Ne partage jamais ta clé. Si elle est exposée, révoque-la immédiatement dans Google AI Studio.

## Démarrage

Prérequis : Node.js 20 ou supérieur et npm.

```bash
npm install
npm run dev
```

L'application est servie par défaut sur `http://localhost:5173`.

Crée ensuite ta clé API gratuite sur [Google AI Studio](https://aistudio.google.com/apikey), puis
colle-la dans Calvis. Chaque clé dispose de son propre quota, géré par Google.

## Scripts

```bash
npm run dev          # serveur de développement
npm run build        # vérification TypeScript puis build de production
npm run preview      # prévisualisation du build
npm run typecheck    # vérification TypeScript
npm run lint         # ESLint
npm run format       # Prettier
npm run format:check # vérifie le formatage sans modifier
```

## Déploiement sur Cloudflare Pages

1. Pousse le dépôt sur GitHub.
2. Dans Cloudflare Pages, crée un projet connecté au dépôt.
3. Renseigne les réglages suivants :

| Réglage                | Valeur           |
| ---------------------- | ---------------- |
| Framework              | Vite             |
| Build command          | `npm run build`  |
| Build output directory | `dist`           |
| Node.js version        | 20 ou supérieure |

Les fichiers `public/_redirects` et `public/_headers` sont copiés dans `dist` : le premier assure
le routage des pages de l'application, le second ajoute des en-têtes de sécurité.

Aucune variable d'environnement n'est nécessaire : Calvis n'embarque aucune clé.

### Déploiement direct depuis la ligne de commande

Alternative au déploiement continu : connecte-toi une fois avec `npx wrangler login`, puis lance
le build et la publication directe (le fichier `wrangler.toml` fournit le nom du projet et le
dossier de sortie) :

```bash
npm run build
npx wrangler pages deploy
```

Pour un premier déploiement, crée le projet au préalable avec `npx wrangler pages project create calvis --production-branch main`.
Aucun secret ni aucune clé API ne doit être ajouté au projet Cloudflare Pages : tout se passe
dans le navigateur de l'utilisateur.

## Propriété

Calvis et son code sont la propriété d'ASSVA Code. Calvis n'est pas affilié à Google. Gemini et
Google AI Studio sont des marques de Google LLC.
