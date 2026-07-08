import React from "react";

// Small gold uppercase label with a short line on each side.
// e.g.  — ABOUT THE EVENT —
const SectionLabel = ({ children }) => {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-[#F7D76A]/70"></span>
      <span className="text-[13px] font-semibold uppercase tracking-[3px] text-[#F7D76A]">
        {children}
      </span>
      <span className="h-px w-8 bg-[#F7D76A]/70"></span>
    </div>
  );
};

export default SectionLabel;
