import type { ReactNode } from "react";

/** 12-column panel page on --deep with 14px gutters; every panel goes full width below 820px. */
export function PanelGrid({ children, className = "", ...rest }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`cgrid ${className}`} {...rest}>
      {children}
    </div>
  );
}
