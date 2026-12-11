import React from "react";
import { C, FONT } from "../theme/theme.js";

export default function Testimonials() {
  return (
    <section id="price" style={{ background: C.cream }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "90px 24px 32px" }}>

        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <h2 className="sec-title" style={{
            fontFamily: FONT.serif, fontWeight: 700,
            fontSize: 64, lineHeight: 1.02, letterSpacing: "-1.5px",
            color: C.brown,
          }}>
            Iza svakog broja stoji život
          </h2>
          <p style={{
            fontSize: 18, lineHeight: 1.65,
            color: C.ink, opacity: 0.75,
            marginTop: 20,
          }}>
            Priče ljudi koji su prošli kroz dijagnozu DBKL-a i njihovih lekara — o tome šta znači dobiti šansu na vreme.
          </p>
        </div>

      </div>

      {/* Video — razvučen po celoj širini sekcije */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px 90px" }}>
        <div style={{
          position: "relative",
          aspectRatio: "16/9",
          borderRadius: 24,
          overflow: "hidden",
          background: `linear-gradient(135deg, ${C.brown}, #5a4231)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 24px 64px rgba(122,90,67,.22)",
        }}>
          {/* Dugme za play */}
          <div style={{
            width: 88, height: 88,
            borderRadius: "50%",
            background: C.lime,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 40px rgba(168,211,0,.55)",
            cursor: "pointer",
            transition: "transform .2s ease, box-shadow .2s ease",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "scale(1.08)";
              e.currentTarget.style.boxShadow = "0 0 60px rgba(168,211,0,.7)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 0 40px rgba(168,211,0,.55)";
            }}
          >
            <div style={{
              width: 0, height: 0,
              borderLeft: `26px solid ${C.ink}`,
              borderTop: "15px solid transparent",
              borderBottom: "15px solid transparent",
              marginLeft: 6,
            }} />
          </div>

          <span style={{
            position: "absolute", bottom: 20, left: 24,
            color: "rgba(243,235,221,.7)",
            fontSize: 14, fontStyle: "italic",
            fontFamily: FONT.serif,
          }}>
            Integrisani video kampanje (placeholder)
          </span>
        </div>
      </div>
    </section>
  );
}
