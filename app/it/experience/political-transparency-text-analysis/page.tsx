import ExperienceLayout from "@/components/it/ExperienceLayout";

export const metadata = {
  title: "Analisi dei testi per la trasparenza politica · Nicolò Ciccarone",
  description:
    "Uno strumento open source per interrogare gli atti pubblici di un ente locale tramite un assistente di intelligenza artificiale.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Trasparenza politica"
      title="Analisi dei testi per la trasparenza politica"
      role="Sviluppo indipendente open source"
      period="2027"
      summary="Ho sviluppato uno strumento open source che permette di interrogare gli atti pubblici di un ente locale tramite un assistente di intelligenza artificiale."
    >
      <h2>Integrazione AI</h2>
      <p>Un server MCP (Model Context Protocol) in Python espone moduli per determine, liquidazioni, delibere e verbali di Consiglio.</p>
      <h2>Raccolta e analisi</h2>
      <ul>
        <li>Acquisizione automatica dal portale di trasparenza, con filtri, esportazioni CSV ed eliminazione dei duplicati.</li>
        <li>Estrazione del testo dai PDF, riconoscimento di clausole e beneficiari, con rimando alla pagina di origine.</li>
        <li>Collegamento tra atti tramite riferimenti espliciti, CIG, CUP e capitoli di spesa, distinguendo legami forti e deboli.</li>
      </ul>
      <h2>Archivio e distribuzione</h2>
      <p>Il database SQLite è locale. Il progetto include oltre 170 test automatici, anche su atti reali, e pacchetti per Mac e Windows generati con GitHub Actions, con checksum SHA-256 e attestazione di provenienza.</p>
      <p><strong>Tecnologie:</strong> Python, MCP, SQLite, PyInstaller, GitHub Actions.</p>
    </ExperienceLayout>
  );
}
