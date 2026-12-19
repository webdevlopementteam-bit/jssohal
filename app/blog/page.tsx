import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Floaters from "@/components/Floaters";
import { blogPosts } from "@/lib/blogs";
import { SITE_URL } from "@/lib/data";

const title = "Blog | Bakery Machinery Guides | J. S. Engineering";
const description =
  "Guides and buying tips on bread slicer machines, toast slicers and bakery machinery from J. S. Engineering, Delhi, since 1948.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, type: "website", url: "/blog", siteName: "J. S. Engineering" },
  twitter: { card: "summary_large_image", title, description },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default function BlogIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}/blog`,
    name: "J. S. Engineering Blog",
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: blogPosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.datePublished,
      image: `${SITE_URL}${p.image}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <TopBar />
      <Navbar />

      <main>
        <section className="bg-ink text-white py-16 sm:py-20">
          <div className="max-w-content mx-auto px-6">
            <span className="eyebrow inline-flex items-center gap-2.5 text-[12.5px] tracking-[0.14em] font-semibold text-ember">
              BLOG
            </span>
            <h1 className="font-display font-extrabold leading-[1.14] tracking-tight text-[32px] sm:text-[40px] lg:text-[48px] mt-4 max-w-[760px]">
              Bakery Machinery Guides &amp; Insights
            </h1>
            <p className="text-[#cfcac2] text-base sm:text-lg mt-4 max-w-[640px]">
              Practical advice on choosing, running and maintaining bread, toast and cake slicing machines.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-content mx-auto px-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-lg overflow-hidden border border-black/10 hover:shadow-[0_12px_32px_rgba(21,19,15,0.1)] transition-shadow flex flex-col"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width:1024px) 420px, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[12.5px] text-[#7d766b] mb-2.5">
                    <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time> · {post.readingTime}
                  </div>
                  <h2 className="font-display font-bold text-[19px] leading-snug group-hover:text-ember transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-[14.5px] text-[#5b564d] leading-relaxed mt-3 flex-1">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-2 text-ember font-semibold text-sm mt-5">
                    Read article
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <Floaters />
    </>
  );
}
