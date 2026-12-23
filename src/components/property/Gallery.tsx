"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

type Img = { src: string; alt: string };

export function Gallery({ images }: { images: Img[] }) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const show = (n: number) => { setI(n); setOpen(true); };

  return (
    <>
      {/* Desktop mosaic */}
      <div className="hidden h-[72vh] min-h-[520px] grid-cols-4 grid-rows-2 gap-3 md:grid">
        {images.slice(0, 5).map((img, k) => (
          <button key={k} type="button" onClick={() => show(k)} className={`group relative overflow-hidden rounded-[24px] ${k === 0 ? "col-span-2 row-span-2" : ""}`} aria-label={`Open image ${k + 1} of ${images.length}`}>
            <Image src={img.src} alt={img.alt} fill priority={k === 0} sizes={k === 0 ? "50vw" : "25vw"} className="object-cover transition duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-105" />
            {k === 4 && (
              <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-ivory/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-obsidian"><Expand className="h-3.5 w-3.5" />View all</span>
            )}
          </button>
        ))}
      </div>
      {/* Mobile swipe gallery */}
      <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:hidden" aria-label="Property photos">
        {images.map((img, k) => (
          <button key={k} type="button" onClick={() => show(k)} className="relative aspect-[4/5] w-[82%] shrink-0 snap-center overflow-hidden rounded-[22px]" aria-label={`Open image ${k + 1}`}>
            <Image src={img.src} alt={img.alt} fill sizes="82vw" priority={k === 0} className="object-cover" />
            <span className="absolute bottom-3 right-3 rounded-full bg-obsidian/60 px-3 py-1 text-xs text-ivory">{k + 1}/{images.length}</span>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={i} setIndex={setI} open={open} onOpenChange={setOpen} />
    </>
  );
}

function Lightbox({ images, index, setIndex, open, onOpenChange }: { images: Img[]; index: number; setIndex: (n: number) => void; open: boolean; onOpenChange: (o: boolean) => void }) {
  const n = images.length;
  const go = useCallback((d: number) => setIndex((index + d + n) % n), [index, n, setIndex]);
  const touch = useRef<number | null>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, go]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-obsidian/95 backdrop-blur" />
        <Dialog.Content
          className="fixed inset-0 z-[110] flex flex-col text-ivory outline-none"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); touch.current = null; }}
        >
          <Dialog.Title className="sr-only">Photo gallery</Dialog.Title>
          <Dialog.Description className="sr-only">Use arrow keys or swipe to browse photos.</Dialog.Description>
          <div className="flex items-center justify-between p-5">
            <span className="text-sm tracking-[0.14em]">{index + 1} / {n}</span>
            <Dialog.Close aria-label="Close gallery" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30"><X className="h-5 w-5" /></Dialog.Close>
          </div>
          <div className="relative flex-1">
            <AnimatePresence mode="wait">
              <motion.div key={index} className="absolute inset-0 mx-4 md:mx-24" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/30 md:grid"><ChevronLeft /></button>
            <button type="button" aria-label="Next photo" onClick={() => go(1)} className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/30 md:grid"><ChevronRight /></button>
          </div>
          <p className="px-5 py-3 text-center text-xs text-ivory/80">{images[index].alt}</p>
          <div className="flex justify-center gap-2 overflow-x-auto p-4">
            {images.map((img, k) => (
              <button key={k} type="button" onClick={() => setIndex(k)} aria-label={`Show photo ${k + 1}`} aria-current={k === index} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${k === index ? "ring-2 ring-gold" : "opacity-50"}`}>
                <Image src={img.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
