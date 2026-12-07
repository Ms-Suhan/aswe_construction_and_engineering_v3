

import React from "react";

const Arrow = ({ className = "", size = 18 }) => {
  return (
    <img
      src="/images/arrow-white.png"
      alt=""
      aria-hidden="true"
      className={`site-arrow ${className}`}
      style={{
        width: size,
        height: size,
      }}
    />
  );
};

export default Arrow;
