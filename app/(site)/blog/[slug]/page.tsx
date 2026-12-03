import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { RichText } from "@/components/blog/RichText";
import { NURSE_ID } from "@/components/about/NurseProfile";
import { BLOG_POSTS, blogPostBySlug, formatPostDate } from "@/lib/blog";
import { getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL, telHref } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPostBySlug((await params).slug);
  if (!post) return {};
  const base = buildMetadata({ title: post.title, description: post.description, path: `/blog/${post.slug}` });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = blogPostBySlug((await params).slug);
  if (!post) notFound();
  const settings = await getSettings();
  const nurse = settings.nurse;
  const hasNurse = Boolean(nurse.name.trim());
  const byline = hasNurse ? [nurse.name, nurse.credential].filter(Boolean).join(", ") : "The Foot Aid nursing team";
  const url = `${SITE_URL}/blog/${post.slug}`;
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.h1,
            description: post.description,
            image: `${SITE_URL}${post.image}`,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            mainEntityOfPage: url,
            author: hasNurse
              ? { "@type": "Person", "@id": NURSE_ID, name: nurse.name, jobTitle: nurse.jobTitle || undefined, url: `${SITE_URL}/about` }
              : { "@type": "Organization", "@id": `${SITE_URL}/#business`, name: "Foot Aid" },
            publisher: { "@id": `${SITE_URL}/#business` },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          },
        ]}
      />

      <section className="bg-soft">
        <div className="container-x max-w-4xl py-12 sm:py-16">
          <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: post.title.split(":")[0] }]} className="mb-5" />
          <p className="eyebrow">Foot Care Guide</p>
          <h1 className="mt-4 text-[30px] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-[40px] lg:text-[46px]">{post.h1}</h1>
          <p className="mt-5 text-[14.5px] text-muted">
            By <span className="font-semibold text-ink">{hasNurse ? <Link href="/about" className="hover:text-brand">{byline}</Link> : byline}</span>, Foot Aid
            <span aria-hidden> | </span>
            Published <time dateTime={post.datePublished}>{formatPostDate(post.datePublished)}</time>
            <span aria-hidden> | </span>
            {post.readMinutes} min read
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <article className="min-w-0 max-w-3xl">
            <div className="relative aspect-[1200/630] overflow-hidden rounded-3xl shadow-card">
              <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width:1024px) 760px, 100vw" className="object-cover" />
            </div>

            <div className="mt-10 space-y-5 text-[16.5px] leading-relaxed text-ink/85">
              {post.body.map((b, i) => {
                switch (b.type) {
                  case "p":
                    return <p key={i}><RichText text={b.text} /></p>;
                  case "h2":
                    return <h2 key={i} className="h-section !mt-12 text-[26px] sm:text-[30px]">{b.text}</h2>;
                  case "ul":
                    return (
                      <ul key={i} className="list-disc space-y-2 pl-6 marker:text-brand">
                        {b.items.map((t, j) => <li key={j}><RichText text={t} /></li>)}
                      </ul>
                    );
                  case "ol":
                    return (
                      <ol key={i} className="list-decimal space-y-2 pl-6 marker:font-bold marker:text-brand">
                        {b.items.map((t, j) => <li key={j}><RichText text={t} /></li>)}
                      </ol>
                    );
                  case "alert":
                    return (
                      <div key={i} role="note" className="rounded-r-xl border-l-4 border-brand bg-brand/5 p-5 text-[15.5px]">
                        <RichText text={b.text} />
                      </div>
                    );
                  case "cta":
                    return (
                      <div key={i} className="rounded-2xl bg-ink p-6 text-[16px] text-white [&_a]:text-white [&_strong]:text-white">
                        <RichText text={b.text} />
                      </div>
                    );
                  case "table":
                    return (
                      <div key={i} className="overflow-x-auto rounded-xl ring-1 ring-line">
                        <table className="w-full min-w-[520px] text-left text-[15px]">
                          <thead className="bg-soft">
                            <tr>{b.head.map((h, j) => <th key={j} scope="col" className="px-4 py-3 font-bold text-ink">{h}</th>)}</tr>
                          </thead>
                          <tbody>
                            {b.rows.map((r, j) => (
                              <tr key={j} className="border-t border-line">
                                {r.map((c, k) => k === 0
                                  ? <th key={k} scope="row" className="px-4 py-3 font-semibold text-ink">{c}</th>
                                  : <td key={k} className="px-4 py-3">{c}</td>)}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                }
              })}
            </div>

            <h2 className="h-section mt-14 text-[26px] sm:text-[30px]">Frequently asked questions</h2>
            <div className="mt-6 space-y-3">
              {post.faqs.map((f, i) => (
                <details key={i} className="rounded-xl bg-white shadow-card ring-1 ring-black/[0.04]" open={i === 0}>
                  <summary className="cursor-pointer list-none px-5 py-4 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">{f.question}</summary>
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted">{f.answer}</p>
                </details>
              ))}
            </div>

            <div className="mt-10 space-y-3 border-t border-line pt-6 text-[13px] leading-relaxed text-muted">
              <p><strong className="text-ink">Medical disclaimer:</strong> {post.disclaimer}</p>
              <p><strong className="text-ink">Sources:</strong> {post.sources}</p>
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-ink">Need help with a sore toe?</h2>
              <p className="mt-2 text-[15px] text-muted">Our foot care nurse comes to your home, care facility or hospital. Free foot assessment for new clients.</p>
              <Link href="/booking?service=Ingrown%20Nail%20Care" className="btn-primary mt-5 w-full">
                Book a Visit <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href={telHref(settings.phone)} className="mt-4 flex items-center gap-2 font-semibold text-ink hover:text-brand">
                <Phone className="h-4 w-4 text-brand" aria-hidden /> {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="mt-2 flex items-center gap-2 break-all font-semibold text-ink hover:text-brand">
                <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden /> {settings.email}
              </a>
            </div>
            <nav aria-label="Related" className="card p-6">
              <h2 className="text-lg font-bold text-ink">Related</h2>
              <ul className="mt-3 space-y-2">
                {[
                  { href: "/ingrown-toenail-care-calgary", label: "Ingrown Toenail Care" },
                  { href: "/thick-toenail-care-calgary", label: "Thick Toenail Care" },
                  { href: "/diabetic-foot-care-calgary", label: "Diabetic Foot Care" },
                  ...others.map((o) => ({ href: `/blog/${o.slug}`, label: o.h1 })),
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 font-semibold text-ink hover:bg-soft hover:text-brand">
                      {l.label} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Mobile Ingrown Toenail Care in Calgary"
        text="New clients get 20% off their first treatment visit, plus a free foot assessment."
        href="/booking?service=Ingrown%20Nail%20Care"
        phone={settings.phone}
      />
    </>
  );
}
