// Svi blogovi iz src/content/blog/*.json (prave se komandom `npm run blogovi`).
const modules = import.meta.glob("../content/blog/*.json", { eager: true });

export const POSTS = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order);

export const findPost = (slug) => POSTS.find((p) => p.slug === slug);

export const postUrl = (post) => `/blog/${post.slug}`;

// Blogovi koje je klijent odobrio: prikazuje se ceo tekst. Ostali prikazuju „Blog je u izradi.“
const ODOBRENI = new Set(["sta-je-dbkl"]);
export const isLive = (post) => ODOBRENI.has(post.slug);
