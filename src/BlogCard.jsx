import { Clock, CalendarDays } from "lucide-react";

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
          <Clock size={13} />
          {readTime}
        </span>

        <span>
          <CalendarDays size={13} />
          {date}
        </span>
      </div>

    </article>
  );
}

export default BlogCard;