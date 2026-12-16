
function ClockIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function BlogCard({ image, title, description, date, readTime }) {
  return (
    <article className="blog-card">

      <a href="#article" className="blog-image-link">
        <img
          src={image}
          alt={title}
          className="blog-image"
        />
      </a>

      <div className="blog-meta">
        <span>Paydeet Marketing Team</span>
        <span>•</span>
        <span>Tech Learn</span>
      </div>

      <a href="#article" className="blog-title">
        <h3>{title}</h3>
      </a>

      <p className="blog-description">
        {description}
      </p>

      <div className="blog-details">
        <span>
          <ClockIcon />
          {readTime}
        </span>

        <span>
          <CalendarIcon />
          {date}
        </span>
      </div>

    </article>
  );
}

export default BlogCard;
