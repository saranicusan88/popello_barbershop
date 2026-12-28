import { useLayoutEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import SocialLinks from "./components/SocialLinks";
import Navbar from "./components/Navbar.jsx";
import Booking from "./pages/Booking.jsx";
import Home from "./pages/Home.jsx";
import Gallery from "./pages/Gallery.jsx";
import Prices from "./pages/Prices.jsx";
import "./styles/App.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <span>Program: luni–sâmbătă, 8:00–19:00</span>
      <span>Telefon: <a href="tel:0720566337">0720566337</a></span>
      <SocialLinks />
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
  const navigate = useNavigate();
  const openBooking = () => navigate("/programare");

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
      <Navbar onBookingClick={openBooking} />

      <div className="page-transition" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programare" element={<Booking />} />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/preturi" element={<Prices />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
}
