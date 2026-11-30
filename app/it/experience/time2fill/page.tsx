import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Time2Fill — previsioni sulla copertura delle posizioni · Nicolò Ciccarone",
  description: "Un modello di survival analysis giornaliero per stimare tempi residui e rischio di copertura delle posizioni aperte.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Risorse umane"
      title="Time2Fill — previsioni sulla copertura delle posizioni"
      role="Responsabile dell’ingegneria quantitativa"
      period="2027"
      summary="Un survival model giornaliero trasforma ogni posizione aperta in una stima aggiornata di tempo residuo e rischio di mancata copertura, così i recruiter sanno dove intervenire prima."
      visual={<CaseStudyProof
        before={{ label: "Prima", value: "Posizioni aperte" }}
        built={{ label: "Costruito", value: "Survival model giornaliero" }}
        now={{ label: "Ora", value: "Rischio + tempo residuo" }}
      />}
    >
      <h2>Il problema</h2>
      <p>Le posizioni aperte richiedono una previsione aggiornabile durante il processo, non solo una stima alla pubblicazione. Bisogna sapere se una posizione verrà coperta entro un orizzonte utile e quanto tempo residuo attendersi.</p>
      <h2>Approccio</h2>
      <p>Il tempo di copertura è modellato con un modello a tempo di fallimento accelerato. Le posizioni ancora aperte sono trattate come censurate; le informazioni giornaliere entrano come covariate variabili nel tempo.</p>
      <h2>Risultato</h2>
      <p>Una lettura quotidiana delle posizioni aperte: quali sembrano prossime alla copertura, quali risultano bloccate e dove intervenire.</p>
    </ExperienceLayout>
  );
}
