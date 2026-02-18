import Link from "next/link";
import { getAllPosts } from "@/lib/content";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 15);

  return (
    <main style={{ padding: "40px", fontFamily: "system-ui", maxWidth: 900, margin: "0 auto" }}>
      <h1>The Semiconductor Brief</h1>
      <p style={{ opacity: 0.75 }}>
        Clean, independent coverage of semiconductors, embedded systems, and edge technology.
      </p>

      <nav style={{ display: "flex", gap: 14, marginTop: 18, flexWrap: "wrap" }}>
        <Link href="/news">News</Link>
        <Link href="/features">Features</Link>
        <Link href="/interviews">Interviews</Link>
        <Link href="/analysis">Analysis</Link>
        <Link href="/opinion">Opinion</Link>
      </nav>

      <hr style={{ margin: "24px 0" }} />

      <h2>Latest</h2>

      <div style={{ display: "grid", gap: 16, marginTop: 12 }}>
        {posts.map((p) => (
          <article key={p.slug} style={{ border: "1px solid #ddd", borderRadius: 16, padding: 16 }}>
            <div style={{ opacity: 0.7, fontSize: 14 }}>
              {p.type} · {p.date}
            </div>
            <h3 style={{ marginTop: 8, marginBottom: 8 }}>
              <Link href={`/${p.slug}`} style={{ textDecoration: "none" }}>
                {p.title}
              </Link>
            </h3>
            <p style={{ margin: 0, opacity: 0.85 }}>{p.summary}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
