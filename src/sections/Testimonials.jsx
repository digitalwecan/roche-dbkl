import React, { useState } from "react";
import { C } from "../theme/theme.js";
import { Reveal, Ribbon } from "../components/shared.jsx";

const VIDEO = `${import.meta.env.BASE_URL}video/prica-pacijenta.mp4`;
const POSTER = `${import.meta.env.BASE_URL}video/prica-pacijenta.jpg`;

export default function Testimonials() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="price" className="section stories grain">
      <span className="stories__quote" aria-hidden="true">”</span>
      <div className="container">
        <Reveal className="sec-head">
          <h2 className="h-section">Iza svakog broja <em>stoji život</em></h2>
          <p className="lead">
            Priče ljudi koji su prošli kroz dijagnozu DBKL-a i njihovih lekara — o tome šta znači dobiti šansu na vreme.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className={`video-card ${playing ? "is-playing" : ""}`}>
            {playing ? (
              <video
                className="video-card__video"
                src={VIDEO}
                poster={POSTER}
                controls
                autoPlay
                playsInline
                preload="auto"
              />
            ) : (
              <>
                <img className="video-card__poster" src={POSTER} alt="" width="1600" height="900" loading="lazy" />
                <div className="video-card__ribbon" aria-hidden="true">
                  <Ribbon size={520} color={C.cream} />
                </div>

                <button className="play-btn" aria-label="Pustite video priču pacijenta" onClick={() => setPlaying(true)}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5Z" />
                  </svg>
                </button>

                <span className="video-card__chip">Pogledajte priču pacijenta</span>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
