import type { ReactNode } from "react";
import { SectionLabel } from "@/components/section-label";

type SectionHeadingProps = {
  label: string;
  icon: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  size?: "feature" | "standard" | "compact";
  className?: string;
};

export function SectionHeading({
  label,
  icon,
  title,
  description,
  align = "left",
  size = "standard",
  className = "",
}: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading--${align} section-heading--${size} ${className}`.trim()}>
      <SectionLabel icon={icon}>{label}</SectionLabel>
      <h2 className="section-heading-title">{title}</h2>
      {description ? <p className="section-heading-description">{description}</p> : null}
    </header>
  );
}

