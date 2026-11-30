import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "NLP per testi operativi non strutturati · Nicolò Ciccarone",
  description: "Un sistema NLP che trasforma testi operativi automotive non strutturati in dati strutturati e utilizzabili.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Automotive"
      title="NLP per testi operativi non strutturati"
      role="Ingegnere NLP"
      period="2025"
      summary="Pipeline basate su modelli linguistici estraggono e indicizzano il testo operativo, così la reportistica può interrogarlo come qualunque dato strutturato."
      visual={<CaseStudyProof
        before={{ label: "Prima", value: "Testo operativo non interrogabile" }}
        built={{ label: "Costruito", value: "Pipeline di estrazione + ricerca" }}
        now={{ label: "Ora", value: "Segnale strutturato per i report" }}
      />}
    >
      <h2>Il problema</h2>
      <p>Grandi volumi di testi operativi restavano inutilizzati perché gli strumenti di reportistica non potevano interrogarli sistematicamente.</p>
      <h2>Approccio</h2>
      <p>Pipeline basate su modelli linguistici per estrazione di informazioni e ricerca, con risultati strutturati utilizzabili dalla reportistica a valle.</p>
      <h2>Risultato</h2>
      <p>Il testo non strutturato diventa una fonte utilizzabile per l’analisi, anziché un archivio inesplorato.</p>
    </ExperienceLayout>
  );
}
