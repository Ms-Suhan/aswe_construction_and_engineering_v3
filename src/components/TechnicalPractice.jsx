//
// import React from "react";
// import "./TechnicalPractice.css";
//
// const tools = [
//   "AutoCAD",
//   "ETABS",
//   "STAAD Pro",
//   "SAFE v12",
//   "Tekla",
//   "SketchUp",
//   "Enscape",
//   "MS Office",
// ];
//
// const TechnicalPractice = () => {
//   return (
//     <section className="technical-practice" id="practice">
//       <div className="technical-container">
//
//         <div className="technical-header">
//           <div>
//             <span className="technical-eyebrow">
//               OUR TECHNICAL CAPABILITIES
//             </span>
//
//             <h2>Drawn with precision.</h2>
//           </div>
//
//           <p>
//             Analysis and drafting tools keep design and
//             execution teams on the same model.
//           </p>
//         </div>
//
//         <div className="technical-tools" aria-label="Software used">
//           {tools.map((tool, index) => (
//             <div className="technical-tool" key={tool}>
//               <span className="technical-tool-number">
//                 {String(index + 1).padStart(2, "0")}
//               </span>
//
//               <h3>{tool}</h3>
//
//               <span className="technical-tool-arrow">
//                 ↗
//               </span>
//             </div>
//           ))}
//         </div>
//
//         <div className="technical-footer">
//           <span>DESIGN & ENGINEERING</span>
//           <span>PRECISION IN EVERY DETAIL</span>
//         </div>
//
//       </div>
//     </section>
//   );
// };
//
// export default TechnicalPractice;


import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./TechnicalPractice.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const skills = [
  {
    number: "01",
    category: "STRUCTURAL ANALYSIS",
    title: "Engineered to perform.",
    description:
      "Structural analysis and design tools for evaluating building systems and engineering solutions.",
    tools: ["ETABS", "STAAD Pro", "SAFE v12"],
    image: "/images/skills/structural-analysis.png",
  },
  {
    number: "02",
    category: "STRUCTURAL ENGINEERING",
    title: "Built on precision.",
    description:
      "Engineering practice focused on structural systems, building design and technical coordination.",
    tools: ["Structural Systems", "Design Coordination", "MS Office"],
    image: "/images/skills/structural-engineering.png",
  },
  {
    number: "03",
    category: "CAD & DETAILING",
    title: "Every line matters.",
    description:
      "Detailed technical drawings and documentation that bring engineering concepts into clear plans.",
    tools: ["AutoCAD", "Tekla"],
    image: "/images/skills/autocad.png",
  },
  {
    number: "04",
    category: "3D VISUALIZATION",
    title: "See what's possible.",
    description:
      "Three-dimensional modelling and visualization to communicate design intent more clearly.",
    tools: ["SketchUp", "Enscape"],
    image: "/images/skills/sketchup.png",
  },
];

const TechnicalPractice = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin section and move cards horizontally
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current;
          const viewport = viewportRef.current;

          if (!track || !viewport) return;

          const getScrollDistance = () =>
            Math.max(
              0,
              track.scrollWidth - viewport.clientWidth
            );

          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top top",
              end: () => `+=${getScrollDistance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      className="technical-practice"
      id="practice"
      ref={sectionRef}
    >
      <div
        className="technical-stage"
        ref={stageRef}
      >
        {/* Header */}
        <div className="technical-header">
          <div>
            <span className="technical-eyebrow">
              OUR TECHNICAL CAPABILITIES
            </span>

            <h2>
              Engineering
              <br />
              beyond drawings.
            </h2>
          </div>

          <div className="technical-intro">
            <p>
              The tools, technologies and technical
              capabilities behind every project we deliver.
            </p>

            <span className="technical-scroll-hint">
              SCROLL TO EXPLORE
              <span>↓</span>
            </span>
          </div>
        </div>

        {/* Horizontal cards */}
        <div
          className="technical-cards-viewport"
          ref={viewportRef}
        >
          <div
            className="technical-cards-track"
            ref={trackRef}
          >
            {skills.map((skill) => (
              <article
                className="technical-card"
                key={skill.number}
              >
                <img
                  className="technical-card-image"
                  src={skill.image}
                  alt={skill.category}
                  loading="lazy"
                />

                <div className="technical-card-overlay" />

                <div className="technical-card-top">
                  <span className="technical-card-number">
                    {skill.number}
                  </span>

                  <span className="technical-card-category">
                    {skill.category}
                  </span>
                </div>

                <div className="technical-card-content">
                  <h3>{skill.title}</h3>

                  <p>{skill.description}</p>

                  <div className="technical-card-tools">
                    {skill.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="technical-footer">
          <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
          <span>DESIGN · ENGINEERING · EXECUTION</span>
        </div>
      </div>
    </section>
  );
};

export default TechnicalPractice;
