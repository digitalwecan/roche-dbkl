import React, { useRef, useEffect } from "react";
import { C, FONT } from "../theme/theme.js";

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onScroll = () => {
      const scrolled = window.scrollY;
      el.style.backgroundPositionY = `calc(50% + ${scrolled * 0.32}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        backgroundImage: `url(${import.meta.env.BASE_URL}hero-bg.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center 50%",
        backgroundColor: C.night,
      }}
    >
      {/* overlay — jači dole gde je tekst, prozirniji gore */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(to top, rgba(22,23,15,.88) 0%, rgba(22,23,15,.52) 45%, rgba(22,23,15,.15) 100%)",
      }} />

      {/* sadržaj — poravnat ka dnu */}
      <div
        className="reveal"
        style={{
          position: "relative", zIndex: 1,
          maxWidth: 1100, margin: "0 auto",
          padding: "0 24px 88px",
          width: "100%",
        }}
      >
        <h1
          className="hero-h1"
          style={{
            fontFamily: FONT.serif, fontWeight: 700,
            lineHeight: 0.93, letterSpacing: "-3px",
            margin: 0,
          }}
        >
          <span style={{ display: "block", color: "#fff" }}>Dajmo</span>
          <span className="hero-stroke" style={{ fontStyle: "italic" }}>zeleno svetlo</span>
        </h1>

        {/* tagline — veći od paragrafa, manji od naslova */}
        <p style={{
          fontFamily: FONT.serif, fontStyle: "italic",
          fontSize: 32, lineHeight: 1.2,
          color: "rgba(255,255,255,.76)",
          margin: "22px 0 0",
        }}>
          Šansa da život ide dalje.
        </p>

        {/* opis */}
        <p style={{
          fontSize: 17, lineHeight: 1.72,
          color: "rgba(255,255,255,.55)",
          margin: "14px 0 0", maxWidth: 510,
        }}>
          Posle dve decenije zastoja, pravovremeno i savremeno lečenje agresivnog
          limfoma (DBKL) može da otvori put ka dugotrajnom odsustvu bolesti.
        </p>

        {/* CTA dugmad */}
        <div style={{
          display: "flex", gap: 14, marginTop: 38,
          flexWrap: "wrap", alignItems: "center",
        }}>
          <a
            href="#podrzi"
            className="btn-primary"
            style={{
              background: C.lime, color: C.ink, fontWeight: 700,
              fontSize: 16, padding: "15px 32px", borderRadius: 999,
              display: "inline-block",
              boxShadow: "0 6px 24px rgba(168,211,0,.45)",
            }}
          >
            Daj zeleno svetlo →
          </a>
          <a href="#o-bolesti" className="btn-outline-white">
            Saznaj zašto je ovo važno
          </a>
        </div>
      </div>

      {/* scroll hint */}
      <div
        className="bob"
        style={{
          position: "absolute", bottom: 26, left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(255,255,255,.35)", fontSize: 13,
          textAlign: "center", letterSpacing: ".6px",
          pointerEvents: "none", userSelect: "none", zIndex: 2,
        }}
      >
        listaj ↓
      </div>
    </section>
  );
}
