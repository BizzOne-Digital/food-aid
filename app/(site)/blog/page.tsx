import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { BLOG_POSTS, formatPostDate } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Foot Care Blog: Tips and Guides from a Calgary Foot Care Nurse | Foot Aid",
  description:
    "Practical foot care guides from Foot Aid, a mobile foot care nurse service in Calgary: nail care, ingrown toenails, diabetic foot care and more.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  return (
    <>
      <PageHero
        eyebrow="Foot Care Blog"
        title={"Foot Care Tips\nfrom a Calgary Foot Care Nurse"}
        highlight="Foot Care Tips"
        intro="Clear, practical guides to help you look after your feet and know when to get professional help."
        breadcrumbs={[{ name: "Blog" }]}
      />
      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="card flex flex-col overflow-hidden">
              <Link href={`/blog/${p.slug}`} className="relative block aspect-[1200/630]">
                <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[13px] text-muted">
                  <time dateTime={p.datePublished}>{formatPostDate(p.datePublished)}</time> · {p.readMinutes} min read
                </p>
                <h2 className="mt-2 text-[19px] font-bold leading-snug text-ink">
                  <Link href={`/blog/${p.slug}`} className="hover:text-brand">{p.h1}</Link>
                </h2>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="mt-5 inline-flex items-center gap-2 font-semibold text-brand hover:text-ink">
                  Read the guide <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
