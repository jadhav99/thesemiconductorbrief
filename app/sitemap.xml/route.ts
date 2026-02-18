import { getAllPosts } from "@/lib/content";

export async function GET() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const posts = getAllPosts();

  const urls = posts
    .filter((p) => !p.noindex)
    .map((p) => {
      return `
  <url>
    <loc>${siteUrl}/${p.slug}</loc>
    <lastmod>${p.date}</lastmod>
  </url>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
  </url>
  ${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
