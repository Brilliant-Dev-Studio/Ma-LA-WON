import type { ComponentProps } from "react";
import styles from "./desk.module.css";

// Dukascopy permits only HTTPS ancestors. These tools mount on selection.
export default function DukascopyFrame({
  description,
  fallback,
  ...props
}: ComponentProps<"iframe"> & {
  description: string;
  fallback?: React.ReactNode;
}) {
  const embedded =
    typeof window !== "undefined" && window.location.protocol === "https:";
  return (
    <>
      {embedded ? <iframe {...props} /> : fallback}
      <div className={styles.launch}>
        {!embedded && !fallback && <p>{description}</p>}
        <a href={props.src} target="_blank" rel="noopener noreferrer">
          Open in Dukascopy ↗
        </a>
      </div>
    </>
  );
}
