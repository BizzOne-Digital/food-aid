import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OfferBar } from "@/components/layout/OfferBar";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAboutContent, getActiveServices, getHomeContent, getPublishedTestimonials, getSettings } from "@/lib/content";
import { MIN_PUBLISHED_REVIEWS, SITE_URL, telHref } from "@/lib/site";
import { resolveImageUrl } from "@/lib/image";
import { serviceHref } from "@/lib/landing";

export const revalidate = 300;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, home, about, services, reviews] = await Promise.all([
    getSettings(),
    getHomeContent(),
    getAboutContent(),
    getActiveServices(),
    getPublishedTestimonials(),
  ]);
  const showTestimonials = reviews.length >= MIN_PUBLISHED_REVIEWS;
  const sameAs = Object.values(settings.social).filter((u) => /^https?:\/\//.test(u));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": ["MedicalBusiness", "LocalBusiness"],
          "@id": `${SITE_URL}/#business`,
          name: settings.businessName,
          description: "Mobile foot care nurse service in Calgary. We visit homes, care facilities and hospitals.",
          slogan: "Healthy, pain-free feet. We come to you.",
          url: `${SITE_URL}/`,
          image: `${SITE_URL}/images/og-image.jpg`,
          logo: settings.logoUrl ? `${SITE_URL}${resolveImageUrl(settings.logoUrl)}` : `${SITE_URL}/images/foot-aid-logo.png`,
          email: settings.email,
          telephone: telHref(settings.phone).replace("tel:", ""),
          address: { "@type": "PostalAddress", addressLocality: "Calgary", addressRegion: "AB", addressCountry: "CA" },
          areaServed: about.serviceAreas.map((name) => ({ "@type": "City", name: `${name}, AB` })),
          ...(sameAs.length ? { sameAs } : {}),
          ...(settings.nurse.name.trim() ? { employee: { "@id": `${SITE_URL}/about#nurse` } } : {}),
          knowsAbout: ["Mobile foot care", "Senior foot care", "Diabetic foot care", "Nail trimming", "Corn and callus care"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Foot care services",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, url: `${SITE_URL}${serviceHref(s.slug)}` },
            })),
          },
        }}
      />
      {settings.offerEnabled && settings.offerText && <OfferBar text={settings.offerText} />}
      <Header logoUrl={settings.logoUrl} businessName={settings.businessName} phone={settings.phone} showTestimonials={showTestimonials} />
      <main id="main">{children}</main>
      <Analytics />
      <Footer settings={settings} home={home} showTestimonials={showTestimonials} />
    </>
  );
}
