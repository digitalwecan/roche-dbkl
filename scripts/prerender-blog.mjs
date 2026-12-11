// ============================================================
//  Posle `vite build`: za svaki blog pravi dist/blog/<slug>/index.html
//  sa sopstvenim <title>, opisom i og: tagovima (za Google i deljenje
//  na mrežama). Sadržaj stranice i dalje iscrtava React.
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const POSTS = path.join(ROOT, "src", "content", "blog");
const SITE = (process.env.SITE_URL || "https://roche-dbkl.vercel.app").replace(/\/$/, "");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const shorten = (s, n = 158) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "").replace(/[.,;:!?]$/, "") + "…" : s);

const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
const files = fs.existsSync(POSTS) ? fs.readdirSync(POSTS).filter((f) => f.endsWith(".json")) : [];

for (const f of files) {
  const post = JSON.parse(fs.readFileSync(path.join(POSTS, f), "utf8"));
  const url = `${SITE}/blog/${post.slug}`;
  const desc = shorten(post.excerpt);
  const title = `${post.title} — Dajmo zeleno svetlo`;

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(post.title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta\s+property="og:type"\s+content=")[^"]*(")/, `$1article$2`)
    .replace(
      "</head>",
      `    <link rel="canonical" href="${url}" />\n` +
      `    <meta property="og:url" content="${url}" />\n` +
      `    <meta property="og:image" content="${SITE}${post.ogImage}" />\n` +
      `    <meta name="twitter:card" content="summary_large_image" />\n  </head>`
    );

  const dir = path.join(DIST, "blog", post.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log(`✓ prerender /blog/${post.slug}`);
}
