import Image from "next/image";
import { ChevronRightIcon, EmailIcon, LocationPinIcon, PhoneIcon } from "@/components/icons";

type FooterService = { number: string; title: string };

type SiteFooterProps = {
  services: FooterService[];
};

const quickLinks = [
  ["O nas", "#dlaczego-thermoart"],
  ["Realizacje", "#realizacje"],
  ["Opinie", "#opinie"],
  ["Kontakt", "#kontakt"],
];

export function SiteFooter({ services }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <a className="footer-brand" href="#start" aria-label="ThermoArt — strona główna">
            <Image src="/thermoart-logo-white.png" alt="ThermoArt — instalacje hydrauliczne i grzewcze" width={479} height={320} />
          </a>

          <section className="footer-group" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title">Kontakt</h2>
            <ul className="footer-list footer-contact-list">
              <li><PhoneIcon /><a href="tel:+48572186526">+48 572 186 526</a></li>
              <li><EmailIcon /><a href="mailto:kontakt@kompleksowe-instalacje.pl">kontakt@kompleksowe-instalacje.pl</a></li>
              <li><LocationPinIcon /><span>Płońsk, Ciechanów i okolice</span></li>
            </ul>
          </section>

          <nav className="footer-group" aria-labelledby="footer-offer-title">
            <h2 id="footer-offer-title">Oferta</h2>
            <ul className="footer-list">
              {services.map((service) => (
                <li key={service.number}><ChevronRightIcon /><a href="#uslugi">{service.title}</a></li>
              ))}
            </ul>
          </nav>

          <nav className="footer-group" aria-labelledby="footer-shortcuts-title">
            <h2 id="footer-shortcuts-title">Na skróty</h2>
            <ul className="footer-list">
              {quickLinks.map(([label, href]) => (
                <li key={href}><ChevronRightIcon /><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom"><span>ThermoArt</span></div>
      </div>
    </footer>
  );
}
