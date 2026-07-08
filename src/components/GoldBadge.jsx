import React from "react";
import { FaStar } from "react-icons/fa";

// The golden promotional pill shown above the lead form.
const GoldBadge = () => {
  return (
    <div
      className="
      inline-flex
      max-w-full
      items-center
      gap-2.5
      rounded-3xl
      bg-gradient-to-r
      from-[#FFE68A]
      via-[#F6C547]
      to-[#D8A924]
      px-4
      py-2
      text-[11.5px]
      font-semibold
      leading-snug
      text-black
      shadow-[0_0_25px_rgba(255,212,90,.35)]
      sm:gap-3
      sm:rounded-full
      sm:px-6
      sm:py-2.5
      sm:text-[14px]
      "
    >
      <FaStar className="shrink-0 text-black" />
      Limited Seats • Exclusive Investor Preview • Free Entry with RSVP
    </div>
  );
};

export default GoldBadge;
