import { googleReviews, googleReviewsConfig } from "@/content/reviews";

function StarRow({ count }: { count: number }) {
  return (
    <div
      className="google-reviews__stars"
      style={{ display: "inline-flex", alignItems: "center", gap: "3px" }}
      aria-label={`${count} de 5 estrelas`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={index < count ? "#bd8045" : "none"}
          stroke="#bd8045"
          strokeWidth="1.6"
          style={{ display: "block", flexShrink: 0 }}
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export function GoogleReviews() {
  const featured = googleReviews.slice(0, 3);

  return (
    <section
      className="google-reviews-section"
      aria-labelledby="google-reviews-title"
      style={{
        background: "var(--paper)",
        borderTop: "1px solid var(--line)",
        padding: "clamp(56px, 7vw, 88px) 34px",
      }}
    >
      <div
        className="google-reviews__inner"
        style={{ maxWidth: "var(--container)", margin: "0 auto" }}
      >
        <div
          className="google-reviews__header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "32px",
            flexWrap: "wrap",
            marginBottom: "40px",
          }}
        >
          <div>
            <p className="eyebrow">{googleReviewsConfig.eyebrow}</p>
            <h2
              id="google-reviews-title"
              style={{
                margin: 0,
                fontFamily: 'var(--font-display), "Playfair Display", Georgia, serif',
                fontWeight: 500,
                fontSize: "clamp(34px, 4vw, 54px)",
                lineHeight: 1.02,
                letterSpacing: "-0.045em",
                color: "var(--coffee)",
              }}
            >
              {googleReviewsConfig.title}
            </h2>
            <p
              className="google-reviews__subtitle"
              style={{
                margin: "12px 0 0",
                maxWidth: "520px",
                color: "var(--muted)",
                fontSize: "15px",
                lineHeight: 1.65,
              }}
            >
              {googleReviewsConfig.subtitle}
            </p>
          </div>
          <div
            className="google-reviews__summary"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <div
              className="google-reviews__score"
              style={{ display: "flex", alignItems: "center", gap: "12px" }}
            >
              <strong
                style={{
                  fontFamily: 'var(--font-display), "Playfair Display", Georgia, serif',
                  fontWeight: 500,
                  fontSize: "38px",
                  lineHeight: 1,
                  color: "var(--coffee)",
                }}
              >
                {googleReviewsConfig.averageRating}
              </strong>
              <div>
                <StarRow count={5} />
                <span
                  style={{
                    display: "block",
                    fontSize: "12px",
                    color: "var(--muted)",
                    marginTop: "4px",
                  }}
                >
                  Perfil oficial no Google
                </span>
              </div>
            </div>
            <a
              className="button button-outline"
              href={googleReviewsConfig.reviewUrl}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              Ver ou avaliar no Google <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div
          className="google-reviews__grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
            alignItems: "stretch",
          }}
        >
          {featured.map((review) => (
            <article
              className="google-review-card"
              key={review.id}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "18px",
                padding: "28px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--line)",
                background: "var(--surface)",
              }}
            >
              <div
                className="google-review-card__top"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <StarRow count={review.rating} />
                {review.highlight && (
                  <span
                    className="google-review-card__tag"
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--camel-dark)",
                      background: "var(--paper-deep)",
                      padding: "4px 10px",
                      borderRadius: "999px",
                    }}
                  >
                    {review.highlight}
                  </span>
                )}
              </div>
              <p
                className="google-review-card__text"
                style={{
                  margin: 0,
                  color: "var(--ink)",
                  fontSize: "15px",
                  lineHeight: 1.68,
                  flex: 1,
                }}
              >
                “{review.text}”
              </p>
              <div
                className="google-review-card__author"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  paddingTop: "14px",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <strong style={{ fontSize: "14px", color: "var(--coffee)" }}>
                  {review.author}
                </strong>
                <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                  {review.dateLabel}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
