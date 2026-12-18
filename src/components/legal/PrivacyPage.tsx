import { FileText, ShieldCheck } from "lucide-react";
import { LegalShell, type LegalSection } from "@/components/legal/LegalShell";
import { GEMINI_PRIVACY_URL, GOOGLE_AI_STUDIO_URL } from "@/lib/constants";

const LIST_CLASS = "list-disc space-y-1.5 pl-5 marker:text-brand-accent";

const ZERO_STATS = [
  { value: "0", label: "serveur Calvis" },
  { value: "0", label: "compte Calvis" },
  { value: "0", label: "traceur" },
  { value: "0", label: "cookie de suivi" },
];

const STORAGE_ROWS = [
  {
    key: "calvis_api_key",
    content: "Ta clé API Google AI Studio",
    purpose: "Lister les modèles et appeler Google en ton nom",
    retention: "Jusqu'à « Déconnecter » ou suppression des données du site",
  },
  {
    key: "calvis_chats",
    content: "Tes discussions et leurs titres",
    purpose: "Retrouver ton historique sur cet appareil",
    retention:
      "Jusqu'à suppression de la discussion, « Tout effacer » ou suppression des données du site",
  },
  {
    key: "calvis_web_search",
    content: "Recherche Google activée ou non",
    purpose: "Retenir ton choix",
    retention: "Jusqu'à nouveau choix ou suppression des données du site",
  },
  {
    key: "calvis_model",
    content: "L'identifiant du modèle Gemini que tu as choisi",
    purpose: "Retrouver ton modèle préféré à la prochaine visite",
    retention: "Jusqu'à nouveau choix ou suppression des données du site",
  },
  {
    key: "calvis_temperature",
    content: "Ton niveau de créativité : 0, 0.7 ou 1",
    purpose: "Retrouver ton réglage de créativité à la prochaine visite",
    retention: "Jusqu'à nouveau choix ou suppression des données du site",
  },
  {
    key: "calvis_theme",
    content: "Ton choix d'affichage : light, dark ou system",
    purpose: "Appliquer le thème sans flash au chargement",
    retention: "Jusqu'à nouveau choix ou suppression des données du site",
  },
  {
    key: "calvis_consent",
    content: "La valeur 1 après acceptation du bandeau",
    purpose: "Ne plus afficher le bandeau d'information",
    retention: "Jusqu'à suppression des données du site",
  },
];

const SECTIONS: LegalSection[] = [
  {
    id: "essentiel",
    title: "L'essentiel",
    icon: ShieldCheck,
    body: (
      <>
        <div className="grid gap-3 sm:grid-cols-4">
          {ZERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-input border border-line bg-surface p-4 shadow-sm"
            >
              <p className="text-2xl leading-8 font-semibold tracking-tight text-brand-strong">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <p>
          Calvis fonctionne entièrement dans ton navigateur. Aucune clé ni aucun message n'est
          envoyé à l'éditeur : les échanges avec Google partent directement de ton appareil.
        </p>
      </>
    ),
  },
  {
    id: "identite",
    title: "Qui traite quoi",
    body: (
      <>
        <p>
          Calvis est un projet d'ASSVA Code. L'éditeur n'exploite aucun serveur applicatif Calvis et
          ne reçoit ni ta clé API, ni le contenu de tes discussions.
        </p>
        <p>
          L'application est publiée sur Cloudflare Pages. Cloudflare, en tant qu'hébergeur, traite
          les journaux techniques nécessaires à la livraison et à la sécurité du site, décrits plus
          bas. Google traite les données envoyées à son API, décrites dans la section « Ce qui part
          chez Google ».
        </p>
      </>
    ),
  },
  {
    id: "stockage",
    title: "Ce qui reste dans ton navigateur",
    icon: FileText,
    body: (
      <>
        <p>
          Calvis n'utilise ni base de données serveur, ni cookie de suivi. Les éléments suivants
          sont stockés dans ce navigateur, uniquement : tes discussions dans{" "}
          <strong>IndexedDB</strong>, le reste dans le <strong>localStorage</strong>.
        </p>
        <div className="-mx-1 overflow-x-auto px-1 pb-1">
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm leading-6">
            <thead>
              <tr className="text-[11px] tracking-[0.12em] text-muted uppercase">
                <th scope="col" className="py-2 pr-4 font-medium">
                  Clé de stockage
                </th>
                <th scope="col" className="py-2 pr-4 font-medium">
                  Contenu
                </th>
                <th scope="col" className="py-2 pr-4 font-medium">
                  Finalité
                </th>
                <th scope="col" className="py-2 font-medium">
                  Conservation
                </th>
              </tr>
            </thead>
            <tbody>
              {STORAGE_ROWS.map((row) => (
                <tr key={row.key} className="border-t border-line align-top">
                  <th
                    scope="row"
                    className="py-2.5 pr-4 font-medium whitespace-nowrap text-brand-strong"
                  >
                    {row.key}
                  </th>
                  <td className="py-2.5 pr-4 text-muted">{row.content}</td>
                  <td className="py-2.5 pr-4 text-muted">{row.purpose}</td>
                  <td className="py-2.5 text-muted">{row.retention}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Tu peux effacer ces éléments à tout moment depuis Calvis avec « Déconnecter » et « Tout
          effacer », ou depuis les réglages de ton navigateur. Le stockage local n'est pas chiffré.
        </p>
      </>
    ),
  },
  {
    id: "google",
    title: "Ce qui part chez Google, et seulement au clic sur Envoyer",
    body: (
      <>
        <p>
          <strong>
            Le contenu de tes messages et l'historique de la discussion sont envoyés à Google
            uniquement au clic sur Envoyer.
          </strong>{" "}
          Google renvoie la réponse générée, qui est ensuite stockée localement.
        </p>
        <p>
          Si tu actives « Recherche Google », Gemini peut aussi lancer des recherches à partir de
          tes messages.
        </p>
        <p>
          Ta clé API est transmise directement à Google pour lister les modèles, vérifier l'accès à
          ta clé, actualiser la liste des modèles et générer les réponses. Aucune requête ne passe
          par un serveur Calvis.
        </p>
        <p>
          <strong>
            Avec une clé gratuite, Google peut utiliser tes messages et les réponses pour améliorer
            ses produits.
          </strong>{" "}
          Avec une clé payante, ils ne servent pas à cela. Détails dans les{" "}
          <a
            href="https://ai.google.dev/gemini-api/terms"
            target="_blank"
            rel="noreferrer noopener"
          >
            conditions de l'API Gemini
          </a>
          .
        </p>
        <p>
          Google, en tant que fournisseur de Gemini et de l'API Generative Language, traite ces
          données selon sa propre politique. Consulte la{" "}
          <a href={GEMINI_PRIVACY_URL} target="_blank" rel="noreferrer noopener">
            politique de confidentialité de Google
          </a>{" "}
          et les conditions de{" "}
          <a href={GOOGLE_AI_STUDIO_URL} target="_blank" rel="noreferrer noopener">
            Google AI Studio
          </a>
          .
        </p>
        <p>
          N'écris pas dans Calvis de données que tu ne souhaiterais pas transmettre à Google. Calvis
          n'est pas affilié à Google ni à Google LLC.
        </p>
      </>
    ),
  },
  {
    id: "hebergement",
    title: "Hébergement et journaux techniques",
    body: (
      <p>
        Le site statique Calvis est hébergé par Cloudflare, Inc. (101 Townsend St, San Francisco, CA
        94107, USA). Comme pour tout site, l'hébergeur peut traiter des journaux techniques (adresse
        IP, date et heure, type de navigateur, ressource demandée) pour livrer les fichiers,
        prévenir les abus et assurer la sécurité, selon sa propre politique. Calvis n'utilise aucun
        outil de mesure d'audience ni aucun traceur publicitaire.
      </p>
    ),
  },
  {
    id: "mineurs",
    title: "Mineurs",
    body: (
      <p>
        Calvis s'adresse aux personnes âgées de <strong>16 ans ou plus</strong>. Si tu as moins de
        16 ans, n'utilise pas ce service. Les conditions d'âge de Google AI Studio et de Gemini
        s'appliquent en complément pour l'usage de ta clé.
      </p>
    ),
  },
  {
    id: "droits",
    title: "Tes droits",
    body: (
      <>
        <p>
          Les règles européennes sur les données personnelles te donnent des droits d'accès, de
          rectification, d'effacement, de limitation, d'opposition et de portabilité. Calvis ne
          conservant aucune donnée sur un serveur, tu les exerces directement :
        </p>
        <ul className={LIST_CLASS}>
          <li>consulte et supprime ton historique depuis la barre latérale de Calvis ;</li>
          <li>supprime ta clé avec « Déconnecter » ou via les réglages de ton navigateur ;</li>
          <li>
            révoque ta clé API à tout moment dans{" "}
            <a href={GOOGLE_AI_STUDIO_URL} target="_blank" rel="noreferrer noopener">
              Google AI Studio
            </a>
            ;
          </li>
          <li>
            pour les données envoyées à Google, exerce tes droits auprès de Google selon la
            politique liée ci-dessus. Pour les journaux de l'hébergeur, compte tenu de sa politique.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "securite",
    title: "Sécurité",
    body: (
      <ul className={LIST_CLASS}>
        <li>
          Ta clé et ton historique sont stockés localement, en clair : toute personne ou extension
          ayant accès à ce navigateur peut les lire. Utilise un appareil de confiance.
        </li>
        <li>Ne partage jamais ta clé API et ne la publie dans aucune capture ou discussion.</li>
        <li>
          Si ta clé est exposée ou volée, révoque-la immédiatement dans Google AI Studio et
          génère-en une nouvelle.
        </li>
        <li>
          Calvis dialogue directement avec Google en HTTPS. Aucun système ne peut toutefois garantir
          une sécurité absolue.
        </li>
      </ul>
    ),
  },
  {
    id: "evolution",
    title: "Évolution de cette politique",
    body: (
      <p>
        Cette politique peut évoluer avec Calvis. La version en vigueur est toujours celle publiée
        sur cette page, avec sa date de mise à jour. Nous t'invitons à la consulter périodiquement
        pour connaître les éventuelles évolutions.
      </p>
    ),
  },
];

export function PrivacyPage() {
  return (
    <LegalShell
      title="Politique de Confidentialité - Calvis"
      icon={ShieldCheck}
      intro="Cette politique explique ce qui reste sur ton appareil, ce qui part chez Google et les choix qui restent les tiens. En résumé : Calvis ne collecte rien."
      sections={SECTIONS}
    />
  );
}
