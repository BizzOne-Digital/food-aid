import Image from "next/image";
import { resolveImageUrl } from "@/lib/image";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";

/** Minimal internal-page hero: light gray band, eyebrow, bold heading, optional image on the right. */
export function PageHero({
  eyebrow,
  title,
  highlight,
  intro,
  image,
  imageAlt = "",
  breadcrumbs,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  /** Trail after "Home"; renders visible breadcrumbs and BreadcrumbList schema. */
  breadcrumbs?: Crumb[];
}) {
  const lines = title.split("\n");
  return (
    <section className="relative overflow-hidden bg-soft">
      <div className={`container-x grid items-center gap-10 py-14 sm:py-16 ${image ? "lg:grid-cols-[1.1fr_1fr] lg:py-20" : "lg:py-20"}`}>
        <div className="animate-fade-up">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-5" />}
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-[34px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
            {lines.map((line, i) => (
              <span key={i} className="block">
                {highlight && line.includes(highlight) ? (
                  (() => {
                    const [before, after = ""] = line.split(highlight);
                    // Keep trailing punctuation inside the highlight so crawlers don't read "Foot Care ,".
                    const punct = after.match(/^[,.:;!?]+/)?.[0] ?? "";
                    return (
                      <>
                        {before}
                        <span className="text-brand">
                          {highlight}
                          {punct}
                        </span>
                        {after.slice(punct.length)}
                      </>
                    );
                  })()
                ) : (
                  line
                )}
                {/* Space between visual lines so crawlers read "Care, Delivered", not "Care,Delivered". */}
                {i < lines.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{intro}</p>}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card lg:aspect-[5/4]">
            <Image src={resolveImageUrl(image)} alt={imageAlt} fill priority sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
