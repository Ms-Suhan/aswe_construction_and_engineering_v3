import "./ClientsSection.css";

// Put the "clients" folder inside /public so the paths below resolve.
// variant: "gold" | "white" | "color"
const clients = [
  { slug: "more", name: "More" },
  { slug: "lm-wind-power", name: "LM Wind Power" },
  { slug: "nttf", name: "NTTF" },
  { slug: "mysore-waterpark", name: "Mysore Waterpark" },
  { slug: "acebright", name: "Acebright" },
  { slug: "wexford", name: "Wexford Laboratories" },
  { slug: "aakara", name: "Aakara – The Design Cube" },
  { slug: "wintac", name: "Wintac Limited" },
  { slug: "malabar", name: "Malabar Charitable Trust" },
  { slug: "sahika", name: "Sahika Pharmaceuticals" },
  { slug: "fun-world", name: "Fun World & Resorts" },
  { slug: "tata-advanced-systems", name: "Tata Advanced Systems" },
  { slug: "somerset", name: "Somerset Therapeutics" },
  { slug: "tvs-sundaram", name: "TVS Sundaram Motors" },
  { slug: "eshwari", name: "Eshwari" },
  { slug: "mystical-biotech", name: "Mystical Biotech" },
];

export default function ClientsSection({ variant = "gold", hoverColor = true }) {
  return (
    <section className="clients">
      <p className="clients__eyebrow">Trusted by</p>
      <h2 className="clients__title">Our Clients</h2>
      <div className="clients__grid">
        {clients.map((c) => (
          <div className="clients__card" key={c.slug} title={c.name}>
            <img
              className="clients__logo"
              src={`/clients/${variant}/${c.slug}.png`}
              alt={c.name}
              loading="lazy"
            />
            {hoverColor && (
              <img
                className="clients__logo clients__logo--hover"
                src={`/clients/color/${c.slug}.png`}
                alt=""
                aria-hidden="true"
                loading="lazy"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
