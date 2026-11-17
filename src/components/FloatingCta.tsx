"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

export default function FloatingCta() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("cta-dismissed")) setDismissed(true);
    } catch {}

    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function dismiss() {
    setDismissed(true);
    try {
      sessionStorage.setItem("cta-dismissed", "1");
    } catch {}
  }

  const show = scrolled && !dismissed && pathname !== "/contact";

  return (
    <aside
      aria-label="Contact the firm"
      inert={!show}
      className={`fixed inset-x-3 bottom-3 z-40 border-2 border-amber bg-white p-4 text-navy shadow-xl shadow-black/25 transition duration-500 ease-out motion-reduce:transition-none md:inset-x-auto md:right-6 md:bottom-6 md:w-80 ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <button
        onClick={dismiss}
        aria-label="Dismiss"
        className="absolute right-2 top-1 text-xl leading-none text-navy/50 hover:text-navy"
      >
        ×
      </button>
      <p className="pr-6 text-center font-heading text-lg">Have a legal matter to discuss?</p>
      <div className="mt-3 flex gap-3">
        <a
          href={site.phoneHref}
          className="flex-1 bg-amber px-4 py-2 text-center font-semibold text-navy transition duration-200 hover:-translate-x-1 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber/40"
        >
          Call
        </a>
        <Link
          href="/contact"
          className="flex-1 border border-navy/40 px-4 py-2 text-center font-semibold transition duration-200 hover:bg-blue-300"
        >
          Message
        </Link>
      </div>
    </aside>
  );
}