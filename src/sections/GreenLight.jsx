import React, { useState } from "react";
import { C } from "../theme/theme.js";
import { Reveal, Eyebrow, Arrow, Ribbon } from "../components/shared.jsx";

export default function GreenLight({ count, onLight }) {
  const [lit, setLit] = useState(false);
  const [form, setForm] = useState({ ime: "", prezime: "", poruka: "" });
  const [done, setDone] = useState(false);

  const valid = form.ime.trim() && form.prezime.trim();

  // PLACEHOLDER: forma trenutno ne šalje podatke nigde (backend u sledećoj fazi)
  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    setLit(true);
    onLight();
    setDone(true);
  };

  return (
    <section id="podrzi" className="section greenlight grain">
      <div className="container gl-grid">
        <Reveal>
          <Scene lit={lit} />
        </Reveal>

        <Reveal delay={120}>
          <Eyebrow dark>Podrži kampanju</Eyebrow>
          <h2 className="h-section h-section--light" style={{ color: lit ? C.lime : undefined, transition: "color .6s ease" }}>
            Daj zeleno svetlo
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
                Upali zeleno svetlo <span className="btn__icon"><Arrow /></span>
              </button>
            </form>
          ) : (
            <div className="gl-done reveal" role="status">
              <div className="gl-done__title">Hvala, {form.ime}. Tvoje svetlo gori.</div>
              <p>Podeli ga i pozovi druge da nam se pridruže.</p>
              <div className="gl-done__actions">
                <button className="pill-btn pill-btn--lime">Podeli <Arrow size={14} /></button>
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
            <span className="gl-counter__badge" aria-hidden="true">
              <Ribbon size={24} color={C.lime} />
            </span>
            <div>
              <div className="gl-counter__num">{count.toLocaleString("sr-RS")}</div>
              <div className="gl-counter__label">ljudi je već dalo zeleno svetlo</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* Scena: zatamnjena tabla sa mašnom; na „lit" se pali zeleno svetlo */
function Scene({ lit }) {
  return (
    <div className={`scene ${lit ? "is-lit" : ""}`}>
      <div className="scene__rings" aria-hidden="true">
        {[40, 62, 84, 106].map((s) => <span key={s} style={{ width: `${s}%`, height: `${s}%` }} />)}
      </div>
      <div className="scene__panel">
        <div className="scene__ribbon">
          <Ribbon size={80} color={lit ? C.lime : "#5b5e48"} />
        </div>
      </div>
      <div className="scene__switch">
        <div className="scene__knob" />
        <div className="scene__status">{lit ? "Svetlo gori" : "led još nije otopljen"}</div>
      </div>
    </div>
  );
}
