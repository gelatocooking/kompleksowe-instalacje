import Image from "next/image";
import { ArrowIcon, HouseIcon } from "@/components/icons";
import { SectionLabel } from "@/components/section-label";
import { ChecklistItem } from "@/components/checklist-item";
import { ProjectCTA } from "@/components/project-cta";

const installationScope = [
  "Instalację zimnej i ciepłej wody.",
  "Instalację centralnego ogrzewania.",
  "Rozprowadzenie kanalizacji wewnętrznej.",
  "Kotłownię gazową lub instalację z pompą ciepła.",
  "Instalację ogrzewania podłogowego.",
  "Przygotowanie instalacji pod wyposażenie sanitarne.",
];

export function NewBuildSection() {
  return (
    <section className="new-build-section" id="nowe-budownictwo">
      <div className="container">
        <div className="new-build-intro">
          <div className="new-build-copy">
            <SectionLabel className="eyebrow new-build-label" icon={<HouseIcon />}>Nowe budownictwo</SectionLabel>
            <h2>Budujesz dom? Powierz nam wykonanie instalacji od początku</h2>
            <p>Na etapie budowy warto zaplanować instalacje wodne, kanalizacyjne i grzewcze jako jeden spójny system.</p>
            <p>W ThermoArt wykonujemy kompleksowe instalacje w domach jednorodzinnych. Zakres prac ustalamy na podstawie projektu budynku, wybranego sposobu ogrzewania i Twoich potrzeb.</p>
          </div>
          <div className="new-build-image">
            <Image
              src="/hero-underfloor-heating.jpg"
              alt="Ogrzewanie podłogowe ułożone w budowanym domu"
              fill
              sizes="(max-width: 850px) 100vw, 48vw"
            />
          </div>
        </div>

        <h3 className="installation-scope-title">Co możemy wykonać w Twoim domu?</h3>
        <ul className="installation-scope-list">
          {installationScope.map((item) => <ChecklistItem key={item}>{item}</ChecklistItem>)}
        </ul>

        <ProjectCTA title="Masz już projekt domu?" description="Prześlij dokumentację. Omówimy zakres prac i przygotujemy wycenę instalacji." href="mailto:kontakt@kompleksowe-instalacje.pl" action="Prześlij projekt do wyceny" />
      </div>
    </section>
  );
}






