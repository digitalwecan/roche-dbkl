import React from "react";
import { C, FONT } from "../theme/theme.js";

const CARDS = [
  {
    img: `linear-gradient(135deg, ${C.brown} 0%, #5a4231 100%)`,
    title: "Naslov TV gostovanja iz PR kampanje",
    desc: "Isečak gostovanja i priloga realizovanih u okviru kampanje.",
    href: "#",
  },
  {
    img: `linear-gradient(135deg, #A8D300 0%, #7FA300 100%)`,
    title: "Udruženje LIPA",
    desc: "Podrška, informacije i zajednica za pacijente i porodice.",
    href: "#",
  },
  {
    img: `linear-gradient(135deg, #c9b89e 0%, #b09878 100%)`,
    title: "Srpska limfomska grupa",
    desc: "Zvanični protokoli i smernice za lečenje (slg.rs).",
    href: "#",
  },
  {
    img: `linear-gradient(135deg, #ddd0be 0%, #c8b89e 100%)`,
    title: "medinfo.rs",
    desc: "Pristupačni stručni članci o limfomu i lečenju.",
    href: "#",
  },
  {
    img: `linear-gradient(135deg, #16170F 0%, #2a2d1a 100%)`,
    title: "Novinski članak o kampanji",
    desc: "Medijska pokrivenost kampanje i odaziv javnosti na inicijativu za pravovremeno lečenje.",
    href: "#",
  },
  {
    img: `linear-gradient(135deg, #7FA300 0%, #A8D300 100%)`,
    title: "Vodič za pacijente i porodice",
    desc: "Praktične informacije o procesu dijagnoze, lečenja i podrške za pacijente sa DBKL-om.",
    href: "#",
  },
];

export default function Resources() {
  return (
    <section id="resursi" style={{ background: "#fff" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "90px 24px" }}>

        {/* Naslov — centriran */}
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 56px" }}>
          <h2 style={{
            fontFamily: FONT.serif, fontWeight: 700,
            fontSize: 48, lineHeight: 1.05, letterSpacing: "-.5px",
            color: C.brown, margin: "0 0 0",
          }}>
            Proverene informacije i izvori
          </h2>
          <p style={{
            fontSize: 17, lineHeight: 1.65,
            color: C.ink, opacity: 0.72,
            marginTop: 16,
          }}>
            Medijski prilozi i provereni izvori o DBKL-u i savremenom lečenju.
          </p>
        </div>

        {/* Grid kartica */}
        <div className="res-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {CARDS.map((card, i) => (
            <div key={i} className="res-card" style={{
              background: C.cream,
              borderRadius: 20,
              border: `1px solid ${C.beige}`,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform .18s ease, box-shadow .18s ease",
            }}>
              {/* Slika */}
              <div style={{
                aspectRatio: "16/9",
                background: card.img,
                flexShrink: 0,
              }} />

              {/* Sadržaj */}
              <div style={{
                padding: "24px 26px 28px",
                display: "flex",
                flexDirection: "column",
                flex: 1,
              }}>
                <h3 style={{
                  fontFamily: FONT.serif,
                  fontSize: 20, fontWeight: 700,
                  color: C.brown, lineHeight: 1.3,
                  margin: 0,
                }}>
                  {card.title}
                </h3>
                <p style={{
                  fontSize: 15, lineHeight: 1.6,
                  color: C.ink, opacity: 0.78,
                  marginTop: 10, flex: 1,
                }}>
                  {card.desc}
                </p>
                <a href={card.href} style={{
                  display: "inline-block",
                  alignSelf: "flex-start",
                  marginTop: 20,
                  padding: "11px 22px",
                  borderRadius: 999,
                  background: "transparent",
                  border: `1.5px solid ${C.brown}`,
                  color: C.brown,
                  fontSize: 14, fontWeight: 700,
                  transition: "background .18s ease, color .18s ease",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = C.brown;
                    e.currentTarget.style.color = C.cream;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = C.brown;
                  }}
                >
                  Otvori →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
