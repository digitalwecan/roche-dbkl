import React from "react";
import { C, FONT, layout } from "../theme/theme.js";
import { SectionHead } from "../components/shared.jsx";

export default function Testimonials() {
  const quotes = [
    ["[Placeholder — autentičan citat pacijenta o povratku svakodnevici.]", "Inicijali, udruženje LIPA"],
    ["[Placeholder — citat lekara o značaju prvog trenutka lečenja.]", "Dr [ime], [ustanova]"],
  ];
  return (
    <section id="price" style={{ background: C.cream }}>
      <div style={{ maxWidth: layout.maxWidth, margin: "0 auto", padding: layout.sectionPad }}>
        <SectionHead
          eyebrow="Priče"
          title="Iza svakog broja stoji život"
          sub="Priče ljudi koji su prošli kroz dijagnozu DBKL-a i njihovih lekara — o tome šta znači dobiti šansu na vreme."
        />
        <div className="tst-grid" style={{ display: "grid", gridTemplateColumns: "1.3fr .7fr", gap: 36, alignItems: "start" }}>
          {/* video placeholder — zameni pravim videom kampanje */}
          <div style={{
            position: "relative", aspectRatio: "16/9", borderRadius: 20, overflow: "hidden",
            background: `linear-gradient(135deg, ${C.brown}, #5a4231)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 20px 50px rgba(122,90,67,.2)",
          }}>
            <div style={{
              width: 76, height: 76, borderRadius: "50%", background: C.lime,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 30px rgba(168,211,0,.6)",
            }}>
              <div style={{
                width: 0, height: 0, borderLeft: `22px solid ${C.ink}`,
                borderTop: "13px solid transparent", borderBottom: "13px solid transparent", marginLeft: 6,
              }} />
            </div>
            <span style={{ position: "absolute", bottom: 16, left: 18, color: "rgba(243,235,221,.8)", fontSize: 14, fontStyle: "italic", fontFamily: FONT.serif }}>
              Integrisani video kampanje (placeholder)
            </span>
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            {quotes.map(([q, a], i) => (
              <blockquote key={i} style={{
                background: "#fff", borderLeft: `4px solid ${C.lime}`, borderRadius: "0 14px 14px 0",
                padding: "18px 20px", boxShadow: "0 10px 30px rgba(122,90,67,.08)",
              }}>
                <p style={{ fontFamily: FONT.serif, fontStyle: "italic", fontSize: 16.5, color: C.ink, lineHeight: 1.5 }}>{q}</p>
                <footer style={{ fontSize: 13.5, color: C.brown, marginTop: 10, fontWeight: 600 }}>— {a}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
