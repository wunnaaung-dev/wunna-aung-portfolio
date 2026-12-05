import type { ReactNode } from "react";

/** Wine stamp with an ivory double border, rotated −6°. */
export function Stamp({ children, size = "sm", className = "" }: { children: ReactNode; size?: "sm" | "lg"; className?: string }) {
  return <span className={`stamp stamp-${size} ${className}`}>{children}</span>;
}
