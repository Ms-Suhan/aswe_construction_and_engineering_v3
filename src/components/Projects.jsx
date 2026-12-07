//
// import React, { useState } from "react";
// import "./Projects.css";
//
// const projects = [
//   // PHARMA
//   {
//     name: "Industrial pharma building, 29,000 sq ft",
//     client: "Somerset Therapeutics",
//     location: "Nelamangala, Bengaluru",
//     sector: "Pharma",
//   },
//   {
//     name: "Pharma expansion, 80,000 sq ft",
//     client: "Somerset Therapeutics",
//     location: "Nelamangala, Bengaluru",
//     sector: "Pharma",
//   },
//   {
//     name: "Pharma PEB building, 62,500 sq ft",
//     client: "Somerset Therapeutics",
//     location: "Nelamangala, Bengaluru",
//     sector: "Pharma",
//   },
//   {
//     name: "Microbiology lab, 11,200 sq ft, with boiler and utility foundations",
//     client: "Wintac Limited",
//     location: "Nelamangala, Bengaluru",
//     sector: "Pharma",
//   },
//   {
//     name: "Pharma building",
//     client: "Mystical Biotech",
//     location: "Hoskote, KIADB",
//     sector: "Pharma",
//   },
//
//   // WATER
//   {
//     name: "Combined effluent treatment plant, 100 kLD",
//     client: "Acebright Pharma",
//     location: "Jigani, Bengaluru",
//     sector: "Water",
//   },
//   {
//     name: "Combined effluent treatment plant, 40 kLD",
//     client: "Wexford Laboratories",
//     location: "Tumakuru",
//     sector: "Water",
//   },
//   {
//     name: "Effluent treatment plant, 300 kLD",
//     client: "Eshwari Textile Processing",
//     location: "Peenya, Bengaluru",
//     sector: "Water",
//   },
//   {
//     name: "Sewage treatment plant, 250 kLD",
//     client: "LM Power Blade India",
//     location: "Dabaspete, Bengaluru",
//     sector: "Water",
//   },
//   {
//     name: "Effluent treatment plant, 100 kLD",
//     client: "TVS Sundaram Motors",
//     location: "Kadakola, Mysuru",
//     sector: "Water",
//   },
//   {
//     name: "Sewage treatment plant, 100 kLD",
//     client: "NTTF",
//     location: "Dharwad",
//     sector: "Water",
//   },
//   {
//     name: "Effluent plant upgrade",
//     client: "Tata Advanced Systems",
//     location: "Electronic City, Bengaluru",
//     sector: "Water",
//   },
//
//   // COMMERCIAL
//   {
//     name: "Commercial building, basement + 3 floors + half terrace, 15,000 sq ft",
//     client: "Aakara Builders & Developers",
//     location: "Kengeri, Bengaluru",
//     sector: "Commercial",
//   },
//   {
//     name: "Commercial building, GF + 3 floors",
//     client: "Global Textiles",
//     location: "Yeshwanthpur, Bengaluru",
//     sector: "Commercial",
//   },
//   {
//     name: "Office building",
//     client: "Manika Plastech",
//     location: "Alur, Tamil Nadu",
//     sector: "Commercial",
//   },
//
//   // INDUSTRIAL
//   {
//     name: "Industrial building, 75 x 90 ft, GF + mezzanine",
//     client: "Ganga Cooker Factory",
//     location: "Gerupalaya, Bengaluru",
//     sector: "Industrial",
//   },
//   {
//     name: "Industrial building",
//     client: "Rishiyanth Incorp",
//     location: "Vemgal, Kolar",
//     sector: "Industrial",
//   },
//   {
//     name: "Cold room and effluent plant",
//     client: "April 3rd Foods",
//     location: "Electronic City, Bengaluru",
//     sector: "Industrial",
//   },
//   {
//     name: "Mushroom manufacturing unit",
//     client: "Ra Organics",
//     location: "Harohalli, Bengaluru",
//     sector: "Industrial",
//   },
//
//   // HOUSING
//   {
//     name: "Low cost houses, 80 + 46 units",
//     client: "Malabar Housing & Charitable Trust",
//     location: "Padarayanapura, Bengaluru",
//     sector: "Housing",
//   },
//   {
//     name: "Low cost houses, 49 units",
//     client: "Malabar Housing & Charitable Trust",
//     location: "Padarayanapura, Bengaluru",
//     sector: "Housing",
//   },
//
//   // HEALTHCARE
//   {
//     name: "Operation theatre veterinary hospitals",
//     client: "Sabhika Pharmaceuticals",
//     location: "10 districts, Karnataka",
//     sector: "Healthcare",
//   },
//
//   // LEISURE
//   {
//     name: "Waterpark and dormitory",
//     client: "Funworld & Resorts India",
//     location: "Mysuru",
//     sector: "Leisure",
//   },
//   {
//     name: "Aquarium, ETP and aquarium tanks, 32,000 sq ft",
//     client: "Funworld & Resorts India",
//     location: "TV Towers, Bengaluru",
//     sector: "Leisure",
//   },
//   {
//     name: "Water slides support building (PEB), 24,000 sq ft",
//     client: "Funworld & Resorts India",
//     location: "TV Towers, Bengaluru",
//     sector: "Leisure",
//   },
//   {
//     name: "Wave pool and filtration tanks, 18,000 sq ft",
//     client: "Funworld & Resorts India",
//     location: "TV Towers, Bengaluru",
//     sector: "Leisure",
//   },
// ];
//
// const sectors = [
//   "All",
//   "Pharma",
//   "Water",
//   "Commercial",
//   "Industrial",
//   "Housing",
//   "Healthcare",
//   "Leisure",
// ];
//
// const Projects = () => {
//   const [activeSector, setActiveSector] = useState("All");
//
//   const filteredProjects =
//     activeSector === "All"
//       ? projects
//       : projects.filter(
//           (project) => project.sector === activeSector
//         );
//
//   return (
//     <section className="projects" id="projects">
//       <div className="projects-container">
//
//         {/* Section heading */}
//         <div className="projects-header">
//           <div>
//             <span className="projects-eyebrow">
//               KARNATAKA AND BEYOND
//             </span>
//
//             <h2>Project record.</h2>
//           </div>
//
//           <p>
//             A selection of our work across industrial,
//             commercial, pharmaceutical and infrastructure
//             projects.
//           </p>
//         </div>
//
//         {/* Sector filters */}
//         <div
//           className="projects-filters"
//           role="group"
//           aria-label="Filter projects by sector"
//         >
//           {sectors.map((sector) => (
//             <button
//               key={sector}
//               type="button"
//               className={`project-filter ${
//                 activeSector === sector ? "active" : ""
//               }`}
//               onClick={() => setActiveSector(sector)}
//               aria-pressed={activeSector === sector}
//             >
//               {sector}
//             </button>
//           ))}
//         </div>
//
//         {/* Project count */}
//         <div className="projects-count">
//           <span>
//             SHOWING {filteredProjects.length} OF {projects.length} PROJECTS
//           </span>
//
//           <span>{activeSector.toUpperCase()}</span>
//         </div>
//
//         {/* Project ledger */}
//         <div className="projects-list">
//           {filteredProjects.map((project, index) => (
//             <article
//               className="project-row"
//               key={`${project.client}-${project.name}`}
//             >
//               <span className="project-index">
//                 {String(
//                   projects.indexOf(project) + 1
//                 ).padStart(2, "0")}
//               </span>
//
//               <div className="project-main">
//                 <h3>{project.name}</h3>
//                 <p>{project.client}</p>
//               </div>
//
//               <span className="project-location">
//                 {project.location}
//               </span>
//
//               <span className="project-sector">
//                 {project.sector}
//               </span>
//
//               <span className="project-arrow" aria-hidden="true">
//                 ↗
//               </span>
//             </article>
//           ))}
//         </div>
//
//         {/* Footer */}
//         <div className="projects-footer">
//           <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
//           <span>ENGINEERING · EXECUTION · DELIVERY</span>
//         </div>
//
//       </div>
//     </section>
//   );
// };
//
// export default Projects;



import React, { useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Projects.css";
import Arrow from "./Arrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  // PHARMA
  {
    name: "Industrial pharma building, 29,000 sq ft",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
  },
  {
    name: "Pharma expansion, 80,000 sq ft",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
  },
  {
    name: "Pharma PEB building, 62,500 sq ft",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
  },
  {
    name: "Microbiology lab, 11,200 sq ft, with boiler and utility foundations",
    client: "Wintac Limited",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
  },
  {
    name: "Pharma building",
    client: "Mystical Biotech",
    location: "Hoskote, KIADB",
    sector: "Pharma",
  },

  // WATER
  {
    name: "Combined effluent treatment plant, 100 kLD",
    client: "Acebright Pharma",
    location: "Jigani, Bengaluru",
    sector: "Water",
  },
  {
    name: "Combined effluent treatment plant, 40 kLD",
    client: "Wexford Laboratories",
    location: "Tumakuru",
    sector: "Water",
  },
  {
    name: "Effluent treatment plant, 300 kLD",
    client: "Eshwari Textile Processing",
    location: "Peenya, Bengaluru",
    sector: "Water",
  },
  {
    name: "Sewage treatment plant, 250 kLD",
    client: "LM Power Blade India",
    location: "Dabaspete, Bengaluru",
    sector: "Water",
  },
  {
    name: "Effluent treatment plant, 100 kLD",
    client: "TVS Sundaram Motors",
    location: "Kadakola, Mysuru",
    sector: "Water",
  },
  {
    name: "Sewage treatment plant, 100 kLD",
    client: "NTTF",
    location: "Dharwad",
    sector: "Water",
  },
  {
    name: "Effluent plant upgrade",
    client: "Tata Advanced Systems",
    location: "Electronic City, Bengaluru",
    sector: "Water",
  },

  // COMMERCIAL
  {
    name: "Commercial building, basement + 3 floors + half terrace, 15,000 sq ft",
    client: "Aakara Builders & Developers",
    location: "Kengeri, Bengaluru",
    sector: "Commercial",
  },
  {
    name: "Commercial building, GF + 3 floors",
    client: "Global Textiles",
    location: "Yeshwanthpur, Bengaluru",
    sector: "Commercial",
  },
  {
    name: "Office building",
    client: "Manika Plastech",
    location: "Alur, Tamil Nadu",
    sector: "Commercial",
  },

  // INDUSTRIAL
  {
    name: "Industrial building, 75 x 90 ft, GF + mezzanine",
    client: "Ganga Cooker Factory",
    location: "Gerupalaya, Bengaluru",
    sector: "Industrial",
  },
  {
    name: "Industrial building",
    client: "Rishiyanth Incorp",
    location: "Vemgal, Kolar",
    sector: "Industrial",
  },
  {
    name: "Cold room and effluent plant",
    client: "April 3rd Foods",
    location: "Electronic City, Bengaluru",
    sector: "Industrial",
  },
  {
    name: "Mushroom manufacturing unit",
    client: "Ra Organics",
    location: "Harohalli, Bengaluru",
    sector: "Industrial",
  },

  // HOUSING
  {
    name: "Low cost houses, 80 + 46 units",
    client: "Malabar Housing & Charitable Trust",
    location: "Padarayanapura, Bengaluru",
    sector: "Housing",
  },
  {
    name: "Low cost houses, 49 units",
    client: "Malabar Housing & Charitable Trust",
    location: "Padarayanapura, Bengaluru",
    sector: "Housing",
  },

  // HEALTHCARE
  {
    name: "Operation theatre veterinary hospitals",
    client: "Sabhika Pharmaceuticals",
    location: "10 districts, Karnataka",
    sector: "Healthcare",
  },

  // LEISURE
  {
    name: "Waterpark and dormitory",
    client: "Funworld & Resorts India",
    location: "Mysuru",
    sector: "Leisure",
  },
  {
    name: "Aquarium, ETP and aquarium tanks, 32,000 sq ft",
    client: "Funworld & Resorts India",
    location: "TV Towers, Bengaluru",
    sector: "Leisure",
  },
  {
    name: "Water slides support building (PEB), 24,000 sq ft",
    client: "Funworld & Resorts India",
    location: "TV Towers, Bengaluru",
    sector: "Leisure",
  },
  {
    name: "Wave pool and filtration tanks, 18,000 sq ft",
    client: "Funworld & Resorts India",
    location: "TV Towers, Bengaluru",
    sector: "Leisure",
  },
];

const sectors = [
  "All",
  "Pharma",
  "Water",
  "Commercial",
  "Industrial",
  "Housing",
  "Healthcare",
  "Leisure",
];

const Projects = () => {
  const [activeSector, setActiveSector] = useState("All");
  const sectionRef = useRef(null);

  const filteredProjects =
    activeSector === "All"
      ? projects
      : projects.filter(
          (project) => project.sector === activeSector
        );

  // Animate heading, filters and footer
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Heading animation
          gsap.from(".projects-header > *", {
            y: 45,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".projects-header",
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });

          // Filter buttons animation
          gsap.from(".project-filter", {
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".projects-filters",
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });

          // Project count animation
          gsap.from(".projects-count", {
            opacity: 0,
            y: 15,
            duration: 0.6,
            scrollTrigger: {
              trigger: ".projects-count",
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          });

          // Footer animation
          gsap.from(".projects-footer", {
            opacity: 0,
            y: 25,
            duration: 0.8,
            scrollTrigger: {
              trigger: ".projects-footer",
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Animate project rows individually.
  // Re-run when the selected sector changes.
  useGSAP(
    () => {
      const rows = gsap.utils.toArray(".project-row");

      rows.forEach((row) => {
        gsap.from(row, {
          x: -80,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    {
      scope: sectionRef,
      dependencies: [filteredProjects],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      className="projects"
      id="projects"
      ref={sectionRef}
    >
      <div className="projects-container">

        {/* Section heading */}
        <div className="projects-header">
          <div>
            <span className="projects-eyebrow">
              KARNATAKA AND BEYOND
            </span>

            <h2>Project record.</h2>
          </div>

          <p>
            A selection of our work across industrial,
            commercial, pharmaceutical and infrastructure
            projects.
          </p>
        </div>

        {/* Sector filters */}
        <div
          className="projects-filters"
          role="group"
          aria-label="Filter projects by sector"
        >
          {sectors.map((sector) => (
            <button
              key={sector}
              type="button"
              className={`project-filter ${
                activeSector === sector ? "active" : ""
              }`}
              onClick={() => setActiveSector(sector)}
              aria-pressed={activeSector === sector}
            >
              {sector}
            </button>
          ))}
        </div>

        {/* Project count */}
        <div className="projects-count">
          <span>
            SHOWING {filteredProjects.length} OF {projects.length} PROJECTS
          </span>

          <span>{activeSector.toUpperCase()}</span>
        </div>

        {/* Project ledger */}
        <div className="projects-list">
          {filteredProjects.map((project) => (
            <article
              className="project-row"
              key={`${project.client}-${project.name}`}
            >
              <span className="project-index">
                {String(
                  projects.indexOf(project) + 1
                ).padStart(2, "0")}
              </span>

              <div className="project-main">
                <h3>{project.name}</h3>
                <p>{project.client}</p>
              </div>

              <span className="project-location">
                {project.location}
              </span>

              <span className="project-sector">
                {project.sector}
              </span>
	    <span className="service-arrow">
  <Arrow size={17} />
</span>
            </article>
          ))}
        </div>

        {/* Footer */}
        <div className="projects-footer">
          <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
          <span>ENGINEERING · EXECUTION · DELIVERY</span>
        </div>

      </div>
    </section>
  );
};

export default Projects;
