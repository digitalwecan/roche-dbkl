import React, { useState } from "react";
import { C, FONT } from "../theme/theme.js";
import { Input, ShareBtn, Ribbon } from "../components/shared.jsx";

export default function GreenLight() {
  const [lit, setLit] = useState(false);
  const [count, setCount] = useState(4218); // PLACEHOLDER po\u010detni broj (vizuelno)
  const [form, setForm] = useState({ ime: "", prezime: "", poruka: "" });
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!form.ime.trim() || !form.prezime.trim()) return;
    setLit(true);
    setCount((c) => c + 1);
    setDone(true);
  };

  return (
    <section id="podrzi" style={{
      background: `linear-gradient(180deg, ${C.night} 0%, #1f2016 100%)`,
      color: C.cream, padding: "90px 24px",
    }}>
      <div className="gl-grid" style={{
        maxWidth: 1100, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 56, alignItems: "center",
      }}>
        <div style={{ textAlign: "center" }}>
          <Scene lit={lit} />
        </div>

        <div>
          <h2 style={{
            fontFamily: FONT.serif, fontSize: 46, lineHeight: 1.02, fontWeight: 700,
            color: lit ? C.lime : C.cream, transition: "color .6s ease", letterSpacing: "-.5px",
          }}>
            Daj zeleno svetlo
          </h2>
          <p style={{ fontFamily: FONT.serif, fontStyle: "italic", fontSize: 19, color: C.beige, marginTop: 10 }}>
            Zajedno topimo led i otvaramo put.
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "rgba(243,235,221,.82)", marginTop: 18, maxWidth: 440 }}>
            Jedan klik je mali gest — ali zajedno postaje glasan. Svako zeleno svetlo
            je poruka donosiocima odluka da pravovremeno i savremeno lečenje DBKL-a
            ne sme više da čeka.
          </p>

          {!done ? (
            <div style={{ marginTop: 26, display: "grid", gap: 12, maxWidth: 440 }}>
              <div style={{ display: "flex", gap: 12 }}>
                <Input ph="Ime" val={form.ime} on={(v) => setForm({ ...form, ime: v })} />
                <Input ph="Prezime" val={form.prezime} on={(v) => setForm({ ...form, prezime: v })} />
              </div>
              <textarea
                className="field"
                placeholder="Poruka podrške (opciono)"
                value={form.poruka}
                onChange={(e) => setForm({ ...form, poruka: e.target.value })}
                rows={2}
                style={{
                  background: "rgba(255,255,255,.06)", border: "1px solid rgba(217,199,174,.3)",
                  borderRadius: 12, padding: "12px 14px", color: C.cream, fontSize: 15,
                  fontFamily: FONT.sans, resize: "vertical",
                }}
              />
              <button
                onClick={submit}
                className="btn-primary"
                disabled={!form.ime.trim() || !form.prezime.trim()}
                style={{
                  background: form.ime.trim() && form.prezime.trim() ? C.lime : "rgba(168,211,0,.35)",
                  color: C.ink, fontWeight: 700, fontSize: 16.5, border: "none",
                  padding: "15px 24px", borderRadius: 999,
                  cursor: form.ime.trim() && form.prezime.trim() ? "pointer" : "not-allowed",
                  boxShadow: "0 6px 20px rgba(168,211,0,.3)",
                }}
              >
                Upali zeleno svetlo →
              </button>
            </div>
          ) : (
            <div className="reveal" style={{
              marginTop: 26, maxWidth: 440, background: "rgba(168,211,0,.12)",
              border: `1px solid ${C.lime}`, borderRadius: 16, padding: "22px 24px",
            }}>
              <div style={{ fontFamily: FONT.serif, fontSize: 21, color: C.lime, fontWeight: 700 }}>
                Hvala, {form.ime}. Tvoje svetlo gori.
              </div>
              <p style={{ fontSize: 15, color: "rgba(243,235,221,.85)", marginTop: 8 }}>
                Podeli ga i pozovi druge da nam se pridruže.
              </p>
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <ShareBtn>Podeli</ShareBtn>
                <button onClick={() => { setDone(false); setForm({ ime: "", prezime: "", poruka: "" }); }}
                  style={{ background: "transparent", color: C.beige, border: `1px solid rgba(217,199,174,.4)`,
                    padding: "10px 18px", borderRadius: 999, fontSize: 14, cursor: "pointer" }}>
                  Još jednom
                </button>
              </div>
            </div>
          )}

          <div style={{ marginTop: 30, display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontFamily: FONT.serif, fontSize: 40, fontWeight: 700, color: C.lime }}>
              {count.toLocaleString("sr-RS")}
            </span>
            <span style={{ fontSize: 15, color: "rgba(243,235,221,.75)" }}>
              ljudi je već dalo zeleno svetlo
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Scena: zatamnjeni grad + taster; na "lit" pali se zeleno neon svetlo */
function Scene({ lit }) {
  return (
    <div style={{
      position: "relative", margin: "0 auto", width: "100%", maxWidth: 360, aspectRatio: "1/1",
      borderRadius: 24, overflow: "hidden",
      background: lit
        ? "radial-gradient(circle at 50% 42%, rgba(168,211,0,.25), #14150e 70%)"
        : "radial-gradient(circle at 50% 42%, #23241a, #0e0f08 75%)",
      transition: "background .8s ease",
      border: "1px solid rgba(217,199,174,.18)",
      filter: lit ? "none" : "grayscale(.5)",
    }}>
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: 120, height: 140, background: "#101109", borderRadius: 18,
        display: "flex", alignItems: "center", justifyContent: "center",
        border: "2px solid #26271c",
        boxShadow: lit ? "0 0 50px rgba(168,211,0,.5)" : "none", transition: "box-shadow .8s ease",
      }}>
        <div className={lit ? "glow-on" : ""} style={{
          animation: lit ? "pulseGlow 2.6s ease-in-out infinite" : "none",
          opacity: lit ? 1 : .25, transition: "opacity .6s ease",
        }}>
          <Ribbon size={70} color={lit ? C.lime : "#5b5e48"} />
        </div>
      </div>
      <div style={{ position: "absolute", bottom: "16%", left: "50%", transform: "translateX(-50%)", textAlign: "center" }}>
        <div style={{
          width: 70, height: 70, borderRadius: "50%",
          background: lit ? C.lime : "rgba(180,200,210,.35)",
          boxShadow: lit ? "0 0 30px rgba(168,211,0,.8)" : "inset 0 0 18px rgba(255,255,255,.2)",
          transition: "all .6s ease", margin: "0 auto", border: "3px solid rgba(255,255,255,.25)",
        }} />
        <div style={{ fontSize: 12, color: lit ? C.lime : "rgba(217,199,174,.6)", marginTop: 10, letterSpacing: ".5px", transition: "color .6s ease" }}>
          {lit ? "SVETLO GORI" : "led još nije otopljen"}
        </div>
      </div>
    </div>
  );
}
