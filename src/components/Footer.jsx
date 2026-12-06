
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-container">

        <a href="#home" className="footer-wordmark">
          ASWE<span>.</span>
        </a>

        <div className="footer-content">
          <p>
            © {new Date().getFullYear()} ASWE Constructions
            & Engineering LLP
          </p>

          <p>Serving to grow, growing to serve.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
