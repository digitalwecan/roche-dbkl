import React, { useState, useEffect } from "react";
import { C, FONT } from "../theme/theme.js";
import { Ribbon } from "../components/shared.jsx";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Zatvori meni pri resize na desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 820) setOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const items = [
    ["O bolesti", "#o-bolesti"],
    ["Argument", "#argument"],
    ["Priče", "#price"],
    ["Podrži", "#podrzi"],
    ["Resursi", "#resursi"],
  ];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "rgba(243,235,221,.92)", backdropFilter: "blur(10px)",
      borderBottom: `1px solid ${C.beige}`,
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "14px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Ribbon size={22} color={C.limeDeep} />
          <span style={{ fontFamily: FONT.serif, fontWeight: 700, fontSize: 19, color: C.brown, letterSpacing: ".2px" }}>
            Dajmo zeleno svetlo
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="nav-menu" style={{ display: "flex", gap: 26 }}>
          {items.map(([t, h]) => (
            <a key={t} className="navlink" href={h} style={{ fontSize: 14.5, color: C.ink, fontWeight: 500 }}>{t}</a>
          ))}
        </nav>

        {/* Hamburger dugme (samo mobilno) */}
        <button
          className="hamburger"
          onClick={() => setOpen(o => !o)}
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          style={{
            display: "none", flexDirection: "column", justifyContent: "center",
            gap: 5, width: 36, height: 36, background: "none",
            border: "none", cursor: "pointer", padding: 4,
          }}
        >
          <span className={`ham-line ${open ? "ham-top-open" : ""}`} />
          <span className={`ham-line ${open ? "ham-mid-open" : ""}`} />
          <span className={`ham-line ${open ? "ham-bot-open" : ""}`} />
        </button>
      </div>

      {/* Mobilni dropdown meni */}
      <div className={`mobile-nav ${open ? "mobile-nav-open" : ""}`}>
        {items.map(([t, h]) => (
          <a
            key={t}
            href={h}
            className="mobile-navlink"
            onClick={() => setOpen(false)}
            style={{ fontFamily: FONT.sans, fontSize: 17, color: C.ink, fontWeight: 500 }}
          >
            {t}
          </a>
        ))}
      </div>
    </header>
  );
}
