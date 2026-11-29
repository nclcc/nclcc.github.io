"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function GlobalMobileBackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const italian = pathname.startsWith("/it");
  const isHome = pathname === "/" || pathname === "/it" || pathname === "/it/";

  useEffect(() => setMounted(true), []);

  if (!mounted || isHome) return null;

  return createPortal(
    <button
      type="button"
      className="mobile-back-link"
      aria-label={italian ? "Torna indietro" : "Go back"}
      title={italian ? "Torna indietro" : "Go back"}
      onClick={() => {
        if (window.history.length > 1) router.back();
        else router.push(italian ? "/it/" : "/");
      }}
    >
      <ArrowLeft size={18} aria-hidden="true" />
    </button>,
    document.body,
  );
}
