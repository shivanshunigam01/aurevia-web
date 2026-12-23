"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let lenisInstance: Lenis | null = null;

/** Scroll to the top, through Lenis when it's active. */
export function scrollToTop(smooth = false) {
  if (lenisInstance) {
    // Re-sync Lenis with the real position first (it can drift after native jumps).
    lenisInstance.scrollTo(window.scrollY, { immediate: true, force: true });
    lenisInstance.scrollTo(0, { immediate: !smooth, force: true, duration: 1.2 });
  }
  else window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
}

export function SmoothScroll() {
  const pathname = usePathname();
  const search = useSearchParams();
  const first = useRef(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisInstance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // Every navigation opens the new page at the top (unless it targets an #anchor).
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      if (!window.location.hash) scrollToTop();
      return;
    }
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        if (lenisInstance) lenisInstance.scrollTo(el as HTMLElement, { offset: -90 });
        else el.scrollIntoView();
        return;
      }
    }
    scrollToTop();
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname, search]);

  return null;
}
