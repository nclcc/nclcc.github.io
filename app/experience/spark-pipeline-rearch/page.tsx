import ExperienceLayout from "@/components/ExperienceLayout";
import CaseStudyProof from "@/components/CaseStudyProof";

export const metadata = {
  title: "Distributed ingest pipeline re-architecture · Nicolò Ciccarone",
  description: "How a distributed data-ingest pipeline replaced a single-node bottleneck and reduced ingestion time by 70%.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Data engineering"
      title="Distributed ingest pipeline re-architecture"
      role="Senior data engineer"
      period="2026"
      summary="The single-node bottleneck was rebuilt as a distributed Spark pipeline with production read and asynchronous services, cutting ingestion time by 70%."
      visual={<CaseStudyProof
        before={{ label: "Before", value: "Single-node ingest" }}
        built={{ label: "Built", value: "Distributed Spark pipeline" }}
        now={{ label: "Now", value: "Production-scale ingest" }}
        metric={{ value: "−70%", label: "Ingestion time", before: "Before", after: "After" }}
      />}
    >
      <h2>The problem</h2>
      <p>A critical ingest path written for single-node processing was running out of room: memory pressure grew with the source, while throughput capped everything downstream.</p>
      <h2>Approach</h2>
      <p>The pipeline was rewritten as native distributed operations rather than wrapping the old code. Production services were added for the read path and asynchronous workload.</p>
      <h2>Outcome</h2>
      <p>Ingestion time fell by 70%, while the system gained a path to scale with the data instead of fighting it.</p>
    </ExperienceLayout>
  );
}
