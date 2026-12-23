import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid min-h-[80vh] place-items-center bg-obsidian px-6 pt-24 text-center text-ivory">
      <div>
        <p className="eyebrow !text-gold">404</p>
        <h1 className="display mt-4 text-6xl">This door leads <em className="text-gold-soft">nowhere.</em></h1>
        <Button asChild className="mt-10"><Link href="/">Return home</Link></Button>
      </div>
    </div>
  );
}
