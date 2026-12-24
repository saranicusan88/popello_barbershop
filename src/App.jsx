import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Gallery from "./pages/Gallery.jsx";
import Prices from "./pages/Prices.jsx";
import "./styles/App.css";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <a className="footer__brand" href="/">
        POPELO
      </a>

      <p>Frizerie, styling și culoare pentru doamne și domni.</p>

      <div className="footer__links">
        <a href="/#servicii">Servicii</a>
        <a href="/galerie">Galerie</a>
        <a href="/preturi">Prețuri</a>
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
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/galerie" element={<Gallery />} />
        <Route path="/preturi" element={<Prices />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}