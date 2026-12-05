import { client } from "@/sanity/lib/client";
import { postBySlugQuery } from "@/sanity/lib/queries";
import { createOgImage } from "@/lib/og";

export const alt = "Article by Kaushal Baid";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

interface OgPost {
  title?: string;
  excerpt?: string;
  publishedAt?: string;
}

export default async function BlogPostTwitterImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post: OgPost | null = null;

  try {
    post = await client.fetch<OgPost | null>(postBySlugQuery, { slug });
  } catch {
    post = null;
  }

  const dateLabel = post?.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Writings";

  return createOgImage({
    badge: "kaushalbaid.vercel.app/blog",
    title: post?.title || "Writings by Kaushal Baid",
    subtitle:
      post?.excerpt ||
      "Thoughts on system design, backend engineering, and agentic AI.",
    footer: `Published ${dateLabel}`,
  });
}
