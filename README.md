# Calvis

Ton IA, ta clé, tes rèules.

Calvis est une interface de chat 100% frontend qui permet a chaque utilisateur d'utiliser
SA PROPRE cle API Google AI Studio (Gemini) pour discuter avec les modeles Gemini.
Aucun compte, aucun serveur, aucun tracker : ta cle reste dans ton navigateur.

Calvis, un projet d'ASSVA Code.

## Stack

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS v4
- React Router
- Zustand (cle, chats, modeles, UI)
- Zod pour la validation du localStorage
- lucide-react pour toutes les icones
- 100% frontend statique, aucun backend

## Confidentialite

- Ta cle API est stockee UNIQUEMENT dans ton navigateur (localStorage `calvis_api_key`).
- Ton historique de discussions est stocke localement (localStorage `calvis_chats`).
- Les appels partent DIRECTEMENT de ton navigateur vers l'API Google Generative Language.
- Aucune cle n'est stockee sur nos serveurs : Calvis n'a aucun serveur.
- Calvis n'est pas affilie a Google. Gemini et Google AI Studio sont des marques de Google LLC.

## Lancement en local

```bash
npm install
npm run dev
```

L'app est disponible sur http://localhost:5173.

## Build de production

```bash
npm run build
```

Le resultat est genere dans `dist/`.

## Deploiement sur Cloudflare Pages

1. Pousse ce depot sur GitHub.
2. Sur Cloudflare, cree un projet Pages connecte a ce depot.
3. Configuration de build :
   - Framework preset : Vite
   - Build command : `npm run build`
   - Build output directory : `dist`
4. Deploie : chaque push sur `main` produit un nouveau deploiement.

## Obtenir une cle API

Cree ta cle gratuite sur https://aistudio.google.com/apikey puis colle-la dans Calvis.
Chaque cle a son propre quota : changer de cle reinitialise ton usage.

## Licence

Calvis et son code sont la propriete de ASSVA Code.
