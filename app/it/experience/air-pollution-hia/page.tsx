import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Valutazione dell’impatto sanitario della mortalità da inquinamento atmosferico · Nicolò Ciccarone",
  description: "Una valutazione quantitativa dell’impatto sanitario dell’esposizione all’inquinamento atmosferico sulla mortalità.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Ricerca pubblica"
      title="Valutazione dell’impatto sanitario della mortalità da inquinamento atmosferico"
      role="Ricercatore quantitativo"
      period="2025 – 2026"
      summary="Una Health Impact Assessment tracciabile collega scenari di traffico, esposizione della popolazione e mortalità; Palermo rende il cambiamento esplorabile in 3D."
      visual={<CaseStudyProof
        before={{ label: "Prima", value: "Scenari di traffico" }}
        built={{ label: "Costruito", value: "Health Impact Assessment" }}
        now={{ label: "Ora", value: "Stime di mortalità per le decisioni" }}
        image={{ src: "/experience/air-pollution-3d.png?v=5", alt: "Palermo nell’esperienza 3D Aria Pulita, con alberi, parchi e piste ciclabili", caption: "Palermo · Aria Pulita 3D" }}
      />}
    >
      <h2>Il problema</h2>
      <p>Una stima solida della mortalità attribuibile all’inquinamento atmosferico urbano, in scenari di traffico alternativi, da presentare a chi prende decisioni di politica pubblica.</p>
      <h2>Approccio</h2>
      <p>Una valutazione epidemiologica dell’impatto sanitario collega funzioni esposizione-risposta, esposizione della popolazione e mortalità di base, con ipotesi tracciabili e replicabili. A complemento, un’analisi causale della percezione locale della qualità dell’aria.</p>
      <h2>Risultato</h2>
      <p>Stime del carico di mortalità condizionate allo scenario e un gioco 3D che permette di esplorare Palermo sulla mappa, oltre a leggere una tabella.</p>
    </ExperienceLayout>
  );
}
