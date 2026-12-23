"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { nav } from "@/lib/site";
import { destinations } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Header({ logo }: { logo: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[var(--ease-lux)]",
        scrolled ? "bg-obsidian/80 py-2 text-ivory shadow-lg backdrop-blur-xl" : "py-4 text-ivory",
      )}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-gold focus:px-4 focus:py-2 focus:text-obsidian">
        Skip to content
      </a>
      <div className="container-lux flex items-center justify-between gap-6">
        <Link href="/" aria-label="Aurevia Stays — home" className="shrink-0">
          {logo}
        </Link>
        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={cn(
                    "relative text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/80 transition hover:text-gold",
                    pathname === n.href && "text-gold",
                  )}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/booking-enquiry">Enquire</Link>
          </Button>
          <Sheet>
            <SheetTrigger aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/30 xl:hidden">
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" title="Menu">
              <nav aria-label="Mobile" className="px-6 py-6">
                <ul className="space-y-1">
                  {nav.map((n) => (
                    <li key={n.href}>
                      <SheetClose asChild>
                        <Link href={n.href} className="block border-b border-obsidian/10 py-4 font-serif text-3xl">{n.label}</Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <p className="eyebrow mt-10">Destinations</p>
                <ul className="mt-3 grid grid-cols-3 gap-2">
                  {destinations.map((d) => (
                    <li key={d.slug}>
                      <SheetClose asChild>
                        <Link href={`/properties/${d.slug}`} className="block rounded-full border border-obsidian/15 py-2 text-center text-sm">{d.name}</Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <SheetClose asChild>
                  <Button asChild variant="dark" className="mt-10 w-full">
                    <Link href="/booking-enquiry">Booking Enquiry</Link>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
