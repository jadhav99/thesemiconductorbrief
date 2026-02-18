import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type PostType = "news" | "features" | "interviews" | "analysis" | "opinion";

export type Post = {
  title: string;
  slug: string;
  date: string;
  type: PostType;
  summary: string;
  content: string;
  seo_title?: string;
  seo_description?: string;
  canonical?: string;
  noindex?: boolean;
};

const CONTENT_DIR = path.join(process.cwd(), "content");
const TYPE_DIRS: PostType[] = ["news", "features", "interviews", "analysis", "opinion"];

function readPostsFromFolder(type: PostType): Post[] {
  const folder = path.join(CONTENT_DIR, type);
  if (!fs.existsSync(folder)) return [];

  const files = fs.readdirSync(folder).filter((f) => f.endsWith(".md"));

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(folder, file), "utf8");
    const { data, content } = matter(raw);

    return {
      title: String(data.title),
      slug: String(data.slug),
      date: String(data.date),
      type: String(data.type) as PostType,
      summary: String(data.summary),
      content,
      seo_title: data.seo_title ? String(data.seo_title) : "",
      seo_description: data.seo_description ? String(data.seo_description) : "",
      canonical: data.canonical ? String(data.canonical) : "",
      noindex: Boolean(data.noindex ?? false),
    };
  });
}

export function getAllPosts(): Post[] {
  const posts = TYPE_DIRS.flatMap((t) => readPostsFromFolder(t));

  // Enforce globally unique slugs (because URLs are root-level /slug)
  const seen = new Map<string, string>();
  for (const p of posts) {
    if (!p.slug) throw new Error(`Missing slug in post titled "${p.title}"`);
    if (seen.has(p.slug)) {
      throw new Error(`Duplicate slug "${p.slug}" found. Slugs must be unique site-wide.`);
    }
    seen.set(p.slug, p.title);
  }

  posts.sort((a, b) => (a.date < b.date ? 1 : -1));
  return posts;
}

export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}

export function getPostsByType(type: PostType): Post[] {
  return getAllPosts().filter((p) => p.type === type);
}
