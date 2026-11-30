import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Climpact — modello a pesi aperti per i processi sul clima · Nicolò Ciccarone",
  description: "Implementazione tecnica di un sistema esperto a pesi aperti per la ricerca e l’analisi del contenzioso climatico.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Contenzioso climatico"
      title="Climpact — modello a pesi aperti per i processi sul clima"
      role="Implementazione tecnica"
      period="2027"
      summary="Pesi aperti vengono addestrati e valutati su un insieme curato e annotato di processi climatici, creando uno specialista di cui il progetto mantiene il controllo."
      visual={<CaseStudyProof
        before={{ label: "Prima", value: "Modello linguistico generico" }}
        built={{ label: "Costruito", value: "Fine-tuning sui processi" }}
        now={{ label: "Ora", value: "Esperto di contenzioso climatico" }}
      />}
    >
      <h2>Il problema</h2>
      <p>Il contenzioso climatico si sta espandendo. La domanda di ricerca è se, come, quando e perché l’azione giudiziaria si traduca in cambiamenti concreti.</p>
      <p>I modelli linguistici generici sono lo strumento sbagliato: hanno letto internet, ma non sono stati verificati su un <strong>insieme di riferimento di procedimenti giudiziari</strong>.</p>
      <h2>Approccio</h2>
      <p>Pesi pubblicamente disponibili vengono sottoposti a fine-tuning su un insieme curato di processi sul clima. Addestramento e valutazione restano su quel set etichettato.</p>
      <h2>Risultato</h2>
      <p>Un modello a pesi aperti specializzato sui processi sul clima: uno strumento di cui il progetto può disporre direttamente, anziché un assistente generico.</p>
      <p>
        <a href="https://www.climpact.it/" target="_blank" rel="noopener noreferrer">Visita Climpact</a>
      </p>
    </ExperienceLayout>
  );
}
