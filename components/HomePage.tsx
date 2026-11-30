import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import OrbitMark from "@/components/OrbitMark";

const proofsEN = [
  {
    href: "/experience/time2fill/",
    eyebrow: "01 · Forecast",
    title: "Vacancy-fill forecasts for staffing teams",
    before: "Open vacancies, but no live view of remaining time or risk.",
    after: "Daily vacancy-level forecasts that show where to intervene.",
  },
  {
    href: "/experience/staffing-cltv-nbp/",
    eyebrow: "02 · Decide",
    title: "Lifetime value and next-best-product decisions",
    before: "Commercial choices driven by account heuristics.",
    after: "Value estimates and causal next-best-product recommendations.",
  },
  {
    href: "/experience/spark-pipeline-rearch/",
    eyebrow: "03 · Build",
    title: "A distributed data pipeline built to scale",
    before: "A single-node ingest bottleneck constrained growth.",
    after: "A distributed production pipeline that cut ingestion time by 70%.",
  },
];

const en = {
  proofs: proofsEN,
  headline: "Decision models and data systems for complex organisations.",
  intro: "I help teams turn incomplete data and unstable systems into reliable forecasts, better decisions, and working products.",
  services: [
    { title: "Forecast", desc: "Build forecasts, survival models, and scenarios that make uncertainty usable.", href: "#forecast-work", image: "/forecast-editorial.png" },
    { title: "Decide", desc: "Use causal inference and decision models to understand what actions will actually change.", href: "#decide-work", image: "/decide-editorial.png" },
    { title: "Build", desc: "Ship data pipelines, applied AI, and technical products from first design to production.", href: "#build-work", image: "/build-editorial.png" },
  ],
  solutionEyebrow: "What I build for businesses",
  solutionTitle: "Custom AI and decision systems for your company’s data.",
  solutionIntro: "I deliver three concrete kinds of system: AI that interprets documents, emails, and operational data, extracts signals, and triggers decisions in workflows; models that forecast demand, timing, and scenarios; and tools that recommend and operationalise the next best action in existing processes.",
  solutionSteps: [
    { title: "Automate knowledge work", desc: "Turn any kind of data — from documents and emails to operational systems — into structured information your team can use." },
    { title: "Forecast and decide", desc: "Predict outcomes, compare scenarios, and recommend the next action with quantified uncertainty." },
    { title: "Make data operational", desc: "Connect models to robust pipelines and business tools so they run reliably at scale." },
  ],
  solutionAction: "Discuss an AI use case",
  projects: "See selected work",
  contactAction: "Discuss a project",
  contactTitle: "Get in touch",
  contactIntro: "For consulting, research collaboration, or questions about the work:",
  linkedinLabel: "LinkedIn",
  githubLabel: "GitHub",
  privacyIntro: "Email is used to handle your enquiry. Non-client enquiries are deleted within 12 months of the last contact. Read the",
  privacyLabel: "privacy notice / informativa privacy",
  beforeWriting: "before writing.",
};

const proofsIT = [
  {
    href: "/it/experience/time2fill/",
    eyebrow: "01 · Prevedere",
    title: "Previsioni sui tempi di copertura delle posizioni",
    before: "Posizioni aperte, ma nessuna lettura aggiornata di tempi e rischio.",
    after: "Previsioni giornaliere per decidere dove intervenire.",
  },
  {
    href: "/it/experience/staffing-cltv-nbp/",
    eyebrow: "02 · Decidere",
    title: "Lifetime value e next-best-product decisionale",
    before: "Scelte commerciali guidate da euristiche sui clienti.",
    after: "Stime di valore e suggerimenti del prossimo servizio fondati causalmente.",
  },
  {
    href: "/it/experience/spark-pipeline-rearch/",
    eyebrow: "03 · Costruire",
    title: "Una pipeline dati distribuita, fatta per scalare",
    before: "Un collo di bottiglia su singolo nodo frenava la crescita.",
    after: "Una pipeline distribuita in produzione che ha ridotto del 70% i tempi di ingestion.",
  },
];

const it = {
  proofs: proofsIT,
  headline: "Modelli decisionali e sistemi dati per organizzazioni complesse.",
  intro: "Aiuto team a trasformare dati incompleti e sistemi instabili in previsioni affidabili, decisioni migliori e prodotti che funzionano.",
  services: [
    { title: "Prevedere", desc: "Costruire previsioni, survival model e scenari che rendono l’incertezza utilizzabile.", href: "#forecast-work", image: "/forecast-editorial.png" },
    { title: "Decidere", desc: "Usare inferenza causale e modelli decisionali per capire quali azioni cambiano davvero il risultato.", href: "#decide-work", image: "/decide-editorial.png" },
    { title: "Costruire", desc: "Portare in produzione pipeline dati, AI applicata e prodotti tecnici, dal disegno iniziale.", href: "#build-work", image: "/build-editorial.png" },
  ],
  solutionEyebrow: "Cosa realizzo per le imprese",
  solutionTitle: "Sistemi AI e decisionali su misura per i dati della tua impresa.",
  solutionIntro: "Consegno tre tipi concreti di sistema: AI che interpreta documenti, email e dati operativi, estrae segnali e attiva decisioni nei flussi di lavoro; modelli che prevedono domanda, tempi e scenari; strumenti che raccomandano la prossima azione e la rendono eseguibile nei processi esistenti.",
  solutionSteps: [
    { title: "Automatizzare il lavoro informativo", desc: "Trasformo qualsiasi tipo di dato — da documenti ed email ai sistemi operativi — in informazioni strutturate che il team può usare." },
    { title: "Prevedere e decidere", desc: "Stimo risultati, confronto scenari e suggerisco la prossima azione, con l’incertezza esplicita." },
    { title: "Rendere operativi i dati", desc: "Collego modelli, pipeline robuste e strumenti aziendali perché funzionino in modo affidabile e scalabile." },
  ],
  solutionAction: "Parliamo di un caso d’uso AI",
  projects: "Vedi i progetti",
  contactAction: "Parliamo del tuo progetto",
  contactTitle: "Contattami",
  contactIntro: "Per consulenze, collaborazioni di ricerca o domande sul lavoro:",
  linkedinLabel: "LinkedIn",
  githubLabel: "GitHub",
  privacyIntro: "L’email viene utilizzata per gestire la richiesta. Le richieste che non diventano incarichi vengono eliminate entro 12 mesi dall’ultimo contatto. Leggi l’",
  privacyLabel: "informativa privacy",
  beforeWriting: "prima di scrivere.",
};

export default function HomePage({ italian = false }: { italian?: boolean }) {
  const copy = italian ? it : en;
  const { proofs } = copy;
  return (
    <div className="home-page animate-fade-up">
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section id="about" className="home-hero">
        <div className="home-hero-copy">
          <div className="home-kicker">Complexa Labs · {italian ? "Modelli, dati, decisioni" : "Models, data, decisions"}</div>
          <h1 className="home-hero-title">{copy.headline}</h1>
          <p className="home-hero-intro">{copy.intro}</p>
          <div className="home-actions home-hero-actions">
          <Link
            href={italian ? "/it/experience/" : "/experience/"}
            className="primary-action inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition"
            style={{ background: "var(--bk-green)", color: "var(--action-foreground)" }}
          >
            {copy.projects} <ArrowUpRight size={16} />
          </Link>
          <a
            href="mailto:info@complexalabs.org"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border transition hover:bg-[var(--bk-cream-dk)]"
            style={{ borderColor: "var(--bk-rule)", color: "var(--hero-accent)" }}
          >
            <Mail size={16} /> {copy.contactAction}
          </a>
          </div>
        </div>
        <div className="home-mark-wrap" aria-hidden="true">
          <div className="home-mark-orbit" />
          <OrbitMark />
        </div>
        <p className="home-scroll-hint">{italian ? "Scorri per esplorare" : "Scroll to explore"}</p>
      </section>

      <section className="home-services" aria-label={italian ? "Servizi" : "Services"}>
        <div className="home-services-intro">
          <div className="home-kicker">{italian ? "Servizi" : "Services"}</div>
        </div>
        <div className="home-service-grid">
          {copy.services.map((service, index) => (
            <Link key={service.title} href={service.href} className={`home-service-panel home-service-panel--${index}`}>
              <Image src={service.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="home-service-image" />
              <span className="home-service-number">0{index + 1}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
              <span className="home-service-link">{italian ? "Vedi il case study" : "See selected work"} <ArrowDown size={18} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <div className="home-content">
        <section id="selected-work" className="home-work" aria-label={italian ? "Esempi di lavoro" : "Examples of work"}>
          <div className="home-kicker">{italian ? "Progetti" : "Selected work"}</div>
          <div className="grid gap-4 lg:grid-cols-3 mt-5">
            {proofs.map((p, index) => (
              <Link
                key={p.href}
                id={["forecast-work", "decide-work", "build-work"][index]}
                href={p.href}
                className="group block min-h-72 border rounded-md p-6 sm:p-7 transition-colors hover:border-[var(--brass)]"
                style={{ borderColor: "var(--bk-rule)", background: "var(--bk-cream-lt)" }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs sm:text-[10px] uppercase tracking-wider font-mono" style={{ color: "var(--bk-eyebrow)" }}>{p.eyebrow}</div>
                  <ArrowUpRight size={14} className="mt-0.5 shrink-0 opacity-40 group-hover:opacity-100 transition" style={{ color: "var(--bk-sienna)" }} />
                </div>
                <div className="mt-3 font-serif text-2xl sm:text-3xl font-semibold leading-tight" style={{ color: "var(--text-espresso)" }}>{p.title}</div>
                <div className="mt-6 space-y-4 text-sm leading-relaxed" style={{ color: "var(--bk-ink-mid)" }}>
                  <p><span className="block mb-1 text-[10px] uppercase tracking-wider font-mono" style={{ color: "var(--bk-eyebrow)" }}>{italian ? "Prima" : "Before"}</span>{p.before}</p>
                  <p><span className="block mb-1 text-[10px] uppercase tracking-wider font-mono" style={{ color: "var(--bk-sienna)" }}>{italian ? "Dopo" : "After"}</span>{p.after}</p>
                </div>
                <span className="mt-6 inline-block text-xs uppercase tracking-wider font-mono" style={{ color: "var(--bk-sienna)" }}>{italian ? "Leggi il case study" : "Read the case study"}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="home-solution" aria-labelledby="solution-title">
        <Image src="/build-editorial.png" alt="" fill sizes="100vw" className="home-solution-image" />
        <div className="home-solution-inner">
          <div>
            <div className="home-kicker">{copy.solutionEyebrow}</div>
            <h2 id="solution-title">{copy.solutionTitle}</h2>
          </div>
          <div className="home-solution-side">
            <p>{copy.solutionIntro}</p>
            <a href="mailto:info@complexalabs.org" className="home-solution-action"><Mail size={16} /> {copy.solutionAction}</a>
          </div>
          <div className="home-solution-steps">
            {copy.solutionSteps.map((step, index) => (
              <div key={step.title}>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────────────── */}
      <section id="contact" className="home-content mt-10 sm:mt-16 pb-10 sm:pb-16">
        <hr className="hr-bk mb-6" />
        <div className="grid grid-cols-[minmax(0,1fr)_min(44vw,11rem)] sm:grid-cols-[8rem_minmax(0,1fr)] items-center sm:items-start gap-x-4 sm:gap-x-6 gap-y-3">
          <Image
            src="/nicolo-contact.webp"
            alt="Nicolò Ciccarone"
            width={640}
            height={585}
            sizes="(min-width: 640px) 128px, (min-width: 400px) 176px, 44vw"
            className="col-start-2 row-start-1 sm:col-start-1 sm:row-span-2 w-full sm:w-32 h-auto rounded-lg"
          />
          <div className="col-start-1 row-start-1 sm:col-start-2 min-w-0">
            <h2
              className="font-serif text-2xl font-semibold mb-3"
              style={{ color: "var(--bk-green-dk)" }}
            >
              {copy.contactTitle}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--bk-ink-mid)" }}>
              {copy.contactIntro}{" "}
              <span className="whitespace-nowrap text-[11px] sm:text-sm">
                <a
                  href="mailto:info@complexalabs.org"
                  className="underline decoration-1 underline-offset-2"
                  style={{ color: "var(--bk-sienna)" }}
                >
                  info@complexalabs.org
                </a>.
              </span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2" aria-label={italian ? "Profili professionali" : "Professional profiles"}>
              <a
                href="https://www.linkedin.com/in/nicolociccarone1997/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors hover:bg-[var(--bk-cream-dk)]"
                style={{ borderColor: "var(--bk-rule)", color: "var(--bk-sienna)" }}
              >
                <Linkedin size={16} aria-hidden="true" />
                {copy.linkedinLabel}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/nclcc"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors hover:bg-[var(--bk-cream-dk)]"
                style={{ borderColor: "var(--bk-rule)", color: "var(--bk-sienna)" }}
              >
                <Github size={16} aria-hidden="true" />
                {copy.githubLabel}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <p className="col-span-2 sm:col-span-1 sm:col-start-2 text-sm sm:text-xs leading-relaxed" style={{ color: "var(--bk-ink-lt)" }}>
            {copy.privacyIntro}{" "}
            <Link href={italian ? "/it/privacy/" : "/privacy/"} className="underline underline-offset-4" style={{ color: "var(--bk-sienna)" }}>
              {copy.privacyLabel}
            </Link>{" "}
            {copy.beforeWriting}
          </p>
        </div>
      </section>
    </div>
  );
}
