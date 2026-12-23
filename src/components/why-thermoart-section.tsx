import { ArrowIcon, BlueprintIcon, CalendarIcon, HouseIcon, LayersIcon, MessageIcon } from "@/components/icons";
import { ReasonCard } from "@/components/reason-card";
import { SectionLabel } from "@/components/section-label";
import { ButtonLink } from "@/components/button-link";

const reasons = [
  {
    icon: <CalendarIcon />,
    title: "Doświadczenie w instalacjach",
    description: "Od 15 lat działamy w branży hydraulicznej i grzewczej. Wykonujemy instalacje w domach jednorodzinnych oraz budynkach użytkowych.",
  },
  {
    icon: <HouseIcon />,
    title: "Kompleksowy zakres prac",
    description: "W jednym miejscu zamówisz instalacje wodno-kanalizacyjne, ogrzewanie podłogowe i montaż źródła ciepła.",
  },
  {
    icon: <LayersIcon />,
    title: "Wycena dopasowana do projektu",
    description: "Przed rozpoczęciem prac ustalamy zakres instalacji i przygotowujemy wycenę uwzględniającą potrzeby Twojego budynku.",
  },
  {
    icon: <MessageIcon />,
    title: "Jasne ustalenia",
    description: "Omawiamy zakres i kolejność prac, aby łatwiej było zaplanować kolejne etapy budowy.",
  },
];

export function WhyThermoArtSection() {
  return (
    <section className="why-thermoart-section" id="dlaczego-thermoart">
      <div className="container">
        <div className="why-thermoart-heading">
          <SectionLabel className="why-thermoart-label" icon={<BlueprintIcon />}>O firmie</SectionLabel>
          <h2>Dlaczego warto powierzyć nam instalacje?</h2>
        </div>
        <div className="reason-grid">
          {reasons.map((reason) => <ReasonCard key={reason.title} {...reason} />)}
        </div>
        <ButtonLink className="why-thermoart-cta" href="#o-nas" icon={<ArrowIcon />}>Poznaj ThermoArt</ButtonLink>
      </div>
    </section>
  );
}



