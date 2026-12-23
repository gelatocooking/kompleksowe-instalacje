import type { ReactNode } from "react";

type ReasonCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

export function ReasonCard({ icon, title, description }: ReasonCardProps) {
  return (
    <article className="reason-card surface-card">
      <span className="reason-card-icon" aria-hidden="true">{icon}</span>
      <div className="reason-card-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

