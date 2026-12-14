

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./CompanyFacts.css";
import Arrow from "./Arrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const companyFacts = [
  {
    value: 50,
    suffix: "+",
    description: "Civil execution projects completed",
  },
  {
    value: 2016,
    suffix: "",
    description: "Founded by four engineers",
  },
  {
    value: 178000,
    suffix: "sq ft",
    description: "Largest pharma expansion",
  },
  {
    value: 35,
    suffix: "+ years",
    description: "Senior project leadership experience",
  },
];

const CompanyFacts = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const counters = gsap.utils.toArray(".fact-count");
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
                const roundedValue = Math.round(progress.value);

                // Keep 2009 without commas
                const formattedValue =
                  target === 2016
                    ? roundedValue.toString()
                    : roundedValue.toLocaleString("en-IN");

                counter.textContent = formattedValue + suffix;
              },
            });
          });
        }
      );

      // Clean up animations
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
                {fact.value === 2009
                  ? fact.value.toString() + fact.suffix
                  : fact.value.toLocaleString("en-IN") + fact.suffix}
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
