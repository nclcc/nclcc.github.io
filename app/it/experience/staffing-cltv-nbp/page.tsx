import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Valore del cliente B2B e suggerimento del prossimo servizio · Nicolò Ciccarone",
  description: "Un sistema decisionale causale per stimare il lifetime value B2B e suggerire il prossimo servizio per le imprese di staffing.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Risorse umane"
      title="Valore del cliente B2B e suggerimento del prossimo servizio"
      role="Responsabile dell’ingegneria quantitativa"
      period="2024 – 2026"
      summary="Il sistema stima il valore di ogni cliente e verifica quale servizio abbia davvero senso proporre, invece di apprendere dalla sola correlazione."
      visual={<CaseStudyProof
        before={{ label: "Prima", value: "Euristiche sui clienti" }}
        built={{ label: "Costruito", value: "CLTV + modello causale" }}
        now={{ label: "Ora", value: "Prossimo servizio" }}
      />}
    >
      <h2>Il problema</h2>
      <p>I team commerciali raggruppavano i clienti B2B sulla base di euristiche. Serviva una visione metodologicamente fondata del valore della relazione, della sua durata e del servizio complementare da proporre.</p>
      <h2>Approccio</h2>
      <p>Due componenti: un modello del valore del cliente nel ciclo di vita con incertezza esplicita e un sistema di suggerimento del prossimo servizio. Gli effetti di cross-selling vengono identificati causalmente, non dalla semplice compresenza.</p>
      <h2>Risultato</h2>
      <p>Le stime per cliente sostituiscono le regole empiriche settoriali e il sistema di raccomandazione include una procedura di valutazione offline.</p>
    </ExperienceLayout>
  );
}
