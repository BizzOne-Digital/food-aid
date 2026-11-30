import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Car, CircleCheck, House } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { IMAGES } from "@/lib/defaults";
import { LOCATIONS_ENABLED, LOCATION_PAGES, locationBySlug, serviceLandingBySlug } from "@/lib/landing";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATIONS_ENABLED ? LOCATION_PAGES.map((p) => ({ town: p.slug })) : [];
}

type Props = { params: Promise<{ town: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = locationBySlug((await params).town);
  if (!page) return {};
  return buildMetadata({ title: page.title, description: page.description, path: `/locations/${page.slug}` });
}

export default async function LocationPage({ params }: Props) {
  const page = LOCATIONS_ENABLED ? locationBySlug((await params).town) : undefined;
  if (!page) notFound();
  const settings = await getSettings();
  const services = page.services.map((s) => serviceLandingBySlug(s)).filter((s) => s !== undefined);
  const others = LOCATION_PAGES.filter((l) => l.slug !== page.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
      <PageHero
        eyebrow={`Serving ${page.town}, AB`}
        title={page.h1}
        highlight={page.town}
        intro={page.intro[0]}
        image={IMAGES.hero}
        imageAlt={`Foot care nurse treating a client's foot during a mobile visit in ${page.town}`}
        breadcrumbs={[{ name: "Areas We Serve", href: "/contact#service-area" }, { name: page.town }]}
      />

      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <article className="min-w-0">
            {page.intro.slice(1).map((p, i) => (
              <p key={i} className="text-[16.5px] leading-relaxed text-ink/80">
                {p}
              </p>
            ))}

            <h2 className="h-section mt-12 text-[28px] sm:text-[32px] lg:text-[34px]">How visits work in {page.town}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="card p-6">
                <House className="h-8 w-8 text-brand" strokeWidth={1.6} aria-hidden />
                <h3 className="mt-3 text-lg font-bold text-ink">Who we visit</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{page.visits}</p>
              </div>
              <div className="card p-6">
                <Car className="h-8 w-8 text-brand" strokeWidth={1.6} aria-hidden />
                <h3 className="mt-3 text-lg font-bold text-ink">Getting to you</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{page.travel}</p>
              </div>
            </div>

            <h2 className="h-section mt-12 text-[28px] sm:text-[32px] lg:text-[34px]">Foot care services in {page.town}</h2>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="card flex items-start gap-3 p-5 transition hover:-translate-y-0.5 hover:shadow-card-hover">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <span>
                      <span className="block font-bold text-ink">{s.name}</span>
                      <span className="mt-1 block text-[14.5px] text-muted">{s.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px] text-muted">
              We also offer routine nail care, the free foot assessment for new clients and more. See{" "}
              <Link href="/services" className="font-semibold text-brand hover:underline">
                all services
              </Link>
              .
            </p>

            <h2 className="h-section mt-12 text-[28px] sm:text-[32px] lg:text-[34px]">{page.town} questions</h2>
            <div className="mt-6 space-y-3">
              {page.faqs.map((f, i) => (
                <div key={i} className="rounded-xl bg-soft p-5">
                  <h3 className="font-bold text-ink">{f.question}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.answer}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-ink">Book in {page.town}</h2>
              <p className="mt-2 text-[15px] text-muted">Request a visit online and we will confirm a time that suits you.</p>
              <Link href="/booking" className="btn-primary mt-5 w-full">
                Request a Visit <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <nav aria-label="Other areas" className="card p-6">
              <h2 className="text-lg font-bold text-ink">Other areas we serve</h2>
              <ul className="mt-3 space-y-1">
                <li className="px-3 py-1.5 text-[15px] text-muted">Calgary (all neighbourhoods)</li>
                {others.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/locations/${l.slug}`} className="flex items-center justify-between rounded-lg px-3 py-1.5 font-semibold text-ink hover:bg-soft hover:text-brand">
                      {l.town} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Mobile Foot Care in ${page.town}`}
        text="New clients get 20% off their first treatment visit, plus a free foot assessment."
        phone={settings.phone}
      />
    </>
  );
}
