//
// import React from "react";
// import "./CompanyHistory.css";
//
// const milestones = [
//   {
//     year: "2009",
//     title: "The beginning",
//     description:
//       "Four engineers start Structure Space Consultants.",
//   },
//   {
//     year: "2016",
//     title: "A new chapter",
//     description:
//       "ASWE Constructions & Engineering LLP is registered, bringing consultation and construction into one firm.",
//   },
//   {
//     year: "TODAY",
//     title: "Growing together",
//     description:
//       "Office, site and design engineers work alongside support staff.",
//   },
// ];
//
// const CompanyHistory = () => {
//   return (
//     <section className="company-history" id="about">
//       <div className="company-history-container">
//
//         <div className="history-heading">
//           <span className="history-eyebrow">
//             OUR JOURNEY
//           </span>
//
//           <h2>
//             A practice that
//             <br />
//             grew with the work.
//           </h2>
//         </div>
//
//         <div className="history-timeline">
//           {milestones.map((item, index) => (
//             <article
//               className="history-item"
//               key={item.year}
//             >
//               <div className="history-marker">
//                 <span>{String(index + 1).padStart(2, "0")}</span>
//                 <div className="history-dot"></div>
//               </div>
//
//               <div className="history-content">
//                 <span className="history-year">
//                   {item.year}
//                 </span>
//
//                 <h3>{item.title}</h3>
//
//                 <p>{item.description}</p>
//               </div>
//             </article>
//           ))}
//         </div>
//
//         <div className="history-bottom">
//           <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
//           <span>2009 — PRESENT</span>
//         </div>
//
//       </div>
//     </section>
//   );
// };
//
// export default CompanyHistory;




import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./CompanyHistory.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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

// Split text into individually animated words
const renderWords = (text) =>
  text.split(/(\s+)/).map((part, index) =>
    /^\s+$/.test(part) ? (
      part
    ) : (
      <span className="history-word" key={index}>
        {part}
      </span>
    )
  );

const CompanyHistory = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const words = gsap.utils.toArray(
            ".history-word",
            sectionRef.current
          );

          words.forEach((word) => {
            gsap.fromTo(
              word,
              {
                color: "#666666",
              },
              {
                color: "#ffffff",
                ease: "none",
                scrollTrigger: {
                  trigger: word,
                  start: "top 85%",
                  end: "top 55%",
                  scrub: true,
                },
              }
            );
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      className="company-history"
      id="about"
      ref={sectionRef}
    >
      <div className="company-history-container">

        {/* Heading */}
        <div className="history-heading">
          <span className="history-eyebrow">
            OUR JOURNEY
          </span>

          <h2>
            {renderWords("A practice that")}
            <br />
            {renderWords("grew with the work.")}
          </h2>
        </div>

        {/* Timeline */}
        <div className="history-timeline">
          {milestones.map((item, index) => (
            <article
              className="history-item"
              key={item.year}
            >
              <div className="history-marker">
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="history-dot"></div>
              </div>

              <div className="history-content">
                <span className="history-year">
                  {renderWords(item.year)}
                </span>

                <h3>
                  {renderWords(item.title)}
                </h3>

                <p>
                  {renderWords(item.description)}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom */}
        <div className="history-bottom">
          <span>
            {renderWords(
              "ASWE CONSTRUCTIONS & ENGINEERING LLP"
            )}
          </span>

          <span>
            {renderWords("2009 — PRESENT")}
          </span>
        </div>

      </div>
    </section>
  );
};

export default CompanyHistory;
