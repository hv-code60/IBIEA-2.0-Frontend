import React from "react";

// Small Indian tricolor flag (inline SVG so it renders identically on every OS).
const IndiaFlag = ({ className = "h-4 w-6" }) => (
  <svg viewBox="0 0 36 24" className={className} aria-label="India" role="img">
    <rect width="36" height="8" y="0" fill="#FF9933" />
    <rect width="36" height="8" y="8" fill="#ffffff" />
    <rect width="36" height="8" y="16" fill="#138808" />
    <circle cx="18" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="0.7" />
    <circle cx="18" cy="12" r="0.7" fill="#000080" />
  </svg>
);

export default IndiaFlag;
