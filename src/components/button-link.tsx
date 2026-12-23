import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "phone" | "outline";
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  className?: string;
  ariaLabel?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  iconPosition = "end",
  className = "",
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <a className={`button button--${variant} ${className}`.trim()} href={href} aria-label={ariaLabel}>
      {icon && iconPosition === "start" ? icon : null}
      {children}
      {icon && iconPosition === "end" ? icon : null}
    </a>
  );
}
