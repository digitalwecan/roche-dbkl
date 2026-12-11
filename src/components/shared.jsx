import React, { useState, useEffect, useRef } from "react";
import { C } from "../theme/theme.js";

/* ---- scroll reveal hook: vraća [ref, shown] ---- */
export function useReveal(threshold = 0.18) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { setShown(true); io.disconnect(); }
      }),
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown];
}

/* ---- omotač koji se pojavljuje pri skrolu (delay u ms) ---- */
export function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const [ref, shown] = useReveal(0.12);
  return (
    <Tag
      ref={ref}
      className={`rv ${shown ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---- mala oznaka iznad naslova ---- */
export function Eyebrow({ children, dark }) {
  return <span className={`eyebrow ${dark ? "eyebrow--dark" : ""}`}>{children}</span>;
}

/* ---- strelica (ikonica za dugmad i linkove) ---- */
export function Arrow({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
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
