"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import About from "./about";
import Insights from "./insights";
import Academy from "./academy";
import Courses from "./courses";
import MarketGallery from "./market";

const sections = {
  "Trading Tools": {
    title: "Trading checklist",
    text: "Review your plan before each trade.",
    items: [
      "I can explain my reason for entering.",
      "I have defined my maximum risk.",
      "I have written down my exit plan.",
    ],
  },
  "Inner Circle": {
    title: "Ma La Won’s Inner Circle",
    text: "Personal stories and conversations about trading, business and growth. The first edition is coming soon.",
  },
};

type Section = keyof typeof sections;

function Arrow() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState<Section>("Trading Tools");
  const menuButton = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const content = sections[section];

  function open(name: Section) {
    if (menu) menuButton.current?.focus();
    setSection(name);
    setMenu(false);
    dialog.current?.showModal();
  }

  return (
    <div
      className={ready ? "home ready" : "home"}
      id="home"
      onKeyDown={(e) => {
        if (menu && e.key === "Escape") {
          setMenu(false);
          menuButton.current?.focus();
        }
      }}
    >
      <header
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setMenu(false);
        }}
      >
        <div className="bar">
          <a href="#home" className="brand" onClick={() => setMenu(false)}>
            <Image src="/icon.svg" alt="Ma La Won" width={84} height={27} />
          </a>
          <button className="circle" onClick={() => open("Inner Circle")}>
            Inner Circle <Arrow />
          </button>
          <button
            ref={menuButton}
            className="toggle"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-controls="navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d={menu ? "M4 4l16 16M20 4 4 20" : "M2 5h20M2 12h20M2 19h20"}
              />
            </svg>
          </button>
          <nav
            id="navigation"
            className={menu ? "expanded" : ""}
            aria-label="Main"
          >
            <a href="#about" onClick={() => setMenu(false)}>
              About Me
            </a>
            <a href="#academy" onClick={() => setMenu(false)}>
              Trading Academy
            </a>
            <a href="#insights" onClick={() => setMenu(false)}>
              Market Insights
            </a>
            <button onClick={() => open("Trading Tools")}>Trading Tools</button>
          </nav>
        </div>
      </header>
      <main>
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
        <About />
        <Courses />
        <Academy />
        <Insights />
      </main>
      <dialog
        ref={dialog}
        aria-labelledby="panel-heading"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <button
            className="close"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          <h2 id="panel-heading">{content.title}</h2>
          <p>{content.text}</p>
          {"items" in content &&
            content.items.map((item) => (
              <label key={item}>
                <input type="checkbox" /> {item}
              </label>
            ))}
        </article>
      </dialog>
    </div>
  );
}
