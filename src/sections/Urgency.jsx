import React, { useState, useEffect, useRef } from "react";
import { C, FONT } from "../theme/theme.js";
import { useReveal } from "../components/shared.jsx";

const STATS = [
  {
    target: 20,
    unit: "godina",
    desc: "bez inovacije na pozitivnoj listi. Dve decenije bez novih terapijskih opcija za pacijente s agresivnim limfomom.",
  },
  {
    target: 40,
    unit: "%",
    desc: "pacijenata ne odgovori na prvu liniju terapije ili doživi relaps — svaki drugi ili treći čovek bez prave zaštite.",
  },
  {
    target: 1,
    unit: "jedina šansa",
    desc: "Prva terapija je jedina u kojoj organizam ima snagu i resurse za pravi odgovor. Propuštena — ne vraća se.",
  },
];

function cl(v) { return Math.max(0, Math.min(1, v)); }

export default function Urgency() {
  const [gridRef, gridShown] = useReveal();
  const [msgRef, msgShown]   = useReveal();
  const [counts, setCounts]  = useState([0, 0, 0]);
  const [floating, setFloating] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    if (!gridShown || ran.current) return;
    ran.current = true;
    STATS.forEach((stat, i) => {
      setTimeout(() => {
        const dur = 1300, t0 = performance.now();
        const tick = (now) => {
          const t = cl((now - t0) / dur);
          const v = Math.round((1 - Math.pow(1 - t, 3)) * stat.target);
          setCounts(c => { const n = [...c]; n[i] = v; return n; });
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, i * 180);
    });
  }, [gridShown]);

  useEffect(() => {
    if (!msgShown) return;
    const t = setTimeout(() => setFloating(true), 1000);
    return () => clearTimeout(t);
  }, [msgShown]);

  return (
    <section style={{ background: C.brown, minHeight: "72vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "110px 24px 120px" }}>

        {/* Grid — 3 statistike */}
        <div
          ref={gridRef}
          className="stat-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "0 2px",
          }}
        >
          {STATS.map((stat, i) => (
            <div
              key={i}
              style={{
                paddingLeft:  i > 0 ? 44 : 0,
                paddingRight: i < 2 ? 44 : 0,
                borderRight:  i < 2 ? "1px solid rgba(243,235,221,.1)" : "none",
              }}
            >
              <div style={{
                fontFamily: FONT.serif, fontWeight: 700,
                fontSize: "clamp(140px, 14vw, 220px)",
                color: C.lime, lineHeight: 0.88, letterSpacing: "-4px",
              }}>
                {counts[i]}
              </div>

              <div style={{
                fontFamily: FONT.serif, fontWeight: 700,
                fontSize: "clamp(22px, 2vw, 32px)",
                color: C.lime, marginTop: 14,
                letterSpacing: "-0.5px",
              }}>
                {stat.unit}
              </div>

              <p style={{
                fontFamily: FONT.serif, fontSize: 17.5,
                lineHeight: 1.68, color: "rgba(243,235,221,.7)",
                marginTop: 22,
              }}>
                {stat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Poruka ispod */}
        <div
          ref={msgRef}
          className={floating ? "bob" : ""}
        >
          <div style={{
            maxWidth: 760, margin: "0 auto",
            paddingTop: 130,
            textAlign: "center",
            opacity: msgShown ? 1 : 0,
            transform: msgShown ? "translateY(0)" : "translateY(36px)",
            transition: "opacity .9s ease, transform .9s ease",
          }}>
            <p style={{
              fontFamily: FONT.serif, fontStyle: "italic",
              fontSize: 38, lineHeight: 1.4,
              color: "rgba(243,235,221,.82)",
            }}>
              Dok vreme prolazi, bolest ne čeka. Svaki relaps je teži za lečenje,
              razorniji po organizam i skuplji za sistem.
            </p>
            <p style={{
              fontFamily: FONT.serif, fontStyle: "italic",
              fontWeight: 700, fontSize: 38,
              lineHeight: 1.4, color: C.lime,
              marginTop: 16,
            }}>
              Zato prvi trenutak odlučuje.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
