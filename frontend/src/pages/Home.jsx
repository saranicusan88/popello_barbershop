import SocialLinks from "../components/SocialLinks";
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
import popelloImage2 from "../assets/popello2.png";
import heroVideo from "../assets/video1.mp4";

import { photoDescriptions } from "../photoDescriptions";

const galleryRows = [
  {
    title: "Natural",
    images: [
      { src: natural1, alt: photoDescriptions[natural1] },
      { src: natural2, alt: photoDescriptions[natural2] },
      { src: natural3, alt: photoDescriptions[natural3] },
      { src: natural4, alt: photoDescriptions[natural4] },
      { src: natural5, alt: photoDescriptions[natural5] },
      { src: natural6, alt: photoDescriptions[natural6] },
    ],
  },
  {
    title: "Îndrăzneț",
    images: [
      { src: indraznet1, alt: photoDescriptions[indraznet1] },
      { src: indraznet2, alt: photoDescriptions[indraznet2] },
      { src: indraznet3, alt: photoDescriptions[indraznet3] },
      { src: indraznet4, alt: photoDescriptions[indraznet4] },
      { src: indraznet5, alt: photoDescriptions[indraznet5] },
      { src: indraznet6, alt: photoDescriptions[indraznet6] },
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
      left: direction * (trackRef.current.children[1].offsetLeft - trackRef.current.children[0].offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function handleTrackScroll() {
    window.clearTimeout(loopTimeoutRef.current);
    loopTimeoutRef.current = window.setTimeout(() => {
      const track = trackRef.current;
      const firstSetStart = track?.children[0];
      const secondSetStart = track?.children[images.length];

      if (!track || track.scrollWidth <= track.clientWidth || !firstSetStart || !secondSetStart) return;

      const setWidth = secondSetStart.offsetLeft - firstSetStart.offsetLeft;

      if (!setWidth || track.clientWidth > setWidth) return;
      if (track.scrollLeft < setWidth) {
        track.scrollLeft += setWidth;
      }
      if (track.scrollLeft >= setWidth * 2) {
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
                aria-hidden={copyIndex !== 1}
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

export default function Home() {
  const video = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const clip = video.current;
    const pause = () => clip.pause();
    clip.play().catch(() => {});
    const timer = window.setTimeout(pause, 5000);
    motion.addEventListener("change", pause);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", pause);
      pause();
    };
  }, []);

  return (
    <main id="continut" tabIndex={-1}>
      <section
        className="hero"
        id="home"
      >
        <video
          className="hero__video"
          src={heroVideo}
          ref={video}
          muted
          playsInline
          aria-hidden="true"
        />
        <div className="hero__content">
          <p className="eyebrow">FRIZERIE • STYLING • CULOARE</p>
          <h1 tabIndex={-1}>Stil cu personalitate</h1>
          <p className="hero__description">
            Tunsori și styling create pentru stilul tău.
          </p>

          <div className="hero__actions">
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
          La CAPPELLO, începem cu o discuție despre stilul tău.
          <br />
          Alegem împreună o tunsoare ușor de aranjat acasă.
        </p>
        <SocialLinks />
        <div className="gallery-preview__details">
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
            accent={index === 0 ? "sand" : "mocha"}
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
          <Link className="button button--primary" to="/preturi">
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
          <h2>CAPPELLO</h2>
          <p>
            Aici adăugăm o scurtă descriere despre Popelo, experiența lui și
            stilul pe care îl oferă clienților.
          </p>

          <div className="about__contact">
            <h3>Contact</h3>
            <p>Telefon: <a href="tel:0720566337">0720566337</a></p>
            <p>Adresă: Strada București 5, Teiuș, Alba</p>
            <p>Program: luni–sâmbătă, 8:00–19:00</p>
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
            Strada București 5, Teiuș – deschide în Google Maps (filă nouă)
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
