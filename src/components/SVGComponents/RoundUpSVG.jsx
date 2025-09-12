import React from "react";

const RoundUpSVG = ({ styles, roundRef }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={styles.RoundUpSvg}
      preserveAspectRatio="none"
      viewBox="0 0 745 224"
      fill="none"
    >
      <path
        ref={roundRef}
        d="M71 10.998047 C271 0.998047 749.999 23 737.5 115.998 C725.001 208.996 500.302 222.872 340.5 216.498 C202.34 210.987 0.999769 208.496 4 115.998 C4.00023 23.5 155 0.998047 155 0.998047"
        strokeWidth={5}
      />
    </svg>
  );
};

export default RoundUpSVG;
