"use client";

import type { ReactNode } from "react";
import { useReveal } from "../use-reveal";

export default function JourneyStep({ children }: { children: ReactNode }) {
  const step = useReveal<HTMLLIElement>();
  return <li ref={step}>{children}</li>;
}
