import React from "react";
import { Arrow } from "../components/shared.jsx";
import { NAV } from "./Header.jsx";

const INSTAGRAM = "https://www.instagram.com/dajmozelenosvetlo.rs";

export default function ContactFooter() {
  return (
    <footer className="site-footer grain">
      <div className="container">
        <div className="foot-top">
          <div className="foot-word">
            Dajmo
            <em>zeleno svetlo</em>
          </div>
          <a href="/#podrzi" className="btn btn--primary">
            Dajte zeleno svetlo <span className="btn__icon"><Arrow /></span>
          </a>
        </div>

        <div className="foot-grid">
          <div>
            <span className="foot-label">O kampanji</span>
            <div className="foot-about">
              <p className="foot-text">
                „Dajmo zeleno svetlo“ je inicijativa za pravovremeno i savremeno lečenje
                agresivnih limfoma, pre svega difuznog B‑krupnoćelijskog limfoma (DBKL),
                najčešćeg oblika agresivnog limfoma.
              </p>
              <p className="foot-text">
                Cilj kampanje je da podigne svest o tome da je kod agresivnih limfoma vreme
                presudno. Kada se bolest otkrije na vreme i leči savremenom terapijom od prve
                linije, DBKL je potencijalno izlečiv.
              </p>
              <p className="foot-text">
                Kroz priče pacijenata, njihovih porodica i lekara želimo da pokažemo šta se
                krije iza dijagnoze i zašto svaki pacijent zaslužuje pravu šansu od samog početka.
              </p>
              <p className="foot-text">
                Kampanju sprovodi Institut za primenu inovacionih praksi (IPIP), uz podršku
                kompanije Roche Srbija.
              </p>
            </div>
          </div>
          <div>
            <span className="foot-label">Navigacija</span>
            <nav className="foot-nav" aria-label="Navigacija u podnožju">
              {NAV.map(([t, h]) => <a key={h} href={h}>{t}</a>)}
            </nav>
          </div>
          <div>
            <span className="foot-label">Pratite nas</span>
            <a
              className="foot-social"
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
          </div>
        </div>

        <div className="hairline" />
        <div className="foot-bottom">
          <p className="foot-disclaimer">
            Ova stranica ima informativni karakter i ne predstavlja medicinski savet.
            Za sva pitanja o dijagnozi i lečenju obratite se svom lekaru.
          </p>
          <p className="foot-copy">© {new Date().getFullYear()} Dajmo zeleno svetlo. Sva prava zadržana.</p>
        </div>
      </div>
    </footer>
  );
}
