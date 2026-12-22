import Link from "next/link";
import Image from "next/image";
import { Mail, ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import OrbitMark from "@/components/OrbitMark";
import SelectedWorkCards from "@/components/SelectedWorkCards";

const proofsEN = [
  {
    href: "/experience/political-transparency-text-analysis/",
    eyebrow: "01 · Understand",
    title: "Text analysis for political transparency",
    before: "Public records spread across a difficult-to-search transparency portal.",
    after: "An open-source AI assistant that connects documents, clauses, beneficiaries, and source pages.",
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
  headline: "Data and AI systems for reliable decisions in complex organisations.",
  intro: "We design pipelines, predictive and causal models, production AI systems so data and models work in real operational processes.",
  privacyPrinciple: "Privacy by design · GDPR compliant",
  services: [
    { title: "Forecast", desc: "Build forecasts, survival models, and scenarios that make uncertainty usable.", href: "#forecast-work", image: "/forecast-editorial.png" },
    { title: "Decide", desc: "Use causal inference and decision models to understand what actions will actually change.", href: "#decide-work", image: "/decide-editorial.png" },
    { title: "Build", desc: "Ship data pipelines, applied AI, and technical products from first design to production.", href: "#build-work", image: "/build-editorial.png" },
  ],
  solutionEyebrow: "What we build for organisations",
  solutionTitle: "Data and AI that work in real operational processes.",
  solutionIntro: "From data foundations to predictive and causal models, then production AI: we design the systems organisations need to make complex information useful in everyday work.",
  solutionSteps: [
    { title: "Make data usable", desc: "We build reliable pipelines, integrations, and data foundations for the systems teams depend on." },
    { title: "Predict and understand impact", desc: "We forecast what may happen and use causal models to understand which actions can change an outcome." },
    { title: "Put AI into real workflows", desc: "We design production AI systems that are fast, observable, and maintainable in day-to-day operations." },
  ],
  solutionAction: "Discuss your use case",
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
    href: "/it/experience/political-transparency-text-analysis/",
    eyebrow: "01 · Capire",
    title: "Analisi dei testi per la trasparenza politica",
    before: "Atti pubblici dispersi in un portale di trasparenza difficile da interrogare.",
    after: "Un assistente AI open source che collega documenti, clausole, beneficiari e pagine di origine.",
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
  headline: "Sistemi dati e AI per decisioni affidabili in organizzazioni complesse.",
  intro: "Progettiamo pipeline, modelli predittivi e causali, e sistemi AI in produzione perché dati e modelli funzionino davvero nei processi operativi.",
  privacyPrinciple: "Privacy by design · GDPR compliant",
  services: [
    { title: "Prevedere", desc: "Costruire previsioni, survival model e scenari che rendono l’incertezza utilizzabile.", href: "#forecast-work", image: "/forecast-editorial.png" },
    { title: "Decidere", desc: "Usare inferenza causale e modelli decisionali per capire quali azioni cambiano davvero il risultato.", href: "#decide-work", image: "/decide-editorial.png" },
    { title: "Costruire", desc: "Portare in produzione pipeline dati, AI applicata e prodotti tecnici, dal disegno iniziale.", href: "#build-work", image: "/build-editorial.png" },
  ],
  solutionEyebrow: "Cosa realizziamo per le organizzazioni",
  solutionTitle: "Dati e AI che funzionano nei processi operativi reali.",
  solutionIntro: "Dalle fondamenta dati ai modelli predittivi e causali, fino all’AI in produzione: progettiamo i sistemi necessari per rendere utilizzabili informazioni complesse nel lavoro quotidiano.",
  solutionSteps: [
    { title: "Rendere i dati utilizzabili", desc: "Realizziamo pipeline, integrazioni e fondamenta dati affidabili per i sistemi da cui dipendono i team." },
    { title: "Prevedere e capire l’impatto", desc: "Stimiamo ciò che può accadere e usiamo modelli causali per capire quali azioni possono cambiare un risultato." },
    { title: "Portare l’AI nei processi reali", desc: "Progettiamo sistemi AI in produzione, veloci, osservabili e manutenibili nel lavoro di ogni giorno." },
  ],
  solutionAction: "Parliamo del vostro caso d’uso",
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
          <p className="home-hero-privacy">{copy.privacyPrinciple}</p>
          <div className="home-actions home-hero-actions">
          <Link
            href={italian ? "/it/experience/" : "/experience/"}
            className="primary-action embroidered-button inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition"
            style={{ background: "var(--bk-green)", color: "var(--action-foreground)" }}
          >
            {copy.projects} <ArrowUpRight size={16} />
          </Link>
          <a
            href="mailto:info@complexalabs.org"
            className="embroidered-button inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium border transition hover:bg-[var(--bk-cream-dk)]"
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
          <SelectedWorkCards proofs={proofs} italian={italian} />
          <Link href={italian ? "/it/experience/" : "/experience/"} className="selected-work-all-link embroidered-button">
            See all the projects <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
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
            <div className="home-solution-cta">
              <a href="mailto:info@complexalabs.org" className="home-solution-action embroidered-button"><Mail size={16} /> {copy.solutionAction}</a>
            </div>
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
