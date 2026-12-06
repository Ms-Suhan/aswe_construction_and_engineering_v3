
import React from "react";
import "./Leadership.css";

const leaders = [
  {
    initials: "NS",
    role: "FOUNDER & CEO",
    experience: "20 YEARS",
    name: "Mr. Numan Shariff",
    qualification:
      "Diploma in Civil, BE Civil, M.Tech Structures, PhD.",
  },
  {
    initials: "AI",
    role: "DESIGN HEAD",
    experience: "28 YEARS",
    name: "Mr. Aarif Iqbal",
    qualification:
      "BE Civil, M.Tech Structures; structural consultation.",
  },
];

const Leadership = () => {
  return (
    <section className="leadership" id="team">
      <div className="leadership-container">

        {/* Heading */}
        <div className="leadership-heading">
          <div>
            <span className="leadership-eyebrow">
              THE PEOPLE BEHIND THE WORK
            </span>

            <h2>
              Leadership with
              <br />
              site experience.
            </h2>
          </div>

          <p>
            Technical specialisation alongside
            on-site delivery capability.
          </p>
        </div>

        {/* Leadership profiles */}
        <div className="leadership-grid">
          {leaders.map((leader, index) => (
            <article
              className="leader-card"
              key={leader.initials}
            >
              <div className="leader-card-top">
                <span className="leader-number">
                  0{index + 1}
                </span>

                <span className="leader-experience">
                  {leader.experience}
                </span>
              </div>

              <div className="leader-initials">
                {leader.initials}
              </div>

              <div className="leader-details">
                <span className="leader-role">
                  {leader.role}
                </span>

                <h3>{leader.name}</h3>

                <p>{leader.qualification}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Experience statement */}
        <div className="leadership-experience">
          <span className="experience-label">
            BEHIND EVERY PROJECT
          </span>

          <h3>
            Experience that extends
            <br />
            beyond the drawing board.
          </h3>

          <p>
            Project managers bring 28 to 33 years of
            experience across design, site, procurement
            and billing.
          </p>
        </div>

        <div className="leadership-footer">
          <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
          <span>PEOPLE · EXPERIENCE · EXECUTION</span>
        </div>

      </div>
    </section>
  );
};

export default Leadership;
