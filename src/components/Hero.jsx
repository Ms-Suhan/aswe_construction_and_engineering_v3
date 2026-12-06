
import React, { useState } from "react";
import "./Hero.css";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <section className="hero" id="home">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source
          src="/videos/hero-desktop.mp4"
          type="video/mp4"
        />
      </video>

      <div className="hero-overlay"></div>

      <header className="hero-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-name">ASWE</span>
          <span className="brand-divider"></span>
          <span className="brand-description">
            CONSTRUCTION &<br />
            ENGINEERING
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hero-nav">
          <a href="#home">HOME</a>
          <a href="#projects">PROJECTS</a>
          <a href="#contact">CONTACT US</a>
          <a href="#about">ABOUT US</a>
          <a href="#contact" className="nav-cta">
            START A PROJECT
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile navigation */}
        <nav
          id="mobile-navigation"
          className={`mobile-nav ${menuOpen ? "open" : ""}`}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#projects" onClick={closeMenu}>PROJECTS</a>
          <a href="#contact" onClick={closeMenu}>CONTACT US</a>
          <a href="#about" onClick={closeMenu}>ABOUT US</a>

          <a
            href="#contact"
            className="mobile-nav-cta"
            onClick={closeMenu}
          >
            START A PROJECT
          </a>
        </nav>
      </header>

      <div className="hero-content">
        <h1>
          <span>We build the structures</span>
          <span>Bengaluru stands on.</span>
        </h1>

        <p>
          Civil construction and engineering for technology campuses,
          hospitals and commercial landmarks delivered with
          disciplined planning, safe execution and exacting finishes.
        </p>
      </div>
    </section>
  );
};

export default Hero;
