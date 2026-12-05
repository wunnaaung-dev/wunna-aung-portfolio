import type { CSSProperties, ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** panel ground: panel (default) · bg · paper (navy ink) */
  ground?: "panel" | "bg" | "paper";
  halftone?: boolean;
  rain?: boolean;
  /** grid-column / grid-row values on the 12-col PanelGrid, e.g. { col: "1 / 8", row: "1 / span 2" } */
  span?: { col?: string; row?: string };
  as?: ElementType;
  className?: string;
  [attr: `aria-${string}`]: string | undefined;
  id?: string;
};

/** Ink-bordered comic panel. Overlays are decorative pseudo-elements; all text stays real HTML. */
export function Panel({ children, ground = "panel", halftone, rain, span, as: Tag = "div", className = "", ...rest }: Props) {
  const style = { "--c": span?.col, "--r": span?.row } as CSSProperties;
  const cls = ["cp", `cp-${ground}`, halftone && "cp-ht", rain && "cp-rain", className].filter(Boolean).join(" ");
  return (
    <Tag className={cls} style={style} {...rest}>
      {children}
    </Tag>
  );
}
