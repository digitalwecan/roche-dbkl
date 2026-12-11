import React from "react";
import { Arrow } from "../components/shared.jsx";
import { postUrl } from "./posts.js";

export default function PostCard({ post }) {
  return (
    <a href={postUrl(post)} className="post-card">
      <div className="post-card__media">
        <img src={post.cover} alt="" width="1600" height="900" loading="lazy" />
      </div>
      <div className="post-card__body">
        <span className="post-card__meta">{post.readingMinutes} min čitanja</span>
        <h3 className="post-card__title">{post.title}</h3>
        {/* Privremeno dok klijent ne odobri tekstove; vratiti: {post.excerpt} */}
        <p className="post-card__excerpt">Blog je u izradi.</p>
        <span className="post-card__link">Pročitajte tekst <Arrow size={15} /></span>
      </div>
    </a>
  );
}
