
import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";

function BlogSection() {
  const [search, setSearch] = useState("");

  const blogs = [
    {
      image: "/hero.jpg",
      title: "The Banking Experience of an Everyday User in Nigeria",
      description:
        "Explore the everyday banking experiences of Nigerians and the challenges users encounter.",
      date: "06 January 2026",
      readTime: "5 min read"
    },
    {
      image: "/blog1.jpg",
      title: "The Future of Banking and Finance",
      description:
        "Discover how technology is transforming banking and financial services.",
      date: "12 January 2026",
      readTime: "4 min read"
    },
    {
      image: "/blog2.jpg",
      title: "Unlocking the Powers of Paydeet",
      description:
        "Learn how Paydeet helps users manage and organise their banking information.",
      date: "18 January 2026",
      readTime: "3 min read"
    },
    {
      image: "/blog3.jpg",
      title: "Getting Started with Paydeet",
      description:
        "A simple guide to getting started and making the most of Paydeet.",
      date: "22 January 2026",
      readTime: "4 min read"
    }
  ];

  useEffect(() => {
    const handleSearch = (event) => {
      setSearch(event.detail);
    };

    window.addEventListener("blog-search", handleSearch);

    return () => {
      window.removeEventListener("blog-search", handleSearch);
    };
  }, []);

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="blog-section" id="blog">

      <h2>Recent blog posts</h2>

      <div className="blog-grid">

        {filteredBlogs.map((blog, index) => (
          <BlogCard
            key={index}
            image={blog.image}
            title={blog.title}
            description={blog.description}
            date={blog.date}
            readTime={blog.readTime}
          />
        ))}

      </div>

      {filteredBlogs.length === 0 && (
        <p className="no-results">
          No blog posts found.
        </p>
      )}

    </section>
  );
}

export default BlogSection;
