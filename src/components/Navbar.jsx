import { Search, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <header className="navbar">
      <a href="#" className="logo">Paydeet.</a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <a href="/">Home</a>
        <a href="#about">About Us</a>
        <a href="#blog" className="active-link">Blog</a>
        <a href="#faq">FAQs</a>
      </nav>

      <div className="nav-actions">
        <div className="search-box">
          <Search size={17} />
          <input
            type="text"
            placeholder="Find article"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              window.dispatchEvent(
                new CustomEvent("blog-search", {
                  detail: e.target.value
                })
              );
            }}
          />
        </div>

        <a href="#get-started" className="nav-button">
          Get Started
        </a>
      </div>
    </header>
  );
}

export default Navbar;