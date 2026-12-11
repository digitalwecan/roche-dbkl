import React from "react";
import { Arrow } from "../components/shared.jsx";
import { NAV } from "./Header.jsx";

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
            Daj zeleno svetlo <span className="btn__icon"><Arrow /></span>
          </a>
        </div>

        <div className="foot-grid">
          <div>
            <span className="foot-label">O kampanji</span>
            <p className="foot-text">
              Kampanju sprovodi Institut za primenu inovacionih praksi (IPIP), uz podršku
              kompanije Roche Srbija.
            </p>
          </div>
          <div>
            <span className="foot-label">Kontakt</span>
            <div className="foot-contact">
              <div>Za medije: <span>press@ — placeholder</span></div>
              <div>Opšti kontakt: <span>email — placeholder</span></div>
            </div>
          </div>
          <div>
            <span className="foot-label">Navigacija</span>
            <nav className="foot-nav" aria-label="Navigacija u podnožju">
              {NAV.map(([t, h]) => <a key={h} href={h}>{t}</a>)}
            </nav>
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
