

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Hero.css";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const heroRef = useRef(null);
  const videoRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // Mobile and desktop video switching
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mobileQuery = window.matchMedia("(max-width: 768px)");

    let canPlayHandler = null;

    const updateVideo = () => {
      const videoSource = mobileQuery.matches
        ? "/videos/hero-mobile.mp4"
        : "/videos/hero-desktop.mp4";

      if (video.getAttribute("src") === videoSource) return;

      if (canPlayHandler) {
        video.removeEventListener("canplay", canPlayHandler);
        canPlayHandler = null;
      }

      video.pause();
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      video.src = videoSource;
      video.load();

      canPlayHandler = () => {
        video.play().catch((error) => {
          console.warn("Hero video playback failed:", error);
        });

        canPlayHandler = null;
      };

      video.addEventListener("canplay", canPlayHandler, {
        once: true,
      });
    };

    updateVideo();

    mobileQuery.addEventListener("change", updateVideo);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        video.play().catch((error) => {
          console.warn("Hero video resume failed:", error);
        });
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      mobileQuery.removeEventListener("change", updateVideo);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      if (canPlayHandler) {
        video.removeEventListener("canplay", canPlayHandler);
      }
    };
  }, []);

  // Original GSAP entrance animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        // Background video cinematic zoom
        timeline.fromTo(
          ".hero-video",
          {
            scale: 1.12,
          },
          {
            scale: 1,
            duration: 2.5,
            ease: "power2.out",
          },
          0
        );

        // Brand entrance
        timeline.from(
          ".brand",
          {
            y: -25,
            opacity: 0,
            duration: 0.8,
          },
          0.2
        );

        // Desktop navigation stagger
        timeline.from(
          ".hero-nav a",
          {
            y: -15,
            opacity: 0,
            duration: 0.5,
            stagger: 0.12,
          },
          0.4
        );

        // Mobile hamburger entrance
        timeline.from(
          ".hamburger",
          {
            y: -15,
            opacity: 0,
            duration: 0.5,
          },
          0.5
        );

        // Heading lines enter one by one
        timeline.from(
          ".hero-content h1 span",
          {
            y: 65,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
          },
          0.65
        );

        // Description entrance
        timeline.from(
          ".hero-content p",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.45"
        );
      });

      return () => mm.revert();
    },
    {
      scope: heroRef,
    }
  );

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* Background video */}
      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      />

      <div className="hero-overlay"></div>

      {/* Header */}
      <header className="hero-header">
        {/* Brand */}
        <a
          href="#home"
          className="brand"
          onClick={closeMenu}
        >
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
          <a href="#home" onClick={closeMenu}>
            HOME
          </a>

          <a href="#projects" onClick={closeMenu}>
            PROJECTS
          </a>

          <a href="#contact" onClick={closeMenu}>
            CONTACT US
          </a>

          <a href="#about" onClick={closeMenu}>
            ABOUT US
          </a>

          <a
            href="#contact"
            className="mobile-nav-cta"
            onClick={closeMenu}
          >
            START A PROJECT
          </a>
        </nav>
      </header>

      {/* Hero content */}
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
