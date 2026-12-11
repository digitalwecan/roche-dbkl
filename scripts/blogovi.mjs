// ============================================================
//  Pretvaranje Word blogova u sadržaj sajta.
//
//  Upotreba:  npm run blogovi
//
//  Čita sve .docx fajlove iz foldera /blogovi (ime fajla: "Blog 3 - Naslov.docx"),
//  i za svaki pravi:
//    - src/content/blog/<slug>.json   (tekst bloga, podeljen na blokove)
//    - public/blog/<slug>.jpg         (naslovna slika, optimizovana)
//    - public/blog/<slug>-og.jpg      (slika za deljenje na mrežama, 1200×630)
//
//  Očekivana struktura Word dokumenta:
//    Naslov 1 (Heading 1) sa slikom  → naslovna slika
//    Naslov 1 (Heading 1) sa tekstom → naslov bloga
//    prvi pasus                      → uvod (i kratak opis na kartici)
//    Naslov 2 (Heading 2)            → podnaslovi
//    liste, bold                     → zadržavaju se
//    Naslov 2 „Izvori" + lista       → numerisani izvori
//    pasus „Podrži inicijativu…"     → poziv na akciju
//    pasus „Ovaj tekst ima informativni karakter…" → napomena na dnu
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mammoth from "mammoth";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = path.join(ROOT, "blogovi");
const OUT_JSON = path.join(ROOT, "src", "content", "blog");
const OUT_IMG = path.join(ROOT, "public", "blog");

const LAT = { š: "s", đ: "dj", č: "c", ć: "c", ž: "z", Š: "s", Đ: "dj", Č: "c", Ć: "c", Ž: "z" };
const slugify = (s) =>
  s.normalize("NFC").replace(/[šđčćžŠĐČĆŽ]/g, (c) => LAT[c]).normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const strip = (html) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

// dozvoljavamo samo <strong> i <em>; spajamo bold koji je Word iscepkao na delove
function clean(html) {
  let h = html
    .replace(/<a [^>]*>|<\/a>/g, "")
    .replace(/<(?!\/?(strong|em)>)[^>]+>/g, "");
  for (let i = 0; i < 4; i++) h = h.replace(/<\/strong>(\s*)<strong>/g, "$1").replace(/<\/em>(\s*)<em>/g, "$1");
  h = h.replace(/<strong>(\s+)/g, "$1<strong>").replace(/(\s+)<\/strong>/g, "</strong>$1");
  return h.replace(/\s+/g, " ").trim();
}

async function convert(file) {
  const base = path.basename(file, ".docx");
  const m = base.match(/^Blog\s*(\d+)\s*[-–]\s*(.+?)(\s+copy)?$/i);
  if (!m) throw new Error(`Ime fajla mora biti "Blog N - Naslov.docx": ${base}`);
  const order = Number(m[1]);
  const slug = slugify(m[2]);

  const images = [];
  const { value: html } = await mammoth.convertToHtml(
    { path: file },
    { convertImage: mammoth.images.imgElement(async (img) => { images.push(await img.read()); return { src: `img-${images.length - 1}` }; }) }
  );

  // grube cepke na elemente najvišeg nivoa
  const parts = html.match(/<(h1|h2|h3|p|ul|ol)>[\s\S]*?<\/\1>/g) || [];
  let title = "", lead = "", inSources = false;
  const blocks = [];

  for (const part of parts) {
    const tag = part.match(/^<(\w+)>/)[1];
    const inner = part.replace(/^<\w+>|<\/\w+>$/g, "");
    const text = decode(strip(inner));

    if (tag === "h1") { if (text && !title) title = text; continue; }
    if (!text) continue;
    if (tag === "h2" || tag === "h3") {
      inSources = /^izvori|^reference|^literatura/i.test(text);
      if (!inSources) blocks.push({ t: "h2", text });
      continue;
    }
    if (tag === "ul" || tag === "ol") {
      const items = (inner.match(/<li>[\s\S]*?<\/li>/g) || []).map((li) => clean(li.replace(/<\/?li>/g, "")));
      blocks.push({ t: inSources ? "sources" : tag, items });
      continue;
    }
    // pasusi
    const h = clean(inner);
    if (/^Ovaj tekst ima informativni karakter/i.test(text)) { blocks.push({ t: "note", html: h }); continue; }
    if (/^Podrži inicijativu/i.test(text)) {
      // poziv u zelenoj kartici: „Pružite podršku …“ (vi forma, bez „ostavi svoje ime“)
      const rest = h.replace(/^<strong>[^<]*<\/strong>\s*/, "").replace(/^[\s\S]*?pridruži se\s+/i, "");
      blocks.push({ t: "cta", html: `<strong>Pružite podršku</strong> i pridružite se ${rest}` });
      continue;
    }
    if (!lead) { lead = h; continue; }
    blocks.push({ t: "p", html: h });
  }

  if (!title) throw new Error(`Nema naslova (Heading 1) u ${base}`);
  if (!images.length) throw new Error(`Nema naslovne slike u ${base}`);

  // slike
  fs.mkdirSync(OUT_IMG, { recursive: true });
  await sharp(images[0]).resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT_IMG, `${slug}.jpg`));
  await sharp(images[0]).resize(1200, 630, { fit: "cover", position: "left" }).jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(OUT_IMG, `${slug}-og.jpg`));

  const words = [lead, ...blocks.map((b) => b.html || b.text || (b.items || []).join(" "))].map(strip).join(" ").split(/\s+/).length;
  const post = {
    slug,
    order,
    title,
    excerpt: decode(strip(lead)),
    lead,
    cover: `/blog/${slug}.jpg`,
    ogImage: `/blog/${slug}-og.jpg`,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    blocks,
  };
  fs.mkdirSync(OUT_JSON, { recursive: true });
  fs.writeFileSync(path.join(OUT_JSON, `${slug}.json`), JSON.stringify(post, null, 2) + "\n");
  return post;
}

const files = fs.existsSync(SRC_DIR) ? fs.readdirSync(SRC_DIR).filter((f) => f.toLowerCase().endsWith(".docx") && !f.startsWith("~$")) : [];
if (!files.length) { console.log("Nema .docx fajlova u /blogovi."); process.exit(0); }

for (const f of files) {
  const post = await convert(path.join(SRC_DIR, f));
  console.log(`✓ ${f}\n   → /blog/${post.slug}  (${post.blocks.length} blokova, ~${post.readingMinutes} min čitanja)`);
}
