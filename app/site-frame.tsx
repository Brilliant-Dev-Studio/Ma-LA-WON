"use client";
import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";
import Navigation from "./navigation";

export default function SiteFrame({
  children,
  footer,
}: {
  children: ReactNode;
  footer: ReactNode;
}) {
  const segment = useSelectedLayoutSegment();
  if (segment === "user-portal") return children;
  return (
    <>
      <Navigation />
      {children}
      {footer}
    </>
  );
}
