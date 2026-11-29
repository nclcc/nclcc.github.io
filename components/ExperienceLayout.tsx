import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface ExperienceLayoutProps {
  sector: string;
  title: string;
  role: string;
  period: string;
  startingPoint?: string;
  destination?: string;
  visual?: React.ReactNode;
  summary?: string;
  children: React.ReactNode;
  italian?: boolean;
}

export default function ExperienceLayout({
  sector,
  title,
  role,
  period,
  startingPoint,
  destination,
  visual,
  summary,
  children,
  italian = false,
}: ExperienceLayoutProps) {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 animate-fade-up">
      <Link
        href={italian ? "/it/experience/" : "/experience/"}
        className="mobile-back-link inline-flex items-center gap-1.5 text-sm mb-8 hover:opacity-80"
        aria-label={italian ? "Torna alle esperienze" : "Back to experience"}
        style={{ color: "var(--bk-sienna)" }}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>{italian ? "Torna alle esperienze" : "Back to experience"}</span>
      </Link>

      <div
        className="text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.18em] font-mono mb-3 break-words"
        style={{ color: "var(--bk-eyebrow)" }}
      >
        {sector}
      </div>
      <h1
        className="font-serif text-2xl sm:text-4xl font-semibold leading-tight"
        style={{ color: "var(--bk-green-dk)", letterSpacing: "-0.01em" }}
      >
        {title}
      </h1>
      <div
        className="mt-3 text-sm font-mono"
        style={{ color: "var(--bk-eyebrow)" }}
      >
        {role} · {period}
      </div>

      {visual ?? (startingPoint && destination && (
        <section className="case-study-shift" aria-label={italian ? "Trasformazione del progetto" : "Project transformation"}>
          <div className="case-study-shift__item">
            <span>{italian ? "Punto di partenza" : "Starting point"}</span>
            <p>{startingPoint}</p>
          </div>
          <div className="case-study-shift__item case-study-shift__item--result">
            <span>{italian ? "Dove siamo arrivati" : "Where it landed"}</span>
            <p>{destination}</p>
          </div>
        </section>
      ))}

      {summary && <p className="case-study-summary">{summary}</p>}

      {children && <hr className="hr-bk mt-8 mb-2" />}

      <div className="prose-bk">{children}</div>
    </article>
  );
}
