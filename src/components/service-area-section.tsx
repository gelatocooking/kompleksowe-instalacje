import { LocationPinIcon } from "@/components/icons";
import { SectionLabel } from "@/components/section-label";

type ServiceArea = { title: string };

const serviceAreas: ServiceArea[] = [
  { title: "Płońsk i okolice" },
  { title: "Ciechanów i okolice" },
  { title: "Brody" },
  { title: "Nasielsk" },
  { title: "Sochocin" },
  { title: "Warszawa i okolice — po uzgodnieniu zakresu inwestycji" },
];

function ServiceAreaListItem({ area, index }: { area: ServiceArea; index: number }) {
  return (
    <li className="service-area-item">
      <span className="service-area-number">{index + 1}.</span>
      <LocationPinIcon className="service-area-pin" aria-hidden="true" />
      <span className="service-area-name">{area.title}</span>
    </li>
  );
}

export function ServiceAreaSection() {
  return (
    <section className="service-area-section" id="lokalizacja">
      <div className="container service-area-layout">
        <div className="service-area-copy">
          <SectionLabel className="service-area-label" icon={<LocationPinIcon />}>Obszar działania</SectionLabel>
          <h2>Instalacje hydrauliczne w Płońsku, Ciechanowie i okolicach</h2>
          <p>Wykonujemy instalacje hydrauliczne i grzewcze w domach jednorodzinnych na terenie Płońska, Ciechanowa oraz okolicznych miejscowości.</p>
          <p>Realizujemy kompleksowe instalacje w nowych domach, montujemy pompy ciepła i wykonujemy kotłownie gazowe. Zakres prac i możliwość dojazdu ustalamy indywidualnie dla każdej inwestycji.</p>
        </div>
        <div className="service-area-list-wrap">
          <h3 className="service-area-subheading">Gdzie działamy?</h3>
          <ol className="service-area-list">
            {serviceAreas.map((area, index) => <ServiceAreaListItem key={area.title} area={area} index={index} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}

