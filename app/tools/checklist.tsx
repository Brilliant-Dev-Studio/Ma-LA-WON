"use client";
import { useAccount } from "../account-context";
import { useEffect, useRef, useState } from "react";
const prompts = [
  "I can explain my reason for entering.",
  "I have defined my maximum risk.",
  "I have written down my exit plan.",
];

export default function Checklist() {
  const user = useAccount();
  const key = "mlw-journal-draft" + (user ? "-" + user.id : "");
  const field = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState("");
  useEffect(() => {
    const note = field.current!;
    try {
      note.value = localStorage.getItem(key) ?? "";
    } catch {
      note.readOnly = true;
      note.placeholder = "Browser storage unavailable.";
    }
  }, [key]);
  return (
    <div className="spread workspace">
      <form>
        <h2>Trading checklist</h2>
        {prompts.map((prompt) => (
          <label key={prompt}>
            <input type="checkbox" />
            {prompt}
          </label>
        ))}
        <button className="more" type="reset">
          Reset checklist ↺
        </button>
      </form>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          try {
            localStorage.setItem(key, field.current!.value);
            setStatus("Saved on this device.");
          } catch {
            setStatus("Couldn’t save. Copy your notes before leaving.");
          }
        }}
      >
        <h2>
          <label htmlFor="entry">Trading journal</label>
        </h2>
        <p className="copy">One working draft, saved in this browser only.</p>
        <textarea
          id="entry"
          ref={field}
          rows={6}
          onChange={() => setStatus("Unsaved changes")}
          placeholder="What did I see? What would change my mind?"
        />
        <button className="more">Save draft →</button>{" "}
        <span role="status">{status}</span>
      </form>
    </div>
  );
}
