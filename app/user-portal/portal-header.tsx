"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { logout } from "../actions";
import styles from "./dashboard.module.css";

export default function PortalHeader({
  name,
  tab,
}: {
  name: string;
  tab: string;
}) {
  const profile = useRef<HTMLDetailsElement>(null);
  return (
    <div className={styles.bar} role="banner">
      <Link
        href="/user-portal"
        aria-label="Inner Circle home"
        className={styles.logo}
      >
        <Image src="/icon.svg" width={84} height={27} alt="Ma La Won" />
      </Link>
      <nav aria-label="Student portal">
        <Link
          href="/user-portal/progress"
          aria-current={tab === "progress" ? "page" : undefined}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 18v-2a7.5 7.5 0 1 1 6 0v2H9Zm1 3h4m-2-3v-7m-2-1 2 1 2-1" />
          </svg>
          My Progress
        </Link>
        <Link
          href="/user-portal/library"
          aria-current={tab === "library" ? "page" : undefined}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15" />
          </svg>
          Library
        </Link>
        <details
          ref={profile}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget))
              e.currentTarget.open = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.currentTarget.open = false;
              e.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary aria-label={"Account for " + name}>
            <span>{name}</span>
            <b>{Array.from(name)[0]?.toUpperCase()}</b>
          </summary>
          <div
            className={styles.menu}
            onClick={() => {
              if (profile.current) profile.current.open = false;
            }}
          >
            <Link href="/user-portal">Inner Circle</Link>
            <Link href="/user-portal/settings">Settings</Link>
            <Link href="/">Main website ↗</Link>
            <form action={logout}>
              <button>Log out</button>
            </form>
          </div>
        </details>
      </nav>
    </div>
  );
}
