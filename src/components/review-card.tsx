type ReviewCardProps = {
  quote?: string;
  author?: string;
};

function GoogleMark() {
  return (
    <div className="review-google" aria-label="Google">
      <span className="review-google-g" aria-hidden="true">G</span>
      <span aria-hidden="true">Google</span>
    </div>
  );
}

function ReviewerIcon() {
  return (
    <svg className="review-author-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="14" r="9" />
      <path d="M7 42v-4a13 13 0 0 1 13-13h8a13 13 0 0 1 13 13v4H7Z" />
    </svg>
  );
}

export function ReviewCard({ quote, author }: ReviewCardProps) {
  return (
    <article className="review-card surface-card">
      <GoogleMark />
      <p className="review-quote">{quote || "Miejsce na autentyczną opinię Google"}</p>
      <div className="review-author">
        <ReviewerIcon />
        <span>{author || "Autor opinii"}</span>
      </div>
    </article>
  );
}
