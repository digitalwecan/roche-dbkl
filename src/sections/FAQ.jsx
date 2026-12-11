import React, { useState } from "react";
import { C, FONT, layout } from "../theme/theme.js";
import { SectionHead } from "../components/shared.jsx";

export default function FAQ() {
  const qa = [
    ["Šta je DBKL i koliko je čest?", "Difuzni B-krupnoćelijski limfom je najčešći agresivni oblik limfoma. Više o samoj bolesti pročitajte u sekciji „Šta je DBKL\"."],
    ["Šta znači „pravovremeno i savremeno lečenje\"?", "Reč je o kategoriji savremenih terapijskih pristupa primenjenih na samom početku lečenja, koji povećavaju šansu za dugotrajno odsustvo bolesti."],
    ["Zašto je prva linija terapije toliko važna?", "Prvi izbor terapije najviše utiče na ishod. Adekvatan početak čuva kvalitet života i smanjuje potrebu za kompleksnijim kasnijim lečenjima."],
    ["Kako mogu da podržim kampanju?", "Najjednostavnije — u sekciji „Daj zeleno svetlo\" ostavi svoje ime i pridruži se javnoj podršci pravovremenom lečenju."],
  ];
  const [open, setOpen] = useState(0);
  return (
    <section style={{ background: C.cream }}>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: layout.sectionPad }}>
        <SectionHead eyebrow="Pitanja" title="Česta pitanja" />
        <div style={{ display: "grid", gap: 12 }}>
          {qa.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ background: "#fff", borderRadius: 14, border: `1px solid ${C.beige}`, overflow: "hidden" }}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%", textAlign: "left", background: "none", border: "none",
                    padding: "18px 22px", cursor: "pointer", display: "flex",
                    justifyContent: "space-between", alignItems: "center", gap: 16,
                    fontFamily: FONT.serif, fontSize: 18, fontWeight: 700, color: C.brown,
                  }}
                >
                  {q}
                  <span style={{ color: C.lime, fontSize: 24, transition: "transform .2s ease", transform: isOpen ? "rotate(45deg)" : "none", flexShrink: 0 }}>+</span>
                </button>
                {isOpen && (
                  <p className="reveal" style={{ padding: "0 22px 20px", fontSize: 15.5, lineHeight: 1.6, color: C.ink }}>{a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
