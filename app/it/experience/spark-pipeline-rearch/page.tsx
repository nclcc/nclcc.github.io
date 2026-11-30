import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Riprogettazione di una pipeline di acquisizione distribuita · Nicolò Ciccarone",
  description: "Come una pipeline dati distribuita ha sostituito un collo di bottiglia su singolo nodo, riducendo i tempi di acquisizione del 70%.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Data engineering"
      title="Riprogettazione di una pipeline di acquisizione distribuita"
      role="Data engineer senior"
      period="2026"
      summary="Il collo di bottiglia su singolo nodo è diventato una pipeline Spark distribuita con servizi di produzione, riducendo del 70% il tempo di ingestion."
      visual={<CaseStudyProof
        before={{ label: "Prima", value: "Ingestion su singolo nodo" }}
        built={{ label: "Costruito", value: "Pipeline Spark distribuita" }}
        now={{ label: "Ora", value: "Ingestion a scala produzione" }}
        metric={{ value: "−70%", label: "Tempo di ingestion", before: "Prima", after: "Dopo" }}
      />}
    >
      <h2>Il problema</h2>
      <p>Un flusso critico di acquisizione, scritto per un singolo nodo, stava raggiungendo i propri limiti: pressione sulla memoria e capacità di elaborazione insufficiente per i processi a valle.</p>
      <h2>Approccio</h2>
      <p>La pipeline è stata riscritta con operazioni distribuite native, anziché avvolgere il vecchio codice, e affiancata da servizi di produzione per la lettura e i carichi asincroni.</p>
      <h2>Risultato</h2>
      <p>I tempi di ingestion sono scesi del 70%, con un’architettura che cresce insieme ai dati.</p>
    </ExperienceLayout>
  );
}
