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
  // Brojač zelenih svetala — deli se između Hero kartice i sekcije „Daj zeleno svetlo".
  // PLACEHOLDER: lokalni broj; pravi deljeni brojač traži backend (sledeća faza).
  const [count, setCount] = useState(4218);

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
        <GreenLight count={count} onLight={() => setCount((c) => c + 1)} />
        <Resources />
        <FAQ />
      </main>
      <ContactFooter />
    </div>
  );
}
