import ExperienceLayout from "@/components/it/ExperienceLayout";

export const metadata = {
  title: "Gli argomenti che coinvolgono di più in campagna elettorale · Nicolò Ciccarone",
  description:
    "Studio in preparazione sui temi che generano più engagement sui social durante le campagne politiche.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Ricerca politica"
      title="Gli argomenti che coinvolgono di più in campagna elettorale"
      role="Studio in preparazione"
      period="2027"
      summary="Sto progettando uno studio sui temi che generano più engagement sui social durante le campagne politiche."
    >
      <h2>Disegno dello studio</h2>
      <ul>
        <li><strong>Raccolta dati:</strong> acquisizione automatizzata di post, video e metriche pubbliche.</li>
        <li><strong>Trascrizione:</strong> Whisper, eseguito su GPU dedicata.</li>
        <li><strong>Temi e toni:</strong> modelli linguistici open serviti con vLLM, da verificare su un campione codificato a mano.</li>
        <li><strong>Voce e parole:</strong> velocità e intonazione del parlato con Parselmouth e openSMILE; analisi linguistica con spaCy.</li>
        <li><strong>Statistica:</strong> relazione tra argomenti ed engagement, con metodi di inferenza causale.</li>
        <li><strong>Riservatezza:</strong> analisi su macchine sotto il mio controllo, senza API di AI esterne.</li>
      </ul>
      <p><strong>Tecnologie previste:</strong> Python, SQLite, Whisper, vLLM, spaCy, Parselmouth, openSMILE.</p>
    </ExperienceLayout>
  );
}
