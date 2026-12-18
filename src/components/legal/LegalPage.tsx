import { FileText } from "lucide-react";
import { LegalShell, type LegalSection } from "@/components/legal/LegalShell";
import { GOOGLE_AI_STUDIO_URL, GEMINI_PRIVACY_URL } from "@/lib/constants";

const SECTIONS: LegalSection[] = [
  {
    id: "editeur",
    title: "Éditeur du site",
    body: (
      <p>
        <strong>ASSVA Code</strong>
        <br />
        Projet : Calvis, un projet d'ASSVA Code.
      </p>
    ),
  },
  {
    id: "hebergeur",
    title: "Hébergeur",
    body: (
      <p>
        <strong>Cloudflare, Inc.</strong>
        <br />
        101 Townsend St, San Francisco, CA 94107, USA.
      </p>
    ),
  },
  {
    id: "objet",
    title: "Objet du site",
    body: (
      <p>
        Calvis, interface permettant à chaque utilisateur d'utiliser sa propre clé Google AI Studio
        pour discuter avec les modèles Gemini. Le service est statique et ne comporte ni compte
        utilisateur, ni espace client, ni vente en ligne.
      </p>
    ),
  },
  {
    id: "tiers",
    title: "Service tiers",
    body: (
      <>
        <p>
          Google AI Studio / Generative Language API - Google LLC -{" "}
          <a href={GEMINI_PRIVACY_URL} target="_blank" rel="noreferrer noopener">
            {GEMINI_PRIVACY_URL}
          </a>
          .
        </p>
        <p>
          Calvis n'est pas affilié à Google. Gemini et Google AI Studio sont des marques de Google
          LLC. Ta clé API est envoyée directement à Google depuis ton navigateur ; elle n'est jamais
          stockée sur nos serveurs.
        </p>
      </>
    ),
  },
  {
    id: "propriete",
    title: "Propriété intellectuelle",
    body: (
      <p>
        Calvis et son code sont la propriété d'ASSVA Code. Les éléments propres à Google, à Gemini
        et à Google AI Studio demeurent la propriété de Google LLC. Toute reproduction non autorisée
        des contenus ou du code de Calvis est interdite.
      </p>
    ),
  },
  {
    id: "cle-quota",
    title: "Problème de clé ou de quota",
    body: (
      <p>
        Les clés et les quotas sont gérés exclusivement par Google. Si ta clé est refusée, si ton
        quota est atteint ou si tu veux révoquer ta clé, rends-toi sur{" "}
        <a href={GOOGLE_AI_STUDIO_URL} target="_blank" rel="noreferrer noopener">
          aistudio.google.com/apikey
        </a>
        . Calvis n'a pas accès à ta clé et ne peut pas la réinitialiser.
      </p>
    ),
  },
  {
    id: "donnees",
    title: "Données personnelles",
    body: (
      <p>
        Calvis ne collecte aucune donnée sur un serveur. Le détail des éléments conservés dans ton
        navigateur et des données envoyées à Google figure dans la Politique de Confidentialité.
      </p>
    ),
  },
];

export function LegalPage() {
  return (
    <LegalShell
      title="Mentions Légales - Calvis"
      icon={FileText}
      intro="Informations relatives à l'éditeur et à l'hébergement de Calvis, un projet d'ASSVA Code."
      sections={SECTIONS}
    />
  );
}
