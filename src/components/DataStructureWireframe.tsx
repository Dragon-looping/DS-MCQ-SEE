import React from 'react';

interface DataStructureWireframeProps {
  tiltX?: number;
  tiltY?: number;
}

/**
 * Restrained geometric binary-tree & linked-node wireframe SVG
 * for the Mixed Practice burgundy feature panel.
 */
export const DataStructureWireframe: React.FC<DataStructureWireframeProps> = ({
  tiltX = 0,
  tiltY = 0,
}) => {
  const tx = tiltX * 4;
  const ty = tiltY * 4;

  return (
    <svg
      viewBox="0 0 180 140"
      className="h-32 w-40 text-[#F5F2EA]/35 transition-transform duration-300 ease-out sm:h-36 sm:w-44"
      style={{ transform: `translate3d(${tx}px, ${ty}px, 0)` }}
      fill="none"
      aria-hidden="true"
    >
      {/* Edges */}
      <line x1="90" y1="22" x2="46" y2="62" stroke="currentColor" strokeWidth="1.2" />
      <line x1="90" y1="22" x2="134" y2="62" stroke="currentColor" strokeWidth="1.2" />
      <line x1="46" y1="62" x2="24" y2="108" stroke="currentColor" strokeWidth="1.2" />
      <line x1="46" y1="62" x2="68" y2="108" stroke="currentColor" strokeWidth="1.2" />
      <line x1="134" y1="62" x2="112" y2="108" stroke="currentColor" strokeWidth="1.2" />
      <line x1="134" y1="62" x2="156" y2="108" stroke="currentColor" strokeWidth="1.2" />
      {/* Subtle dashed cross-links */}
      <line
        x1="24"
        y1="108"
        x2="156"
        y2="108"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="3 3"
        opacity="0.55"
      />

      {/* Nodes */}
      <circle cx="90" cy="22" r="9" fill="#7F2923" stroke="#F5F2EA" strokeWidth="1.4" />
      <circle cx="46" cy="62" r="7.5" fill="#7F2923" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="134" cy="62" r="7.5" fill="#7F2923" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="24" cy="108" r="6" fill="#7F2923" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="68" cy="108" r="6" fill="#7F2923" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="112" cy="108" r="6" fill="#7F2923" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="156" cy="108" r="6" fill="#7F2923" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
};
