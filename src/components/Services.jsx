
import React from "react";
import "./Services.css";

const services = [
  {
    number: "01",
    category: "DESIGN",
    title: "Structural design engineering",
    description:
      "Structural steel and RCC design to Indian, British and European standards for power plants, commercial, industrial, educational and residential structures.",
    scope: (
      <>
        RCC
        <br />
        Structural steel to IS, BS and EN
      </>
    ),
  },
  {
    number: "02",
    category: "DETAIL",
    title: "Structural detailing",
    description:
      "RCC detailing and drawing development in AutoCAD to Indian and international standards.",
    scope: (
      <>
        Reinforcement detailing
        <br />
        Steel fabrication drawings · Tekla
      </>
    ),
  },
  {
    number: "03",
    category: "ESTIMATE",
    title: "Estimation and costing",
    description:
      "BOQs, rate analysis, bar bending schedules and tender documents.",
    scope: (
      <>
        Bill of quantities
        <br />
        Rate analysis · BBS
      </>
    ),
  },
  {
    number: "04",
    category: "BUILD",
    title: "Civil construction",
    description:
      "Commercial, industrial and domestic buildings, including PEB sheds, treatment plant tanks and waterpark structures.",
    scope: (
      <>
        Commercial, industrial and pharma
        <br />
        MEP via associate consultants
      </>
    ),
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services-container">

        {/* Section heading */}
        <div className="services-header">
          <div>
            <span className="services-eyebrow">
              WHAT WE DO
            </span>

            <h2>
              From drawing
              <br />
              to delivery.
            </h2>
          </div>

          <p className="services-intro">
            Design support, engineering consultancy and
            site execution in one team, so drawings and
            the site stay aligned.
          </p>
        </div>

        {/* Services list */}
        <div className="services-list">
          {services.map((service) => (
            <article
              className="service-item"
              key={service.number}
            >
              <span className="service-number">
                {service.number}
              </span>

              <span className="service-category">
                {service.category}
              </span>

              <div className="service-main">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <p className="service-scope">
                {service.scope}
              </p>

              <span className="service-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>

        <div className="services-bottom">
          <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
          <span>ENGINEERING · EXECUTION · DELIVERY</span>
        </div>

      </div>
    </section>
  );
};

export default Services;
