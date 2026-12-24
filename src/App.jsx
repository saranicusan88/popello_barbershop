import { useLayoutEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import BookingDialog from "./components/BookingDialog.jsx";
import Home from "./pages/Home.jsx";
import Gallery from "./pages/Gallery.jsx";
import Prices from "./pages/Prices.jsx";
import "./styles/App.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <Link className="footer__brand" to="/">
        POPELO
      </Link>

      <p>Frizerie, styling și culoare pentru doamne și domni.</p>

      <div className="footer__links">
        <Link to="/#servicii">Servicii</Link>
        <Link to="/galerie">Galerie</Link>
        <Link to="/preturi">Prețuri</Link>
      </div>

      <p className="footer__contact">
        Telefon: completează numărul · Program: completează programul
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

function AppContent() {
  const location = useLocation();
  const [bookingOpen, setBookingOpen] = useState(false);

  useLayoutEffect(() => {
    if (location.hash) {
      const target = document.getElementById(
        decodeURIComponent(location.hash.slice(1)),
      );
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);

  return (
    <>
      <Navbar onBookingClick={() => setBookingOpen(true)} />

      <div className="page-transition" key={location.pathname}>
        <Routes>
          <Route
            path="/"
            element={<Home onBookingClick={() => setBookingOpen(true)} />}
          />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/preturi" element={<Prices />} />
        </Routes>
      </div>

      <Footer />
      {bookingOpen && (
        <BookingDialog onClose={() => setBookingOpen(false)} />
      )}
    </>
  );
}