import ExperienceLayout from "@/components/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "LabourLens — labour-market dynamics · Nicolò Ciccarone",
  description: "A labour-market intelligence system that turns vacancy and workforce data into interpretable signals for decision makers.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Labour market"
      title="LabourLens — labour-market dynamics"
      role="Lead quantitative engineer"
      period="2027"
      summary="Observed job-ad flow is mapped to occupations and industries, giving delivery teams a live external read on labour-market pressure."
      visual={<CaseStudyProof
        before={{ label: "Before", value: "Internal hiring history" }}
        built={{ label: "Built", value: "Job-ad market model" }}
        now={{ label: "Now", value: "Tightening or easing signal" }}
      />}
    >
      <h2>The problem</h2>
      <p>Delivery planning depends on where labour demand is heading, not only on what closed last month. Internal history is a partial view; the wider market is the missing input.</p>
      <h2>Approach</h2>
      <p>LabourLens is a market-dynamics model built from observed job-ad flow, mapped onto occupation and industry taxonomies so its series can be compared over time.</p>
      <h2>Outcome</h2>
      <p>An external read on whether the labour market around a book of work is tightening or easing.</p>
    </ExperienceLayout>
  );
}
