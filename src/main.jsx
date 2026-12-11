import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import BlogPage from "./blog/BlogPage.jsx";
import { findPost } from "./blog/posts.js";
import "@fontsource-variable/inter";
import "./index.css";

// /blog/<slug> → stranica bloga, sve ostalo → početna
const match = window.location.pathname.match(/^\/blog\/([^/]+)\/?$/);
const post = match ? findPost(decodeURIComponent(match[1])) : null;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {post ? <BlogPage post={post} /> : <App />}
  </React.StrictMode>
);
