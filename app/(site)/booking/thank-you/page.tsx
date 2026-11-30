import Link from "next/link";
import { CircleCheck, Phone } from "lucide-react";
import { getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { telHref } from "@/lib/site";

// Confirmation page after a booking request. Not indexed; used as the GA4 conversion page.
export const metadata = buildMetadata({
  title: "Thank You | Foot Aid",
  description: "Your mobile foot care appointment request has been received.",
  path: "/booking/thank-you",
  noindex: true,
});

export default async function BookingThankYouPage({ searchParams }: { searchParams: Promise<{ name?: string }> }) {
  const [{ name }, settings] = await Promise.all([searchParams, getSettings()]);
  const first = typeof name === "string" ? name.slice(0, 40) : "";
  return (
    <section className="bg-soft py-16 sm:py-24">
      <div className="container-x">
        <div className="card mx-auto max-w-xl p-8 text-center sm:p-12" role="status">
          <CircleCheck className="mx-auto h-14 w-14 text-brand" aria-hidden />
          <h1 className="mt-5 text-3xl font-extrabold text-ink">Thank you{first ? `, ${first}` : ""}!</h1>
          <p className="mx-auto mt-3 max-w-md text-[16px] leading-relaxed text-muted">
            Your appointment request has been received. We will contact you shortly to confirm your visit date and time.
          </p>
          <a href={telHref(settings.phone)} className="mt-6 inline-flex items-center gap-2 font-semibold text-ink hover:text-brand">
            <Phone className="h-4 w-4 text-brand" aria-hidden /> Questions? Call or text {settings.phone}
          </a>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/services" className="btn-outline">
              Explore Our Services
            </Link>
            <Link href="/" className="btn-primary">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
