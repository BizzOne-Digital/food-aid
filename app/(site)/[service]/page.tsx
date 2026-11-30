import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getActiveServices, getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { LOCATION_PAGES, SERVICE_PAGES, locationHref, serviceLandingBySlug } from "@/lib/landing";
import { resolveImageUrl } from "@/lib/image";
import { SITE_URL, telHref } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ service: p.slug }));
}

type Props = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = serviceLandingBySlug((await params).service);
  if (!page) return {};
  return buildMetadata({ title: page.title, description: page.description, path: `/${page.slug}` });
}

export default async function ServiceLandingPage({ params }: Props) {
  const page = serviceLandingBySlug((await params).service);
  if (!page) notFound();
  const [services, settings] = await Promise.all([getActiveServices(), getSettings()]);
  const record = services.find((s) => s.slug === page.serviceSlugs[0]);
  const related = page.related.map((r) => serviceLandingBySlug(r)).filter((r) => r !== undefined);
  const url = `${SITE_URL}/${page.slug}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: page.name,
            name: page.h1,
            description: page.description,
            provider: { "@id": `${SITE_URL}/#business` },
            areaServed: [{ "@type": "City", name: "Calgary" }, ...LOCATION_PAGES.map((l) => ({ "@type": "City", name: l.town }))],
            url,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          },
        ]}
      />
      <PageHero
        eyebrow="Mobile Foot Care Nurse"
        title={page.h1}
        highlight={page.h1.replace(/ in Calgary$/, "")}
        intro={page.intro[0]}
        image={record?.imageUrl}
        imageAlt={page.imageAlt}
        breadcrumbs={[{ name: "Services", href: "/services" }, { name: page.name }]}
      />

      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <article className="min-w-0">
            {page.intro.slice(1).map((p, i) => (
              <p key={i} className="text-[16.5px] leading-relaxed text-ink/80">
                {p}
              </p>
            ))}
            <Link href={`/booking?service=${encodeURIComponent(page.bookingService)}`} className="btn-primary mt-7">
              Book This Service <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>

            <h2 className="h-section mt-14 text-[28px] sm:text-[32px] lg:text-[34px]">Who this is for</h2>
            <ul className="mt-6 space-y-3">
              {page.whoFor.map((w, i) => (
                <li key={i} className="flex items-start gap-3 text-[16px] leading-relaxed text-ink/85">
                  <CircleCheck className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  {w}
                </li>
              ))}
            </ul>

            <h2 className="h-section mt-14 text-[28px] sm:text-[32px] lg:text-[34px]">What happens during your visit</h2>
            <ol className="mt-6 space-y-4">
              {page.visit.map((v, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                  <p className="pt-1 text-[16px] leading-relaxed text-ink/85">{v}</p>
                </li>
              ))}
            </ol>

            <h2 className="h-section mt-14 text-[28px] sm:text-[32px] lg:text-[34px]">Care tips</h2>
            <div className="mt-6 rounded-2xl bg-soft p-6">
              <ul className="space-y-3">
                {page.careTips.map((t, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15.5px] leading-relaxed text-ink/85">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">This is general information, not a diagnosis. Contact your doctor about any foot concern that worries you.</p>
            </div>

            {record?.beforeImage && record?.afterImage && (
              <figure className="mt-10">
                <div className="grid grid-cols-2 gap-3">
                  {([["Before", record.beforeImage], ["After", record.afterImage]] as const).map(([label, src]) => (
                    <div key={label} className="relative aspect-square overflow-hidden rounded-xl bg-soft">
                      <Image src={resolveImageUrl(src)} alt={`${page.name}: ${label.toLowerCase()} treatment`} fill sizes="(min-width:1024px) 320px, 50vw" className="object-cover" />
                      <span className="absolute left-2 top-2 rounded-full bg-ink/80 px-2.5 py-0.5 text-xs font-bold text-white">{label}</span>
                    </div>
                  ))}
                </div>
                <figcaption className="mt-2 text-xs text-muted">Real client result, shared with permission. Individual results vary.</figcaption>
              </figure>
            )}

            <h2 className="h-section mt-14 text-[28px] sm:text-[32px] lg:text-[34px]">Frequently asked questions</h2>
            <div className="mt-6 space-y-3">
              {page.faqs.map((f, i) => (
                <details key={i} className="group rounded-xl bg-white shadow-card ring-1 ring-black/[0.04]" open={i === 0}>
                  <summary className="cursor-pointer list-none px-5 py-4 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">{f.question}</summary>
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted">{f.answer}</p>
                </details>
              ))}
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-ink">Book a visit</h2>
              <p className="mt-2 text-[15px] text-muted">We come to your home, care facility or hospital. Free foot assessment for new clients.</p>
              <Link href={`/booking?service=${encodeURIComponent(page.bookingService)}`} className="btn-primary mt-5 w-full">
                Book This Service <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href={telHref(settings.phone)} className="mt-4 flex items-center gap-2 font-semibold text-ink hover:text-brand">
                <Phone className="h-4 w-4 text-brand" aria-hidden /> {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="mt-2 flex items-center gap-2 break-all font-semibold text-ink hover:text-brand">
                <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden /> {settings.email}
              </a>
            </div>
            {related.length > 0 && (
              <nav aria-label="Related services" className="card p-6">
                <h2 className="text-lg font-bold text-ink">Related services</h2>
                <ul className="mt-3 space-y-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.slug}`} className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 font-semibold text-ink hover:bg-soft hover:text-brand">
                        {r.name} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/services" className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 font-semibold text-brand hover:bg-soft">
                      All services <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                    </Link>
                  </li>
                </ul>
              </nav>
            )}
            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
                <MapPin className="h-5 w-5 text-brand" aria-hidden /> Areas we serve
              </h2>
              <p className="mt-2 text-[15px] text-muted">
                Calgary and nearby communities:{" "}
                {LOCATION_PAGES.map((l, i) => (
                  <span key={l.slug}>
                    {locationHref(l.town) ? (
                      <Link href={locationHref(l.town)!} className="font-semibold text-ink underline-offset-2 hover:text-brand hover:underline">
                        {l.town}
                      </Link>
                    ) : (
                      <span className="font-semibold text-ink">{l.town}</span>
                    )}
                    {i < LOCATION_PAGES.length - 1 ? ", " : "."}
                  </span>
                ))}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Book ${page.name} in Calgary`}
        text="New clients get 20% off their first treatment visit, plus a free foot assessment."
        href={`/booking?service=${encodeURIComponent(page.bookingService)}`}
        phone={settings.phone}
      />
    </>
  );
}
