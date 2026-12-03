import type { ReactNode } from "react";

type Props = { id: string; title: string; sub?: string; as?: "h1" | "h2"; children?: ReactNode };

/** Centered section header: title and one sentence on the page's vertical axis. */
export function SectionHead({ id, title, sub, as = "h2", children }: Props) {
  const Tag = as;
  return (
    <div data-reveal className="mx-auto max-w-[48rem] text-center">
      <Tag id={id} className={as === "h1" ? "type-h1" : "type-h2"}>{title}</Tag>
      {sub ? <p className="type-lead mx-auto mt-5 max-w-[56ch] text-muted">{sub}</p> : null}
      {children}
    </div>
  );
}
