import ExperienceLayout from "@/components/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Air-pollution mortality Health Impact Assessment · Nicolò Ciccarone",
  description: "A quantitative Health Impact Assessment estimating the mortality effects of air-pollution exposure for public research.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Public research"
      title="Air-pollution mortality Health Impact Assessment"
      role="Quantitative researcher"
      period="2025 – 2026"
      summary="A traceable Health Impact Assessment links traffic scenarios to population exposure and mortality estimates; Palermo makes the change explorable in 3D."
      visual={<CaseStudyProof
        before={{ label: "Before", value: "Traffic scenarios" }}
        built={{ label: "Built", value: "Health Impact Assessment" }}
        now={{ label: "Now", value: "Policy-ready mortality estimates" }}
        image={{ src: "/experience/air-pollution-3d.png?v=5", alt: "Palermo in the Aria Pulita 3D experience, showing trees, parks and bike paths", caption: "Palermo · Aria Pulita 3D" }}
      />}
    >
      <h2>The problem</h2>
      <p>A defensible estimate of mortality attributable to urban air pollution, under alternative traffic scenarios, that can sit in front of policy stakeholders.</p>
      <h2>Approach</h2>
      <p>A standard epidemiological Health Impact Assessment links exposure–response functions to population exposure and baseline mortality, with traceable assumptions that can be inspected and re-run. Complementary causal work examines how people perceive local air quality.</p>
      <h2>Outcome</h2>
      <p>Scenario-conditional mortality-burden estimates, plus the 3D game that lets people explore Palermo on the map instead of only reading a table.</p>
    </ExperienceLayout>
  );
}
