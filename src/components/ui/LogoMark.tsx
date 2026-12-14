import React from "react";

interface LogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Geometric node-network penguin emblem representing TuxStats:
 * minimalist, structural, data-driven rather than cartoon.
 */
export function LogoMark({ className = "", size = 32 }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer framing polygon */}
      <polygon
        points="20,3 31,11 33,26 26,36 14,36 7,26 9,11"
        stroke="#E4E7E0"
        strokeWidth="1.25"
        fill="#F3F4EF"
      />
      {/* Internal triangulation lines */}
      <path
        d="M20 3L20 14M20 14L12 19M20 14L28 19M12 19L14 36M28 19L26 36M12 19L28 19M9 11L20 14M31 11L20 14M7 26L12 19M33 26L28 19M14 36L20 29L26 36M20 14L20 29"
        stroke="#3D8B50"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      {/* Beak / central data vector */}
      <polygon
        points="20,11 24,15 20,18 16,15"
        fill="#1F7A3D"
        fillOpacity="0.9"
      />
      {/* Key structural nodes */}
      <circle cx="20" cy="3" r="1.8" fill="#1F7A3D" />
      <circle cx="9" cy="11" r="1.5" fill="#3D8B50" />
      <circle cx="31" cy="11" r="1.5" fill="#3D8B50" />
      <circle cx="12" cy="19" r="1.6" fill="#121A15" />
      <circle cx="28" cy="19" r="1.6" fill="#121A15" />
      <circle cx="20" cy="29" r="1.5" fill="#3D8B50" />
      <circle cx="14" cy="36" r="1.5" fill="#1F7A3D" />
      <circle cx="26" cy="36" r="1.5" fill="#1F7A3D" />
    </svg>
  );
}
