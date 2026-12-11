import React, { useState } from "react";
import { Reveal, Eyebrow } from "../components/shared.jsx";

const QA = [
  ["Šta je DBKL i koliko je čest?", "Difuzni B-krupnoćelijski limfom je najčešći agresivni oblik limfoma. Više o samoj bolesti pročitajte u sekciji „Šta je DBKL\"."],
  ["Šta znači „pravovremeno i savremeno lečenje\"?", "Reč je o kategoriji savremenih terapijskih pristupa primenjenih na samom početku lečenja, koji povećavaju šansu za dugotrajno odsustvo bolesti."],
  ["Zašto je prva linija terapije toliko važna?", "Prvi izbor terapije najviše utiče na ishod. Adekvatan početak čuva kvalitet života i smanjuje potrebu za kompleksnijim kasnijim lečenjima."],
  ["Kako mogu da podržim kampanju?", "Najjednostavnije — u sekciji „Daj zeleno svetlo\" ostavi svoje ime i pridruži se javnoj podršci pravovremenom lečenju."],
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="pitanja" className="section faq">
      <div className="container faq-grid">
        <Reveal className="faq-head">
          <Eyebrow>Pitanja</Eyebrow>
          <h2 className="h-section">Česta pitanja</h2>
        </Reveal>

        <Reveal className="faq-list" delay={120}>
          {QA.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <button
                  className="faq-q"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  id={`faq-q-${i}`}
                >
                  {q}
                  <span className="faq-icon" aria-hidden="true" />
                </button>
                <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div><p>{a}</p></div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
