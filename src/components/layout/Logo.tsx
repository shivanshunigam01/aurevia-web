import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Official Aurevia logo. The supplied artwork is used unmodified, always on an
 * ivory plate (it ships with a white background). Drop the file at
 * public/brand/aurevia-logo.webp. Until it exists a neutral text placeholder
 * is shown instead — the mark itself is never redrawn.
 */
const hasLogo = fs.existsSync(path.join(process.cwd(), "public", site.logo));

export function Logo({ size = 56, className }: { size?: number; className?: string }) {
  if (hasLogo) {
    return (
      <span className={cn("inline-grid place-items-center overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gold/50", className)} style={{ width: size, height: size }}>
        <Image src={site.logo} alt="Aurevia Stays logo" width={size * 2} height={size * 2} className="h-full w-full object-contain" priority />
      </span>
    );
  }
  return (
    <span className={cn("inline-flex flex-col leading-none", className)} title="Logo placeholder — add public/brand/aurevia-logo.webp">
      <span className="font-serif text-2xl tracking-[0.18em]">AUREVIA</span>
      <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.42em] opacity-70">Stays</span>
    </span>
  );
}
