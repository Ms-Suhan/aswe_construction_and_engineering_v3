
import React, { useState } from "react";
import "./ContactCTA.css";

const ContactCTA = () => {
  const [copied, setCopied] = useState("");

  const copyToClipboard = async (value, type) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);

      setTimeout(() => setCopied(""), 2000);
    } catch (error) {
      console.error("Unable to copy:", error);
    }
  };

  return (
    <section className="contact-cta" id="contact">
      <div className="contact-cta-container">

        {/* Main heading */}
        <div className="contact-cta-intro">
          <span className="contact-cta-eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Have a site?
            <br />
            <span>Let’s build on it.</span>
          </h2>

          <p>
            Talk to ASWE Constructions & Engineering LLP.
          </p>
        </div>

        {/* Contact details */}
        <div className="contact-cta-details">

          {/* Phone */}
          <div className="contact-cta-item">
            <div>
              <span className="contact-cta-label">
                CALL
              </span>

              <h3>Mr. Numan Sharif</h3>
	<a href="tel:+919964561262">
                (Office) 080-26562262
              </a>
	    <br/>
              <a href="tel:+919964561262">
                +91 99645 61262
              </a>
	    
	
            </div>

            <button
              type="button"
              onClick={() =>
                copyToClipboard("+91 99645 61262", "phone")
              }
            >
              {copied === "phone" ? "COPIED ✓" : "COPY"}
            </button>
          </div>

          {/* Email */}
          <div className="contact-cta-item">
            <div>
              <span className="contact-cta-label">
                EMAIL
              </span>

              <h3>Write to us</h3>

              <a href="mailto: info@aswe.in.net">
      
		    info@aswe.in.net <br/>
		    numanshariff@aswe.in.net 

      
              </a>
            </div>

            <button
              type="button"
              onClick={() =>
                copyToClipboard("numanshariff@aswe.in.net", "email")
              }
            >
              {copied === "email" ? "COPIED ✓" : "COPY"}
            </button>
          </div>

          {/* Website */}
          <div className="contact-cta-item">
            <div>
              <span className="contact-cta-label">
                WEBSITE
              </span>

              <h3>Explore ASWE</h3>

              <a
                href="https://asweconstrandengg.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                aswe.in.net
              </a>
            </div>

            <a
              className="contact-cta-visit"
              href="https://asweconstrandengg.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              VISIT SITE 
            </a>
          </div>

        </div>

        {/* Bottom statement */}
        <div className="contact-cta-bottom">
          <span>ASWE CONSTRUCTIONS & ENGINEERING LLP</span>
          <span>BENGALURU, INDIA</span>
        </div>

      </div>
    </section>
  );
};

export default ContactCTA;
