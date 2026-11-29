import { groq } from "next-sanity";

// Query to get all posts, sorted by newest first
export const postsQuery = groq`*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt
}`;

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  publishedAt,
  excerpt,
  body
}`;

export const resumeQuery = groq`*[_type == "resume"] | order(_updatedAt desc)[0] {
  title,
  "url": file.asset->url,
  "originalFilename": file.asset->originalFilename,
  _updatedAt
}`;