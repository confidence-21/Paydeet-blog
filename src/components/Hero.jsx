import { ExternalLink } from "lucide-react";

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
            <ExternalLink size={23} />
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