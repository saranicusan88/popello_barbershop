const priceGroups = [
  {
    title: "Pentru doamne",
    services: [
      ["Tuns", "— lei"],
      ["Styling", "— lei"],
      ["Vopsit", "— lei"],
    ],
  },
  {
    title: "Pentru bărbați",
    services: [
      ["Tuns", "— lei"],
      ["Fade", "— lei"],
      ["Aranjat barbă", "— lei"],
    ],
  },
];

export default function Prices() {
  return (
    <main className="inner-page">
      <header className="inner-page__heading">
        <p className="eyebrow">SERVICII ȘI TARIFE</p>
        <h1>Prețuri</h1>
        <p>Prețurile le completăm după ce le confirmăm cu salonul.</p>
      </header>

      <section className="section price-columns">
        {priceGroups.map((group) => (
          <article className="price-panel" key={group.title}>
            <h2>{group.title}</h2>

            {group.services.map(([service, price]) => (
              <div className="price-line" key={service}>
                <span>{service}</span>
                <span>{price}</span>
              </div>
            ))}
          </article>
        ))}
      </section>
    </main>
  );
}