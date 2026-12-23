import Image from "next/image";
import { NewBuildSection } from "@/components/new-build-section";
import { ArrowIcon, BlueprintIcon, BoilerIcon, ExperienceIcon, HeatPumpIcon, HouseIcon, LocationPinIcon, PhoneIcon, PlumbingIcon, RadiatorIcon, UnderfloorHeatingIcon } from "@/components/icons";
import { ServiceCard } from "@/components/service-card";
import { SiteHeader } from "@/components/site-header";
import { WhyThermoArtSection } from "@/components/why-thermoart-section";
import { ServiceAreaSection } from "@/components/service-area-section";
import { RealizationsSection } from "@/components/realizations-section";
import { ReviewsSection } from "@/components/reviews-section";
import { FaqSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button-link";

const services = [
  { number: "01", icon: <PlumbingIcon />, title: "Kompleksowe instalacje hydrauliczne", description: "Wykonujemy instalacje wodno-kanalizacyjne i grzewcze w nowych domach. Przygotowujemy projekt, dobieramy materiały i realizujemy kompletne wyposażenie łazienek, kuchni oraz kotłowni.", action: "Zobacz instalacje hydrauliczne", image: "/hero-underfloor-heating.jpg", featured: true },
  { number: "02", icon: <UnderfloorHeatingIcon />, title: "Ogrzewanie podłogowe", description: "Projektujemy i wykonujemy ogrzewanie podłogowe dopasowane do układu pomieszczeń i źródła ciepła, zapewniając równomierny komfort cieplny i niskie zużycie energii.", image: "/services/underfloor-generated.jpg", action: "Zobacz ogrzewanie podłogowe" },
  { number: "03", icon: <BoilerIcon />, title: "Kotłownie gazowe", description: "Wykonujemy nowoczesne kotłownie gazowe w nowych i modernizowanych domach. Pomagamy dobrać odpowiedni kocioł oraz elementy instalacji CO i ciepłej wody użytkowej.", image: "/services/gas-boiler.jpg", action: "Zobacz kotłownie gazowe" },
  { number: "04", icon: <HeatPumpIcon />, title: "Montaż pomp ciepła", description: "Dobieramy i montujemy pompy ciepła do domów jednorodzinnych, uwzględniając zapotrzebowanie budynku, sposób przygotowania ciepłej wody i współpracę z ogrzewaniem.", image: "/services/heat-pump.jpg", action: "Zobacz montaż pomp ciepła" },
  { number: "05", icon: <RadiatorIcon />, title: "Instalacje centralnego ogrzewania", description: "Wykonujemy nowe instalacje CO i modernizujemy istniejące systemy, aby zapewnić efektywne, niezawodne i energooszczędne ogrzewanie całego domu.", action: "Zobacz instalacje CO", image: "/services/central-heating.jpg" },
];

export default function Home() {
  return <>
    <SiteHeader />
    <main>
      <section className="hero" id="start">
        <div className="hero-main">
          <div className="hero-copy">
            <span className="hero-location"><LocationPinIcon /> Płońsk, Ciechanów i okolice</span>
            <h1>Instalacje hydrauliczne i grzewcze w nowych domach</h1>
            <p className="hero-description">Budujesz dom? Wykonamy kompleksową instalację wodno-kanalizacyjną, ogrzewanie podłogowe oraz kotłownię z kotłem gazowym lub pompą ciepła.</p>
            <p className="hero-description hero-description-secondary">Od pierwszej konsultacji po montaż i odbiór instalacji. Przygotujemy wycenę dopasowaną do projektu Twojego domu.</p>
            <div className="hero-actions"><ButtonLink variant="light" href="mailto:kontakt@kompleksowe-instalacje.pl" icon={<ArrowIcon />}>Zapytaj o wycenę</ButtonLink><ButtonLink variant="phone" className="button--on-blue" href="tel:+48572186526" icon={<PhoneIcon />} iconPosition="start">Zadzwoń: 572 186 526</ButtonLink></div>
            <p className="hero-note"><BlueprintIcon /> Masz projekt instalacji? Prześlij go razem z zapytaniem.</p>
          </div>
          <div className="hero-visual"><Image src="/hero-underfloor-heating.jpg" alt="Ogrzewanie podłogowe wykonane w nowym domu" fill priority sizes="(max-width: 850px) 100vw, 51vw" className="hero-image" /></div>
        </div>
        <div className="hero-benefits"><div className="container benefits-grid"><div className="benefit-item"><HouseIcon className="benefit-icon" /><strong>Kompleksowe instalacje<br />w nowych domach</strong></div><div className="benefit-item"><ExperienceIcon className="benefit-icon" /><strong>15 lat<br />doświadczenia</strong></div><div className="benefit-item"><BlueprintIcon className="benefit-icon" /><strong>Wycena na<br />podstawie projektu</strong></div><div className="benefit-item"><LocationPinIcon className="benefit-icon" /><strong>Płońsk, Ciechanów<br />i okolice</strong></div></div></div>
      </section>

      <section className="services-section" id="uslugi"><div className="container"><SectionHeading className="services-intro" align="center" size="feature" label="Nasze usługi" icon={<HouseIcon />} title={<>Instalacje hydrauliczne i grzewcze<br />dopasowane do Twojego domu</>} description="Realizujemy instalacje w nowych domach jednorodzinnych oraz modernizujemy istniejące systemy. Dobieramy rozwiązania do potrzeb budynku, przygotowujemy projekt, dostarczamy materiały i wykonujemy kompletny montaż, aby zapewnić komfort, bezpieczeństwo i efektywność energetyczną przez lata." /><div className="service-grid">{services.map((service) => <ServiceCard key={service.number} {...service} />)}</div><ButtonLink className="offer-cta" href="mailto:kontakt@kompleksowe-instalacje.pl" icon={<ArrowIcon />}>Zapytaj o wycenę instalacji</ButtonLink></div></section>

      <NewBuildSection />
      <ServiceAreaSection />

      <WhyThermoArtSection />




      <RealizationsSection />
      <ReviewsSection />
      <FaqSection />
      <ContactSection />
    </main>
    <SiteFooter services={services} />
    <a className="floating-phone" href="tel:+48572186526" aria-label="Zadzwoń: +48 572 186 526"><PhoneIcon /><span>+48 572 186 526</span></a>
  </>;
}








