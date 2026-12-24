const photos = [
  { src: "/galerie/natural-1.jpg", title: "Stil natural", type: "natural" },
  { src: "/galerie/natural-2.jpg", title: "Tuns și styling", type: "natural" },
  { src: "/galerie/natural-3.jpg", title: "Culoare naturală", type: "natural" },
  { src: "/galerie/indraznet-1.jpg", title: "Stil îndrăzneț", type: "indraznet" },
  { src: "/galerie/indraznet-2.jpg", title: "Culoare vibrantă", type: "indraznet" },
  { src: "/galerie/indraznet-3.jpg", title: "Look creativ", type: "indraznet" },
];

export default function Gallery() {
  return (
    <main className="inner-page">
      <header className="inner-page__heading">
        <p className="eyebrow">LUCRĂRILE NOASTRE</p>
        <h1>Galerie</h1>
        <p>Descoperă stiluri naturale și look-uri îndrăznețe.</p>
      </header>

      {["natural", "indraznet"].map((type) => (
        <section className="section gallery-page-row" key={type}>
          <h2>{type === "natural" ? "Natural" : "Îndrăzneț"}</h2>

          <div className="gallery-grid">
            {photos
              .filter((photo) => photo.type === type)
              .map((photo) => (
                <article className="gallery-tile" key={photo.src}>
                  <img
                    src={photo.src}
                    alt={photo.title}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                  <span>{photo.title}</span>
                </article>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}