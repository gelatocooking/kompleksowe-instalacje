import { LocationPinIcon } from "@/components/icons";

type LocationCardProps = { title: string; featured?: boolean };

export function LocationCard({ title, featured = false }: LocationCardProps) {
  return (
    <article className={`location-card${featured ? " location-card--featured" : ""}`}>
      <LocationPinIcon className="location-card-icon" />
      <h3>{title}</h3>
    </article>
  );
}
