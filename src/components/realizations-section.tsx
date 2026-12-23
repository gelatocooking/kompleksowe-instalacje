import Image from "next/image";
import { ArrowIcon, GalleryIcon } from "@/components/icons";
import { SectionLabel } from "@/components/section-label";

type Realization = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

const realizations: Realization[] = [
  {
    title: "Kompleksowa instalacja w domu jednorodzinnym",
    description: "Instalacje wodno-kanalizacyjne i grzewcze",
    image: "/services/central-heating.jpg",
    imageAlt: "Instalacja hydrauliczna i grzewcza w domu jednorodzinnym",
    featured: true,
  },
  {
    title: "Ogrzewanie podłogowe w nowym domu",
    description: "Montaż instalacji i rozdzielaczy",
    image: "/services/underfloor-generated.jpg",
    imageAlt: "Rury ogrzewania podłogowego ułożone w nowym domu",
  },
  {
    title: "Kotłownia gazowa w domu jednorodzinnym",
    description: "Montaż kotła i wykonanie instalacji grzewczej",
    image: "/services/gas-boiler.jpg",
    imageAlt: "Kocioł gazowy i instalacja grzewcza w kotłowni",
  },
];

function RealizationCard({ realization }: { realization: Realization }) {
  return (
    <article className={`realization-card surface-card${realization.featured ? " realization-card--featured" : ""}`}>
      <div className="realization-image">
        <Image src={realization.image} alt={realization.imageAlt} fill sizes={realization.featured ? "(max-width: 850px) 100vw, 48vw" : "(max-width: 850px) 100vw, 26vw"} />
      </div>
      <div className="realization-copy">
        <h3>{realization.title}</h3>
        <p>{realization.description}</p>
        <a className="realization-link" href="#uslugi">Zobacz realizację <ArrowIcon /></a>
      </div>
    </article>
  );
}

export function RealizationsSection() {
  return (
    <section className="realizations-section" id="realizacje">
      <div className="container">
        <header className="realizations-heading">
          <SectionLabel className="realizations-label" icon={<GalleryIcon />}>Nasze realizacje</SectionLabel>
          <h2>Zobacz, jak wykonujemy instalacje</h2>
          <p>Przedstawiamy wybrane realizacje instalacji hydraulicznych i grzewczych. Zobacz wykonane ogrzewanie podłogowe, kotłownie i instalacje w nowych domach.</p>
        </header>
        <div className="realizations-grid">
          {realizations.map((realization) => <RealizationCard key={realization.title} realization={realization} />)}
        </div>
      </div>
    </section>
  );
}


