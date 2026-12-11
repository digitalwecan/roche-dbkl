import React, { useState, useEffect, useRef } from "react";
import { useReveal, Reveal } from "../components/shared.jsx";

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
  const [listRef, listShown] = useReveal(0.2);
  const [counts, setCounts] = useState([0, 0, 0]);
  const ran = useRef(false);

  // brojanje do ciljne vrednosti kad brojke uđu u ekran
  useEffect(() => {
    if (!listShown || ran.current) return;
    ran.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCounts(STATS.map((s) => s.target));
      return;
    }
    STATS.forEach((stat, i) => {
      setTimeout(() => {
        const dur = 1500, t0 = performance.now();
        const tick = (now) => {
          const t = clamp01((now - t0) / dur);
          const v = Math.round((1 - Math.pow(1 - t, 3)) * stat.target);
          setCounts((c) => { const n = [...c]; n[i] = v; return n; });
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, i * 220);
    });
  }, [listShown]);

  return (
    <section id="brojke" className="section urgency grain">
      <div className="container">
        <div ref={listRef} className="figures">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className={`figure rv ${listShown ? "is-in" : ""}`}
              style={{ "--d": `${i * 160}ms` }}
            >
              <div className="figure__value">
                <span className="figure__num">{counts[i]}</span>
                <span className="figure__unit">{stat.unit}</span>
              </div>
              <p className="figure__desc">{stat.desc}</p>
            </div>
          ))}
        </div>

        <Reveal className="statement">
          <p>
            Dok vreme prolazi, bolest ne čeka. Svaki povratak bolesti je teži za lečenje
            i skuplji za sistem.
          </p>
          <p className="statement__em">Zato prvi trenutak odlučuje.</p>
        </Reveal>
      </div>
    </section>
  );
}
