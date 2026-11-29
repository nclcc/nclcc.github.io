import ExperienceLayout from "@/components/it/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "PartyClick — marketplace per feste · Nicolò Ciccarone",
  description:
    "Attività in corso come responsabile tecnico e sviluppatore end-to-end di PartyClick, un marketplace per feste.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Marketplace di eventi"
      title="PartyClick — marketplace per feste"
      role="Responsabile tecnico e sviluppatore end-to-end"
      period="In corso"
      summary="Guido la direzione tecnica e costruisco il prodotto end-to-end, dal modello operativo al software usato dai clienti."
      visual={<CaseStudyProof
        before={{ label: "Brief", value: "Marketplace per feste" }}
        built={{ label: "Ruolo", value: "Direzione tecnica + prodotto" }}
        now={{ label: "Ora", value: "Prodotto live, in evoluzione" }}
      />}
    >
      <h2>Il progetto</h2>
      <p>PartyClick è un marketplace per feste. Il progetto è in corso.</p>
      <h2>Il mio ruolo</h2>
      <p>Guido la direzione tecnica e sviluppo PartyClick end-to-end, unendo responsabilità tecnica e sviluppo concreto del prodotto.</p>
      <p>
        <a
          href="https://partyclic.events"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visita PartyClick
        </a>
      </p>
    </ExperienceLayout>
  );
}
