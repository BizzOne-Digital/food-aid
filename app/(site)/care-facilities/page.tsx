import { Building2, CalendarClock, ClipboardList, Users } from "lucide-react";
import { FacilitiesSection } from "@/components/home/HomeSections";
import { CtaBand } from "@/components/ui/CtaBand";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { getHomeContent, getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hospital & Care Facility Foot Care in Calgary | Foot Aid",
  description: "On-site foot care nursing for hospitals, retirement homes and long-term care in Calgary. Bedside care and scheduled visits for residents.",
  path: "/care-facilities",
});

const BENEFITS = [
  { Icon: CalendarClock, title: "Regular Schedule", text: "Recurring visits planned around your facility's routine." },
  { Icon: Users, title: "Patients & Residents", text: "Bedside care in hospital or several residents per visit." },
  { Icon: ClipboardList, title: "Clear Records", text: "Care notes for staff and families after each visit." },
  { Icon: Building2, title: "Calgary & Area", text: "Serving facilities across Calgary and nearby communities." },
];

// Answers avoid unconfirmed specifics (prices, billing terms); details are agreed with each facility.
const FACILITY_FAQS = [
  {
    question: "How are visits scheduled for our residents?",
    answer:
      "We agree a regular visit day that fits your facility's routine, then see as many residents as needed in one visit. Staff can add or remove residents from the list before each visit.",
  },
  {
    question: "Do residents need to leave their rooms?",
    answer: "No. Care can be given in a resident's room, in a chair, wheelchair or at the bedside, or in a quiet common area if you prefer.",
  },
  {
    question: "What records do you provide after each visit?",
    answer:
      "We leave clear care notes for each resident, including what was done and anything staff or family should watch for. We can follow your facility's documentation process.",
  },
  {
    question: "How does billing work?",
    answer:
      "Billing can be arranged per resident, with families or with the facility. Contact us to discuss what works best for your residents and for current pricing.",
  },
  {
    question: "What infection-control practices do you follow?",
    answer:
      "We follow infection-prevention practices at every visit, with clean instruments prepared for each resident and single-use supplies where appropriate. We are happy to review our process with your infection-control lead.",
  },
  {
    question: "Do you also see hospital patients?",
    answer: "Yes. We provide bedside foot care for patients in hospital across Calgary and nearby communities.",
  },
];

export default async function CareFacilitiesPage() {
  const [c, settings] = await Promise.all([getHomeContent(), getSettings()]);
  return (
    <>
      <div className="bg-soft pt-8">
        <Breadcrumbs items={[{ name: "Hospitals & Facilities" }]} className="container-x" />
      </div>
      <FacilitiesSection c={c} asPage />
      <section className="py-14 sm:py-20" aria-labelledby="benefits-heading">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Why Facilities Work With Us</p>
            <h2 id="benefits-heading" className="h-section mt-3">
              Simple, Reliable Foot Care for Your Residents
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 60}>
                <div className="card h-full p-7">
                  <Icon className="h-9 w-9 text-brand" strokeWidth={1.6} aria-hidden />
                  <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-soft py-14 sm:py-20" aria-labelledby="facility-faq-heading">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FACILITY_FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          }}
        />
        <div className="container-x max-w-4xl">
          <p className="eyebrow text-center">For Facility Managers</p>
          <h2 id="facility-faq-heading" className="h-section mt-3 text-center">
            Questions From Care Facilities
          </h2>
          <div className="mt-10 space-y-3">
            {FACILITY_FAQS.map((f) => (
              <details key={f.question} className="group rounded-xl bg-white shadow-card ring-1 ring-black/[0.04]">
                <summary className="cursor-pointer list-none px-5 py-4 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">{f.question}</summary>
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Let's Talk About Foot Care for Your Patients or Residents"
        text="Tell us about your facility and we will suggest a visit schedule that works for you."
        label="Contact Us"
        href="/contact?subject=Care%20facility%20partnership"
        phone={settings.phone}
      />
    </>
  );
}
