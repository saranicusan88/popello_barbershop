import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar({ onBookingClick, user }) {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsidePress = (event) => {
      if (menuRef.current?.contains(event.target) || toggleRef.current?.contains(event.target)) return;
      setMenuOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsidePress, true);
    return () => document.removeEventListener("pointerdown", handleOutsidePress, true);
  }, [menuOpen]);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);
    const updateNavbar = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY === previousY) return;
      setHidden(currentY > previousY);
      previousY = currentY;
    };

    window.addEventListener("scroll", updateNavbar, { passive: true });

    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`navbar ${hidden && !menuOpen ? "navbar--hidden" : ""}`}
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          closeMenu();
          toggleRef.current.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onFocus={() => setHidden(false)}
    >
      <Link className="navbar__brand" to="/" onClick={closeMenu}>
        CAPPELLO
      </Link>

      <button
        ref={toggleRef}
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
        aria-label="Navigare principală"
        ref={menuRef}
        className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}
        id="navbar-links"
      >
        <Link to="/" onClick={closeMenu}>Acasă</Link>
        <Link to="/#servicii" onClick={closeMenu}>Servicii</Link>
        <Link to="/galerie" onClick={closeMenu}>Galerie</Link>
        <Link to="/preturi" onClick={closeMenu}>Prețuri</Link>
        <Link to="/#despre" onClick={closeMenu}>Contact</Link>
      </nav>

      <div className="navbar__actions">
        <Link className="navbar__login" to="/cont" onClick={closeMenu}>
          {user ? "Contul meu" : "Intră în cont"}
        </Link>
      <button
        className="navbar__booking button--booking"
        type="button"
        onClick={() => {
          closeMenu();
          onBookingClick();
        }}
      >
        Programează-te
      </button>
      </div>
    </header>
  );
}
