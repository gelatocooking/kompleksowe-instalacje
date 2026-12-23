import Image from "next/image";
import { PhoneIcon } from "@/components/icons";
import { ButtonLink } from "@/components/button-link";

const links = [["Usługi", "#uslugi"], ["O nas", "#dlaczego-thermoart"], ["Lokalizacja", "#lokalizacja"], ["Opinie", "#opinie"], ["Kontakt", "mailto:kontakt@kompleksowe-instalacje.pl"]];

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z"/></svg>;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="header-logo" href="#start" aria-label="ThermoArt — strona główna">
          <Image src="/thermoart-logo-white.png" alt="ThermoArt" width={500} height={500} priority />
        </a>
        <nav className="main-nav" aria-label="Nawigacja główna">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <ButtonLink variant="light" className="header-quote button--on-blue" href="mailto:kontakt@kompleksowe-instalacje.pl">Bezpłatna wycena</ButtonLink>
          <a className="header-phone" href="tel:+48572186526" aria-label="Zadzwoń: 572 186 526"><PhoneIcon /></a>
          <a className="header-facebook" href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="ThermoArt na Facebooku"><FacebookIcon /></a>
        </nav>
      </div>
    </header>
  );
}




