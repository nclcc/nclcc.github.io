import ExperienceLayout from "@/components/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Time2Fill — vacancy fill forecasting · Nicolò Ciccarone",
  description: "A daily survival model for staffing teams that estimates remaining vacancy time and fill risk, helping recruiters prioritise intervention.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Staffing"
      title="Time2Fill — vacancy fill forecasting"
      role="Lead quantitative engineer"
      period="2027"
      summary="A daily survival model turns each open vacancy into a current estimate of remaining time and fill risk, so recruiters know where to intervene first."
      visual={<CaseStudyProof
        before={{ label: "Before", value: "Open vacancies" }}
        built={{ label: "Built", value: "Daily survival model" }}
        now={{ label: "Now", value: "Fill risk + time left" }}
      />}
    >
      <h2>The problem</h2>
      <p>Open vacancies need a forecast that can be revised as the process unfolds — not a one-shot estimate at posting time. The practical questions are whether a vacancy is likely to fill within a useful horizon and how much remaining time should still be expected.</p>
      <h2>Approach</h2>
      <p>Time-to-fill is modelled as accelerated failure time. Vacancies still open at the cut-off are treated as censored. Daily process information enters as time-varying covariates; applications are covariates only.</p>
      <h2>Outcome</h2>
      <p>A daily read on the open book: which vacancies look likely to fill soon, which look stalled, and where action is most useful.</p>
    </ExperienceLayout>
  );
}
