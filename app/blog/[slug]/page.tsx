import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, MapPin, Phone, Globe, Plus } from "lucide-react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Floaters from "@/components/Floaters";
import { blogPosts, getPost, type BlogBlock } from "@/lib/blogs";
import { SITE_URL } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url,
      siteName: "J. S. Engineering",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: [{ url: post.image, width: 1208, height: 678, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.image],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="font-display font-extrabold text-[24px] sm:text-[28px] leading-tight tracking-tight mt-12 mb-4">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 className="font-display font-bold text-[19px] mt-7 mb-2.5">{block.text}</h3>;
    case "p": {
      const { text, link } = block;
      const start = link ? text.indexOf(link.text) : -1;
      if (!link || start === -1) return <p className="mb-5">{text}</p>;
      return (
        <p className="mb-5">
          {text.slice(0, start)}
          <a href={link.href} className="font-semibold text-ember underline underline-offset-2 hover:text-ember-dark">
            {link.text}
          </a>
          {text.slice(start + link.text.length)}
        </p>
      );
    }
    case "ul":
      return (
        <ul className="mb-6 space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-ember flex-none" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mb-6 list-decimal pl-6 space-y-2.5">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    case "dl":
      return (
        <ul className="mb-6 space-y-3">
          {block.items.map((item) => (
            <li key={item.label} className="flex gap-3">
              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-ember flex-none" />
              <span>
                <strong className="font-semibold text-ink">{item.label}:</strong> {item.text}
              </span>
            </li>
          ))}
        </ul>
      );
    case "contact":
      return (
        <div className="bg-ink text-[#cfcac2] rounded-lg p-7 sm:p-9 mt-10 mb-4">
          <h2 className="font-display font-extrabold text-white text-[24px] mb-5">Contact J. S. Engineering</h2>
          <div className="space-y-3 text-[15px]">
            <div className="flex gap-3">
              <MapPin size={18} className="text-ember flex-none mt-0.5" />
              <span>C-57, Wazirpur Industrial Area, Delhi – 110052, India.</span>
            </div>
            <div className="flex gap-3">
              <Phone size={18} className="text-ember flex-none mt-0.5" />
              <span>
                <a href="tel:+919811163270" className="hover:text-white">+91 9811163270</a> |{" "}
                <a href="tel:+919811163217" className="hover:text-white">+91 9811163217</a>
              </span>
            </div>
            <div className="flex gap-3">
              <Globe size={18} className="text-ember flex-none mt-0.5" />
              <a href="/" className="hover:text-white">www.bakerymachinemanufacturer.com</a>
            </div>
          </div>
          <p className="mt-6 text-white">
            Request a quotation and discuss your bakery machinery requirements with the team.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center gap-2.5 bg-ember hover:bg-ember-dark text-white font-semibold text-[15px] px-6 py-3.5 rounded-md transition-colors mt-5 group"
          >
            GET A QUOTE
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      );
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.metaDescription,
        image: `${SITE_URL}${post.image}`,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        keywords: post.keywords.join(", "),
        author: { "@type": "Organization", name: post.author, url: `${SITE_URL}/` },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "J. S. Engineering",
          logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-js.png` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <TopBar />
      <Navbar />

      <main>
        <section className="bg-ink text-white pt-10 pb-14 sm:pt-12 sm:pb-16">
          <div className="max-w-[860px] mx-auto px-6">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#a49d92] mb-6">
              <a href="/" className="hover:text-white">Home</a>
              <ChevronRight size={14} />
              <a href="/blog" className="hover:text-white">Blog</a>
              <ChevronRight size={14} />
              <span className="text-[#cfcac2] line-clamp-1">{post.title}</span>
            </nav>
            <h1 className="font-display font-extrabold leading-[1.15] tracking-tight text-[28px] sm:text-[36px] lg:text-[42px]">
              {post.title}
            </h1>
            <div className="text-[14px] text-[#a49d92] mt-5">
              By {post.author} · <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time> ·{" "}
              {post.readingTime}
            </div>
          </div>
        </section>

        <article className="max-w-[860px] mx-auto px-6 pb-16">
          <div className="relative aspect-[1208/678] -mt-6 sm:-mt-8 rounded-lg overflow-hidden shadow-[0_16px_40px_rgba(21,19,15,0.18)] mb-10">
            <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width:860px) 812px, 100vw" className="object-cover" />
          </div>

          <div className="text-[16.5px] leading-[1.75] text-[#3d3933]">
            {post.content.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          <section aria-labelledby="faq-heading" className="mt-14">
            <h2 id="faq-heading" className="font-display font-extrabold text-[24px] sm:text-[28px] tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <div>
              {post.faqs.map((f, i) => (
                <details key={f.q} className="group border-b border-black/10">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden py-5 px-1 flex justify-between items-center gap-5 font-display font-bold text-base">
                    {i + 1}. {f.q}
                    <Plus size={19} className="flex-none text-ember transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="px-1 pb-5 text-[15px] text-[#5b564d] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-12">
            <a href="/blog" className="inline-flex items-center gap-2 text-ember font-semibold text-sm hover:underline">
              ← Back to all articles
            </a>
          </div>
        </article>
      </main>

      <Footer />
      <Floaters />
    </>
  );
}
