import type { ReactNode } from 'react';
import { Scale } from 'lucide-react';

export function TermsContent() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-blue-100 p-2.5 text-blue-600 dark:bg-blue-950 dark:text-blue-300">
          <Scale size={22} />
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-blue-700 dark:text-blue-200">
          Conditions d'Utilisation - Calvis
        </h1>
      </div>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Derniere mise a jour : decembre 2026
      </p>

      <Section title="1. Le service">
        <p>
          Calvis est une interface qui te permet d'utiliser ta propre cle API Google AI Studio pour
          discuter avec les modeles Gemini depuis ton navigateur. Calvis fournit l'interface : les
          modeles d'intelligence artificielle sont fournis par Google.
        </p>
      </Section>

      <Section title="2. Ta cle, ta responsabilite">
        <p>
          Ta cle API Google AI Studio t'appartient. Tu es seul responsable de son usage et de sa
          conservation. Ne la partage jamais avec qui que ce soit et ne la colle jamais dans un
          autre site que Calvis. Si ta cle est volee ou exposee, revoque-la immediatement sur
          Google AI Studio (aistudio.google.com/apikey) et cree-en une nouvelle.
        </p>
      </Section>

      <Section title="3. Usages interdits">
        <p>Il est interdit d'utiliser Calvis pour :</p>
        <ul className="list-disc pl-5">
          <li>tout usage illegal, au sens des lois applicables ;</li>
          <li>contenu violent, haineux, harcelant, ou sexuel impliquant des mineurs ;</li>
          <li>arnaques, phishing, usurpation d'identite ;</li>
          <li>contourner les limites ou quotas imposes par Google ;</li>
          <li>spam, collecte de cles API d'autres utilisateurs, ou toute activite abusive.</li>
        </ul>
      </Section>

      <Section title="4. Exactitude de l'IA">
        <p>
          Les reponses generees par les modeles Gemini peuvent etre inexactes, incompletes ou
          erronees. Verifie toujours les informations importantes avant de t'en servir. Calvis ne
          garantit pas l'exactitude des reponses produites par les modeles de Google.
        </p>
      </Section>

      <Section title="5. Disponibilite">
        <p>
          Le service est fourni en l'etat, sans garantie de disponibilite continue. La disponibilite
          des modeles, les quotas et les performances dependent de Google. Ta cle a son propre
          quota : si tu atteins la limite de ta cle, tu peux en utiliser une autre.
        </p>
      </Section>

      <Section title="6. Limitation de responsabilite">
        <p>
          Dans toute la mesure permise par la loi, Calvis et ASSVA Code ne peuvent etre tenus
          responsables des dommages indirects, de la perte de donnees, ni des consequences de
          l'usage des reponses generees par l'IA.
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
