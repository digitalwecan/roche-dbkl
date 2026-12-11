import React, { useRef, useEffect } from "react";
import { Arrow, Eyebrow } from "../components/shared.jsx";

export default function Hero({ count }) {
  const bgRef = useRef(null);

  // blagi parallax pozadine (isključen kod „smanjenog kretanja")
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (bgRef.current && y < window.innerHeight * 1.2) {
          bgRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="top" className="hero grain">
      <div className="hero__bg-wrap">
        <div
          ref={bgRef}
          className="hero__bg"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}hero-bg.jpg)` }}
        />
      </div>
      <div className="hero__shade" />

      <div className="container hero__inner">
        <div className="rv-load" style={{ "--d": "100ms" }}>
          <Eyebrow dark>Kampanja podizanja svesti o DBKL-u</Eyebrow>
        </div>

        <h1 className="hero-h1 rv-load" style={{ "--d": "200ms" }}>
          <span className="hero-h1__line">Dajmo</span>
          <span className="hero-stroke">zeleno svetlo</span>
        </h1>

        <div className="hero__bottom">
          <div className="rv-load" style={{ "--d": "380ms" }}>
            <p className="hero__tagline">Šansa da život ide dalje.</p>
            <p className="hero__desc">
              Posle dve decenije zastoja, pravovremeno i savremeno lečenje agresivnog
              limfoma (DBKL) može da otvori put ka dugotrajnom odsustvu bolesti.
            </p>
            <div className="hero__ctas">
              <a href="#podrzi" className="btn btn--primary">
                Daj zeleno svetlo <span className="btn__icon"><Arrow /></span>
              </a>
              <a href="#o-bolesti" className="btn btn--glass">Saznaj zašto je ovo važno</a>
            </div>
          </div>

          <a href="#podrzi" className="hero-card rv-load" style={{ "--d": "560ms" }}>
            <div className="hero-card__dots" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ "--i": i }} />)}
            </div>
            <div className="hero-card__num">{count.toLocaleString("sr-RS")}</div>
            <div className="hero-card__label">ljudi je već dalo zeleno svetlo</div>
            <div className="hero-card__link">Pridruži se <Arrow size={15} /></div>
          </a>
        </div>
      </div>

      <a href="#brojke" className="scroll-cue" aria-label="Listaj na sledeću sekciju">
        <span className="scroll-cue__line" />
        listaj
      </a>
    </section>
  );
}
