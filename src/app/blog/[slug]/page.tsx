import { Metadata } from "next";
import { posts } from "@/data/blog";
import BlogArticle from "@/components/BlogArticle";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: `${post.title} — BRAXEN`,
    description: post.excerpt,
    alternates: {
      canonical: `https://braxen.org/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `https://braxen.org/blog/${post.slug}`,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      publishedTime: post.date,
      authors: ["BRAXEN"],
      tags: [post.category],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-4">
            404
          </h1>
          <p className="text-gray-400">Artículo no encontrado</p>
          <a
            href="/#blog"
            className="mt-6 inline-block px-6 py-3 border border-brand-cyan text-brand-cyan text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-cyan hover:text-black transition-all"
          >
            Volver al Blog
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: post.image,
            datePublished: post.date,
            dateModified: post.date,
            author: {
              "@type": "Organization",
              name: "BRAXEN",
              url: "https://braxen.org",
            },
            publisher: {
              "@type": "Organization",
              name: "BRAXEN",
              logo: {
                "@type": "ImageObject",
                url: "https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773164450/Logo_Braxen_ojzojg.webp",
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://braxen.org/blog/${post.slug}/`,
            },
          }),
        }}
      />
      <BlogArticle post={post} />
    </>
  );
}
