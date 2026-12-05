import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { postBySlugQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { PortableText, type PortableTextComponents, type PortableTextBlock } from "@portabletext/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { notFound } from "next/navigation";
import { Comments } from "@/components/blog/Comments";
import { CodeBlock } from "@/components/blog/CodeBlock";

export const revalidate = 60; // Revalidate every 60 seconds

interface PostDetail {
  _id: string;
  title: string;
  publishedAt: string;
  excerpt?: string;
  body?: PortableTextBlock[];
}

function estimateReadingTime(blocks?: PortableTextBlock[]): number {
  if (!blocks || blocks.length === 0) return 1;
  const text = blocks
    .map((block) => {
      if (block._type !== "block" || !Array.isArray(block.children)) return "";
      return block.children
        .map((child) => ("text" in child && typeof child.text === "string" ? child.text : ""))
        .join(" ");
    })
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post: PostDetail | null = await client.fetch(postBySlugQuery, { slug });

  if (!post) {
    return { title: "Article Not Found" };
  }

  const description =
    post.excerpt || `Read "${post.title}" by Kaushal Baid.`;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      url: `https://kaushalbaid.vercel.app/blog/${slug}`,
      siteName: "Kaushal Baid",
      title: post.title,
      description,
      publishedTime: post.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
    },
  };
}

// Custom components to style the Sanity rich text with our semantic theme
const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="text-muted-foreground leading-relaxed mb-6">{children}</p>,
    h1: ({ children }) => <h1 className="text-3xl font-bold text-foreground mt-12 mb-6">{children}</h1>,
    h2: ({ children }) => <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">{children}</h2>,
    h3: ({ children }) => <h3 className="text-xl font-bold text-foreground mt-8 mb-4">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-4 italic text-muted-foreground my-6">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal pl-6 text-muted-foreground mb-6 space-y-2">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-foreground">{children}</strong>,
    code: ({ children }) => (
      <code className="px-1.5 py-0.5 rounded-md bg-muted text-foreground font-mono text-sm border border-border">
        {children}
      </code>
    ),
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noreferrer" className="text-accent hover:underline">
        {children}
      </a>
    ),
  },
  types: {
    code: ({ value }: { value?: { code?: string; language?: string; filename?: string } }) =>
      value?.code ? (
        <CodeBlock code={value.code} language={value.language} filename={value.filename} />
      ) : null,
    image: ({ value }: { value?: { asset?: { _ref?: string }; alt?: string; caption?: string } }) => {
      if (!value?.asset) return null;
      const src = urlFor(value).width(1200).auto("format").url();
      return (
        <figure className="my-8">
          <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={src}
              alt={value.alt || "Article illustration"}
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground font-heading">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post: PostDetail | null = await client.fetch(postBySlugQuery, { slug });

  // If no post is found, trigger the Next.js 404 page
  if (!post) {
    notFound();
  }

  const readingTime = estimateReadingTime(post.body);

  return (
    <article className="max-w-3xl mx-auto py-20 font-heading">
      <Link 
        href="/blog" 
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-accent transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to articles
      </Link>

      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          </span>
          <span className="text-border">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {readingTime} min read
          </span>
        </div>
      </header>

      {/* The main content body */}
      <div className="prose prose-lg dark:prose-invert max-w-none font-body">
        {post.body ? (
          <PortableText value={post.body} components={portableTextComponents} />
        ) : (
          <p className="text-muted-foreground">No content found for this post.</p>
        )}
      </div>
      <Comments />
    </article>
  );
}