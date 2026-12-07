//
// import React, { useState } from "react";
// import "./Hero.css";
//
// const Hero = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//
//   const closeMenu = () => setMenuOpen(false);
//
//   return (
//     <section className="hero" id="home">
//       <video
//         className="hero-video"
//         autoPlay
//         muted
//         loop
//         playsInline
//         preload="auto"
//       >
//         <source
//           src="/videos/hero-desktop.mp4"
//           type="video/mp4"
//         />
//       </video>
//
//       <div className="hero-overlay"></div>
//
//       <header className="hero-header">
//         <a href="#home" className="brand" onClick={closeMenu}>
//           <span className="brand-name">ASWE</span>
//           <span className="brand-divider"></span>
//           <span className="brand-description">
//             CONSTRUCTION &<br />
//             ENGINEERING
//           </span>
//         </a>
//
//         {/* Desktop navigation */}
//         <nav className="hero-nav">
//           <a href="#home">HOME</a>
//           <a href="#projects">PROJECTS</a>
//           <a href="#contact">CONTACT US</a>
//           <a href="#about">ABOUT US</a>
//           <a href="#contact" className="nav-cta">
//             START A PROJECT
//           </a>
//         </nav>
//
//         {/* Mobile hamburger */}
//         <button
//           className={`hamburger ${menuOpen ? "active" : ""}`}
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label={menuOpen ? "Close menu" : "Open menu"}
//           aria-expanded={menuOpen}
//           aria-controls="mobile-navigation"
//         >
//           <span></span>
//           <span></span>
//           <span></span>
//         </button>
//
//         {/* Mobile navigation */}
//         <nav
//           id="mobile-navigation"
//           className={`mobile-nav ${menuOpen ? "open" : ""}`}
//           aria-hidden={!menuOpen}
//           inert={!menuOpen}
//         >
//           <a href="#home" onClick={closeMenu}>HOME</a>
//           <a href="#projects" onClick={closeMenu}>PROJECTS</a>
//           <a href="#contact" onClick={closeMenu}>CONTACT US</a>
//           <a href="#about" onClick={closeMenu}>ABOUT US</a>
//
//           <a
//             href="#contact"
//             className="mobile-nav-cta"
//             onClick={closeMenu}
//           >
//             START A PROJECT
//           </a>
//         </nav>
//       </header>
//
//       <div className="hero-content">
//         <h1>
//           <span>We build the structures</span>
//           <span>Bengaluru stands on.</span>
//         </h1>
//
//         <p>
//           Civil construction and engineering for technology campuses,
//           hospitals and commercial landmarks delivered with
//           disciplined planning, safe execution and exacting finishes.
//         </p>
//       </div>
//     </section>
//   );
// };
//
// export default Hero;




import React, { useEffect, useRef, useState } from "react";
import "./Hero.css";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const videoRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // Handle desktop and mobile video playback
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const mobileQuery = window.matchMedia("(max-width: 768px)");

    const updateVideo = () => {
      const videoSource = mobileQuery.matches
        ? "/videos/hero-mobile.mp4"
        : "/videos/hero-desktop.mp4";

      // Avoid reloading the same video
      if (video.getAttribute("src") === videoSource) {
        return;
      }

      video.pause();
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      video.src = videoSource;
      video.load();

      const playVideo = () => {
        video.play().catch((error) => {
          console.warn("Hero video playback failed:", error);
        });
      };

      if (video.readyState >= 2) {
        playVideo();
      } else {
        video.addEventListener("canplay", playVideo, {
          once: true,
        });
      }
    };

    updateVideo();

    // Switch video if screen size changes
    mobileQuery.addEventListener("change", updateVideo);

    // Retry playback when the page becomes visible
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
    };
  }, []);

  return (
    <section className="hero" id="home">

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
