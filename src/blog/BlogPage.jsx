import React, { useEffect } from "react";
import Header from "../sections/Header.jsx";
import ContactFooter from "../sections/ContactFooter.jsx";
import { Arrow } from "../components/shared.jsx";
import PostCard from "./PostCard.jsx";
import { POSTS, isLive } from "./posts.js";

// [1] u tekstu → mala oznaka koja vodi na izvor na dnu
const withCites = (html, hasSources) =>
  hasSources ? html.replace(/\[(\d+)\]/g, '<a class="cite" href="#izvor-$1" aria-label="Izvor $1">$1</a>') : html;

function Block({ b, hasSources }) {
  const h = (html) => ({ __html: withCites(html, hasSources) });
  switch (b.t) {
    case "h2":
      return <h2>{b.text}</h2>;
    case "p":
      return <p dangerouslySetInnerHTML={h(b.html)} />;
    case "ul":
      return <ul>{b.items.map((it, i) => <li key={i} dangerouslySetInnerHTML={h(it)} />)}</ul>;
    case "ol":
      return <ol>{b.items.map((it, i) => <li key={i} dangerouslySetInnerHTML={h(it)} />)}</ol>;
    case "cta":
      return (
        <aside className="article-cta">
          <p dangerouslySetInnerHTML={{ __html: b.html }} />
          <a href="/#podrzi" className="btn btn--primary">
            Dajte zeleno svetlo <span className="btn__icon"><Arrow /></span>
          </a>
        </aside>
      );
    case "sources":
      return (
        <section className="article-sources" aria-label="Izvori">
          <h2>Izvori</h2>
          <ol>
            {b.items.map((it, i) => (
              <li key={i} id={`izvor-${i + 1}`} dangerouslySetInnerHTML={{ __html: it }} />
            ))}
          </ol>
        </section>
      );
    case "note":
      return <p className="article-note" dangerouslySetInnerHTML={{ __html: b.html }} />;
    default:
      return null;
  }
}

export default function BlogPage({ post }) {
  useEffect(() => {
    document.title = `${post.title} — Dajmo zeleno svetlo`;
  }, [post]);

  const BLOG_U_IZRADI = !isLive(post);
  const hasSources = post.blocks.some((b) => b.t === "sources");
  const others = POSTS.filter((p) => p.slug !== post.slug);

  return (
    <div style={{ overflowX: "clip" }}>
      <Header solid />
      <main className="article grain grain--soft">
        <div className="container">
          <header className="article-head rv-load">
            <a href="/#resursi" className="back-link">
              <span className="back-link__icon"><Arrow size={14} /></span>
              Svi tekstovi
            </a>
            <h1 className="article-title">{post.title}</h1>
            {!BLOG_U_IZRADI && <p className="article-meta">{post.readingMinutes} min čitanja</p>}
          </header>

          <figure className="article-cover rv-load" style={{ "--d": "120ms" }}>
            <img src={post.cover} alt={post.title} width="1600" height="900" />
          </figure>

          {/* Tekstovi čekaju odobrenje klijenta: sadržaj ostaje u src/content/blog/*.json,
              a ovde se privremeno prikazuje samo poruka. Odobreni blogovi se dodaju u ODOBRENI u posts.js. */}
          {BLOG_U_IZRADI ? (
            <article className="article-body">
              <p className="article-lead">Blog je trenutno u izradi.</p>
            </article>
          ) : (
            <article className="article-body">
              <p className="article-lead" dangerouslySetInnerHTML={{ __html: post.lead }} />
              {post.blocks.map((b, i) => <Block key={i} b={b} hasSources={hasSources} />)}
            </article>
          )}
        </div>

        {!BLOG_U_IZRADI && others.length > 0 && (
          <section className="more-posts">
            <div className="container">
              <h2 className="h-section">Pročitajte <em>još</em></h2>
              <div className="post-grid">
                {others.map((p) => <PostCard key={p.slug} post={p} />)}
              </div>
            </div>
          </section>
        )}
      </main>
      <ContactFooter />
    </div>
  );
}
