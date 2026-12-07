//
// import React from "react";
// import "./CompanyFacts.css";
//
// const companyFacts = [
//   {
//     value: "50+",
//     description: "Civil execution projects completed",
//   },
//   {
//     value: "2009",
//     description: "Founded by four engineers",
//   },
//   {
//     value: "80,000 sq ft",
//     description: "Largest pharma expansion",
//   },
//   {
//     value: "33 years",
//     description: "Senior project leadership experience",
//   },
// ];
//
// const CompanyFacts = () => {
//   return (
//     <section className="company-facts">
//       <div className="company-facts-container">
//         {companyFacts.map((fact, index) => (
//           <div className="company-fact" key={index}>
//             <h2>{fact.value}</h2>
//             <p>{fact.description}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };
//
// export default CompanyFacts;



import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./CompanyFacts.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const companyFacts = [
  {
    value: 50,
    suffix: "+",
    description: "Civil execution projects completed",
  },
  {
    value: 2009,
    suffix: "",
    description: "Founded by four engineers",
  },
  {
    value: 80000,
    suffix: " sq ft",
    description: "Largest pharma expansion",
  },
  {
    value: 33,
    suffix: " years",
    description: "Senior project leadership experience",
  },
];

const CompanyFacts = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const counters = gsap.utils.toArray(".fact-count");

      // Respect reduced-motion preferences
      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          });

          // Reveal statistics columns
          tl.from(".company-fact", {
            y: 45,
            opacity: 0,
            duration: 0.8,
            stagger: 0.16,
            ease: "power3.out",
          });

          // Animate counters
          counters.forEach((counter) => {
            const target = Number(counter.dataset.value);
            const suffix = counter.dataset.suffix;
            const progress = { value: 0 };

            gsap.to(progress, {
              value: target,
              duration: 1.8,
              ease: "power2.out",
              snap: { value: 1 },
              onUpdate: () => {
                counter.textContent =
                  Math.round(progress.value).toLocaleString("en-IN") +
                  suffix;
              },
            });
          });
        }
      );

      // Clean up media-query animations
      return () => media.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="company-facts" ref={sectionRef}>
      <div className="company-facts-container">
        {companyFacts.map((fact, index) => (
          <div className="company-fact" key={index}>
            <h2>
              <span
                className="fact-count"
                data-value={fact.value}
                data-suffix={fact.suffix}
              >
                {fact.value.toLocaleString("en-IN") + fact.suffix}
              </span>
            </h2>

            <p>{fact.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompanyFacts;
