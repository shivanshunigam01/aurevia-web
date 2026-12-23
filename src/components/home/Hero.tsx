"use client";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar, MobileSearchSheet } from "@/components/booking/SearchBar";

const GoldDust = dynamic(() => import("./GoldDust"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;
const line = (d: number) => ({ initial: { y: "110%" }, animate: { y: "0%" }, transition: { duration: 1.4, delay: d, ease } });

export function Hero() {
  const reduce = useReducedMotion();
  const [rich, setRich] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const bgX = useTransform(sx, (v) => v * -18);
  const bgY = useTransform(sy, (v) => v * -12);
  const midX = useTransform(sx, (v) => v * 10);
  const midY = useTransform(sy, (v) => v * 8);

  // Scroll-driven exit (mobile + desktop): progress 0 at top → 1 once the hero has scrolled away.
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const imgScale = useTransform(p, [0, 1], [1, 1.28]);
  const imgY = useTransform(p, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(p, [0, 0.7], [0, -140]);
  const contentOpacity = useTransform(p, [0, 0.55], [1, 0]);
  const blurPx = useTransform(p, [0, 0.6], [0, 8]);
  const contentFilter = useMotionTemplate`blur(${blurPx}px)`;
  const shade = useTransform(p, [0, 1], [0, 0.75]);
  const frameY = useTransform(p, [0, 1], [0, -80]);
  const barY = useTransform(p, [0, 0.6], [0, -40]);
  const barOpacity = useTransform(p, [0.25, 0.6], [1, 0]);
  const inset = useTransform(p, [0, 1], [0, 4]);
  const radius = useTransform(p, [0, 1], [0, 40]);
  const clip = useMotionTemplate`inset(0% ${inset}% 0% ${inset}% round 0 0 ${radius}px ${radius}px)`;
  const anim = !reduce;

  useEffect(() => {
    // Enable WebGL + pointer parallax only on capable, fine-pointer, motion-allowed devices.
    const nav = navigator as Navigator & { deviceMemory?: number };
    const capable = (nav.hardwareConcurrency ?? 4) >= 4 && (nav.deviceMemory ?? 4) >= 4;
    const fine = window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches;
    setRich(!reduce && capable && fine);
  }, [reduce]);

  return (
    <motion.section
      ref={ref}
      aria-label="Welcome to Aurevia Stays"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian text-ivory"
      style={anim ? { clipPath: clip } : undefined}
      onPointerMove={(e) => {
        if (!rich) return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      {/* Layer 1: architecture (scroll zoom + drift) */}
      <motion.div className="absolute inset-0 will-change-transform" style={anim ? { scale: imgScale, y: imgY } : undefined}>
      <motion.div className="absolute -inset-8" style={rich ? { x: bgX, y: bgY } : undefined} initial={reduce ? false : { scale: 1.18, opacity: 0 }} animate={{ scale: 1.04, opacity: 1 }} transition={{ duration: 2.4, ease }}>
        <Image src={"/images/01-hero-dehradun-twilight.webp"} alt="An Aurevia hillside home in Dehradun lit up at twilight, with mountains behind" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,transparent_0%,rgba(17,18,15,0.55)_60%,rgba(17,18,15,0.9)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-obsidian to-transparent" />

      {/* Scroll darkening */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-obsidian" style={{ opacity: anim ? shade : 0 }} />

      {/* Layer 2: WebGL gold motes */}
      {rich && <div className="pointer-events-none absolute inset-0 opacity-70"><GoldDust /></div>}

      {/* Layer 3: architectural frame lines (depth) */}
      <motion.svg style={rich ? { x: midX, y: midY, translateY: frameY } : anim ? { y: frameY } : undefined} className="pointer-events-none absolute inset-0 h-full w-full text-gold/25" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden>
        <motion.path d="M140 900 V260 L720 70 L1300 260 V900" fill="none" stroke="currentColor" strokeWidth="1" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 0.6, ease }} />
      </motion.svg>

      <motion.div className="container-lux relative flex flex-1 flex-col justify-center pb-32 pt-32 xl:pb-10" style={anim ? { y: contentY, opacity: contentOpacity, filter: contentFilter } : undefined}>
        <motion.p className="eyebrow !text-gold" initial={reduce ? false : { opacity: 0, letterSpacing: "0.6em" }} animate={{ opacity: 1, letterSpacing: "0.32em" }} transition={{ duration: 1.6, delay: 0.3, ease }}>
          Aurevia Stays · Dehradun · Noida · Faridabad
        </motion.p>
        <h1 className="display mt-6 text-[clamp(2.8rem,min(7.5vw,11svh),7.5rem)]">
          <span className="block overflow-hidden pb-2"><motion.span className="block" {...(reduce ? {} : line(0.5))}>More Than a Stay.</motion.span></span>
          <span className="block overflow-hidden pb-4"><motion.em className="block text-gold-soft" {...(reduce ? {} : line(0.7))}>A Beautiful Escape.</motion.em></span>
        </h1>
        <motion.p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg" initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 1.1, ease }}>
          Exceptional spaces for quiet escapes, memorable celebrations and moments that matter.
        </motion.p>
        <motion.div className="mt-10 flex flex-wrap gap-3" initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 1.3, ease }}>
          <Button asChild size="lg"><Link href="/properties">Explore Our Stays</Link></Button>
          <span className="xl:hidden"><MobileSearchSheet trigger={<Button variant="ghostLight" size="lg">Find Your Perfect Stay</Button>} /></span>
          <Button asChild variant="ghostLight" size="lg" className="hidden xl:inline-flex"><a href="#find-your-stay">Find Your Perfect Stay</a></Button>
        </motion.div>
      </motion.div>

      <motion.div id="find-your-stay" className="container-lux relative z-10 hidden scroll-mt-32 pb-12 xl:block" initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 1.6, ease }}>
        <motion.div style={anim ? { y: barY, opacity: barOpacity } : undefined}><SearchBar /></motion.div>
      </motion.div>
      <motion.a style={anim ? { opacity: barOpacity } : undefined} href="#destinations" aria-label="Scroll to destinations" className="absolute bottom-8 left-1/2 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border border-ivory/30 xl:hidden">
        <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" />
      </motion.a>
    </motion.section>
  );
}
