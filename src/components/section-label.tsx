import type { ReactNode } from "react";

type SectionLabelProps = {
  icon: ReactNode;
  children: ReactNode;
  className?: string;
};

export function SectionLabel({ icon, children, className = "" }: SectionLabelProps) {
  return (
    <span className={`section-label section-label-with-icon ${className}`.trim()}>
      <span className="section-label-icon" aria-hidden="true">{icon}</span>
      <span>{children}</span>
    </span>
  );
}
