import type { ReactNode } from 'react';
import { FileText, ShieldCheck } from 'lucide-react';

const rows: Array<[string, string]> = [
  ['calvis_api_key', 'Ta clé API Google AI Studio. Reste dans ton navigateur, envoyée uniquement à Google quand tu envoies un message.'],
  ['calvis_chats', 'L historique de tes discussions. Reste dans ton navigateur, ne quitte jamais ton appareil.'],
  ['calvis_theme', 'Ton preference de theme (clair, sombre ou systeme).'],
  ['calvis_consent', 'Le fait que tu as vu et accepte ce bandeau.'],
  ['calvis_model', 'Ton modele et ton niveau de creativite preferes.'],
];

export function PrivacyContent() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-blue-100 p-2.5 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          <ShieldCheck size={22} />
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-blue-700 dark:text-blue-200">
          Politique de Confidentialité - Calvis
        </h1>
      </div>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Derniere mise a jour : decembre 2026
      </p>

      <Section title="Le principe : 0 serveur, 0 compte, 0 tracker">
        <p>
          Calvis est une application 100% frontend. Nous n'avons aucun serveur qui recoit tes
          donnees, aucun compte a creer, aucun tracker, aucun cookie de suivi, aucune publicite et
          aucun outil d'analytics. Tout ce que tu fais reste dans ton navigateur.
        </p>
      </Section>

      <Section title="Ce qui est stocke localement (localStorage)">
        <p>
          Calvis stocke uniquement les donnees suivantes, dans le stockage local de ton navigateur.
          Tu peux tout supprimer a tout moment en vidant les donnees du site dans ton navigateur.
        </p>
        <div className="mt-4 overflow-hidden rounded-2xl border border-blue-100 dark:border-blue-900/60">
          <table className="w-full text-left text-sm">
            <thead className="bg-blue-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-[#0F1F42] dark:text-slate-400">
              <tr>
                <th className="px-4 py-2.5">Cle</th>
                <th className="px-4 py-2.5">Contenu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-100 bg-white dark:divide-blue-900/60 dark:bg-[#0A152E]">
              {rows.map(([k, v]) => (
                <tr key={k}>
                  <td className="px-4 py-2.5 font-mono text-xs text-blue-700 dark:text-blue-300">{k}</td>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Ce qui part chez Google, et seulement au clic Envoyer">
        <p>
          Quand tu cliques sur Envoyer, ton navigateur appelle directement l'API Google Generative
          Language avec TA cle. Sont transmis a Google : ton message, l'historique de la discussion
          en cours, et ta cle API dans l'URL de la requete. Rien d'autre. Calvis n'intervient pas
          dans cet echange : il n'y a aucun intermediaire.
        </p>
      </Section>

      <Section title="Mineurs de 16 ans">
        <p>
          Le service n'est pas destine aux mineurs de moins de 16 ans sans accord d'un responsable
          legal.
        </p>
      </Section>

      <Section title="Tes droits">
        <p>
          Tes donnees etant stockees uniquement chez toi, tu en as le controle total : tu peux les
          consulter, les exporter ou les detruire en supprimant les donnees du site dans les
          parametres de ton navigateur, ou en utilisant le bouton Deconnecter pour retirer ta cle.
        </p>
      </Section>

      <Section title="Securite">
        <p>
          Ta cle n'est jamais envoyee a nos serveurs (nous n'en avons pas), jamais loggee, jamais
          partagee. Les echanges avec Google se font en HTTPS direct depuis ton navigateur. Ne
          partage jamais ta cle : si elle est exposee, revoque-la sur Google AI Studio.
        </p>
      </Section>

      <div className="mt-8 flex items-center gap-2 rounded-2xl border border-blue-100 bg-white p-4 text-sm text-slate-600 dark:border-blue-900/60 dark:bg-[#0A152E] dark:text-slate-400">
        <FileText size={16} className="shrink-0 text-blue-600 dark:text-blue-300" />
        Une question sur cette page ? Tout est decrit dans les Mentions legales de Calvis.
      </div>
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
