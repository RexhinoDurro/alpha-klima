import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
};

/** Vertical rhythm for page sections. */
export function Section({ id, className = "", children, labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section-y ${className}`}>
      <div className="page-x">{children}</div>
    </section>
  );
}

type HeadingProps = {
  id?: string;
  title: string;
  sub?: string;
  className?: string;
  as?: "h1" | "h2";
};

/** Headline with an optional line of support, stacked (no split headers). */
export function SectionHeading({ id, title, sub, className = "", as = "h2" }: HeadingProps) {
  const Tag = as;
  return (
    <div className={`max-w-[44rem] ${className}`}>
      <Tag id={id} className={as === "h1" ? "type-display" : "type-h2"}>
        {title}
      </Tag>
      {sub ? <p className="type-lead mt-5 max-w-[38rem] text-muted">{sub}</p> : null}
    </div>
  );
}
