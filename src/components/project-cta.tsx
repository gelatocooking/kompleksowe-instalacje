import { ArrowIcon } from "@/components/icons";
import { ButtonLink } from "@/components/button-link";

type ProjectCTAProps = {
  title: string;
  description: string;
  href: string;
  action: string;
};

export function ProjectCTA({ title, description, href, action }: ProjectCTAProps) {
  return (
    <aside className="project-cta">
      <h3>{title}</h3>
      <p>{description}</p>
      <ButtonLink variant="light" className="project-cta-button button--on-blue" href={href} icon={<ArrowIcon />}>
        {action}
      </ButtonLink>
    </aside>
  );
}

