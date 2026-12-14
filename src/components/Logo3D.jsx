import React from "react";
import logo from "./logo.png";
import goldMask from "./logo-gold-mask.png";
import "./Logo3D.css";

/**
 * 3D golden logo with a top-to-bottom shine.
 *
 * Props
 *  - width     : CSS width (number = px). Height follows the logo's aspect ratio.
 *  - duration  : seconds for one shine pass (default 2, loops forever)
 *  - depth     : extrusion thickness in px (default 14)
 *  - sway      : gentle 3D rotation on/off (default true)
 *  - tiltOnHover: tilt toward the mouse (default true)
 */
export default function Logo3D({
  width = 320,
  duration = 2,
  depth = 14,
  sway = true,
  tiltOnHover = true,
  className = "",
  style = {},
}) {
  const ref = React.useRef(null);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0, active: false });

  const layers = Math.max(4, Math.round(depth / 1.5));

  const onMove = (e) => {
    if (!tiltOnHover || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 10, y: px * 14, active: true });
  };
  const onLeave = () => setTilt({ x: 0, y: 0, active: false });

  const vars = {
    "--logo-url": `url(${logo})`,
    "--gold-url": `url(${goldMask})`,
    "--shine-duration": `${duration}s`,
    width: typeof width === "number" ? `${width}px` : width,
    ...style,
  };

  return (
    <div
      ref={ref}
      className={`logo3d ${className}`}
      style={vars}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      role="img"
      aria-label="Logo"
    >
      <div
        className="logo3d__tilt"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: tilt.active ? "transform 80ms linear" : "transform 600ms ease",
        }}
      >
        <div className={`logo3d__stage ${sway && !tilt.active ? "is-swaying" : ""}`}>
          {/* Extrusion: stacked, darkened copies behind the face */}
          {Array.from({ length: layers }).map((_, i) => {
            const z = -((i + 1) * depth) / layers;
            const shade = 0.45 - (i / layers) * 0.3; // darker toward the back
            return (
              <img
                key={i}
                src={logo}
                alt=""
                draggable={false}
                className="logo3d__layer"
                style={{
                  transform: `translateZ(${z}px)`,
                  filter: `brightness(${shade}) saturate(0.85)`,
                }}
              />
            );
          })}

          {/* Front face */}
          <div className="logo3d__face">
            <img src={logo} alt="" draggable={false} className="logo3d__base" />
            {/* Metallic gold finish – gold area only, blue untouched */}
            <div className="logo3d__gold" />
            <div className="logo3d__gold-spec" />
            {/* Shine sweep: top → bottom, loops */}
            <div className="logo3d__shine" />
          </div>
        </div>
      </div>
    </div>
  );
}
