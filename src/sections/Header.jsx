import React, { useState, useEffect } from "react";
import { Arrow } from "../components/shared.jsx";

export const NAV = [
  ["O bolesti", "/#o-bolesti"],
  ["Brojke", "/#brojke"],
  ["Put pacijenta", "/#put-pacijenta"],
  ["Priče", "/#price"],
  ["Blog", "/#resursi"],
  ["Pitanja", "/#pitanja"],
];

// solid = svetao meni od početka (stranice bez tamnog hero dela, npr. blog)
export default function Header({ solid = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // meni postaje svetao kad se izađe iz tamnog hero dela
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.82);
    const onResize = () => { if (window.innerWidth > 1080) setOpen(false); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // zaključaj skrol stranice dok je mobilni meni otvoren; Esc ga zatvara
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${solid || scrolled || open ? "is-light" : ""} ${open ? "menu-open" : ""}`}>
      <div className="nav-shell">
        <a href={solid ? "/" : "#top"} className="brand" onClick={close} aria-label="Dajmo zeleno svetlo — početna">
          <span className="lockup">
            <span className="lockup__a">Dajmo</span>
            <span className="lockup__b">zeleno svetlo</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Glavna navigacija">
          {NAV.map(([t, h]) => (
            <a key={h} href={h} className="nav-link">{t}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="/#podrzi" className="nav-cta" onClick={close}>
            Podržite <Arrow size={14} />
          </a>
          <button
            className="menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={open}
            aria-controls="mobilni-meni"
          >
            <span /><span />
          </button>
        </div>
      </div>

      <div id="mobilni-meni" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobilna navigacija">
          {NAV.map(([t, h], i) => (
            <a key={h} href={h} onClick={close} tabIndex={open ? 0 : -1} style={{ "--i": i }}>
              {t} <Arrow size={22} />
            </a>
          ))}
        </nav>
        <a href="/#podrzi" className="btn btn--primary btn--block" onClick={close} tabIndex={open ? 0 : -1}>
          Dajte zeleno svetlo <span className="btn__icon"><Arrow /></span>
        </a>
      </div>
    </header>
  );
}
