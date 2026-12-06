
import React from "react";
import "./CompanyFacts.css";

const companyFacts = [
  {
    value: "50+",
    description: "Civil execution projects completed",
  },
  {
    value: "2009",
    description: "Founded by four engineers",
  },
  {
    value: "80,000 sq ft",
    description: "Largest pharma expansion",
  },
  {
    value: "33 years",
    description: "Senior project leadership experience",
  },
];

const CompanyFacts = () => {
  return (
    <section className="company-facts">
      <div className="company-facts-container">
        {companyFacts.map((fact, index) => (
          <div className="company-fact" key={index}>
            <h2>{fact.value}</h2>
            <p>{fact.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompanyFacts;
