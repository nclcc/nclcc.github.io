"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Proof = {
  href: string;
  eyebrow: string;
  title: string;
  before: string;
  after: string;
};

const workIds = ["forecast-work", "decide-work", "build-work"];

export default function SelectedWorkCards({ proofs, italian }: { proofs: Proof[]; italian: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    const selectFromHash = () => {
      const index = workIds.indexOf(window.location.hash.slice(1));
      if (index !== -1) setSelected(index);
    };
    const selectFromServiceLink = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const index = workIds.indexOf(link.getAttribute("href")?.slice(1) ?? "");
      if (index !== -1) setSelected(index);
    };

    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    document.addEventListener("click", selectFromServiceLink);
    return () => {
      window.removeEventListener("hashchange", selectFromHash);
      document.removeEventListener("click", selectFromServiceLink);
    };
  }, []);

  return (
    <div className={`selected-work-grid mt-5 ${selected !== null ? `selected-work-grid--selected-${selected}` : ""}`}>
      {proofs.map((proof, index) => {
        const isSelected = selected === index;
        return (
          <article
            key={proof.href}
            id={workIds[index]}
            className={`selected-work-card ${isSelected ? "is-selected" : ""}`}
            aria-expanded={isSelected}
          >
            <button
              type="button"
              className="selected-work-card__trigger"
              onClick={() => setSelected(index)}
              aria-controls={`${workIds[index]}-details`}
              aria-expanded={isSelected}
            >
              <span className="selected-work-card__heading">
                <span className="selected-work-card__eyebrow">{proof.eyebrow}</span>
                <ArrowUpRight size={14} aria-hidden="true" className="selected-work-card__icon" />
              </span>
              <span className="selected-work-card__title">{proof.title}</span>
              <span className="selected-work-card__hint">
                {isSelected
                  ? (italian ? "Case study selezionato" : "Case study selected")
                  : (italian ? "Apri il case study" : "Open case study")}
              </span>
            </button>

            <div id={`${workIds[index]}-details`} className="selected-work-card__details" hidden={!isSelected}>
              <div className="selected-work-card__copy">
                <p><span>{italian ? "Prima" : "Before"}</span>{proof.before}</p>
                <p><span>{italian ? "Dopo" : "After"}</span>{proof.after}</p>
              </div>
              <Link href={proof.href} className="selected-work-card__link">
                {italian ? "Leggi il case study" : "Read the case study"} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
