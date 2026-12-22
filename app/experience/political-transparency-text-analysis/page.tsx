import ExperienceLayout from "@/components/ExperienceLayout";

export const metadata = {
  title: "Text analysis for political transparency · Nicolò Ciccarone",
  description:
    "An open-source tool for querying a local authority’s public records through an artificial-intelligence assistant.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Political transparency"
      title="Text analysis for political transparency"
      role="Independent open-source development"
      period="2027"
      summary="I developed an open-source tool that lets people query a local authority’s public records through an artificial-intelligence assistant."
    >
      <h2>AI integration</h2>
      <p>A Python MCP (Model Context Protocol) server exposes modules for administrative decisions, payments, resolutions, and council minutes.</p>
      <h2>Collection and analysis</h2>
      <ul>
        <li>Automated acquisition from the transparency portal, with filters, CSV exports, and duplicate removal.</li>
        <li>Text extraction from PDFs, recognition of clauses and beneficiaries, and links back to the source page.</li>
        <li>Linking records through explicit references, CIG, CUP, and spending chapters, distinguishing strong and weak links.</li>
      </ul>
      <h2>Archive and distribution</h2>
      <p>The archive is a local SQLite database. The project includes more than 170 automated tests, including tests on real records, and Mac and Windows packages generated with GitHub Actions, with SHA-256 checksums and provenance attestation.</p>
      <p><strong>Technologies:</strong> Python, MCP, SQLite, PyInstaller, GitHub Actions.</p>
    </ExperienceLayout>
  );
}
