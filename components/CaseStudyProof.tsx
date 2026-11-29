type ProofStep = {
  label: string;
  value: string;
};

interface CaseStudyProofProps {
  before: ProofStep;
  built: ProofStep;
  now: ProofStep;
  metric?: {
    value: string;
    label: string;
    before: string;
    after: string;
  };
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export default function CaseStudyProof({ before, built, now, metric, image }: CaseStudyProofProps) {
  return (
    <section className="case-proof" aria-label="Case study proof">
      {image && (
        <figure className="case-proof__image">
          <img src={image.src} alt={image.alt} />
          <figcaption>{image.caption}</figcaption>
        </figure>
      )}
      <div className="case-proof__flow">
        {[before, built, now].map((step, index) => (
          <div className="case-proof__step" key={step.label}>
            <span className="case-proof__number">0{index + 1}</span>
            <span className="case-proof__label">{step.label}</span>
            <strong>{step.value}</strong>
          </div>
        ))}
      </div>
      {metric && (
        <div className="case-proof__metric" aria-label={`${metric.label}: ${metric.value}`}>
          <div>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
          <div className="case-proof__bars" aria-hidden="true">
            <div><span>{metric.before}</span><i className="case-proof__bar case-proof__bar--before" /></div>
            <div><span>{metric.after}</span><i className="case-proof__bar case-proof__bar--after" /></div>
          </div>
        </div>
      )}
    </section>
  );
}
