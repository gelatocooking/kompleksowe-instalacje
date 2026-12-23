import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/icons";

type ServiceCardProps = { number: string; title: string; description: string; icon: ReactNode; featured?: boolean; action: string; image: string };

export function ServiceCard({ title, description, icon, featured = false, action, image }: ServiceCardProps) {
  return <article className={`service-card surface-card${featured ? " service-card--featured" : ""}`}><div className="service-card-top"><span className="service-icon" aria-hidden="true">{icon}</span><div className="service-copy"><h3>{title}</h3><p>{description}</p></div></div><div className={`service-image-placeholder${featured ? " service-image-placeholder--featured" : ""}`}><Image src={image} alt={title} fill sizes={featured ? "(max-width: 850px) 100vw, 35vw" : "(max-width: 850px) 100vw, 25vw"} className="service-photo" /></div><a className={`service-action${featured ? "" : " button--on-white"}`} href="mailto:kontakt@kompleksowe-instalacje.pl">{action}<ArrowIcon /></a></article>;
}





