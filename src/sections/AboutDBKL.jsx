import React, { useRef, useState, useEffect } from "react";
import { C, FONT } from "../theme/theme.js";
import { useReveal } from "../components/shared.jsx";

/* ── Kartice — trougao sa više prostora u centru za CTA ── */
const CARDS = [
  {
    title: "Šta je DBKL?",
    text: "Difuzni B-krupnoćelijski limfom je najčešći agresivni oblik limfoma — raka limfnog sistema. Razvija se brzo, ali je potencijalno izlečiv kada se reaguje na vreme.",
    pos: { top: 0, left: 400, rotate: -1.5 },
    bg: "#E2F2A8",
    dots: [{ top: 185, left: 696, delay: 0 }],
  },
  {
    title: "Zašto je agresivan?",
    text: "„Agresivan\" znači da bolest brzo napreduje. Upravo zato ne ostavlja prostor za čekanje — odlaganje smanjuje šansu za trajan oporavak.",
    pos: { top: 430, left: 10, rotate: 1.8 },
    bg: "#F4DEC4",
    dots: [
      { top: 454, left: 307, delay: 0 },
      { top: 482, left: 307, delay: 0.8 },
    ],
  },
  {
    title: "Zašto je prvi trenutak presudan?",
    text: "Prva linija terapije je momenat sa najvećom šansom. Adekvatan početak čuva kvalitet života i smanjuje potrebu za kompleksnijim, kasnijim lečenjem.",
    pos: { top: 430, left: 790, rotate: -1.2 },
    bg: "#E6E0D6",
    dots: [
      { top: 454, left: 782, delay: 0 },
      { top: 482, left: 782, delay: 0.6 },
      { top: 510, left: 782, delay: 1.2 },
    ],
  },
];

function InfoCard({ title, text, pos, bg }) {
  const ref = useRef(null);
  const [dx, setDx] = useState(0);
  const [dy, setDy] = useState(0);

  return (
    <div
      ref={ref}
      className="dbkl-card"
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        setDx(-(e.clientX - r.left - r.width / 2) * 0.06);
        setDy(-(e.clientY - r.top  - r.height / 2) * 0.06);
      }}
      onMouseLeave={() => { setDx(0); setDy(0); }}
      style={{
        position: "absolute",
        top: pos.top, left: pos.left, width: 300,
        transform: `translate(${dx}px, ${dy}px) rotate(${pos.rotate}deg)`,
        transition: "transform 0.42s cubic-bezier(.2,.7,.2,1)",
        background: bg,
        borderRadius: 20,
        padding: "28px 30px",
        boxShadow: "0 10px 44px rgba(122,90,67,.14)",
        cursor: "default", zIndex: 2,
      }}
    >
      <h3 style={{ fontFamily: FONT.serif, fontSize: 22, fontWeight: 700, color: C.brown, lineHeight: 1.25 }}>
        {title}
      </h3>
      <p style={{ fontSize: 15.5, lineHeight: 1.65, color: C.ink, marginTop: 12, opacity: 0.82 }}>
        {text}
      </p>
    </div>
  );
}

/* ── Put pacijenta — SVG animacija ── */
function PatientPath({ shown }) {
  const mainRef  = useRef(null);
  const upRef    = useRef(null);
  const downRef  = useRef(null);
  const animated = useRef(false);

  /* refs za postepeno pojavljivanje checkpoint-ova */
  const diagRef  = useRef(null);
  const line1Ref = useRef(null);
  const forkRef  = useRef(null);
  const remRef   = useRef(null);
  const relRef   = useRef(null);

  useEffect(() => {
    if (!shown || animated.current) return;
    animated.current = true;

    /* animira crtanje putanje */
    const draw = (ref, delay, dur) => {
      const el = ref.current;
      if (!el) return;
      const len = el.getTotalLength();
      el.style.strokeDasharray  = String(len);
      el.style.strokeDashoffset = String(len);
      setTimeout(() => {
        el.style.transition      = `stroke-dashoffset ${dur}ms cubic-bezier(.4,0,.2,1)`;
        el.style.strokeDashoffset = "0";
      }, delay);
    };

    /* pojavljuje grupu (node + label) */
    const reveal = (ref, delay) => {
      setTimeout(() => {
        if (ref.current) ref.current.style.opacity = "1";
      }, delay);
    };

    /* Glavna linija: M 170,135 → L 820,135, dužina ≈ 650px, dur 1300ms, start delay 200ms */
    draw(mainRef, 200, 1300);
    draw(upRef,   1400, 900);   /* Remisija */
    draw(downRef, 1400, 600);   /* Relaps */

    /* Checkpoint-ovi prate kako linija stiže do tih x pozicija */
    const mainDur = 1300, mainStart = 200, mainLen = 650;
    const pct = (x) => (x - 170) / mainLen;

    reveal(diagRef,  mainStart + pct(170) * mainDur);         /* x=170 — odmah */
    reveal(line1Ref, mainStart + pct(460) * mainDur);         /* x=460 ≈ 780ms */
    reveal(forkRef,  mainStart + mainDur);                    /* x=820 ≈ 1500ms */
    reveal(relRef,   1400 + 600);                             /* kraj Relaps ≈ 2000ms */
    reveal(remRef,   1400 + 900);                             /* kraj Remisija ≈ 2300ms */
  }, [shown]);

  const serif = FONT.serif;

  return (
    /*
      viewBox 1200 × 280, srednja linija na y=140.
      Remisija: +95px gore → y=45   (simetrično)
      Relaps:   +95px dole → y=235  (simetrično)
    */
    <svg viewBox="0 0 1200 280" style={{ display: "block", width: "100%" }} fill="none">

      {/* ── Putanje ── */}
      <path ref={mainRef}
        d="M 170,140 L 820,140"
        stroke={C.lime} strokeWidth="1.5" strokeLinecap="round"
      />
      <path ref={upRef}
        d="M 820,140 C 910,140 960,45 1200,45"
        stroke={C.lime} strokeWidth="1.5" strokeLinecap="round"
      />
      <path ref={downRef}
        d="M 820,140 C 910,140 960,235 1068,235"
        stroke={C.beige} strokeWidth="1.2" strokeLinecap="round"
      />

      {/* ── Dijagnoza ── */}
      <g ref={diagRef} style={{ opacity: 0, transition: "opacity 0.5s ease" }}>
        <circle cx="170" cy="140" r="9" fill={C.brown} />
        <text x="170" y="113" textAnchor="middle"
          fontFamily={serif} fontSize="18" fontWeight="700" fill={C.brown}>
          Dijagnoza
        </text>
      </g>

      {/* ── Prva linija terapije ── */}
      <g ref={line1Ref} style={{ opacity: 0, transition: "opacity 0.5s ease" }}>
        <circle cx="460" cy="140" r="9" fill={C.brown} />
        <text x="460" y="102" textAnchor="middle"
          fontFamily={serif} fontSize="18" fontWeight="700" fill={C.brown}>
          Prva linija
        </text>
        <text x="460" y="124" textAnchor="middle"
          fontFamily={serif} fontSize="18" fontWeight="700" fill={C.brown}>
          terapije
        </text>
      </g>

      {/* ── Fork čvor ── */}
      <g ref={forkRef} style={{ opacity: 0, transition: "opacity 0.4s ease" }}>
        <circle cx="820" cy="140" r="5" fill={C.lime} fillOpacity="0.5" />
      </g>

      {/* ── Remisija ── */}
      <g ref={remRef} style={{ opacity: 0, transition: "opacity 0.6s ease" }}>
        <circle cx="1196" cy="45" r="22" fill={C.lime} fillOpacity="0.1"  />
        <circle cx="1196" cy="45" r="14" fill={C.lime} fillOpacity="0.25" />
        <circle cx="1196" cy="45" r="9"  fill={C.lime} />
        <text x="1110" y="22" textAnchor="middle"
          fontFamily={serif} fontSize="18" fontWeight="700" fill={C.limeDeep}>
          Remisija
        </text>
      </g>

      {/* ── Relaps ── */}
      <g ref={relRef} style={{ opacity: 0, transition: "opacity 0.5s ease" }}>
        <circle cx="1068" cy="235" r="9" fill={C.beige} />
        <circle cx="1068" cy="235" r="5" fill={C.brown} fillOpacity="0.5" />
        <text x="1068" y="212" textAnchor="middle"
          fontFamily={serif} fontSize="17" fontWeight="600" fill={C.brown} fillOpacity="0.65">
          Relaps
        </text>
      </g>

    </svg>
  );
}

/* ── Glavna komponenta ── */
export default function AboutDBKL() {
  const [pathRef, pathShown] = useReveal();

  return (
    <>
      {/* ════ Deo 1: Kartice ════ */}
      <section id="o-bolesti" style={{ background: C.cream, overflow: "hidden" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "90px 24px 100px" }}>

          <h2 style={{
            fontFamily: FONT.serif, fontWeight: 700,
            fontSize: 56, lineHeight: 1.05,
            color: C.brown, letterSpacing: "-1px",
            textAlign: "center",
          }}>
            Šta je DBKL i zašto vreme odlučuje
          </h2>

          <div className="dbkl-cards">

            {/* Koncentrične kružnice */}
            <svg
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}
              viewBox="0 0 1100 700"
              fill="none"
            >
              {[100, 200, 300, 400, 500, 620].map(r => (
                <circle key={r} cx="550" cy="350"
                  r={r} stroke="rgba(122,90,67,0.08)" strokeWidth="0.8"
                />
              ))}
            </svg>

            {/* Pulsne tačke */}
            {CARDS.flatMap((card, ci) =>
              card.dots.map((dot, di) => (
                <div
                  key={`${ci}-${di}`}
                  className="pulse-dot"
                  style={{ top: dot.top, left: dot.left, animationDelay: `${dot.delay}s` }}
                />
              ))
            )}

            {/* Kartice */}
            {CARDS.map((card, i) => <InfoCard key={i} {...card} />)}

            {/* CTA u centru trougla — pozicioniran između vrha i osnove */}
            <div style={{
              position: "absolute", top: 295, left: 0, right: 0,
              display: "flex", justifyContent: "center", zIndex: 1,
            }}>
              <a
                href="#argument"
                className="btn-primary"
                style={{
                  background: C.lime, color: C.ink, fontWeight: 700,
                  fontSize: 16, padding: "15px 32px", borderRadius: 999,
                  display: "inline-block",
                  boxShadow: "0 6px 24px rgba(168,211,0,.35)",
                }}
              >
                Pogledaj šta to znači u brojkama →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ════ Deo 2: Put pacijenta ════ */}
      <section style={{ background: "#fff", borderTop: `1px solid ${C.beige}`, overflow: "hidden" }}>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 0" }}>
          <h2 style={{
            fontFamily: FONT.serif, fontWeight: 700,
            fontSize: 56, lineHeight: 1.05,
            color: C.brown, letterSpacing: "-1px",
            textAlign: "center",
          }}>
            Put pacijenta
          </h2>
          <p style={{
            fontFamily: FONT.serif, fontStyle: "italic",
            fontSize: 20, lineHeight: 1.6,
            color: C.brown, opacity: 0.6,
            textAlign: "center", marginTop: 16,
          }}>
            Prvi izbor terapije najviše određuje na koju stranu vodi put.
          </p>
        </div>

        <div ref={pathRef} style={{ padding: "64px 0 88px" }}>
          <PatientPath shown={pathShown} />
        </div>

      </section>
    </>
  );
}
