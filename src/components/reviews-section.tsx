import { ArrowIcon, MessageIcon } from "@/components/icons";
import { ReviewCard } from "@/components/review-card";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/button-link";

const reviews = [
  {
    author: "Dawid Bisialski",
    quote: "Porządny fachowiec z dużym doświadczeniem… Polecam.",
  },
  {
    author: "Michał Chrzanowski",
    quote: "Usługi wykonywane na wysokim poziomie, terminowo…",
  },
  {
    author: "Mariusz Zuchowski",
    quote: "Fachowo i profesjonalnie. Bardzo polecam.",
  },
];

export function ReviewsSection() {
  return (
    <section className="reviews-section" id="opinie">
      <div className="container">
        <SectionHeading
          className="reviews-heading"
          align="center"
          size="standard"
          label="Opinie klientów"
          icon={<MessageIcon />}
          title="Co mówią o nas klienci?"
          description="Zobacz opinie osób, które powierzyły nam wykonanie instalacji hydraulicznych i grzewczych."
        />
        <div className="review-grid">
          {reviews.map((review) => <ReviewCard key={review.author} {...review} />)}
        </div>
        <ButtonLink
          className="reviews-cta"
          variant="primary"
          href="https://www.google.com/search?q=ThermoArt+P%C5%82o%C5%84sk+opinie"
          icon={<ArrowIcon />}
          ariaLabel="Zobacz opinie o ThermoArt w Google — otwiera się w nowej karcie"
        >
          Zobacz opinie w Google
        </ButtonLink>
      </div>
    </section>
  );
}
