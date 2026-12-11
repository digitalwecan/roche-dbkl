import React, { useState, useEffect, useRef } from "react";
import { useReveal, Reveal, Eyebrow } from "../components/shared.jsx";

const STATS = [
  {
    target: 20,
    unit: "godina",
    desc: "bez inovativne terapije na pozitivnoj listi lekova. Dve decenije bez novih terapijskih opcija za pacijente s agresivnim limfomom.",
  },
  {
    target: 40,
    unit: "%",
    desc: "pacijenata ne odgovori na prvu liniju terapije ili doživi povratak bolesti — svaki drugi ili treći čovek bez prave zaštite.",
  },
  {
    target: 1,
    unit: "jedina šansa",
    desc: "Prva terapija je jedina u kojoj organizam ima snagu i resurse za pravi odgovor.",
  },
];

const clamp01 = (v) => Math.max(0, Math.min(1, v));

export default function Urgency() {
  const [gridRef, gridShown] = useReveal(0.25);
  const [counts, setCounts] = useState([0, 0, 0]);
  const ran = useRef(false);

  // brojanje do ciljne vrednosti kad grid uđe u ekran
  useEffect(() => {
    if (!gridShown || ran.current) return;
    ran.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCounts(STATS.map((s) => s.target));
      return;
    }
    STATS.forEach((stat, i) => {
      setTimeout(() => {
        const dur = 1400, t0 = performance.now();
        const tick = (now) => {
          const t = clamp01((now - t0) / dur);
          const v = Math.round((1 - Math.pow(1 - t, 3)) * stat.target);
          setCounts((c) => { const n = [...c]; n[i] = v; return n; });
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, i * 160);
    });
  }, [gridShown]);

  return (
    <section id="brojke" className="section urgency grain">
      <div className="container">
        <Reveal className="sec-head" style={{ marginBottom: "clamp(32px, 4vw, 48px)" }}>
          <Eyebrow dark>U brojkama</Eyebrow>
        </Reveal>

        <div ref={gridRef} className="stat-grid">
          {STATS.map((stat, i) => (
            <div key={i} className={`rv ${gridShown ? "is-in" : ""}`} style={{ "--d": `${i * 120}ms` }}>
              <div className="stat-card">
                <span className="stat-card__index">0{i + 1}</span>
                <div className="stat-card__num">{counts[i]}</div>
                <div className="stat-card__unit">{stat.unit}</div>
                <p className="stat-card__desc">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <Reveal className="statement">
          <div className="statement__mark" />
          <p>
            Dok vreme prolazi, bolest ne čeka. Svaki povratak bolesti je teži za lečenje
            i skuplji za sistem.
          </p>
          <p>Zato prvi trenutak odlučuje.</p>
        </Reveal>
      </div>
    </section>
  );
}
