import type { ReactNode } from "react";
import { Typed } from "./Typed";

type Title = { before: string; em: string; after?: string };

/** Eyebrow + h2 (ember wipe) + brass rule. No side notes (global-decision §13). */
export function SectionHead({
  eyebrow,
  title,
  id,
  className = "",
  draw = true,
  children,
  after,
}: {
  eyebrow: string;
  title: Title;
  id: string;
  className?: string;
  draw?: boolean;
  children?: ReactNode;
  after?: ReactNode;
}) {
  return (
    <header className={`sec-head rv ${className}`}>
      <p className="lbl sec-no">
        <Typed text={eyebrow} />
      </p>
      <h2 id={id}>
        {title.before}
        <em>{title.em}</em>
        {title.after}
        {children}
      </h2>
      {after}
      {draw && <span className="draw" aria-hidden="true" />}
    </header>
  );
}
