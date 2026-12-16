
function ExternalLinkIcon() {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 3h7v7" />
      <path d="M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero">

      <img
        src="/hero.jpg"
        alt="Everyday banking experience"
        className="hero-image"
      />

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <div className="hero-top">
          <span className="recent-label">
            Most Recent
          </span>

          <span className="hero-date">
            06 January 2026
          </span>
        </div>

        <div className="hero-bottom">

          <a href="#featured-article" className="hero-link">
            <ExternalLinkIcon />
          </a>

          <h1>
            The Banking Experience of an
            Everyday User in Nigeria
          </h1>

          <p>
            In Nigeria, the daily banking experience of an
            everyday user can often be a frustrating ordeal.
            Many users encounter challenges with banking
            applications, transaction delays and unreliable
            financial services.
          </p>

        </div>
      </div>
    </section>
  );
}

export default Hero;
