import type { ElementType, ReactNode } from "react";

/** Comic caption box: paper ground, navy ink, mono uppercase, hard deep shadow. */
export function Caption({
  children,
  as: Tag = "p",
  className = "",
  id,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  return (
    <Tag className={`cap ${className}`} id={id}>
      {children}
    </Tag>
  );
}
