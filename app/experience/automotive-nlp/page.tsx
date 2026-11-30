import ExperienceLayout from "@/components/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "NLP for unstructured operational text · Nicolò Ciccarone",
  description: "An NLP system that converts unstructured automotive operational text into structured, actionable data.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Automotive"
      title="NLP for unstructured operational text"
      role="NLP engineer"
      period="2025"
      summary="Language-model pipelines extract and index operational text so reporting can query it like any other structured business data."
      visual={<CaseStudyProof
        before={{ label: "Before", value: "Unsearchable operational text" }}
        built={{ label: "Built", value: "Extraction + search pipeline" }}
        now={{ label: "Now", value: "Structured reporting signal" }}
      />}
    >
      <h2>The problem</h2>
      <p>Large volumes of operational text sat unused because reporting could not query it systematically.</p>
      <h2>Approach</h2>
      <p>Language-model pipelines extract information and support search, with structured outputs that downstream reporting can consume.</p>
      <h2>Outcome</h2>
      <p>Unstructured text becomes a first-class input to analytics rather than a dark archive.</p>
    </ExperienceLayout>
  );
}
