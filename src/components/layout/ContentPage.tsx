import { Breadcrumbs } from "./Breadcrumbs";

/** Shared editorial layout for policy and informational pages. */
export function ContentPage({ title, italic, path, intro, notice, children }: { title: string; italic?: string; path: string; intro?: string; notice?: string; children: React.ReactNode }) {
  return (
    <>
      <div className="bg-obsidian pb-20 pt-40 text-ivory">
        <div className="container-lux">
          <Breadcrumbs light items={[{ name: `${title}${italic ? ` ${italic}` : ""}`, path }]} />
          <h1 className="display mt-8 text-5xl sm:text-7xl">{title} {italic && <em className="text-gold-soft">{italic}</em>}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg text-ivory/70">{intro}</p>}
        </div>
      </div>
      <div className="container-lux max-w-3xl py-20">
        {notice && <p className="mb-10 rounded-2xl border border-bronze/30 bg-bronze/5 p-5 text-sm text-bronze">{notice}</p>}
        <div className="prose-lux">{children}</div>
      </div>
    </>
  );
}

export const DRAFT_NOTICE = "Draft template for the mockup. Final wording must be reviewed and approved by Aurevia and its legal advisers before launch.";
