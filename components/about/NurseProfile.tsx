import Image from "next/image";
import { Award, BadgeCheck, Clock, Stethoscope } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { resolveImageUrl } from "@/lib/image";
import { SITE_URL } from "@/lib/site";
import type { NurseProfile as Nurse } from "@/lib/defaults";

export const NURSE_ID = `${SITE_URL}/about#nurse`;

/**
 * "Meet Your Foot Care Nurse" with Person schema. Renders nothing until the client's details are entered
 * in Admin > Settings > Nurse Profile, so no credentials are ever guessed.
 */
export function NurseProfile({ nurse }: { nurse: Nurse }) {
  if (!nurse.name.trim()) return null;
  const facts = [
    { Icon: Stethoscope, label: "Designation", value: nurse.jobTitle },
    { Icon: Award, label: "Training", value: nurse.credential },
    { Icon: BadgeCheck, label: "Registration", value: nurse.registration },
    { Icon: Clock, label: "Experience", value: nurse.experience },
  ].filter((f) => f.value.trim());

  return (
    <section className="py-14 sm:py-20" aria-labelledby="nurse-heading">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": NURSE_ID,
          name: nurse.name,
          jobTitle: "Advanced Foot Care Nurse",
          ...(nurse.credential ? { hasCredential: nurse.credential } : {}),
          worksFor: { "@id": `${SITE_URL}/#business` },
          ...(nurse.image ? { image: `${SITE_URL}${resolveImageUrl(nurse.image)}` } : {}),
        }}
      />
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {nurse.image && (
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-3xl shadow-card">
            <Image
              src={resolveImageUrl(nurse.image)}
              alt={`${nurse.name}, Advanced Foot Care Nurse at Foot Aid, Calgary`}
              fill
              sizes="(min-width:1024px) 420px, 90vw"
              className="object-cover"
            />
          </div>
        )}
        <div className={nurse.image ? "" : "lg:col-span-2"}>
          <p className="eyebrow">Meet Your Foot Care Nurse</p>
          <h2 id="nurse-heading" className="h-section mt-3">
            {nurse.name}
          </h2>
          {nurse.bio && <p className="mt-5 whitespace-pre-line text-[16px] leading-relaxed text-ink/80">{nurse.bio}</p>}
          {facts.length > 0 && (
            <dl className="mt-7 grid gap-4 sm:grid-cols-2">
              {facts.map(({ Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3 rounded-xl bg-soft p-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-muted">{label}</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
