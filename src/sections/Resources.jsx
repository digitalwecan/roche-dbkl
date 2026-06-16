import React from "react";
import { C, FONT, layout } from "../theme/theme.js";
import { SectionHead } from "../components/shared.jsx";

export default function Resources() {
  const cards = [
    ["Medijski prilog", "Naslov TV gostovanja iz PR kampanje", "Isečak gostovanja i priloga realizovanih u okviru kampanje."],
    ["Za pacijente", "Udruženje LIPA", "Podrška, informacije i zajednica za pacijente i porodice."],
    ["Stručni izvor", "Srpska limfomska grupa", "Zvanični protokoli i smernice za lečenje (slg.rs)."],
    ["Stručni izvor", "medinfo.rs", "Pristupačni stručni članci o limfomu i lečenju."],
  ];
  const tag = { fontSize: 11.5, fontWeight: 700, letterSpacing: ".6px", textTransform: "uppercase", color: C.limeDeep };
  return (
    <section id="resursi" style={{ background: "#fff" }}>
      <div style={{ maxWidth: layout.maxWidth, margin: "0 auto", padding: layout.sectionPad }}>
        <SectionHead
          eyebrow="Saznaj više"
          title="Proverene informacije i izvori"
          sub="Medijski prilozi i provereni izvori o DBKL-u i savremenom lečenju."
        />
        <div className="res-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
          {cards.map(([t, title, desc], i) => (
            <a key={i} href="#" className="res-card" style={{
              display: "block", background: C.cream, borderRadius: 16, padding: "22px 24px",
              border: `1px solid ${C.beige}`, transition: "transform .18s ease, box-shadow .18s ease",
            }}>
              <span style={tag}>{t}</span>
              <div style={{ fontFamily: FONT.serif, fontSize: 20, fontWeight: 700, color: C.brown, marginTop: 8 }}>{title}</div>
              <p style={{ fontSize: 14.5, lineHeight: 1.55, color: C.ink, marginTop: 8 }}>{desc}</p>
              <span style={{ fontSize: 14, color: C.limeDeep, fontWeight: 600, marginTop: 12, display: "inline-block" }}>Otvori →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
