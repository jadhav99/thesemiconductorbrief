import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getPostBySlug } from "@/lib/content";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return {};

  const siteName = "The Semiconductor Brief";
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const url = post.canonical && post.canonical.length > 0 ? post.canonical : `${baseUrl}/${post.slug}`;

  const title = post.seo_title && post.seo_title.length > 0 ? post.seo_title : post.title;
  const description =
    post.seo_description && post.seo_description.length > 0 ? post.seo_description : post.summary;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: post.noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = getPostBySlug(slug);
  if (!post) return notFound();

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "40px", fontFamily: "system-ui" }}>
      <a href="/">← Home</a>

      <h1 style={{ marginTop: 16 }}>{post.title}</h1>
      <p style={{ color: "#666" }}>
        {post.type} · {post.date}
      </p>

      <ReactMarkdown>{post.content}</ReactMarkdown>
    </main>
  );
}
