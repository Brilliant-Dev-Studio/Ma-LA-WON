"use client";
import { useAccount } from "./account-context";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
const links = [
  ["/", "Home"],
  ["/about", "About Me"],
  ["/academy", "Trading Academy"],
  ["/insights", "Market Insights"],
  ["/tools", "Trading Tools"],
];
export function Arrow() {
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

export default function Navigation() {
  const [menu, setMenu] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const user = useAccount();
  const path = usePathname();
  return (
    <header
      onKeyDown={(e) => {
        if (menu && e.key === "Escape") {
          setMenu(false);
          menuButton.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
      }}
    >
      <div className="bar">
        <Link href="/" className="brand" onClick={() => setMenu(false)}>
          <Image src="/icon.svg" alt="Ma La Won" width={84} height={27} />
        </Link>
        <div className="accountLinks">
          <Link
            className="circle"
            href="/inner-circle"
            aria-current={path === "/inner-circle" ? "page" : undefined}
            onClick={() => setMenu(false)}
          >
            Inner Circle <Arrow />
          </Link>
          <Link
            className="accountLink"
            href={user ? "/user-portal" : "/login"}
            onClick={() => setMenu(false)}
          >
            {user ? "My Portal" : "Login / Signup"}
          </Link>
        </div>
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
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </Link>
          ))}{" "}
        </nav>
      </div>
    </header>
  );
}
