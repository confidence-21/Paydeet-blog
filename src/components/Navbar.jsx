
import { useState } from "react";

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" aria-hidden="true">
      <path d="m18 6-12 12M6 6l12 12" />
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (value) => {
    setSearch(value);

    window.dispatchEvent(
      new CustomEvent("blog-search", {
        detail: value
      })
    );
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#" className="logo">Paydeet.</a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <a href="/" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About Us</a>
        <a href="#blog" className="active-link" onClick={closeMenu}>Blog</a>
        <a href="#faq" onClick={closeMenu}>FAQs</a>
      </nav>

      <div className="nav-actions">
        <div className="search-box">
          <SearchIcon />
          <input
            type="text"
            placeholder="Find article"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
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
