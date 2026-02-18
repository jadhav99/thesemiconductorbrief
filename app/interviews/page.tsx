import Link from "next/link";
import { getPostsByType } from "@/lib/content";
import Container from "@/app/components/Container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interviews",
  description: "Interviews with engineers, executives, and researchers across semiconductors and embedded systems.",
};

export default function InterviewsPage() {
  const posts = getPostsByType("interviews");

  return (
    <Container>
      <a href="/">← Home</a>
      <h1 style={{ marginTop: 16 }}>Interviews</h1>

      <div style={{ display: "grid", gap: 16, marginTop: 16 }}>
        {posts.map((p) => (
          <article
            key={p.slug}
            style={{ border: "1px solid #ddd", borderRadius: 16, padding: 16 }}
          >
            <div style={{ opacity: 0.7, fontSize: 14 }}>{p.date}</div>
            <h2 style={{ margin: "8px 0" }}>
              <Link href={`/${p.slug}`}>{p.title}</Link>
            </h2>
            <p style={{ margin: 0, opacity: 0.85 }}>{p.summary}</p>
          </article>
        ))}
      </div>
    </Container>
  );
}
