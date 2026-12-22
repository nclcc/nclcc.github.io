// Shared catalogue of selected engagements. Rendered as cards on the
// /experience index; each `slug` has a fuller writeup at /experience/<slug>/.
export interface Experience {
  slug: string;
  sector: string;
  title: string;
  summary: string;
  tags: string[];
  period?: string;
}

export const experiences: Experience[] = [
  {
    slug: "partyclick",
    sector: "Marketplace di eventi",
    period: "In corso",
    title: "PartyClick — marketplace per feste",
    summary:
      "Responsabile tecnico e sviluppatore end-to-end di PartyClick, un marketplace per feste, con responsabilità sulla direzione tecnica e sullo sviluppo del prodotto.",
    tags: ["Direzione tecnica", "Sviluppo end-to-end"],
  },
  {
    slug: "political-transparency-text-analysis",
    sector: "Trasparenza politica",
    period: "2027",
    title: "Analisi dei testi per la trasparenza politica",
    summary:
      "Uno strumento open source per interrogare gli atti pubblici di un ente locale tramite un assistente di intelligenza artificiale.",
    tags: ["Python", "MCP", "SQLite", "Analisi dei testi"],
  },
  {
    slug: "campaign-engagement-topics",
    sector: "Ricerca politica",
    period: "2027",
    title: "Gli argomenti che coinvolgono di più in campagna elettorale",
    summary:
      "Studio in preparazione sui temi che generano più engagement sui social durante le campagne politiche.",
    tags: ["Whisper", "vLLM", "Inferenza causale", "spaCy"],
  },
  {
    slug: "climpact",
    sector: "Contenzioso climatico",
    period: "2027",
    title: "Climpact — modello a pesi aperti per i processi sul clima",
    summary:
      "Fine-tuning di modelli a pesi aperti su un insieme di riferimento di procedimenti giudiziari, per offrire al progetto un lettore specializzato anziché un chatbot generico.",
    tags: ["Fine-tuning a pesi aperti", "Insieme di riferimento"],
  },
  {
    slug: "staffing-cltv-nbp",
    sector: "Risorse umane",
    period: "2024 – 2026",
    title: "Valore del cliente B2B e suggerimento del prossimo servizio",
    summary:
      "Stime del valore per cliente con incertezza esplicita e un sistema che suggerisce il servizio successivo, progettato per mantenere valide le stime quando iniziano a guidare le azioni commerciali.",
    tags: ["Valore nel ciclo di vita", "Raccomandazione", "Inferenza causale"],
  },
  {
    slug: "automotive-nlp",
    sector: "Automotive",
    period: "2025",
    title: "NLP per testi operativi non strutturati",
    summary:
      "Pipeline basate su modelli linguistici che trasformano grandi volumi di testo non strutturato in informazioni utilizzabili per report e ricerca.",
    tags: ["NLP", "Estrazione di informazioni"],
  },
  {
    slug: "macro-scenario-simulation",
    sector: "Servizi finanziari",
    period: "2025",
    title: "Simulazione di scenari macroeconomici",
    summary:
      "Ottimizzazione vincolata su variabili macroeconomiche collegate, per chiedersi quali scenari siano realizzabili, oltre a cosa accadrebbe se.",
    tags: ["Ottimizzazione", "Analisi di scenario"],
  },
  {
    slug: "spark-pipeline-rearch",
    sector: "Data engineering",
    period: "2026",
    title: "Riprogettazione di una pipeline di acquisizione distribuita",
    summary:
      "Migrazione di una pipeline di acquisizione in crescita da un singolo nodo a un motore distribuito, per far crescere la capacità insieme ai dati.",
    tags: ["Data engineering", "Spark"],
  },
  {
    slug: "air-pollution-hia",
    sector: "Ricerca pubblica",
    period: "2025 – 2026",
    title: "Valutazione dell’impatto sanitario della mortalità da inquinamento atmosferico",
    summary:
      "Valutazione epidemiologica del carico di mortalità dovuto all’inquinamento atmosferico urbano in scenari di traffico alternativi.",
    tags: ["Epidemiologia", "Valutazione dell’impatto sanitario"],
  },
];
