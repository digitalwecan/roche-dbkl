import React, { useState, useEffect, useRef } from "react";
import { C } from "../theme/theme.js";
import { Reveal, Arrow, Ribbon } from "../components/shared.jsx";

const GOAL = 50000;
const pct = (n) => {
  const v = (n / GOAL) * 100;
  return `${v > 0 && v < 1 ? v.toLocaleString("sr-RS", { maximumFractionDigits: 1 }) : Math.floor(v)}%`;
};

// „1 put“, „2 puta“, „21 put“, „11 puta“…
export const putaLabel = (n) => (n % 10 === 1 && n % 100 !== 11 ? "put je" : "puta je") + " upaljeno zeleno svetlo";

export default function GreenLight({ count, onCount }) {
  const iceRef = useRef(null);
  const [form, setForm] = useState({ ime: "", prezime: "", poruka: "" });
  const [done, setDone] = useState(false);

  const valid = form.ime.trim() && form.prezime.trim();

  // Ime, prezime i poruka se nigde ne čuvaju; broji se samo klik (zajednički brojač, api/ice.js).
  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    iceRef.current?.click();
    setDone(true);
  };

  return (
    <section id="podrzi" className="section greenlight grain">
      <div className="container gl-grid">
        <Reveal>
          <IceCube iceRef={iceRef} onCount={onCount} />
        </Reveal>

        <Reveal delay={120}>
          <h2 className={`h-section h-section--light ${done ? "is-lit" : ""}`}>
            Dajte i vi <em>zeleno svetlo</em>
          </h2>
          <p className="gl-sub">Zajedno topimo led i otvaramo put.</p>
          <p className="gl-text">
            Jedan klik je mali gest — ali zajedno postaje glasan. Svako zeleno svetlo
            je poruka donosiocima odluka da pravovremeno i savremeno lečenje DBKL-a
            ne sme više da čeka.
          </p>

          {!done ? (
            <form className="gl-form" onSubmit={submit} noValidate>
              <div className="gl-row">
                <label className="field-wrap">
                  <span className="field-label">Ime</span>
                  <input className="field" placeholder="Ime" autoComplete="given-name"
                    value={form.ime} onChange={(e) => setForm({ ...form, ime: e.target.value })} />
                </label>
                <label className="field-wrap">
                  <span className="field-label">Prezime</span>
                  <input className="field" placeholder="Prezime" autoComplete="family-name"
                    value={form.prezime} onChange={(e) => setForm({ ...form, prezime: e.target.value })} />
                </label>
              </div>
              <label className="field-wrap">
                <span className="field-label">Poruka</span>
                <textarea className="field" placeholder="Poruka podrške (opciono)" rows={2}
                  value={form.poruka} onChange={(e) => setForm({ ...form, poruka: e.target.value })} />
              </label>
              <button type="submit" className="btn btn--primary btn--block" disabled={!valid}>
                Upalite zeleno svetlo <span className="btn__icon"><Arrow /></span>
              </button>
            </form>
          ) : (
            <div className="gl-done reveal" role="status">
              <div className="gl-done__title">Hvala, {form.ime}. Vaše svetlo gori.</div>
              <p>Pozovite i druge da nam se pridruže.</p>
              <div className="gl-done__actions">
                <button
                  className="pill-btn pill-btn--ghost"
                  onClick={() => { setDone(false); setForm({ ime: "", prezime: "", poruka: "" }); }}
                >
                  Još jednom
                </button>
              </div>
            </div>
          )}

          <div className="gl-counter">
            <div className="gl-counter__top">
              <span className="gl-counter__badge" aria-hidden="true">
                <Ribbon size={24} color={C.lime} />
              </span>
              <div>
                <div className="gl-counter__num">{count.toLocaleString("sr-RS")}</div>
                <div className="gl-counter__label">{putaLabel(count)}</div>
              </div>
            </div>

            <div className="gl-goal">
              <div className="gl-goal__head">
                <span>Cilj: <strong>{GOAL.toLocaleString("sr-RS")}</strong> zelenih svetala</span>
                <span className="gl-goal__pct">{pct(count)}</span>
              </div>
              <div
                className="gl-goal__track"
                role="progressbar"
                aria-label="Napredak ka cilju od 50.000 zelenih svetala"
                aria-valuemin={0}
                aria-valuemax={GOAL}
                aria-valuenow={count}
              >
                <span className="gl-goal__fill" style={{ width: `${count > 0 ? Math.max(1, (count / GOAL) * 100) : 0}%` }} />
              </div>
              <p className="gl-goal__note">Kada dostignemo cilj, led se potpuno topi.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* 3D ledena kocka (public/model/led.js, WebGL). Topi se kako brojač raste do 50.000.
   Skripta (~1,7 MB) se učitava tek kad se sekcija približi ekranu. */
let ledScript;
const loadLed = () =>
  (ledScript ??= new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "/model/led.js";
    el.onload = () => resolve(window.mountIce);
    el.onerror = () => { ledScript = undefined; reject(new Error("led.js")); };
    document.head.appendChild(el);
  }));

function IceCube({ iceRef, onCount }) {
  const canvasRef = useRef(null);
  const countRef = useRef(onCount);
  countRef.current = onCount;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    let ice = null, cancelled = false;

    const start = () =>
      loadLed()
        .then((mountIce) => {
          if (cancelled) return;
          ice = mountIce(canvas, {
            endpoint: "/api/ice",
            onCount: (n) => countRef.current(n),
            onError: (e) => console.warn("[ledena kocka]", e.message),
          });
          iceRef.current = ice;
        })
        .catch(() => !cancelled && setFailed(true));

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); start(); }
    }, { rootMargin: "800px 0px" });
    io.observe(canvas);

    return () => { cancelled = true; io.disconnect(); ice?.destroy(); iceRef.current = null; };
  }, [iceRef]);

  return (
    <div className={`ice ${failed ? "is-failed" : ""}`}>
      <div className="ice__glow" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="ice__canvas"
        aria-label="3D ledena kocka sa zelenim dugmetom; pomerite miš ili prevucite prstom da je okrenete"
      />
    </div>
  );
}
