import React, { useState, useEffect, useRef } from "react";
import { C, FONT } from "../theme/theme.js";

/* ---- scroll reveal hook ---- */
export function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setShown(true)),
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

/* ---- naslov sekcije ---- */
export function SectionHead({ eyebrow, title, sub, light }) {
  return (
    <div style={{ maxWidth: 720, marginBottom: 40 }}>
      {eyebrow && (
        <span style={{
          fontSize: 12.5, fontWeight: 700, letterSpacing: "1.2px",
          textTransform: "uppercase", color: C.limeDeep,
        }}>{eyebrow}</span>
      )}
      <h2 style={{
        fontFamily: FONT.serif, fontSize: 42, lineHeight: 1.05, fontWeight: 700,
        color: light ? C.cream : C.brown, margin: "10px 0 0", letterSpacing: "-.5px",
      }}>{title}</h2>
      {sub && (
        <p style={{ fontSize: 17, lineHeight: 1.6, color: light ? "rgba(243,235,221,.85)" : C.ink, marginTop: 14 }}>
          {sub}
        </p>
      )}
    </div>
  );
}

/* ---- mala oznaka iznad naslova ---- */
export function Eyebrow({ children }) {
  return (
    <span style={{
      display: "inline-block", fontSize: 12.5, fontWeight: 700, letterSpacing: "1.2px",
      textTransform: "uppercase", color: C.limeDeep,
      background: "rgba(168,211,0,.12)", padding: "6px 12px", borderRadius: 999,
    }}>{children}</span>
  );
}

/* ---- polje forme ---- */
export function Input({ ph, val, on }) {
  return (
    <input
      className="field"
      placeholder={ph}
      value={val}
      onChange={(e) => on(e.target.value)}
      style={{
        flex: 1, background: "rgba(255,255,255,.06)",
        border: "1px solid rgba(217,199,174,.3)", borderRadius: 12,
        padding: "13px 14px", color: C.cream, fontSize: 15, fontFamily: FONT.sans,
      }}
    />
  );
}

/* ---- dugme za deljenje ---- */
export function ShareBtn({ children }) {
  return (
    <button className="btn-primary" style={{
      background: C.lime, color: C.ink, border: "none", padding: "10px 22px",
      borderRadius: 999, fontSize: 14, fontWeight: 700, cursor: "pointer",
    }}>{children}</button>
  );
}

/* ---- Mašna za svest o limfomu (motiv kroz ceo sajt) ---- */
export function Ribbon({ size = 40, color = C.lime }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 13.5L5 21l3.2-1.4L9.6 23l3-7M15 13.5L19 21l-3.2-1.4L14.4 23l-3-7"
        stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" fill={color} fillOpacity=".15" />
      <path d="M12 2C9 6 7 8.5 9.5 12.5S12 15 12 15s.5-1.5 2.5-2.5S15 6 12 2Z"
        stroke={color} strokeWidth="1.6" strokeLinejoin="round" fill={color} fillOpacity=".2" />
    </svg>
  );
}
