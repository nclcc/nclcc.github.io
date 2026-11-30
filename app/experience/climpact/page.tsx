import ExperienceLayout from "@/components/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Climpact — open-weight expert on climate trials · Nicolò Ciccarone",
  description: "Technical implementation of an open-weight expert system for research and analysis of climate litigation.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Climate litigation"
      title="Climpact — open-weight expert on climate trials"
      role="Technical implementation"
      period="2027"
      summary="Open model weights are trained and evaluated against a curated, labelled set of climate trials, creating a specialist that the research project can own."
      visual={<CaseStudyProof
        before={{ label: "Before", value: "Generic language model" }}
        built={{ label: "Built", value: "Fine-tuning on court trials" }}
        now={{ label: "Now", value: "Climate-trial specialist" }}
      />}
    >
      <h2>The problem</h2>
      <p>Climate litigation is expanding worldwide. The research question behind Climpact is whether it works: if, how, when, and why courtroom action translates into real-world change.</p>
      <p>Generic language models are the wrong instrument. They have read the internet; they have not been held to a <strong>golden set of court trials</strong>. The work is to make an open-weight model expert on that set.</p>
      <h2>Approach</h2>
      <p>Openly released weights are fine-tuned on a curated golden set of climate-litigation trials. Training and evaluation stay on that labelled set.</p>
      <h2>Outcome</h2>
      <p>An open-weight model specialised on a golden set of court trials — a climate-trial expert the project can own, rather than a generic assistant.</p>
      <p>
        <a href="https://www.climpact.it/" target="_blank" rel="noopener noreferrer">Visit Climpact</a>
      </p>
    </ExperienceLayout>
  );
}
