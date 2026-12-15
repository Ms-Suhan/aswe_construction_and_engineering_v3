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



import React, { useState, useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ==========================================
// COMPANY CONTACT DETAILS
// Add actual contact numbers here.
// ==========================================

const companyContacts = {
  "Somerset Therapeutics": "7829430002",
  "Wintac Limited": "7829430002",
  "Mystical Biotech": "9448295987",
  "Acebright Pharma": "9740774668",
  "Wexford Laboratories": "9980396508",
  "Eshwari Textile Processing": "9945600239",
  "LM Power Blade India": "9845312513",
  "TVS Sundaram Motors": "9994453814",
  "NTTF": "7795120502",
  "Tata Advanced Systems": "7411052483",
  "Aakara Builders & Developers": "9844069636",
  "Global Textiles": "9841011455",
  "Manika Plastech": "95855 3055",
  "Ganga Cooker Factory": "9341224272",
  "Rishiyanth Incorp": "7899254111",
  "April 3rd Foods": " 87925 57471",
  "Ra Organics": "97403 28822",
  "Malabar Housing & Charitable Trust": "9341071742",
  "Sabhika Pharmaceuticals": "",
  "Funworld & Resorts India": "99009 90911",
};

// ==========================================
// PROJECT DATA
// ==========================================

const projects = [
  // PHARMA
  {
    name: "Industrial pharma building, 29,000 sq ft",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },
  {
    name: "Pharma expansion, 80,000 sq ft",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },
  {
    name: "Pharma PEB building, 62,500 sq ft",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },
  {
    name: "Microbiology lab, 11,200 sq ft, with boiler and utility foundations",
    client: "Wintac Limited",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },
  {
    name: "Pharma building",
    client: "Mystical Biotech",
    location: "Hoskote, KIADB",
    sector: "Pharma",
    status: "Completed",
  },
 {
    name: "Effluent Treatment Plants + RO 400KLD",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },
    

 {
    name: "WHE (Waste Heat Evaporation) Plant",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },
 {
    name: "Scrap Yard Utility Building",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },

 {
    name: "Boiler Sheds",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },

 {
    name: "Two Wheeler Parking",
    client: "Somerset Therapeutics",
    location: "Nelamangala, Bengaluru",
    sector: "Pharma",
    status: "Completed",
  },


  // LEISURE
  {
    name: "Waterpark and dormitory",
    client: "Funworld & Resorts India",
    location: "Mysuru",
    sector: "Leisure",
    status: "Ongoing",
  },
  {
    name: "Aquarium, ETP and aquarium tanks, 32,000 sq ft",
    client: "Funworld & Resorts India",
    location: "TV Towers, Bengaluru",
    sector: "Leisure",
    status: "Completed",
  },
  {
    name: "Water slides support building (PEB), 24,000 sq ft",
    client: "Funworld & Resorts India",
    location: "TV Towers, Bengaluru",
    sector: "Leisure",
    status: "Completed",
  },
  {
    name: "Wave pool and filtration tanks, 18,000 sq ft",
    client: "Funworld & Resorts India",
    location: "TV Towers, Bengaluru",
    sector: "Leisure",
    status: "Completed",
  },
 {
    name: "Quantum Paradise",
    client: "Funworld & Resorts India",
    location: "Mysuru",
    sector: "Leisure",
    status: "Completed",
  },

 {
    name: "Mysore Water Park",
    client: "Funworld & Resorts India",
    location: "Mysuru",
    sector: "Leisure",
    status: "Completed",
  },


 {
    name: "Upgradation Of Funworld",
    client: "Funworld & Resorts India",
    location: "Mysuru",
    sector: "Leisure",
    status: "Completed",
  },
  // WATER
  {
    name: "Combined effluent treatment plant, 100 kLD",
    client: "Acebright Pharma",
    location: "Jigani, Bengaluru",
    sector: "Water",
    status: "Completed",
  },
  {
    name: "Combined effluent treatment plant, 40 kLD",
    client: "Wexford Laboratories",
    location: "Tumakuru",
    sector: "Water",
    status: "Completed",
  },
  {
    name: "Effluent treatment plant, 600 kLD",
    client: "Eshwari Textile Processing",
    location: "Peenya, Bengaluru",
    sector: "Water",
    status: "Completed",
  },
  {
    name: "Sewage treatment plant, 250 kLD",
    client: "LM Power Blade India",
    location: "Dabaspete, Bengaluru",
    sector: "Water",
    status: "Completed",
  },
  {
    name: "Effluent treatment plant, 100 kLD",
    client: "TVS Sundaram Motors",
    location: "Kadakola, Mysuru",
    sector: "Water",
    status: "Completed",
  },
  {
    name: "Sewage treatment plant, 100 kLD",
    client: "NTTF",
    location: "Dharwad",
    sector: "Water",
    status: "Completed",
  },
  {
    name: "Effluent plant upgrade",
    client: "Tata Advanced Systems",
    location: "Electronic City, Bengaluru",
    sector: "Water",
    status: "Completed",
  },

  // COMMERCIAL
  {
    name: "Commercial building, basement + 3 floors + half terrace, 15,000 sq ft",
    client: "Aakara Builders & Developers",
    location: "Kengeri, Bengaluru",
    sector: "Commercial",
    status: "Completed",
  },
  {
    name: "Commercial building, GF + 3 floors",
    client: "Global Textiles",
    location: "Yeshwanthpur, Bengaluru",
    sector: "Commercial",
    status: "Completed",
  },
  {
    name: "Office building",
    client: "Manika Plastech",
    location: "Alur, Tamil Nadu",
    sector: "Commercial",
    status: "Completed",
  },

  // INDUSTRIAL
  {
    name: "Industrial building, 75 x 90 ft, GF + mezzanine",
    client: "Ganga Cooker Factory",
    location: "Gerupalaya, Bengaluru",
    sector: "Industrial",
    status: "Completed",
  },
  {
    name: "Industrial building",
    client: "Rishiyanth Incorp",
    location: "Vemgal, Kolar",
    sector: "Industrial",
    status: "Completed",
  },
  {
    name: "Cold room and effluent plant",
    client: "April 3rd Foods",
    location: "Electronic City, Bengaluru",
    sector: "Industrial",
    status: "Completed",
  },
  {
    name: "Mushroom manufacturing unit",
    client: "Ra Organics",
    location: "Harohalli, Bengaluru",
    sector: "Industrial",
    status: "Completed",
  },

  // HOUSING
  {
    name: "Low cost houses, 80 + 46 units",
    client: "Malabar Housing & Charitable Trust",
    location: "Padarayanapura, Bengaluru",
    sector: "Housing",
    status: "Completed",
  },
  {
    name: "Low cost houses, 49 units",
    client: "Malabar Housing & Charitable Trust",
    location: "Padarayanapura, Bengaluru",
    sector: "Housing",
    status: "Completed",
  },

  // HEALTHCARE
  {
    name: "Operation theatre veterinary hospitals",
    client: "Sabhika Pharmaceuticals",
    location: "10 districts, Karnataka",
    sector: "Healthcare",
    status: "Completed",
  },

    // ONGOING 
{
    name: "Anand Leela",
    client: "Funworld & Resorts India",
    location: "Mysuru",
    sector: "Leisure",
    status: "Completed",
  },
    {
	name: "Building",
	client: "Sandhar AutoComponents",
	location: "Bangaluru",
	sector: "",
	status: "Ongoing"
    },

    {
	name: "Avinya",
	client:  "To be filled",
	location: "Bangaluru",
	sector: "",
	status: "Ongoing"
    },
];

// ==========================================
// PROJECT COMPONENT
// ==========================================

const Projects = () => {
  const [activeStatus, setActiveStatus] = useState("Completed");
  const sectionRef = useRef(null);

  // Filter projects by selected status
  const filteredProjects = useMemo(() => {
    return projects.filter(
      (project) => project.status === activeStatus
    );
  }, [activeStatus]);

  // Group all filtered projects by company
  const groupedCompanies = useMemo(() => {
    const groups = {};

    filteredProjects.forEach((project) => {
      if (!groups[project.client]) {
        groups[project.client] = [];
      }

      groups[project.client].push(project);
    });

    return Object.entries(groups).map(([name, companyProjects]) => ({
      name,
      projects: companyProjects,
      contact: companyContacts[name] || "",
    }));
  }, [filteredProjects]);

  // ==========================================
  // HEADER ANIMATIONS
  // ==========================================

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".projects-header > *", {
            y: 40,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".projects-header",
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });

          gsap.from(".projects-filters > *", {
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".projects-filters",
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // ==========================================
  // COMPANY ANIMATIONS
  // ==========================================

  useGSAP(
    () => {
      const companies = gsap.utils.toArray(".company-group");

      companies.forEach((company) => {
        gsap.from(company, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: company,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        });

        const rows = company.querySelectorAll(".company-project-row");

        gsap.from(rows, {
          x: -25,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: company,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    },
    {
      scope: sectionRef,
      dependencies: [activeStatus],
      revertOnUpdate: true,
    }
  );

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      className="projects"
      id="projects"
      ref={sectionRef}
    >
      <div className="projects-container">

        {/* HEADER */}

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

        {/* STATUS FILTERS */}

        <div
          className="projects-filters"
          role="group"
          aria-label="Filter projects by status"
        >
          {["Completed", "Ongoing"].map((status) => (
            <button
              key={status}
              type="button"
              className={`project-filter ${
                activeStatus === status ? "active" : ""
              }`}
              onClick={() => setActiveStatus(status)}
              aria-pressed={activeStatus === status}
            >
              {status.toUpperCase()}
            </button>
          ))}
        </div>

        {/* PROJECT COUNT */}

        <div className="projects-count">
          <span>
            SHOWING {filteredProjects.length} PROJECTS
          </span>

          <span>{activeStatus.toUpperCase()}</span>
        </div>

        {/* ALL COMPANIES AND PROJECTS */}

        <div className="companies-list">
          {groupedCompanies.length > 0 ? (
            groupedCompanies.map((company, index) => (
              <article
                className="company-group"
                key={company.name}
              >

                {/* COMPANY HEADER */}

                <div className="company-header">
                  <div className="company-identity">
                    <span className="company-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="company-name-wrap">
                      <h3>{company.name}</h3>

                      <span className="company-project-count">
                        {company.projects.length}{" "}
                        {company.projects.length === 1
                          ? "PROJECT"
                          : "PROJECTS"}
                      </span>
                    </div>
                  </div>

                  {/* CONTACT */}

                  <div className="company-contact">
                    <span>CONTACT</span>

                    {company.contact ? (
                      <a href={`tel:${company.contact}`}>
                        {company.contact}
                      </a>
                    ) : (
                      <span className="contact-pending">
                        Contact details to be added
                      </span>
                    )}
                  </div>
                </div>

                {/* PROJECTS ALWAYS OPEN */}

                <div className="company-projects">
                  <div className="company-projects-inner">
                    {company.projects.map((project, projectIndex) => (
                      <article
                        className="company-project-row"
                        key={`${project.name}-${projectIndex}`}
                      >
                        <span className="nested-arrow">↳</span>

                        <span className="nested-index">
                          {String(projectIndex + 1).padStart(2, "0")}
                        </span>

                        <div className="nested-project-main">
                          <h4>{project.name}</h4>
                        </div>

                        <div className="nested-project-location">
                          <span>LOCATION</span>
                          <p>{project.location}</p>
                        </div>

                        <div className="nested-project-sector">
                          <span>SECTOR</span>
                          <p>{project.sector}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

              </article>
            ))
          ) : (
            <div className="projects-empty">
              <p>No projects available in this category.</p>
            </div>
          )}
        </div>

        {/* FOOTER */}

        <div className="projects-footer">
          <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
          <span>ENGINEERING · EXECUTION · DELIVERY</span>
        </div>

      </div>
    </section>
  );
};

export default Projects;

