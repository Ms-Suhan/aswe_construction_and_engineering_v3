
import React from "react";
import "./CompanyHistory.css";

const milestones = [
  {
    year: "2009",
    title: "The beginning",
    description:
      "Four engineers start Structure Space Consultants.",
  },
  {
    year: "2016",
    title: "A new chapter",
    description:
      "ASWE Constructions & Engineering LLP is registered, bringing consultation and construction into one firm.",
  },
  {
    year: "TODAY",
    title: "Growing together",
    description:
      "Office, site and design engineers work alongside support staff.",
  },
];

const CompanyHistory = () => {
  return (
    <section className="company-history" id="about">
      <div className="company-history-container">

        <div className="history-heading">
          <span className="history-eyebrow">
            OUR JOURNEY
          </span>

          <h2>
            A practice that
            <br />
            grew with the work.
          </h2>
        </div>

        <div className="history-timeline">
          {milestones.map((item, index) => (
            <article
              className="history-item"
              key={item.year}
            >
              <div className="history-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className="history-dot"></div>
              </div>

              <div className="history-content">
                <span className="history-year">
                  {item.year}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="history-bottom">
          <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
          <span>2009 — PRESENT</span>
        </div>

      </div>
    </section>
  );
};

export default CompanyHistory;
