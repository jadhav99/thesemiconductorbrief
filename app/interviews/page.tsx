import Link from "next/link";
import { getPostsByType } from "@/lib/content";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Interviews",
  description: "Latest semiconductor, embedded systems, and edge technology news.",
};


export default function NewsPage() {
  const posts = getPostsByType("interviews");

  return (
    <main style={{ padding: "40px", fontFamily: "system-ui", maxWidth: 900, margin: "0 auto" }}>
      <a href="/">← Home</a>
      <h1 style={{ marginTop: 16 }}>News</h1>

      <div style={{ display: "grid", gap: 16, marginTop: 16 }}>
        {posts.map((p) => (
          <article key={p.slug} style={{ border: "1px solid #ddd", borderRadius: 16, padding: 16 }}>
            <div style={{ opacity: 0.7, fontSize: 14 }}>{p.date}</div>
            <h2 style={{ margin: "8px 0" }}>
              <Link href={`/${p.slug}`}>{p.title}</Link>
            </h2>
            <p style={{ margin: 0, opacity: 0.85 }}>{p.summary}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
