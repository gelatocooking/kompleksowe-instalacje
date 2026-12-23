import { PlumbingIcon, RadiatorIcon } from "@/components/icons";
import { SectionLabel } from "@/components/section-label";

const questions = [
  {
    question: "Ile kosztuje wykonanie instalacji hydraulicznej w nowym domu?",
    answer: "Koszt zależy od powierzchni budynku, liczby punktów wodnych, rodzaju ogrzewania i zakresu prac. Najdokładniejszą wycenę możemy przygotować po zapoznaniu się z projektem instalacji.",
  },
  {
    question: "Czy wykonujecie kompleksowe instalacje w nowych domach?",
    answer: "Tak. Możemy wykonać instalacje wodno-kanalizacyjne i grzewcze, ogrzewanie podłogowe oraz kotłownię. Zakres ustalamy na podstawie projektu i potrzeb inwestycji.",
  },
  {
    question: "Czy mogę zamówić samo ogrzewanie podłogowe?",
    answer: "Tak. Wykonujemy również samo ogrzewanie podłogowe. Przed wyceną ustalimy zakres, układ pomieszczeń i sposób współpracy instalacji ze źródłem ciepła.",
  },
  {
    question: "Czy montujecie pompy ciepła?",
    answer: "Tak. Dobieramy i montujemy pompy ciepła do domów jednorodzinnych, uwzględniając zapotrzebowanie budynku i współpracę z instalacją grzewczą.",
  },
  {
    question: "Czy wykonujecie kotłownie gazowe?",
    answer: "Tak. Wykonujemy kotłownie gazowe w domach jednorodzinnych. Zakres i dobór urządzeń ustalamy z inwestorem na podstawie projektu oraz potrzeb budynku.",
  },
  {
    question: "Jak przygotować się do wyceny instalacji?",
    answer: "Najlepiej przesłać projekt domu i instalacji oraz informacje o planowanym źródle ciepła. Jeśli projekt instalacji nie jest jeszcze gotowy, skontaktuj się z nami i omówimy potrzebne dane.",
  },
  {
    question: "Czy działacie poza Płońskiem?",
    answer: "Obsługujemy Płońsk, Ciechanów i okoliczne miejscowości. Dalsze lokalizacje, w tym Warszawę, ustalamy indywidualnie w zależności od zakresu inwestycji.",
  },
];

export function FaqSection() {
  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="faq-panel">
          <div className="faq-intro">
            <SectionLabel icon={<PlumbingIcon />}>Najczęstsze pytania</SectionLabel>
            <h2>Pytania o instalacje hydrauliczne i grzewcze</h2>
            <div className="faq-illustration" aria-hidden="true">
              <PlumbingIcon />
              <RadiatorIcon />
            </div>
          </div>
          <div className="faq-list">
            {questions.map(({ question, answer }, index) => (
              <details className="faq-item" key={question} open={index === 0}>
                <summary>{question}<span className="faq-toggle" aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
