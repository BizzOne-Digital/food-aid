import { Mail, MapPin, Phone, Navigation } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { locationHref } from "@/lib/landing";
import { getAboutContent, getSettings } from "@/lib/content";
import { telHref } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact a Mobile Foot Care Nurse in Calgary | Foot Aid",
  description: "Call, text or email Foot Aid for mobile foot care in Calgary, Airdrie, Chestermere, Cochrane, Okotoks and Strathmore. We come to you.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const [{ subject }, settings, about] = await Promise.all([searchParams, getSettings(), getAboutContent()]);
  const items = [
    { Icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    { Icon: Phone, label: "Phone", value: settings.phone, href: telHref(settings.phone) },
    { Icon: Navigation, label: "Mobile Service", value: "We come to your home, facility or hospital", href: undefined },
    { Icon: MapPin, label: "Service Area", value: "Calgary & surrounding areas", href: undefined },
  ];

  return (
    <>
      <section className="bg-soft pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="container-x">
          <div className="max-w-3xl animate-fade-up">
            <Breadcrumbs items={[{ name: "Contact" }]} className="mb-5" />
            <p className="eyebrow">Contact Us</p>
            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              Contact Foot Aid, <span className="text-brand">Mobile Foot Care</span> in Calgary
            </h1>
            <p className="mt-4 text-lg text-muted">
              Have a question about our services or service area? Send a message or call us directly.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-start">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {items.map(({ Icon, label, value, href }) => (
                <li key={label} className="card flex items-center gap-4 p-5">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50">
                    <Icon className="h-6 w-6 text-brand" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
                    {href ? (
                      <a href={href} className="block break-all font-bold text-ink hover:text-brand">
                        {value}
                      </a>
                    ) : (
                      <span className="block font-bold text-ink">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <ContactForm defaultSubject={typeof subject === "string" ? subject : ""} />
          </div>
        </div>
      </section>

      {/* Mobile-only service: a list of areas instead of a street-address map. */}
      <section id="service-area" className="scroll-mt-28 py-14 sm:py-20" aria-labelledby="area-heading">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="eyebrow">Service Area</p>
            <h2 id="area-heading" className="h-section mt-3">
              Serving Calgary and Area
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink/80">
              Foot Aid is a mobile service with no clinic address. We come to you at home, in a care facility or in hospital. {about.serviceAreasText}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {about.serviceAreas.map((a) => {
              const href = locationHref(a);
              const cls = "flex items-center gap-2.5 rounded-xl bg-white px-4 py-4 text-[15px] font-semibold text-ink shadow-card ring-1 ring-line";
              return (
                <li key={a}>
                  {href ? (
                    <Link href={href} className={`${cls} transition hover:-translate-y-0.5 hover:text-brand`}>
                      <MapPin className="h-5 w-5 shrink-0 text-brand" aria-hidden />
                      {a}
                    </Link>
                  ) : (
                    <span className={cls}>
                      <MapPin className="h-5 w-5 shrink-0 text-brand" aria-hidden />
                      {a}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
