import React from "react";

const ArrowSVG = ({ arrowRef }) => {
  arrowRef.current.length = 0;
  const handleRef = (i) => (el) => {
    arrowRef.current[i] = el;
  };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      preserveAspectRatio="none"
      viewBox="0 0 271 135"
      fill="none"
    >
      <path
        ref={handleRef(0)}
        d="M60.5 2.5C60.5 2.5 -5.97288 46 4.50004 70C14.973 94 257.803 44.5 267 70C276.197 95.5 222 128 222 128"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        ref={handleRef(1)}
        d="M223.5 100.5L222 128L252.5 132"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default ArrowSVG;
