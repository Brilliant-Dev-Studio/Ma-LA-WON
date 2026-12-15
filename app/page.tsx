"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import MarketGallery from "./market";

const sections = {
  "About Me": {
    title: "Hi, I’m Ma La Won.",
    text: "I’m a trader, educator and entrepreneur. I teach traders to build discipline, think through risk and learn from the decisions they make.",
  },
  "Trading Academy": {
    title: "Start with a trading journal",
    text: "A free exercise for your first lesson. Choose a past trade and write down three things.",
    items: [
      "What did you notice before entering?",
      "What would have changed your mind?",
      "What will you do differently next time?",
    ],
  },
  "Market Insights": {
    title: "Market Insights",
    text: "Gold analysis, weekly market outlooks and economic events will be published here.",
  },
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
  const [section, setSection] = useState<Section>("About Me");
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
            {(
              [
                "About Me",
                "Trading Academy",
                "Market Insights",
                "Trading Tools",
              ] as const
            ).map((name) => (
              <button key={name} onClick={() => open(name)}>
                {name}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main className="hero">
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
          <p className="hello">Hi, I’m Ma La Won</p>
          <h1>
            Beyond Trading.
            <br />
            Beyond Profits.
          </h1>
          <div className="actions">
            <button className="primary" onClick={() => open("Trading Academy")}>
              <Arrow /> Start Learning for Free
            </button>
            <figure className="quote">
              <blockquote>
                “I help traders build <em>discipline</em>, understand risk and
                make <em>thoughtful decisions</em> in the markets.”
              </blockquote>
              <figcaption className="signature">Ma La Won</figcaption>
            </figure>
          </div>
        </div>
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
            content.items.map((item) =>
              section === "Trading Tools" ? (
                <label key={item}>
                  <input type="checkbox" /> {item}
                </label>
              ) : (
                <p key={item}>• {item}</p>
              ),
            )}
        </article>
      </dialog>
    </div>
  );
}
