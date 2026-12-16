

import React from "react";
import "./Leadership.css";

const teamMembers = [
  { initials: "IR", name: "Mohammed Irshad Ibraheem", role: "Project Manager", image: "/images/emp_images/irshad_sir.png" },
  { initials: "SH", name: "Shambulingaiah K M", role: "Project Manager", image: "/images/emp_images/shambu_sir.png" },
  { initials: "AI", name: "Arif Iqbal Chowdhary", role: "Project Manager", image: "/images/emp_images/arif_sir.png" },
  { initials: "PK", name: "Pradeep Kumar K", role: "Project Manager", image: "/images/emp_images/pradeep.jpeg" },
  { initials: "PC", name: "Poornesh C K", role: "Project Manager", image: "/images/emp_images/poornesh.png" },
  { initials: "MI", name: "Mohammed Illyas Aziz", role: "Project Manager", image: "/images/emp_images/azeez_zir.png" },
  { initials: "KA", name: "Kallapa Ashok Ullagaddi", role: "Project Manager", image: "/images/emp_images/kallapa.jpeg" },
  { initials: "AJ", name: "Ahmed Javed", role: "Project Manager", image: "/images/emp_images/javed.png" },
  { initials: "SA", name: "Shaik Asrar Hussain", role: "Project Manager", image: "/images/emp_images/asrar.png" },
  { initials: "RK", name: "Rakesh K R", role: "Project Manager", image: "/images/emp_images/rakesh.png" },
  { initials: "MA", name: "Manohar", role: "Project Manager", image: "/images/emp_images/manohar.png" },
  { initials: "DG", name: "Dakshith Gowda", role: "Project Manager", image: "/images/emp_images/dakshit.png" },
  { initials: "WP", name: "Wasim Pasha", role: "Project Manager", image: "/images/emp_images/wasim.png" },
  { initials: "MI", name: "Mohammed Irfan", role: "Project Manager", image: "/images/emp_images/irfan.png" },
  { initials: "RH", name: "Rudramuni H R", role: "Project Manager", image: "/images/emp_images/rudramuni.png" },
  { initials: "KK", name: "Kiran Kumar", role: "Project Manager", image: "/images/emp_images/kiran.png" },
  { initials: "MV", name: "Manoj V", role: "Project Manager", image: "/images/emp_images/manoj.png" },
  { initials: "MK", name: "Muthukarupan", role: "Accountant", image: "/images/emp_images/muthu.png" },
  { initials: "KK", name: "Khushbu Kumari", role: "Team Member", image: "/images/emp_images/khushbu.png" },
  { initials: "MM", name: "MD Meraj", role: "Team Member", image: "/images/emp_images/majid.png" },
  { initials: "AN", name: "Anjinayya", role: "Team Member", image: "/images/emp_images/anjaneya.png" },
  { initials: "PP", name: "Pintu Kumar Pandey", role: "Team Member", image: "/images/emp_images/pintu.png" },
  { initials: "MM", name: "MD Majid", role: "Team Member", image: "/images/emp_images/majid_new.png" },
];

const Leadership = () => {
  // Duplicate the list to create a seamless scrolling loop.
  const scrollingMembers = [...teamMembers, ...teamMembers];

  return (
    <section className="leadership" id="team">
      <div className="leadership-container">

        {/* Section heading */}
        <div className="leadership-heading">
          <div>
            <span className="leadership-eyebrow">
              THE PEOPLE BEHIND THE WORK
            </span>

            <h2>
              Leadership built
              <br />
              on experience.
            </h2>
          </div>

          <p>
            Engineering knowledge, academic depth and years of
            practical experience come together in the leadership
            behind ASWE.
          </p>
        </div>

        {/* CEO profile */}
        <article className="ceo-feature">
          <div className="ceo-visual">
            <div className="ceo-visual-top">
              <span>ASWE / LEADERSHIP</span>
              <span>01 — 01</span>
            </div>

            <div className="ceo-photo">
              <img
                src="/images/emp_images/numan-ceo.png"
                alt="Mr. Numan Sharif"
              />
            </div>

            <div className="ceo-visual-bottom">
              <span>ENGINEERING</span>
              <span>LEADERSHIP</span>
              <span>EXECUTION</span>
            </div>
          </div>

          <div className="ceo-content">
            <span className="ceo-role">
              FOUNDER &amp; MANAGING DIRECTOR
            </span>

            <h3>
              Mr. Numan
              <br />
              Sharif
            </h3>

            <p className="ceo-designation">
              Chartered Structural Engineer
            </p>

            <p className="ceo-intro">
              From his early days on construction sites to leading
              structural engineering and construction projects,
              Neman Sharif brings together practical site knowledge,
              structural design experience and academic expertise.
              Since August 2016, he has led ASWE Constructions &amp;
              Engineering LLP as its Managing Director.
            </p>

            <div className="ceo-credentials">
              <div>
                <span>EDUCATION</span>
                <strong>Diploma · B.E. · M.Tech</strong>
              </div>

              <div>
                <span>RESEARCH</span>
                <strong>PhD Pursuing</strong>
              </div>

              <div>
                <span>AT ASWE</span>
                <strong>Since August 2016</strong>
              </div>
            </div>
          </div>
        </article>

        {/* Team section */}
        <div className="team-section">
          <div className="subsection-heading">
            <div>
              <span className="leadership-eyebrow">
                THE PEOPLE OF ASWE
              </span>

              <h3>Meet the team.</h3>
            </div>

            <p>
              The professionals behind our engineering, planning
              and execution.
            </p>
          </div>

          {/* Auto-scrolling team */}
          <div className="team-carousel-wrapper">
            <div className="team-carousel">
              {scrollingMembers.map((member, index) => (
                <article
                  className="team-card"
                  key={`${member.name}-${index}`}
                  aria-hidden={index >= teamMembers.length}
                >
                  <div className="team-card-top">
                    <span>
                      {String((index % teamMembers.length) + 1).padStart(2, "0")}
                    </span>
                    <span>ASWE / TEAM</span>
                  </div>

                  <div className="team-avatar">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={index < teamMembers.length ? member.name : ""}
                        loading="lazy"
                      />
                    ) : (
                      <span>{member.initials}</span>
                    )}
                  </div>

                  <div className="team-card-details">
                    <h4>{member.name}</h4>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="team-scroll-hint">
            MEET THE PEOPLE BEHIND ASWE
            <span>→</span>
          </p>
        </div>

        {/* Footer */}
        <div className="leadership-footer">
          <span>ASWE CONSTRUCTIONS &amp; ENGINEERING LLP</span>
          <span>PEOPLE · EXPERIENCE · EXECUTION</span>
        </div>

      </div>
    </section>
  );
};

export default Leadership;
