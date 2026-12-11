import React from "react";
import { Reveal } from "../components/shared.jsx";
import PostCard from "../blog/PostCard.jsx";
import { POSTS } from "../blog/posts.js";

export default function Resources() {
  if (!POSTS.length) return null;

  return (
    <section id="resursi" className="section resources">
      <div className="container">
        <Reveal className="sec-head">
          <h2 className="h-section">Proverene informacije <em>i izvori</em></h2>
          <p className="lead">Medijski prilozi i provereni izvori o DBKL-u i savremenom lečenju.</p>
        </Reveal>

        <div className="post-grid">
          {POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 2) * 120}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
