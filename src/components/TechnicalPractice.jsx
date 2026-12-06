
import React from "react";
import "./TechnicalPractice.css";

const tools = [
  "AutoCAD",
  "ETABS",
  "STAAD Pro",
  "SAFE v12",
  "Tekla",
  "SketchUp",
  "Enscape",
  "MS Office",
];

const TechnicalPractice = () => {
  return (
    <section className="technical-practice" id="practice">
      <div className="technical-container">

        <div className="technical-header">
          <div>
            <span className="technical-eyebrow">
              OUR TECHNICAL CAPABILITIES
            </span>

            <h2>Drawn with precision.</h2>
          </div>

          <p>
            Analysis and drafting tools keep design and
            execution teams on the same model.
          </p>
        </div>

        <div className="technical-tools" aria-label="Software used">
          {tools.map((tool, index) => (
            <div className="technical-tool" key={tool}>
              <span className="technical-tool-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{tool}</h3>

              <span className="technical-tool-arrow">
                ↗
              </span>
            </div>
          ))}
        </div>

        <div className="technical-footer">
          <span>DESIGN & ENGINEERING</span>
          <span>PRECISION IN EVERY DETAIL</span>
        </div>

      </div>
    </section>
  );
};

export default TechnicalPractice;
