import { photoDescriptions } from "../photoDescriptions";
import { useState } from "react";
import "../styles/Gallery.css";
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

const categories = [
  {
    id: "vopsit",
    label: "VOPSIT",
    looks: [
      {
        title: "Cupru vibrant",
        description: "Ce poți cere: o nuanță caldă de cupru.",
        image: natural3,
        tone: "cupru",
      },
      {
        title: "Violet profund",
        description: "Ce poți cere: reflexe violet-plum.",
        image: indraznet1,
        tone: "violet",
      },
      {
        title: "Blond luminos",
        description: "Ce poți cere: șuvițe blonde cu aspect natural.",
        image: natural2,
        tone: "blond",
      },
      {
        title: "Brunet cu reflexe",
        description: "Ce poți cere: profunzime și reflexe discrete.",
        image: natural4,
        tone: "brunet",
      },
      {
        title: "Albastru intens",
        description: "Ce poți cere: o nuanță îndrăzneață de albastru.",
        image: indraznet3,
      },
    ],
  },
  {
    id: "tuns",
    label: "TUNS",
    looks: [
      {
        title: "Tuns în straturi",
        description: "Ce poți cere: formă și mișcare în păr.",
        image: natural1,
      },
      {
        title: "Bob texturat",
        description: "Ce poți cere: un bob cu textură naturală.",
        image: natural4,
      },
      {
        title: "Tuns scurt",
        description: "Ce poți cere: un contur curat și ușor de aranjat.",
        image: indraznet4,
      },
      {
        title: "Fade",
        description: "Ce poți cere: trecere graduală pe laterale.",
        image: natural5,
      },
    ],
  },
  {
    id: "barba",
    label: "BARBĂ",
    looks: [
      {
        title: "Contur definit",
        description: "Ce poți cere: linie curată și formă precisă.",
        image: indraznet2,
      },
      {
        title: "Barbă scurtă",
        description: "Ce poți cere: lungime uniformă și contur natural.",
        image: natural5,
      },
      {
        title: "Barbă lungă",
        description: "Ce poți cere: formă echilibrată și îngrijire.",
        image: natural6,
      },
      {
        title: "Tuns și barbă",
        description: "Ce poți cere: un look coordonat.",
        image: indraznet5,
      },
    ],
  },
  {
    id: "linie",
    label: "LINIE ÎN PĂR",
    looks: [
      {
        title: "Linie discretă",
        description: "Ce poți cere: un detaliu simplu în lateral.",
        image: indraznet1,
      },
      {
        title: "Design geometric",
        description: "Ce poți cere: o formă clară, adaptată tunsorii.",
        image: indraznet4,
      },
      {
        title: "Linie dublă",
        description: "Ce poți cere: două linii fine și precise.",
        image: indraznet5,
      },
      {
        title: "Design personalizat",
        description: "Alege o formă care se potrivește stilului tău.",
        image: indraznet6,
      },
    ],
  },
  {
    id: "tratamente",
    label: "TRATAMENTE",
    looks: [
      {
        title: "Hidratare",
        description: "Ce poți cere: un tratament pentru păr uscat.",
        image: natural1,
      },
      {
        title: "Îngrijire",
        description: "Alege tratamentul potrivit pentru părul tău.",
        image: natural4,
      },
      {
        title: "Strălucire",
        description: "Ce poți cere: un tratament pentru aspect luminos.",
        image: natural2,
      },
      {
        title: "Tratament intensiv",
        description: "Discută cu Popelo despre nevoile părului tău.",
        image: natural3,
      },
    ],
  },
  {
    id: "cret",
    label: "PĂR CREȚ",
    looks: [
      {
        title: "Bucle naturale",
        description: "Ce poți cere: formă care păstrează volumul buclelor.",
        image: natural3,
      },
      {
        title: "Straturi pentru bucle",
        description: "Ce poți cere: straturi adaptate texturii părului.",
        image: natural5,
      },
      {
        title: "Definirea buclelor",
        description: "Alege o rutină de styling potrivită.",
        image: natural6,
      },
      {
        title: "Volum și formă",
        description: "Ce poți cere: o formă echilibrată și naturală.",
        image: natural3,
      },
    ],
  },
];

const colorOptions = [
  { id: "cupru", label: "Cupru", color: "#c75b32" },
  { id: "brunet", label: "Brunet", color: "#49332d" },
  { id: "violet", label: "Violet", color: "#792d70" },
  { id: "blond", label: "Blond", color: "var(--cream)" },
];

const allLooks = categories.flatMap(category => category.looks);
const uniqueLooks = allLooks.filter(
  (look, index) => allLooks.findIndex(item => item.image === look.image) === index
);

function LookCard({ look }) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <article
      className={`look-card ${detailsOpen ? "look-card--details-open" : ""}`}
    >
      <div className="look-card__image">
        <img
          loading="lazy"
          src={look.image}
          alt={photoDescriptions[look.image]}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="look-card__info">
        <h3>{look.title}</h3>
        <p>{look.description}</p>

        <button
          type="button"
          aria-label={`Detalii despre ${look.title}`}
          aria-expanded={detailsOpen}
          onClick={() => setDetailsOpen(!detailsOpen)}
        >
          Detalii
        </button>

        {detailsOpen && (
          <div className="look-card__details">
            Detaliile acestui look vor fi completate ulterior.
          </div>
        )}
      </div>
    </article>
  );
}

export default function Gallery() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedTone, setSelectedTone] = useState(null);

  const selectedCategory = categories.find(
    (category) => category.id === selectedCategoryId
  );

  const visibleLooks = (selectedCategory?.looks ?? uniqueLooks).filter(
    (look) => !selectedTone || look.tone === selectedTone
  );

  function chooseCategory(categoryId) {
    setSelectedCategoryId(categoryId);
    setSelectedTone(null);
  }

  return (
    <main id="continut" tabIndex={-1} className="gallery-page">
      <div className="inspiration-layout">
        <header className="gallery-intro">
          <p className="eyebrow">INSPIRAȚIE · ALEGE · PROGRAMEAZĂ</p>
          <h1 tabIndex={-1}>Ce look ai în minte?</h1>
          <p>Răsfoiește ideile și alege ce vrei să discuți cu Popelo.</p>
        </header>

        <div className="selector-column">
          <div className="service-wheel" role="group" aria-label="Alege un serviciu">
            {categories.map((category, index) => (
              <button
                key={category.id}
                type="button"
                className="service-wheel__item"
                style={{ "--angle": index * 60 + "deg" }}
                aria-pressed={selectedCategoryId === category.id}
                onClick={() => chooseCategory(category.id)}
              >
                <span>{category.label}</span>
              </button>
            ))}

            <button
              type="button"
              className="service-wheel__center"
              aria-pressed={!selectedCategoryId}
              onClick={() => chooseCategory(null)}
            >
              Toate
            </button>
          </div>

          {selectedCategoryId === "vopsit" && (
            <div className="color-picker">
              <p>Alege o nuanță</p>

              <div className="color-picker__options">
                {colorOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={
                      selectedTone === option.id
                        ? "color-picker__option color-picker__option--active"
                        : "color-picker__option"
                    }
                    onClick={() =>
                      setSelectedTone(
                        selectedTone === option.id ? null : option.id
                      )
                    }
                    aria-pressed={selectedTone === option.id}
                  >
                    <span
                      className="color-picker__swatch"
                      style={{ backgroundColor: option.color }}
                    />
                    {option.label}
                  </button>
                ))}
              </div>

              <button
                  className="color-picker__reset"
                  aria-pressed={!selectedTone}
                  type="button"
                  onClick={() => setSelectedTone(null)}
                >
                  Arată toate nuanțele
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="looks-section">
        <p role="status">Fotografii afișate: {visibleLooks.length}</p>
        <div className="looks-section__heading">
          <p className="eyebrow">IDEI DE LOOK</p>
          <h2>{selectedCategory?.label ?? "Toate fotografiile"}</h2>
        </div>

        <div className="looks-grid">
          {visibleLooks.map((look) => (
            <LookCard
              key={look.title}
              look={look}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
