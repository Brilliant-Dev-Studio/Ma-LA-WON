"use client";
import { useActionState, useState } from "react";
import { authenticate } from "../actions";
import styles from "../portal.module.css";
export default function LoginForm() {
  const [signup, setSignup] = useState(false);
  return (
    <div>
      <p className="hello">Inner Circle</p>
      <h1 className="display-title">
        {signup ? (
          <>
            Create your <em>account.</em>
          </>
        ) : (
          <>
            Welcome <em>back.</em>
          </>
        )}
      </h1>
      <p className="copy">
        {signup
          ? "Save your progress and access every course for free."
          : "Log in to pick up where you left off."}
      </p>
      <div className={styles.tabs}>
        {["Login", "Signup"].map((label, i) => (
          <button
            key={label}
            aria-pressed={signup === Boolean(i)}
            onClick={() => setSignup(Boolean(i))}
          >
            {label}
          </button>
        ))}
      </div>
      <Fields key={String(signup)} signup={signup} />
    </div>
  );
}
function Fields({ signup }: { signup: boolean }) {
  const [error, submit, pending] = useActionState(authenticate, "");
  const [show, toggle] = useState(false);
  return (
    <form action={submit} className={styles.form}>
      <input type="hidden" name="mode" value={signup ? "signup" : "login"} />
      {signup && (
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            placeholder="Enter your name"
            required
            maxLength={60}
          />
        </label>
      )}
      <label>
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={254}
        />
      </label>
      <div>
        <label htmlFor="password">Password</label>
        <div className={styles.password}>
          <input
            id="password"
            type={show ? "text" : "password"}
            name="password"
            autoComplete={signup ? "new-password" : "current-password"}
            placeholder={
              signup ? "At least 10 characters" : "Enter your password"
            }
            minLength={10}
            maxLength={128}
            required
          />
          <button type="button" onClick={() => toggle(!show)}>
            {show ? "Hide" : "Show"}
          </button>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      <button className={styles.submit} disabled={pending}>
        {pending
          ? "Please wait…"
          : signup
            ? "Create free account →"
            : "Log in →"}
      </button>
    </form>
  );
}
