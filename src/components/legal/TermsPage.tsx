import { Scale } from "lucide-react";
import { LegalShell, type LegalSection } from "@/components/legal/LegalShell";
import { GOOGLE_AI_STUDIO_URL } from "@/lib/constants";

const LIST_CLASS = "list-disc space-y-1.5 pl-5 marker:text-brand-accent";

const SECTIONS: LegalSection[] = [
  {
    id: "objet",
    title: "Objet du service",
    body: (
      <>
        <p>
          Calvis est une interface de discussion qui permet à chaque utilisateur d'utiliser sa
          propre clé Google AI Studio pour échanger avec les modèles Gemini. Le service est fourni «
          en l'état » et sans compte Calvis.
        </p>
        <p>
          En utilisant Calvis, tu acceptes les présentes conditions. Si tu ne les acceptes pas,
          n'utilise pas le service. Les conditions propres à Google AI Studio et à Gemini
          s'appliquent en plus dès que tu utilises ta clé.
        </p>
      </>
    ),
  },
  {
    id: "google",
    title: "Le rôle de Google",
    body: (
      <p>
        Calvis fournit uniquement l'interface. Les modèles, l'API Generative Language et les quotas
        sont fournis par Google. Calvis n'est pas affilié à Google et ne contrôle ni la
        disponibilité, ni les réponses, ni les conditions commerciales de Google.
      </p>
    ),
  },
  {
    id: "cle",
    title: "Ta clé, ta responsabilité",
    body: (
      <>
        <p>
          Ta clé API est personnelle. Tu es responsable de sa conservation, de son usage et de toute
          activité réalisée avec elle, conformément aux conditions de Google.
        </p>
        <ul className={LIST_CLASS}>
          <li>
            ne partage jamais ta clé et ne la publie dans aucun contenu accessible à des tiers ;
          </li>
          <li>
            si elle est perdue, exposée ou volée, révoque-la immédiatement dans{" "}
            <a href={GOOGLE_AI_STUDIO_URL} target="_blank" rel="noreferrer noopener">
              Google AI Studio
            </a>{" "}
            puis génère une nouvelle clé ;
          </li>
          <li>
            les quotas et éventuels frais liés à ta clé sont gérés par Google, selon les conditions
            qui t'ont été communiquées lors de sa création.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "interdits",
    title: "Comportements interdits",
    body: (
      <>
        <p>Il est interdit d'utiliser Calvis ou ta clé pour :</p>
        <ul className={LIST_CLASS}>
          <li>
            créer ou diffuser des contenus illégaux, violents, haineux, harcelants, ou sexuels
            impliquant des mineurs ;
          </li>
          <li>
            commettre une arnaque, une fraude, une usurpation d'identité ou une désinformation
            délibérée ;
          </li>
          <li>
            contourner les limites, quotas ou dispositifs de sécurité de Google, envoyer du spam, ou
            collecter, partager ou revendre les clés API d'autrui ;
          </li>
          <li>porter atteinte aux droits d'autrui ou contrevenir à une loi applicable.</li>
        </ul>
        <p>
          Calvis peut refuser l'accès à l'interface en cas de violation manifeste. Utiliser une clé
          qui ne t'appartient pas est strictement interdit.
        </p>
      </>
    ),
  },
  {
    id: "exactitude",
    title: "Exactitude des réponses de l'IA",
    body: (
      <p>
        Les réponses de Gemini sont générées automatiquement et peuvent être inexactes, incomplètes,
        biaisées ou obsolètes. Elles ne constituent pas un conseil médical, juridique, financier ou
        professionnel. Vérifie les informations importantes avant de les utiliser et ne prends pas
        de décision fondée sur une réponse sans vérification. Tu restes responsable de l'usage que
        tu fais des contenus générés.
      </p>
    ),
  },
  {
    id: "disponibilite",
    title: "Disponibilité et évolution",
    body: (
      <p>
        Calvis est fourni sans garantie de disponibilité. Le service peut être interrompu, modifié
        ou arrêté à tout moment, notamment en cas de maintenance, de changement de l'interface ou de
        modification des API de Google. Les modèles disponibles et leurs quotas peuvent évoluer
        indépendamment de Calvis.
      </p>
    ),
  },
  {
    id: "responsabilite",
    title: "Limitation de responsabilité",
    body: (
      <p>
        Dans les limites autorisées par la loi, ASSVA Code ne peut être tenu responsable des
        dommages indirects, pertes de données, pertes de chance ou préjudices résultant de
        l'utilisation ou de l'impossibilité d'utiliser Calvis, de ta clé API ou des services de
        Google. Rien dans ces conditions ne limite les droits impératifs reconnus aux consommateurs
        ni les responsabilités qui ne peuvent légalement être exclues.
      </p>
    ),
  },
  {
    id: "propriete",
    title: "Propriété et marques",
    body: (
      <p>
        Calvis et son code sont la propriété d'ASSVA Code. Gemini, Google AI Studio et les autres
        signes de Google appartiennent à Google LLC. Tu conserves la responsabilité de tes contenus
        et de tes clés. Le nom Calvis ne désigne pas un service fourni par Google.
      </p>
    ),
  },
  {
    id: "divers",
    title: "Modifications et droit applicable",
    body: (
      <>
        <p>
          Ces conditions peuvent être mises à jour en cas d'évolution du service. La version
          applicable est celle publiée sur cette page à la date de ta visite.
        </p>
        <p>
          Elles sont régies par le droit applicable à l'éditeur, sous réserve des protections
          impératives dont tu bénéficies en tant que consommateur dans ton pays de résidence. En cas
          de litige, une solution amiable est recherchée en priorité.
        </p>
      </>
    ),
  },
];

export function TermsPage() {
  return (
    <LegalShell
      title="Conditions d'Utilisation - Calvis"
      icon={Scale}
      intro="Les règles d'utilisation de Calvis, une interface indépendante pour dialoguer avec Gemini grâce à ta propre clé Google AI Studio."
      sections={SECTIONS}
    />
  );
}
