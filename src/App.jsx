import React, { useState, useEffect } from "react";

import Header from "./sections/Header.jsx";
import Hero from "./sections/Hero.jsx";
import Urgency from "./sections/Urgency.jsx";
import AboutDBKL from "./sections/AboutDBKL.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import GreenLight from "./sections/GreenLight.jsx";
import Resources from "./sections/Resources.jsx";
import FAQ from "./sections/FAQ.jsx";
import ContactFooter from "./sections/ContactFooter.jsx";

export default function App() {
  // Zajednički brojač zelenih svetala (api/ice.js) — deli se između Hero kartice i
  // sekcije „Dajte i vi zeleno svetlo“ (ledena kocka se topi do 50.000 klikova).
  const [count, setCount] = useState(0);
  const updateCount = (n) => setCount((c) => Math.max(c, n));

  useEffect(() => {
    fetch("/api/ice", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && Number.isInteger(d.count) && updateCount(d.count))
      .catch(() => {});
  }, []);

  // dolazak sa druge stranice na /#sekcija: skroluj kad se sadržaj iscrta
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ overflowX: "clip" }}>
      <Header />
      <main>
        <Hero count={count} />
        <Urgency />
        <AboutDBKL />
        <Testimonials />
        <GreenLight count={count} onCount={updateCount} />
        <Resources />
        <FAQ />
      </main>
      <ContactFooter />
    </div>
  );
}
