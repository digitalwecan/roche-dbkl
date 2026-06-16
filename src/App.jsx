import React from "react";
import { C, FONT } from "./theme/theme.js";

import Header from "./sections/Header.jsx";
import Hero from "./sections/Hero.jsx";
import Urgency from "./sections/Urgency.jsx";
import AboutDBKL from "./sections/AboutDBKL.jsx";
import Argument from "./sections/Argument.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import GreenLight from "./sections/GreenLight.jsx";
import Resources from "./sections/Resources.jsx";
import FAQ from "./sections/FAQ.jsx";
import ContactFooter from "./sections/ContactFooter.jsx";

export default function App() {
  return (
    <div style={{ fontFamily: FONT.sans, color: C.ink, background: C.cream, overflowX: "hidden" }}>
      <Header />
      <Hero />
      <Urgency />
      <AboutDBKL />
      <Argument />
      <Testimonials />
      <GreenLight />
      <Resources />
      <FAQ />
      <ContactFooter />
    </div>
  );
}
