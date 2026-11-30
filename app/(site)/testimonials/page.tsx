import type { Metadata } from "next";
import Link from "next/link";
import { MIN_PUBLISHED_REVIEWS } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/ui/CtaBand";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedTestimonials, getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

const META = {
  title: "Foot Aid Reviews | Mobile Foot Care in Calgary",
  description: "Read real reviews from Calgary clients who receive mobile foot care from Foot Aid at home, in care facilities and in hospital.",
  path: "/testimonials",
};

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await getPublishedTestimonials();
  return buildMetadata({ ...META, noindex: reviews.length < MIN_PUBLISHED_REVIEWS });
}

export default async function TestimonialsPage() {
  const [items, settings] = await Promise.all([getPublishedTestimonials(), getSettings()]);
  return (
    <>
      <PageHero
        eyebrow="What Our Clients Say"
        title={"Kind Words From\nOur Clients"}
        highlight="Our Clients"
        intro="Feedback from clients across Calgary who receive mobile foot care at home, in care facilities and in hospital."
        breadcrumbs={[{ name: "Testimonials" }]}
      />
      <section className="py-14 sm:py-20">
        <div className="container-x">
          {items.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-2xl bg-soft p-8 text-center sm:p-10">
              <h2 className="text-xl font-bold text-ink">Client reviews coming soon</h2>
              <p className="mt-3 leading-relaxed text-muted">
                We only publish genuine reviews from our clients. Have you received care from us? We would love to hear about your experience.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                {settings.social.google && (
                  <a href={settings.social.google} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    Leave us a Google review
                  </a>
                )}
                <Link href="/contact?subject=Client%20feedback" className="btn-outline">
                  Share Your Feedback
                </Link>
              </div>
            </div>
          ) : (
            <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3">
              {items.map((t, i) => (
                <Reveal as="li" key={t._id ?? i} delay={(i % 3) * 60} className="mb-6 break-inside-avoid">
                  <TestimonialCard t={t} />
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand
        title="Experience Professional Foot Care, Wherever You Are"
        text="Join our clients across Calgary. Get 20% off your first visit plus a free foot assessment."
        phone={settings.phone}
      />
    </>
  );
}
