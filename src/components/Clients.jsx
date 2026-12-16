import React from "react";
import "./Clients.css";

const clients = [
  {
    name: "TVS Sundaram Motors",
    logo: "/images/clients/tvs-sundaram.png",
  },
    {
    name: "Mysore Water Park",
    logo: "/images/clients/mysore-waterpark.png"
    },
  {
    name: "Somerset Therapeutics",
    logo: "/images/clients/somerset.png",
  },
  {
    name: "Wintac Limited",
    logo: "/images/clients/wintac.png",
  },
  {
    name: "Tata Advanced Systems",
    logo: "/images/clients/tata.png",
  },
  {
    name: "Acebright Pharma",
    logo: "/images/clients/acebright.png",
  },
  {
    name: "NTTF",
    logo: "/images/clients/nttf.png",
  },
  {
    name: "Funworld",
    logo: "/images/clients/fun-world.png",
  },
  {
    name: "Mystical Biotech",
    logo: "/images/clients/mystical-biotech.png",
  },
{
    name: "Wexford",
    logo: "/images/clients/wexford.png"
},
{
    name: "Aakara",
    logo: "/images/clients/aakara.png"
},
    {
	name: "Malabar",
	logo: "/images/clients/malabar.png"
    },
    {
	name: "LM Wind Power",
	logo: "/images/clients/lm-wind-power.png"
    },
    {
	name: "Eshwari",
	logo: "/images/clients/eshwari.png"
    },
    {
	name: "More",
	logo: "/images/clients/more.png"
    }

];

const Clients = () => {
  // Duplicate logos for a seamless marquee loop
  const repeatedClients = [...clients, ...clients];

  return (
    <section className="clients-section" id="clients">
      <div className="clients-container">

        {/* SECTION HEADING */}
        <div className="clients-heading">
          <span className="clients-eyebrow">
            TRUSTED PARTNERSHIPS
          </span>

          <h2>
            Our <span>Clients.</span>
          </h2>

          <p>
            Building lasting relationships through quality,
            commitment and dependable execution.
          </p>
        </div>

        {/* LOGO MARQUEE */}
        <div className="clients-marquee">
          <div className="clients-track">
            {repeatedClients.map((client, index) => (
              <div
                className="client-logo-card"
                key={`${client.name}-${index}`}
                aria-hidden={index >= clients.length}
              >
                <img
                  src={client.logo}
                  alt={index < clients.length ? client.name : ""}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER LABEL */}
        <div className="clients-footer">
          <span>OUR CLIENT NETWORK</span>
          <span>BUILT ON TRUST · DELIVERED WITH COMMITMENT</span>
        </div>

      </div>
    </section>
  );
};

export default Clients;


