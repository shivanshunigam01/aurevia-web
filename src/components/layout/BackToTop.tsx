"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/components/motion/SmoothScroll";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => scrollToTop(true)}
      className={cn(
        "fixed bottom-24 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-obsidian text-gold shadow-xl ring-1 ring-gold/40 transition-all duration-500 hover:bg-gold hover:text-obsidian lg:bottom-8 lg:right-8",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
