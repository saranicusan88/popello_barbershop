import { useRef, useLayoutEffect, useState } from "react";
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
import Account from "./pages/Account";
import { demoBookings } from "./demo";
import "./styles/App.css";
import "./styles/Account.css";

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
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState(demoBookings);
  const account = <Account user={user} setUser={setUser} bookings={bookings} setBookings={setBookings} />;
  const openBooking = () => navigate(user?.role === "staff" ? "/cont" : "/programare");

  const previous = useRef(location);

  useLayoutEffect(() => {
    const heading = document.querySelector("main h1");
    document.title = `${heading?.textContent ?? "Acasă"} | Cappello`;
    const navigateFocus = previous.current !== location;
    previous.current = location;
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      target?.scrollIntoView({ behavior: "instant", block: "start" });
      return;
    }

    if (navigateFocus) heading?.focus({ preventScroll: true });
    if (!navigateFocus && location.key === "default") return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location, user]);

  return (
    <>
      <a className="skip-link" href="#continut">Sari la conținut</a>
      <Navbar user={user} onBookingClick={openBooking} />

      <div className="page-transition" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cont" element={account} />
          <Route path="/programare" element={user?.role === "client" ? <Booking bookings={bookings} setBookings={setBookings} /> : account} />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/preturi" element={<Prices />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
}
