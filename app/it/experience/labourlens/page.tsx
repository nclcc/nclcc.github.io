import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "LabourLens — dinamiche del mercato del lavoro · Nicolò Ciccarone",
  description: "Un sistema di intelligence sul mercato del lavoro che trasforma dati su posti vacanti e forza lavoro in segnali leggibili.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Mercato del lavoro"
      title="LabourLens — dinamiche del mercato del lavoro"
      role="Responsabile dell’ingegneria quantitativa"
      period="2027"
      summary="Il flusso osservato di annunci viene ricondotto a professioni e settori, offrendo ai team un segnale esterno aggiornato sulla pressione del mercato del lavoro."
      visual={<CaseStudyProof
        before={{ label: "Prima", value: "Solo storico interno" }}
        built={{ label: "Costruito", value: "Modello sugli annunci" }}
        now={{ label: "Ora", value: "Segnale: mercato si restringe o si allenta" }}
      />}
    >
      <h2>Il problema</h2>
      <p>La pianificazione operativa dipende dalla direzione della domanda di lavoro, oltre che da quanto è stato chiuso il mese scorso. Lo storico interno offre una visione parziale; il mercato più ampio è il dato mancante.</p>
      <h2>Approccio</h2>
      <p>LabourLens è un modello delle dinamiche di mercato costruito sul flusso osservato di annunci di lavoro, ricondotto a tassonomie di professioni e settori per confrontare le serie nel tempo.</p>
      <h2>Risultato</h2>
      <p>Una lettura esterna di quanto il mercato attorno al portafoglio di attività si stia restringendo o allentando.</p>
    </ExperienceLayout>
  );
}
