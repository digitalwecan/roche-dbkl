import React from "react";
import { C, FONT, layout } from "../theme/theme.js";
import { SectionHead } from "../components/shared.jsx";

export default function Argument() {
  const rows = [
    ["Klinički ishod", "Rizik od ranog povratka bolesti (relaps).", "Veća šansa za dugotrajnom remisijom."],
    ["Trošak za sistem", "Visok i nepredvidiv — višestruke linije lečenja i hospitalizacija.", "Investicija: lečenje na početku smanjuje šansu za skupu naknadnu terapiju."],
    ["Život pacijenta", "Život pod stalnom pretnjom relapsa — svakim povratkom otporniji, teži i razorniji.", "Najveća šansa za život u dugotrajnoj remisiji, bez razornih povrataka i iscrpljujućih terapija."],
  ];
  return (
    <section id="argument" style={{ background: "#fff" }}>
      <div style={{ maxWidth: layout.maxWidth, margin: "0 auto", padding: layout.sectionPad }}>
        <SectionHead
          eyebrow="Za donosioce odluka"
          title="Ista bolest, dva puta — i dva troška"
          sub="Za donosioce odluka izbor nije samo medicinski — on je i ekonomski. Evo šta razlikuje dva pristupa:"
        />
        <div className="cmp">
          <div className="cmp-row cmp-headrow">
            <div className="cmp-cell cmp-param" />
            <div className="cmp-cell cmp-std-head">Standardno lečenje</div>
            <div className="cmp-cell cmp-mod-head">Pravovremeno i savremeno lečenje</div>
          </div>
          {rows.map(([p, std, mod], i) => (
            <div className="cmp-row" key={i}>
              <div className="cmp-cell cmp-param">{p}</div>
              <div className="cmp-cell cmp-std"><span className="cmp-label">Standardno:</span>{std}</div>
              <div className="cmp-cell cmp-mod"><span className="cmp-label">Savremeno:</span>{mod}</div>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: FONT.serif, fontStyle: "italic", fontSize: 19, color: C.brown, marginTop: 30, maxWidth: 780, lineHeight: 1.5 }}>
          Pravovremeno i savremeno lečenje na početku je investicija koja dugoročno
          rasterećuje budžet — jer sprečava skupa, ponovljena lečenja relapsa.
        </p>
        <a href="#podrzi" className="btn-primary" style={{
          background: C.lime, color: C.ink, fontWeight: 700, fontSize: 16,
          padding: "15px 28px", borderRadius: 999, display: "inline-block", marginTop: 24,
          boxShadow: "0 6px 20px rgba(168,211,0,.3)",
        }}>
          Daj zeleno svetlo →
        </a>
      </div>
    </section>
  );
}
