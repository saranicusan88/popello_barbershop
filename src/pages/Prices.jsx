const priceGroups = [
  {
    title: "Femei",
    services: [
      ["Tuns", "— lei"],
      ["Spălat și tuns", "— lei"],
      ["Coafat simplu", "— lei"],
      ["Coafat pentru eveniment", "— lei"],
      ["Vopsit rădăcini", "— lei"],
      ["Vopsit complet", "— lei"],
      ["Balayage", "— lei"],
      ["Tratament capilar", "— lei"],
    ],
  },
  {
    title: "Bărbați",
    services: [
      ["Tuns clasic", "— lei"],
      ["Fade", "— lei"],
      ["Skin fade", "— lei"],
      ["Tuns și spălat", "— lei"],
      ["Aranjat barbă", "— lei"],
      ["Tuns și barbă", "— lei"],
      ["Contur barbă", "— lei"],
      ["Styling", "— lei"],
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