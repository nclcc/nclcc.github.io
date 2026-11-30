import ExperienceLayout from "@/components/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Macroeconomic scenario simulation · Nicolò Ciccarone",
  description: "A quantitative macroeconomic scenario simulation for financial-services decision making under uncertainty.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Financial services"
      title="Macroeconomic scenario simulation"
      role="Quantitative engineer"
      period="2025"
      summary="Scenario paths are recast as constrained optimisation, so domain experts can identify the best feasible path without writing solver code."
      visual={<CaseStudyProof
        before={{ label: "Before", value: "What happens if?" }}
        built={{ label: "Built", value: "Constrained optimisation" }}
        now={{ label: "Now", value: "What is achievable?" }}
      />}
    >
      <h2>The problem</h2>
      <p>Scenario work could simulate forward paths of linked macroeconomic variables. It could not ask, under a set of constraints, what feasible path was best.</p>
      <h2>Approach</h2>
      <p>Each scenario is recast as constrained non-linear optimisation, with a solver layer that handles both smooth and awkward objective surfaces and an interface domain experts can run without writing solver code.</p>
      <h2>Outcome</h2>
      <p>Scenario design answers “what is achievable” rather than only “what happens if”.</p>
    </ExperienceLayout>
  );
}
