import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar({ onBookingClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 40);

    window.addEventListener("scroll", updateNavbar, { passive: true });
    updateNavbar();

    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <Link className="navbar__brand" to="/" onClick={closeMenu}>
        POPELO
      </Link>

      <button
        className="navbar__toggle"
        type="button"
        aria-label={menuOpen ? "Închide meniul" : "Deschide meniul"}
        aria-expanded={menuOpen}
        aria-controls="navbar-links"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>

      <nav
        className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}
        id="navbar-links"
      >
        <Link to="/" onClick={closeMenu}>Acasă</Link>
        <Link to="/#servicii" onClick={closeMenu}>Servicii</Link>
        <Link to="/galerie" onClick={closeMenu}>Galerie</Link>
        <Link to="/preturi" onClick={closeMenu}>Prețuri</Link>
        <Link to="/#despre" onClick={closeMenu}>Contact</Link>
      </nav>

      <button
        className="navbar__booking"
        type="button"
        onClick={() => {
          closeMenu();
          onBookingClick();
        }}
      >
        Programează-te
      </button>
    </header>
  );
}