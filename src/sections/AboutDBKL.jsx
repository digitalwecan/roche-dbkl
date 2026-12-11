import React, { useRef, useState, useEffect } from "react";
import { C, FONT } from "../theme/theme.js";
import { useReveal } from "../components/shared.jsx";

const CARDS = [
  {
    title: "Šta je DBKL?",
    text: "Difuzni B-krupnoćelijski limfom je najčešći agresivni oblik limfoma — raka limfnog sistema. Razvija se brzo, ali je potencijalno izlečiv kada se reaguje na vreme.",
    rotate: -1.5,
    bg: "#E2F2A8",
  },
  {
    title: "Zašto je agresivan?",
    text: "„Agresivan\" znači da bolest brzo napreduje. Upravo zato ne ostavlja prostor za čekanje — odlaganje smanjuje šansu za trajan oporavak.",
    rotate: 1.8,
    bg: "#F4DEC4",
  },
  {
    title: "Zašto je prvi trenutak presudan?",
    text: "Prva linija terapije je momenat sa najvećom šansom. Adekvatan početak čuva kvalitet života i smanjuje potrebu za kompleksnijim, kasnijim lečenjem.",
    rotate: -1.2,
    bg: "#E6E0D6",
  },
];

function InfoCard({ title, text, bg, rotate }) {
  const ref = useRef(null);
  const [dx, setDx] = useState(0);
  const [dy, setDy] = useState(0);

  return (
    <div
      ref={ref}
      className="dbkl-card"
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        setDx(-(e.clientX - r.left - r.width / 2) * 0.05);
        setDy(-(e.clientY - r.top  - r.height / 2) * 0.05);
      }}
      onMouseLeave={() => { setDx(0); setDy(0); }}
      style={{
        transform: `translate(${dx}px, ${dy}px) rotate(${rotate}deg)`,
        transition: "transform 0.42s cubic-bezier(.2,.7,.2,1)",
        background: bg,
        borderRadius: 24,
        padding: "36px 32px",
        boxShadow: "0 12px 48px rgba(122,90,67,.13)",
        cursor: "default",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h3 style={{ fontFamily: FONT.serif, fontSize: 24, fontWeight: 700, color: C.brown, lineHeight: 1.25 }}>
        {title}
      </h3>
      <p style={{ fontSize: 16, lineHeight: 1.7, color: C.ink, marginTop: 16, opacity: 0.82, flex: 1 }}>
        {text}
      </p>
    </div>
  );
}

/* Tooltip podaci za svaki čvor */
const TOOLTIPS = {
  diag:  { x: 10,  y: 82,  text: "Pacijent dobija dijagnozu DBKL. Od ovog trenutka brzina reakcije počinje da odlučuje o ishodu lečenja." },
  line1: { x: 330, y: 82,  text: "Ključni momenat — izbor terapije ovde najviše utiče na konačni ishod. Odlaganje ili loš izbor smanjuje šanse." },
  rem:   { x: 848, y: 108, text: "Pravovremeno i savremeno lečenje otvara put ka dugotrajnom odsustvu bolesti i normalnom kvalitetu života." },
  rel:   { x: 848, y: 175, text: "Neadekvatna terapija povećava rizik od povratka bolesti — a ona se vraća teža i otpornija na lečenje." },
};

/*
  ViewBox: 1200 × 340, srednja linija y=170.
  Razcep počinje odmah na čvoru "Prva linija terapije" (x=460).
  Odsustvo bolesti: y = 170 - 90 = 80  (gore)
  Povratak bolesti: y = 170 + 90 = 260 (dole) — ista apsolutna udaljenost od centra
*/
function PatientPath({ shown }) {
  const mainRef  = useRef(null);
  const upRef    = useRef(null);
  const downRef  = useRef(null);
  const animated = useRef(false);
  const [hovered, setHovered] = useState(null);

  const diagRef  = useRef(null);
  const line1Ref = useRef(null);
  const remRef   = useRef(null);
  const relRef   = useRef(null);

  useEffect(() => {
    if (!shown || animated.current) return;
    animated.current = true;

    const draw = (ref, delay, dur) => {
      const el = ref.current;
      if (!el) return;
      const len = el.getTotalLength();
      el.style.strokeDasharray  = String(len);
      el.style.strokeDashoffset = String(len);
      setTimeout(() => {
        el.style.transition       = `stroke-dashoffset ${dur}ms cubic-bezier(.4,0,.2,1)`;
        el.style.strokeDashoffset = "0";
      }, delay);
    };

    const reveal = (ref, delay) => {
      setTimeout(() => { if (ref.current) ref.current.style.opacity = "1"; }, delay);
    };

    draw(mainRef,  200,  900);   /* Dijagnoza → Prva linija */
    draw(upRef,   1100, 1000);   /* → Odsustvo bolesti */
    draw(downRef, 1100,  800);   /* → Povratak bolesti */

    reveal(diagRef,  300);
    reveal(line1Ref, 1050);
    reveal(remRef,   2100);
    reveal(relRef,   1900);
  }, [shown]);

  const serif = FONT.serif;
  const tip   = hovered ? TOOLTIPS[hovered] : null;

  return (
    <svg viewBox="0 0 1200 340" style={{ display: "block", width: "100%", overflow: "visible" }} fill="none">

      {/* ── Putanje ── */}
      <path ref={mainRef}
        d="M 140,170 L 460,170"
        stroke={C.lime} strokeWidth="1.5" strokeLinecap="round"
      />
      {/* Razcep kreće odmah od čvora Prve linije (x=460) */}
      <path ref={upRef}
        d="M 460,170 C 650,170 820,80 1100,80"
        stroke={C.lime} strokeWidth="1.5" strokeLinecap="round"
      />
      <path ref={downRef}
        d="M 460,170 C 650,170 820,260 1100,260"
        stroke={C.beige} strokeWidth="1.2" strokeLinecap="round"
      />

      {/* ── Dijagnoza ── */}
      <g ref={diagRef} style={{ opacity: 0, transition: "opacity 0.5s ease", cursor: "pointer" }}
        onMouseEnter={() => setHovered("diag")} onMouseLeave={() => setHovered(null)}>
        <circle cx="140" cy="170" r="22" fill="transparent" />
        <circle cx="140" cy="170" r="9" fill={C.brown}
          style={{ filter: hovered === "diag" ? "drop-shadow(0 0 8px rgba(122,90,67,.85))" : "none", transition: "filter .2s" }} />
        <text x="140" y="143" textAnchor="middle" fontFamily={serif} fontSize="18" fontWeight="700" fill={C.brown}>
          Dijagnoza
        </text>
      </g>

      {/* ── Prva linija terapije ── */}
      <g ref={line1Ref} style={{ opacity: 0, transition: "opacity 0.5s ease", cursor: "pointer" }}
        onMouseEnter={() => setHovered("line1")} onMouseLeave={() => setHovered(null)}>
        <circle cx="460" cy="170" r="22" fill="transparent" />
        <circle cx="460" cy="170" r="9" fill={C.brown}
          style={{ filter: hovered === "line1" ? "drop-shadow(0 0 8px rgba(122,90,67,.85))" : "none", transition: "filter .2s" }} />
        <text x="460" y="130" textAnchor="middle" fontFamily={serif} fontSize="18" fontWeight="700" fill={C.brown}>
          Prva linija
        </text>
        <text x="460" y="152" textAnchor="middle" fontFamily={serif} fontSize="18" fontWeight="700" fill={C.brown}>
          terapije
        </text>
      </g>

      {/* ── Odsustvo bolesti (gore, y=80) ── */}
      <g ref={remRef} style={{ opacity: 0, transition: "opacity 0.6s ease", cursor: "pointer" }}
        onMouseEnter={() => setHovered("rem")} onMouseLeave={() => setHovered(null)}>
        <circle cx="1100" cy="80" r="26" fill={C.lime} fillOpacity="0.1" />
        <circle cx="1100" cy="80" r="16" fill={C.lime} fillOpacity="0.25" />
        <circle cx="1100" cy="80" r="9"  fill={C.lime}
          style={{ filter: hovered === "rem" ? "drop-shadow(0 0 12px rgba(168,211,0,.9))" : "none", transition: "filter .2s" }} />
        <text x="990" y="50" textAnchor="middle" fontFamily={serif} fontSize="18" fontWeight="700" fill={C.limeDeep}>
          Odsustvo bolesti
        </text>
      </g>

      {/* ── Povratak bolesti (dole, y=260) — ista udaljenost od centra ── */}
      <g ref={relRef} style={{ opacity: 0, transition: "opacity 0.5s ease", cursor: "pointer" }}
        onMouseEnter={() => setHovered("rel")} onMouseLeave={() => setHovered(null)}>
        <circle cx="1100" cy="260" r="22" fill="transparent" />
        <circle cx="1100" cy="260" r="9" fill={C.beige}
          style={{ filter: hovered === "rel" ? "drop-shadow(0 0 8px rgba(217,199,174,.85))" : "none", transition: "filter .2s" }} />
        <circle cx="1100" cy="260" r="5" fill={C.brown} fillOpacity="0.5" style={{ pointerEvents: "none" }} />
        <text x="990" y="294" textAnchor="middle" fontFamily={serif} fontSize="17" fontWeight="600" fill={C.brown} fillOpacity="0.65">
          Povratak bolesti
        </text>
      </g>

      {/* ── Hover tooltip ── */}
      {tip && (
        <g key={hovered} className="path-tooltip" style={{ pointerEvents: "none" }}>
          <rect x={tip.x} y={tip.y} width={234} height={84} rx="10"
            fill={C.brown} fillOpacity="0.82" />
          <foreignObject x={tip.x + 14} y={tip.y + 11} width={206} height={64}>
            <div style={{
              fontSize: 11.5,
              lineHeight: 1.6,
              color: C.cream,
              fontFamily: FONT.sans,
              opacity: 0.92,
            }}>
              {tip.text}
            </div>
          </foreignObject>
        </g>
      )}
    </svg>
  );
}

/* ── Mobilna verzija Puta pacijenta: vertikalni tok sa račvanjem ── */
function MobileNode({ title, text, shown, delay }) {
  return (
    <div style={{
      textAlign: "center", maxWidth: 320, margin: "0 auto",
      opacity: shown ? 1 : 0,
      transform: shown ? "translateY(0)" : "translateY(14px)",
      transition: `opacity .6s ease ${delay}ms, transform .6s ease ${delay}ms`,
    }}>
      <div style={{ width: 16, height: 16, borderRadius: "50%", background: C.brown, margin: "0 auto" }} />
      <h3 style={{ fontFamily: FONT.serif, fontSize: 22, fontWeight: 700, color: C.brown, marginTop: 12, lineHeight: 1.2 }}>
        {title}
      </h3>
      <p style={{ fontSize: 15, lineHeight: 1.6, color: C.ink, opacity: 0.75, marginTop: 8 }}>
        {text}
      </p>
    </div>
  );
}

function MobileConnector({ shown, delay }) {
  return (
    <div style={{
      width: 2, height: 44, margin: "14px auto", background: C.lime,
      transformOrigin: "top",
      transform: shown ? "scaleY(1)" : "scaleY(0)",
      transition: `transform .5s cubic-bezier(.4,0,.2,1) ${delay}ms`,
    }} />
  );
}

function MobileBranch({ good, title, text, shown, delay }) {
  return (
    <div style={{ padding: "0 6px" }}>
      <div style={{
        height: "100%",
        textAlign: "center",
        background: good ? "#F3F9DE" : C.cream,
        border: `1px solid ${good ? "rgba(168,211,0,.45)" : C.beige}`,
        borderRadius: 18,
        padding: "20px 12px 22px",
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(14px)",
        transition: `opacity .6s ease ${delay}ms, transform .6s ease ${delay}ms`,
      }}>
        {good ? (
          <div style={{
            width: 16, height: 16, borderRadius: "50%", background: C.lime, margin: "0 auto",
            boxShadow: "0 0 0 7px rgba(168,211,0,.25), 0 0 0 14px rgba(168,211,0,.1)",
          }} />
        ) : (
          <div style={{
            width: 16, height: 16, borderRadius: "50%", background: C.beige, margin: "0 auto",
            display: "grid", placeItems: "center",
          }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.brown, opacity: 0.5 }} />
          </div>
        )}
        <h3 style={{
          fontFamily: FONT.serif, fontSize: 19, lineHeight: 1.2,
          fontWeight: good ? 700 : 600,
          color: good ? C.limeDeep : C.brown,
          opacity: good ? 1 : 0.75,
          marginTop: 16,
        }}>
          {title}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.55, color: C.ink, opacity: good ? 0.8 : 0.62, marginTop: 8 }}>
          {text}
        </p>
      </div>
    </div>
  );
}

function MobilePatientPath({ shown }) {
  const fork = (d, color, width, delay) => (
    <path d={d} pathLength="1" stroke={color} strokeWidth={width} fill="none" strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      style={{
        strokeDasharray: 1,
        strokeDashoffset: shown ? 0 : 1,
        transition: `stroke-dashoffset .7s cubic-bezier(.4,0,.2,1) ${delay}ms`,
      }} />
  );

  return (
    <div className="pp-mobile" style={{ maxWidth: 440, margin: "0 auto", padding: "0 18px" }}>
      <MobileNode title="Dijagnoza" text={TOOLTIPS.diag.text} shown={shown} delay={100} />
      <MobileConnector shown={shown} delay={500} />
      <MobileNode title="Prva linija terapije" text={TOOLTIPS.line1.text} shown={shown} delay={800} />

      <svg viewBox="0 0 300 70" preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height: 70, marginTop: 14 }}>
        {fork("M 150,0 C 150,40 75,30 75,70", C.lime, 2, 1200)}
        {fork("M 150,0 C 150,40 225,30 225,70", C.beige, 1.6, 1200)}
      </svg>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        <MobileBranch good title="Odsustvo bolesti" text={TOOLTIPS.rem.text} shown={shown} delay={1700} />
        <MobileBranch title="Povratak bolesti" text={TOOLTIPS.rel.text} shown={shown} delay={1900} />
      </div>
    </div>
  );
}

export default function AboutDBKL() {
  const [pathRef, pathShown] = useReveal();

  return (
    <>
      {/* ════ Deo 1: Kartice ════ */}
      <section id="o-bolesti" style={{ background: C.cream }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px 100px" }}>
          <h2 className="sec-title" style={{
            fontFamily: FONT.serif, fontWeight: 700,
            fontSize: 56, lineHeight: 1.05,
            color: C.brown, letterSpacing: "-1px",
            textAlign: "center",
          }}>
            Šta je DBKL i zašto vreme odlučuje
          </h2>

          <div className="dbkl-cards">
            {CARDS.map((card, i) => <InfoCard key={i} {...card} />)}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <a href="#argument" className="btn-primary" style={{
              background: C.lime, color: C.ink, fontWeight: 700,
              fontSize: 16, padding: "15px 32px", borderRadius: 999,
              display: "inline-block",
              boxShadow: "0 6px 24px rgba(168,211,0,.35)",
            }}>
              Pogledaj šta to znači u brojkama →
            </a>
          </div>
        </div>
      </section>

      {/* ════ Deo 2: Put pacijenta ════ */}
      <section style={{ background: "#fff", borderTop: `1px solid ${C.beige}`, overflow: "hidden" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 0" }}>
          <h2 className="sec-title" style={{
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

        <div ref={pathRef} className="pp-wrap" style={{ padding: "64px 0 88px" }}>
          <div className="pp-desktop">
            <PatientPath shown={pathShown} />
          </div>
          <MobilePatientPath shown={pathShown} />
        </div>
      </section>
    </>
  );
}
