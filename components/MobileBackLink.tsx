import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface MobileBackLinkProps {
  href: string;
  label: string;
}

export default function MobileBackLink({ href, label }: MobileBackLinkProps) {
  return (
    <Link href={href} className="desktop-back-link inline-flex items-center gap-1.5 text-sm mb-8 hover:opacity-80" style={{ color: "var(--bk-sienna)" }}>
      <ArrowLeft size={16} aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
