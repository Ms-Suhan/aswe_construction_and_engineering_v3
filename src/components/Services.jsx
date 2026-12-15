//
// import React from "react";
// import "./Services.css";
//
// const services = [
//   {
//     number: "01",
//     category: "DESIGN",
//     title: "Structural design engineering",
//     description:
//       "Structural steel and RCC design to Indian, British and European standards for power plants, commercial, industrial, educational and residential structures.",
//     scope: (
//       <>
//         RCC
//         <br />
//         Structural steel to IS, BS and EN
//       </>
//     ),
//   },
//   {
//     number: "02",
//     category: "DETAIL",
//     title: "Structural detailing",
//     description:
//       "RCC detailing and drawing development in AutoCAD to Indian and international standards.",
//     scope: (
//       <>
//         Reinforcement detailing
//         <br />
//         Steel fabrication drawings · Tekla
//       </>
//     ),
//   },
//   {
//     number: "03",
//     category: "ESTIMATE",
//     title: "Estimation and costing",
//     description:
//       "BOQs, rate analysis, bar bending schedules and tender documents.",
//     scope: (
//       <>
//         Bill of quantities
//         <br />
//         Rate analysis · BBS
//       </>
//     ),
//   },
//   {
//     number: "04",
//     category: "BUILD",
//     title: "Civil construction",
//     description:
//       "Commercial, industrial and domestic buildings, including PEB sheds, treatment plant tanks and waterpark structures.",
//     scope: (
//       <>
//         Commercial, industrial and pharma
//         <br />
//         MEP via associate consultants
//       </>
//     ),
//   },
// ];
//
// const Services = () => {
//   return (
//     <section className="services" id="services">
//       <div className="services-container">
//
//         {/* Section heading */}
//         <div className="services-header">
//           <div>
//             <span className="services-eyebrow">
//               WHAT WE DO
//             </span>
//
//             <h2>
//               From drawing
//               <br />
//               to delivery.
//             </h2>
//           </div>
//
//           <p className="services-intro">
//             Design support, engineering consultancy and
//             site execution in one team, so drawings and
//             the site stay aligned.
//           </p>
//         </div>
//
//         {/* Services list */}
//         <div className="services-list">
//           {services.map((service) => (
//             <article
//               className="service-item"
//               key={service.number}
//             >
//               <span className="service-number">
//                 {service.number}
//               </span>
//
//               <span className="service-category">
//                 {service.category}
//               </span>
//
//               <div className="service-main">
//                 <h3>{service.title}</h3>
//                 <p>{service.description}</p>
//               </div>
//
//               <p className="service-scope">
//                 {service.scope}
//               </p>
//
//               <span className="service-arrow" aria-hidden="true">
//                 ↗
//               </span>
//             </article>
//           ))}
//         </div>
//
//         <div className="services-bottom">
//           <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
//           <span>ENGINEERING · EXECUTION · DELIVERY</span>
//         </div>
//
//       </div>
//     </section>
//   );
// };
//
// export default Services;



import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Services.css";
import Arrow from "./Arrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
 
  {
    number: "01",
    category: "BUILD",
    title: "Civil Construction",
    description:
      "Commercial Buildings, Industrial Buildings, Water Parks, Amuzement Parks, PEB Sheds, Effluent & Sewage Treatment Plants.",

    scope: (
      <>
        RCC Framed Structures
        <br />
	    Steel PEB Structures, Road Works, Site Developments.
	</>
    ),
  },

  {
    number: "02",
    category: "DESIGN",
    title: "Structural Design Engineering",
    description:
      "Structural Steel, Proof Checking and RCC Design to Indian, British And American Standards For  Commercial Buildings, Industrial Buildings, Educational and Residential Structures.",
    scope: (
      <>
        RCC, Design & Drawing, PSC etc.
	<br />
        Structural Steel to IS, BIS and AISC
      </>
    ),
  },
    {
    number: "03",
    category: "TESTING",
    title: "Structural Stability, Assesment & Feasability Study of Buildings",
    description:
      "Asbuilt Drawings, NDT Testing, Theoratical Analysis, Rehablitation and Retro Fittings Solutions",
    scope: (
      <>
        Structural Detailing
        <br />
	Rebound Hammmering, UPV, Core Test, Perfometer, Dye Penetration Test, Half Potential Test, Carbonation Test, Soil Testing, Total Station Servey.
      </>
    ),
  },

  {
    number: "04",
    category: "ESTIMATE",
    title: "Estimation and costing",
    description:
      "BOQs,Thrid Party Bill Verification, Rate Analysis, Bar Bending Schedules and Tender Documents Preprations.",
    scope: (
      <>
        Site Measurements, BIM Modeling, AI Integrations.
      </>
    ),
  },
];

const Services = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const headerTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".services-header",
              start: "top 85%",
              once: true,
            },
          });

          // Section heading reveal
          headerTimeline
            .from(".services-eyebrow", {
              y: 20,
              opacity: 0,
              duration: 0.6,
              ease: "power3.out",
            })
            .from(
              ".services-header h2",
              {
                y: 65,
                opacity: 0,
                duration: 1,
                ease: "power4.out",
              },
              "-=0.25"
            )
            .from(
              ".services-intro",
              {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
              },
              "-=0.55"
            );

          // Service rows reveal
         
         // Animate each service row individually on scroll
gsap.utils.toArray(".service-item").forEach((item) => {
  gsap.from(item, {
    x: -100,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: item,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });
}); // Bottom signature reveal
          gsap.from(".services-bottom span", {
            y: 15,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".services-bottom",
              start: "top 95%",
              once: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="services" id="services" ref={sectionRef}>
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

            <span className="service-arrow">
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
