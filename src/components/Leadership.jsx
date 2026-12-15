

import React from "react";
import "./Leadership.css";

const journey = [
  {
    period: "2004 – 2005",
    title: "The Beginning — Site Engineering",
    organisation: "Civiltech Construction Engineers, Hassan",
    description:
      "Started his professional journey in civil engineering, working on residential buildings and guest house projects, with responsibilities in execution, quality checking and site coordination.",
    type: "career",
  },
  {
    period: "2005 – 2006",
    title: "Site Engineering",
    organisation: "Matrix Consultants, Bangalore",
    description:
      "Worked on residential and commercial building projects, gaining practical experience in execution, material coordination and quality control.",
    type: "career",
  },
  {
    period: "2006 – 2007",
    title: "Quantity Surveying",
    organisation: "Acropetal Technologies Ltd.",
    description:
      "Moved into quantity surveying, preparing bills of quantities, tender documents and project specifications.",
    type: "career",
  },
  {
    period: "2008 – 2010",
    title: "Structural Drafting & Engineering",
    organisation: "Acropetal Technologies Ltd.",
    description:
      "Progressed from structural drafting to assistant structural engineering, working on design drawings, detailing, drawing reviews and structural design activities.",
    type: "career",
  },
  {
    period: "2010 – 2016",
    title: "Structural Design Engineering",
    organisation: "Structure Space Consultants",
    description:
      "Worked on structural analysis and design of RCC and steel structures, including industrial, institutional and infrastructure projects. Used STAAD.Pro, ETABS, Tekla and AutoCAD.",
    type: "career",
  },
  {
    period: "2012 – Present",
    title: "Academic & Teaching Experience",
    organisation: "MANUU and University Visvesvaraya College of Engineering",
    description:
      "Served as Guest Faculty at Maulana Azad National Urdu University from 2012 to 2014, and has worked as Guest Faculty at UVCE since February 2015.",
    type: "academic",
  },
  {
    period: "August 2016 – Present",
    title: "Managing Director",
    organisation: "ASWE Constructions & Engineering LLP",
    description:
      "Joined the leadership of ASWE as Managing Director and Chartered Structural Engineer, overseeing teams, client relationships, structural design and detailing, stability assessments and construction activities.",
    type: "aswe",
  },
];

const education = [
  {
    qualification: "PhD — Civil Structures Engineering",
    institution: "UVCE, Bangalore University",
    detail: "Pursuing since 2021",
    status: "IN PROGRESS",
  },
  {
    qualification: "M.E. — Civil Structures Engineering",
    institution: "UVCE, Bangalore University",
    detail: "82% · Distinction",
  },
  {
    qualification: "B.E. — Civil Engineering",
    institution: "B.M.S. Evening College of Engineering",
    detail: "71% · Distinction",
  },
  {
    qualification: "Diploma — Civil Engineering",
    institution: "Smt. L.V. Polytechnic, Hassan",
    detail: "First Class",
  },
];

const teamMembers = [
    {
	initials: "IR",
	name: "Mohammed Irshad Ibraheem",
	role: "Project Manager",
	experience: "Add",
	image: "/images/emp_images/irshad_sir.png"
    },
  {
    initials: "SH",
    name: "Shambulingaiah K M",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/shambu_sir.png"
  },
    {
    initials: "TM",
    name: "Arif Iqbal Chowdhary",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/arif_sir.png"
  },

  {
    initials: "SH",
    name: "Pradeep Kumar K",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/pradeep.jpeg"
  },
 {
    initials: "TM",
    name: "Poornesh C K",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/poornesh.png"
  },


  {
    initials: "TM",
    name: "Mohammed Illyas Aziz",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/azeez_zir.png"
  },
 {
    initials: "TM",
    name: "Kallapa Ashok Ullagaddi",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/kallapa.jpeg"
  },

  {
    initials: "TM",
    name: "Ahmed Javed",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/javed.png"
  },
 {
    initials: "TM",
    name: "Shaik Asrar Hussain",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/asrar.png"
  },
  {
    initials: "TM",
    name: "Rakesh K R",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/rakesh.png"
  },
 {
    initials: "TM",
    name: "Manohar",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/manohar.png"
  },
 {
    initials: "TM",
    name: "Dakshith Gowda",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/dakshit.png"
  },

  {
    initials: "TM",
    name: "Wasim Pasha",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/wasim.png"
  },
 {
    initials: "TM",
    name: "Mohammed Irfan",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/irfan.png"
  },
  {
    initials: "TM",
    name: "Rudramuni H R",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/rudramuni.png"
  },
  {
    initials: "TM",
    name: "Kiran Kumar",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/kiran.png"
  },

  {
    initials: "MJ",
    name: "Manoj V",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/manoj.png",
  },


  {
    initials: "TM",
    name: "Muthukarupan",
    role: "Accountant",
    experience: "Add experience",
    image: "/images/emp_images/muthu.png"
  },



  {
    initials: "TM",
    name: "Khushbu Kumari",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/khushbu.png"
  },



 {
    initials: "TM",
    name: "MD Meraj",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/majid.png"
  },
 {
    initials: "TM",
    name: "Anjinayya",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/anjaneya.png"
  },



 {
    initials: "TM",
    name: "Pintu Kumar Pandey",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/pintu.png"
  },


 {
    initials: "TM",
    name: "MD Majid",
    role: "PROJECT MANAGER",
    experience: "Add experience",
    image: "/images/emp_images/majid_new.png"
  },




];

const Leadership = () => {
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

        {/* Main CEO profile */}
        <article className="ceo-feature">
          <div className="ceo-visual">
            <div className="ceo-visual-top">
              <span>ASWE / LEADERSHIP</span>
              <span>01 — 01</span>
            </div>

<div className="ceo-photo">
  <img
    src="/images/emp_images/numan-ceo.png"
    alt="Neman Sharif M.M. - Founder and Managing Director"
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
              FOUNDER & MANAGING DIRECTOR
            </span>

            <h3>
              Mr. Neman
              <br />
              Sharif M.M.
            </h3>

            <p className="ceo-designation">
              Chartered Structural Engineer
            </p>

            <p className="ceo-intro">
              From his early days on construction sites to leading
              structural engineering and construction projects,
              Neman Sharif brings together practical site knowledge,
              structural design experience and academic expertise.
              Since August 2016, he has led ASWE Constructions &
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

        {/* Education */}

        {/* Team carousel — placeholder content */}
        <div className="team-section">
          <div className="subsection-heading">
            <div>
              <span className="leadership-eyebrow">THE PEOPLE OF ASWE</span>
              <h3>Meet the team.</h3>
            </div>
            <p>
              The professionals behind our engineering, planning
              and execution.
            </p>
          </div>

          <div className="team-carousel">
            {teamMembers.map((member, index) => (
              <article className="team-card" key={index}>
                <div className="team-card-top">
                  <span>0{index + 1}</span>
                  <span>ASWE / TEAM</span>
                </div>

<div className="team-avatar">
  {member.image ? (
    <img src={member.image} alt={member.name} />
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

          <p className="team-scroll-hint">
            SCROLL TO EXPLORE THE TEAM <span>→</span>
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
