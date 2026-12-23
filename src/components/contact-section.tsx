"use client";

import { useState, type FormEvent } from "react";
import { ArrowIcon, HouseIcon, PhoneIcon, UploadIcon } from "@/components/icons";
import { ButtonLink } from "@/components/button-link";
import { SectionHeading } from "@/components/section-heading";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export function ContactSection() {
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("attachment");
    if (file instanceof File && file.size > MAX_FILE_SIZE) {
      setStatus({ type: "error", message: "Załącznik może mieć maksymalnie 10 MB." });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", { method: "POST", body: data });
      const result = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) throw new Error(result.error || "Nie udało się wysłać wiadomości. Spróbuj ponownie.");
      setStatus({ type: "success", message: result.message || "Wiadomość została wysłana." });
      form.reset();
      setFileName("");
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Nie udało się wysłać wiadomości. Spróbuj ponownie." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="contact-section" id="kontakt" aria-label="Kontakt — bezpłatne zapytanie ofertowe">
      <div className="container contact-layout">
        <div className="contact-intro">
          <SectionHeading
            className="contact-heading"
            label="Bezpłatne zapytanie ofertowe"
            icon={<HouseIcon />}
            title={<>Potrzebujesz wyceny instalacji do swojego domu?</>}
            description="Budujesz dom lub planujesz modernizację ogrzewania? Opisz swoją inwestycję i prześlij projekt. Skontaktujemy się z Tobą, aby ustalić zakres prac i przygotować ofertę."
          />
          <div className="contact-actions">
            <ButtonLink href="#formularz-kontaktowy" icon={<ArrowIcon />}>Zapytaj o wycenę</ButtonLink>
            <ButtonLink variant="outline" className="button--on-white" href="tel:+48572186526" icon={<PhoneIcon />} iconPosition="start">Zadzwoń: 572 186 526</ButtonLink>
          </div>
        </div>

        <form className="contact-form surface-card" id="formularz-kontaktowy" onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="contact-fields">
            <label className="contact-field"><span>Imię</span><input autoComplete="given-name" name="name" placeholder="Wpisz swoje imię" required /></label>
            <label className="contact-field"><span>Numer telefonu</span><input autoComplete="tel" name="phone" type="tel" placeholder="Wpisz numer telefonu" required /></label>
            <label className="contact-field contact-field--wide"><span>E-mail</span><input autoComplete="email" name="email" type="email" placeholder="Wpisz adres e-mail" required /></label>
            <label className="contact-field contact-field--wide"><span>Miejscowość inwestycji</span><input autoComplete="address-level2" name="city" placeholder="Wpisz miejscowość (np. Płońsk)" required /></label>
            <label className="contact-field"><span>Rodzaj instalacji</span><select name="installationType" defaultValue="" required><option value="" disabled>Wybierz rodzaj instalacji</option><option>Kompleksowa instalacja hydrauliczna i grzewcza</option><option>Ogrzewanie podłogowe</option><option>Pompa ciepła</option><option>Kotłownia gazowa</option><option>Instalacja centralnego ogrzewania</option><option>Inne</option></select></label>
            <label className="contact-field"><span>Planowany termin realizacji</span><select name="timeline" defaultValue=""><option value="" disabled>Wybierz termin realizacji</option><option>Jak najszybciej</option><option>W ciągu 3 miesięcy</option><option>W ciągu 6 miesięcy</option><option>Za ponad 6 miesięcy</option><option>Nie wiem</option></select></label>
            <label className="contact-field contact-field--wide"><span>Opis inwestycji</span><textarea name="description" placeholder="Opisz krótko swoją inwestycję (np. metraż domu, zakres prac, oczekiwania)" rows={3} required /></label>
            <label className="contact-field contact-field--wide"><span>Załącz projekt instalacji — opcjonalnie</span>
              <span className="contact-upload button--on-white"><UploadIcon className="contact-upload-icon" /><span className="contact-upload-copy"><span>{fileName || "Wybierz plik lub przeciągnij tutaj"}</span><small>PDF, DWG, JPG, PNG (maks. 10 MB)</small></span><input aria-label="Wybierz plik projektu instalacji" name="attachment" type="file" accept=".pdf,.dwg,.jpg,.jpeg,.png" onChange={(event) => setFileName(event.currentTarget.files?.[0]?.name || "")} /></span>
            </label>
            <label className="contact-honeypot" aria-hidden="true">Firma<input name="company" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <button className="button button--primary contact-submit" type="submit" disabled={submitting}>{submitting ? "Wysyłanie…" : "Wyślij zapytanie o wycenę"} {!submitting && <ArrowIcon />}</button>
          {status && <p className={`contact-status contact-status--${status.type}`} role="status" aria-live="polite">{status.message}</p>}
          <p className="contact-note">Możesz również <a href="tel:+48572186526">zadzwonić</a> i omówić zakres prac bezpośrednio.</p>
        </form>
      </div>
    </section>
  );
}
