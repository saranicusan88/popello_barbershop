import { useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import natural1 from "../assets/natural1.png";
import natural2 from "../assets/natural2.png";
import natural3 from "../assets/natural3.png";
import natural4 from "../assets/natural4.png";
import natural5 from "../assets/natural5.png";
import natural6 from "../assets/natural6.png";
import indraznet1 from "../assets/indraznet1.png";
import indraznet2 from "../assets/indraznet2.png";
import indraznet3 from "../assets/indraznet3.png";
import indraznet4 from "../assets/indraznet4.png";
import indraznet5 from "../assets/indraznet5.png";
import indraznet6 from "../assets/indraznet6.png";
import popelloImage from "../assets/popello.png";
import popelloImage2 from "../assets/popello2.png";
import popeloMobileImage from "../assets/popelo-mobile.png";

const galleryRows = [
  {
    title: "Natural",
    images: [
      { src: natural1, alt: "" },
      { src: natural2, alt: "" },
      { src: natural3, alt: "" },
      { src: natural4, alt: "" },
      { src: natural5, alt: "" },
      { src: natural6, alt: "" },
    ],
  },
  {
    title: "Îndrăzneț",
    images: [
      { src: indraznet1, alt: "" },
      { src: indraznet2, alt: "" },
      { src: indraznet3, alt: "" },
      { src: indraznet4, alt: "" },
      { src: indraznet5, alt: "" },
      { src: indraznet6, alt: "" },
    ],
  },
];

const services = {
  doamne: ["Tuns", "Styling", "Vopsit"],
  barbati: ["Tuns", "Fade", "Aranjat barbă"],
};

function WorkCarousel({ title, images, accent }) {
  const trackRef = useRef(null);
  const dragStartRef = useRef(null);
  const loopTimeoutRef = useRef(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const middleSetStart = track?.children[images.length];

    if (middleSetStart) {
      track.scrollLeft = middleSetStart.offsetLeft;
    }
  }, [images.length]);

  useEffect(
    () => () => window.clearTimeout(loopTimeoutRef.current),
    [],
  );

  function move(direction) {
    if (!trackRef.current) return;

    trackRef.current.scrollBy({
      left: direction * 276,
      behavior: "smooth",
    });
  }

  function handleTrackScroll() {
    window.clearTimeout(loopTimeoutRef.current);
    loopTimeoutRef.current = window.setTimeout(() => {
      const track = trackRef.current;
      const firstSetStart = track?.children[0];
      const secondSetStart = track?.children[images.length];

      if (!track || !firstSetStart || !secondSetStart) return;

      const setWidth = secondSetStart.offsetLeft - firstSetStart.offsetLeft;

      while (track.scrollLeft < setWidth) {
        track.scrollLeft += setWidth;
      }
      while (track.scrollLeft >= setWidth * 2) {
        track.scrollLeft -= setWidth;
      }
    }, 100);
  }

  return (
    <div className={`work-row work-row--${accent}`}>
      <div className="work-row__heading">
        <h3>{title}</h3>
      </div>

      <div className="work-track-shell">
        <button
          className="work-track-control work-track-control--left"
          type="button"
          aria-label={`Fotografiile anterioare: ${title}`}
          onClick={() => move(-1)}
        >
          ←
        </button>
        <div
          className="work-track"
          ref={trackRef}
          role="region"
          aria-label={`Galeria ${title}`}
          tabIndex={0}
          onScroll={handleTrackScroll}
          onPointerDown={(event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;

            dragStartRef.current = {
              x: event.clientX,
              scrollLeft: event.currentTarget.scrollLeft,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!dragStartRef.current) return;

            event.currentTarget.scrollLeft =
              dragStartRef.current.scrollLeft -
              (event.clientX - dragStartRef.current.x);
          }}
          onPointerUp={() => {
            dragStartRef.current = null;
          }}
          onPointerCancel={() => {
            dragStartRef.current = null;
          }}
        >
          {Array.from({ length: 3 }, (_, copyIndex) =>
            images.map((image) => (
              <article
                className="work-card"
                key={`${copyIndex}-${image.src}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span>{image.alt}</span>
              </article>
            )),
          )}
        </div>
        <button
          className="work-track-control work-track-control--right"
          type="button"
          aria-label={`Fotografiile următoare: ${title}`}
          onClick={() => move(1)}
        >
          →
        </button>
      </div>
    </div>
  );
}

export default function Home({ onBookingClick }) {
  return (
    <main>
      <section
        className="hero"
        id="home"
        style={{
          "--hero-image": `url(${popelloImage})`,
          "--hero-mobile-image": `url(${popeloMobileImage})`,
        }}
      >
        <div className="hero__content">
          <p className="eyebrow">FRIZERIE • STYLING • CULOARE</p>
          <h1>Stil cu personalitate</h1>
          <p className="hero__description">
            Tunsori și styling create pentru stilul tău.
          </p>

          <div className="hero__details">
            <span>Telefon: 0720677334</span>
            <span>Program: luni-sambata 8:00-19:00</span>
          </div>

          <div className="hero__actions">
            <button
              className="button button--coral"
              type="button"
              onClick={onBookingClick}
            >
              Programează-te
            </button>
            <Link
              className="button button--outline"
              to="/galerie"
            >
              Vezi galeria
            </Link>
          </div>
        </div>
      </section>

      <section className="section gallery-preview" id="galerie-home">
        <p className="gallery-preview__intro">
          La Popelo, începem cu o discuție despre stilul tău.
          <br />
          Alegem împreună o tunsoare ușor de aranjat acasă.
        </p>
        <div className="gallery-preview__socials">
          <a
            href={import.meta.env.VITE_INSTAGRAM_URL || undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="6" />
              <circle cx="12" cy="12" r="4.6" />
              <circle cx="18" cy="6" r="1.25" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href={import.meta.env.VITE_FACEBOOK_URL || undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23 12a11 11 0 1 0-12.72 10.87v-7.69H7.49V12h2.79V9.58c0-2.76 1.64-4.28 4.15-4.28 1.2 0 2.46.21 2.46.21v2.7H15.5c-1.37 0-1.79.85-1.79 1.72V12h3.05l-.49 3.18h-2.56v7.69A11 11 0 0 0 23 12Z" />
            </svg>
          </a>
        </div>
        <div className="section-heading">
          <p className="eyebrow">INSPIRAȚIE</p>
          <h2>Frizuri favorite:</h2>
        </div>

        {galleryRows.map((row, index) => (
          <WorkCarousel
            key={row.title}
            title={row.title}
            images={row.images}
            accent={index === 0 ? "green" : "coral"}
          />
        ))}

        <Link className="button button--outline" to="/galerie">
          Vezi toată galeria
        </Link>
      </section>

      <section className="section services" id="servicii">
        <div className="section-heading">
          <p className="eyebrow">CE OFERIM</p>
          <h2>Servicii</h2>
        </div>

        <div className="service-columns">
          {Object.entries(services).map(([category, items]) => (
            <article className="service-panel" key={category}>
              <h3>{category === "doamne" ? "Pentru doamne" : "Pentru bărbați"}</h3>
              <ul>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <div className="services__actions">
          <Link className="button button--coral" to="/preturi">
            Vezi prețurile
          </Link>
          <Link
            className="button button--outline"
            to="/galerie"
          >
            Vezi inspirații
          </Link>
        </div>
      </section>

      <section className="section about" id="despre">
        <div className="about__text">
          <p className="eyebrow">DESPRE NOI</p>
          <h2>Popelo</h2>
          <p>
            Aici adăugăm o scurtă descriere despre Popelo, experiența lui și
            stilul pe care îl oferă clienților.
          </p>

          <div className="about__contact">
            <h3>Contact</h3>
            <p>Telefon: completează numărul</p>
            <p>Adresă: completează adresa salonului</p>
            <p>Program: completează programul</p>
          </div>
        </div>

        <div className="about__photo">
          <img
            src={popelloImage2}
            alt="Popelo"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
          
        </div>
      </section>

      <section className="section location-map" id="locatie">
        <div className="section-heading">
          <p className="eyebrow">NE GĂSEȘTI AICI</p>
          <h2>Locația frizeriei</h2>
        </div>
        <p className="location-map__note">
          <a
            className="location-map__link"
            href="https://www.google.com/maps/search/?api=1&query=Strada+Bucure%C8%99ti+5%2C+Teiu%C8%99%2C+Alba%2C+Rom%C3%A2nia"
            target="_blank"
            rel="noreferrer"
          >
          
          </a>
        </p>
        <iframe
          className="location-map__frame"
          title="Hartă pentru Strada București 5, Teiuș"
          src="https://www.google.com/maps?q=Strada+Bucure%C8%99ti+5%2C+Teiu%C8%99%2C+Alba%2C+Rom%C3%A2nia&output=embed"
          loading="lazy"
        />
      </section>
    </main>
  );
}
