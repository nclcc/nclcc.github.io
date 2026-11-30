import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Simulazione di scenari macroeconomici · Nicolò Ciccarone",
  description: "Una simulazione quantitativa di scenari macroeconomici per prendere decisioni nei servizi finanziari in condizioni di incertezza.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Servizi finanziari"
      title="Simulazione di scenari macroeconomici"
      role="Ingegnere quantitativo"
      period="2025"
      summary="Le traiettorie di scenario diventano un problema di ottimizzazione vincolata, così gli esperti individuano il percorso migliore realizzabile senza scrivere codice per il risolutore."
      visual={<CaseStudyProof
        before={{ label: "Prima", value: "Cosa succede se?" }}
        built={{ label: "Costruito", value: "Ottimizzazione vincolata" }}
        now={{ label: "Ora", value: "Cosa è realizzabile?" }}
      />}
    >
      <h2>Il problema</h2>
      <p>L’analisi di scenario permetteva di simulare traiettorie future di variabili macroeconomiche collegate, ma non di chiedere quale traiettoria realizzabile fosse migliore dati alcuni vincoli.</p>
      <h2>Approccio</h2>
      <p>Ogni scenario viene riformulato come un problema di ottimizzazione non lineare vincolata, con un livello di risoluzione capace di gestire superfici obiettivo regolari e difficili.</p>
      <h2>Risultato</h2>
      <p>Progettazione di scenari che risponde a “che cosa è realizzabile”, oltre a “che cosa succede se”.</p>
    </ExperienceLayout>
  );
}
