import type { ReactNode } from 'react';
import { Scale } from 'lucide-react';
import { COMPANY_NAME, GET_KEY_URL, GOOGLE_PRIVACY_URL } from '../../lib/constants';

export function LegalContent() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-blue-100 p-2.5 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          <Scale size={22} />
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-blue-700 dark:text-blue-200">
          Mentions Legales - Calvis
        </h1>
      </div>

      <Section title="Editeur">
        <p>
          Editeur : {COMPANY_NAME}.
          <br />
          Projet : Calvis, un projet d'{COMPANY_NAME}.
        </p>
      </Section>

      <Section title="Objet du service">
        <p>
          Calvis est une interface permettant a chaque utilisateur d'utiliser sa propre cle Google
          AI Studio pour discuter avec les modeles Gemini, directement depuis son navigateur.
        </p>
      </Section>

      <Section title="Hebergeur">
        <p>
          Cloudflare, Inc. - 101 Townsend St, San Francisco, CA 94107, USA.
          <br />
          Le site est servi sous forme de fichiers statiques : aucun traitement de donnees
          personnelles n'est effectue par l'hebergeur au nom de Calvis.
        </p>
      </Section>

      <Section title="Services tiers">
        <p>
          Google AI Studio / Generative Language API - Google LLC. Lorsque tu envoies un message,
          ta requete (message, historique de la discussion, cle API) est transmise directement par
          ton navigateur a Google. Tu trouveras la politique de confidentialite de Google ici :{' '}
          <a
            href={GOOGLE_PRIVACY_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-600 hover:underline dark:text-blue-300"
          >
            policies.google.com/privacy
          </a>
          . Calvis n'est pas affilie a Google. Gemini et Google AI Studio sont des marques de
          Google LLC.
        </p>
      </Section>

      <Section title="Propriete intellectuelle">
        <p>
          Calvis et son code sont la propriete de {COMPANY_NAME}.
        </p>
      </Section>

      <Section title="Probleme de cle ou de quota">
        <p>
          Pour toute question liee a ta cle API, a sa creation, a sa revocation ou a ton quota,
          rends-toi sur{' '}
          <a
            href={GET_KEY_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-600 hover:underline dark:text-blue-300"
          >
            aistudio.google.com/apikey
          </a>
          . Tout se gere directement depuis ton compte Google AI Studio.
        </p>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-blue-700 dark:text-blue-200">{title}</h2>
      <div className="mt-2 flex flex-col gap-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
        {children}
      </div>
    </section>
  );
}
