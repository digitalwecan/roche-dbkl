import React from "react";
import { C } from "../theme/theme.js";
import { Reveal, Eyebrow, Arrow, Ribbon } from "../components/shared.jsx";

const CARDS = [
  {
    tag: "Mediji",
    img: `linear-gradient(135deg, ${C.brown} 0%, #5a4231 100%)`,
    ribbon: C.cream,
    title: "Naslov TV gostovanja iz PR kampanje",
    desc: "Isečak gostovanja i priloga realizovanih u okviru kampanje.",
    href: "#",
  },
  {
    tag: "Udruženje",
    img: "linear-gradient(135deg, #B9DE2A 0%, #7FA300 100%)",
    ribbon: "#fff",
    title: "Udruženje LIPA",
    desc: "Podrška, informacije i zajednica za pacijente i porodice.",
    href: "#",
  },
  {
    tag: "Smernice",
    img: "linear-gradient(135deg, #d6c6ad 0%, #b09878 100%)",
    ribbon: C.brown,
    title: "Srpska limfomska grupa",
    desc: "Zvanični protokoli i smernice za lečenje (slg.rs).",
    href: "#",
  },
  {
    tag: "Mediji",
    img: "linear-gradient(135deg, #16170F 0%, #2d301c 100%)",
    ribbon: C.lime,
    title: "Novinski članak o kampanji",
    desc: "Medijska pokrivenost kampanje i odaziv javnosti na inicijativu za pravovremeno lečenje.",
    href: "#",
  },
  {
    tag: "Vodič",
    img: "linear-gradient(135deg, #e7ddcd 0%, #cdbb9f 100%)",
    ribbon: C.brown,
    title: "Vodič za pacijente i porodice",
    desc: "Praktične informacije o procesu dijagnoze, lečenja i podrške za pacijente sa DBKL-om.",
    href: "#",
  },
];

export default function Resources() {
  return (
    <section id="resursi" className="section resources">
      <div className="container">
        <Reveal className="sec-head">
          <Eyebrow>Resursi</Eyebrow>
          <h2 className="h-section">Proverene informacije i izvori</h2>
          <p className="lead">Medijski prilozi i provereni izvori o DBKL-u i savremenom lečenju.</p>
        </Reveal>

        <div className="res-grid">
          {CARDS.map((card, i) => (
            <Reveal key={i} className="res-item" delay={(i % 3) * 100}>
              <a href={card.href} className="res-card">
                <div className="res-card__media" style={{ background: card.img }}>
                  <span className="res-card__media-ribbon" aria-hidden="true">
                    <Ribbon size={220} color={card.ribbon} />
                  </span>
                  <span className="res-card__tag">{card.tag}</span>
                  <span className="res-card__go" aria-hidden="true"><Arrow /></span>
                </div>
                <div className="res-card__body">
                  <h3 className="res-card__title">{card.title}</h3>
                  <p className="res-card__desc">{card.desc}</p>
                  <span className="res-card__link">Otvori <Arrow size={14} /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
