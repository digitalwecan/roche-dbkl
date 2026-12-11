import React from "react";
import { C, FONT } from "../theme/theme.js";

export default function ContactFooter() {
  return (
    <footer style={{ background: C.night, color: C.cream }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "70px 24px 30px" }}>
        <div className="foot-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 40, alignItems: "start" }}>
          <div>
            <h2 style={{ fontFamily: FONT.serif, fontSize: 34, fontWeight: 700, color: C.cream }}>Kontakt</h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "rgba(243,235,221,.82)", marginTop: 14, maxWidth: 460 }}>
              Kampanju sprovodi Institut za primenu inovacionih praksi (IPIP), uz podršku
              kompanije Roche Srbija.
            </p>
            <p style={{ fontSize: 15, color: C.beige, marginTop: 16 }}>
              Za medije: <span style={{ color: C.lime }}>press@ — placeholder</span><br />
              Opšti kontakt: <span style={{ color: C.lime }}>email — placeholder</span>
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: C.beige }}>Navigacija</span>
            {[["O bolesti", "#o-bolesti"], ["Argument", "#argument"], ["Priče", "#price"], ["Podrži", "#podrzi"], ["Resursi", "#resursi"]].map(([t, h]) => (
              <a key={t} className="navlink" href={h} style={{ fontSize: 15, color: "rgba(243,235,221,.85)" }}>{t}</a>
            ))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(217,199,174,.2)", marginTop: 40, paddingTop: 22 }}>
          <p style={{ fontSize: 13, color: "rgba(243,235,221,.6)", fontStyle: "italic", lineHeight: 1.5, maxWidth: 720 }}>
            Ova stranica ima informativni karakter i ne predstavlja medicinski savet.
            Za sva pitanja o dijagnozi i lečenju obratite se svom lekaru.
          </p>
          <p style={{ fontSize: 13, color: "rgba(243,235,221,.5)", marginTop: 10 }}>
            © {new Date().getFullYear()} Dajmo zeleno svetlo. Sva prava zadržana.
          </p>
        </div>
      </div>
    </footer>
  );
}
