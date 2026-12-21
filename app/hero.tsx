"use client";
import Image from "next/image";
import { useState } from "react";
import MarketGallery from "./market";
import { Arrow } from "./navigation";
export default function Hero() {
  const [ready, setReady] = useState(false);
  return (
    <div className={ready ? "home ready" : "home"}>
      <section className="hero" aria-label="Introduction">
        <MarketGallery start={ready} />
        <Image
          className="portrait"
          onLoad={() => setReady(true)}
          onError={() => setReady(true)}
          src="/ma-la-won.webp"
          alt="Ma La Won"
          width={1055}
          height={1491}
          sizes="(max-width: 680px) 95vw, 54vw"
          preload
        />
        <div className="intro">
          <div className="hello">
            <p>Trader · Educator · Entrepreneur</p>
            <p className="greeting">Hi, I’m Ma La Won.</p>
          </div>
          <h1>
            Beyond Trading.
            <br />
            Beyond Profits.
          </h1>
          <div className="actions">
            <div>
              <a className="primary" href="#academy">
                <Arrow /> Start Learning for Free
              </a>
              <p className="values">Education · Discipline · Growth</p>
            </div>
            <figure className="quote">
              <blockquote>
                “I help traders build <em>discipline</em>, understand risk and
                make <em>thoughtful decisions</em> in the markets.”
              </blockquote>
              <figcaption className="signature">Ma La Won</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
