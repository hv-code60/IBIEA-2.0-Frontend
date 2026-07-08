import React from "react";
import { FaUsers, FaArrowRight, FaBuilding } from "react-icons/fa";

// Card image  -> /dev-*.png  (building photo)
// Logo image  -> /logo-*.png (brand logo, transparent). Missing logos hide gracefully.
const DEVELOPERS = [
  {
    img: "/emaar.jpg",
    logo: "/logo-emaar.png",
    name: ["Emaar", "Properties"],
    desc: "Creator of Burj Khalifa, Dubai Mall, Dubai Hills Estate and premium waterfront communities.",
  },
  {
    img: "/danube.jpg",
    logo: "/logo-danube.png",
    name: ["Danube", "Properties"],
    desc: "Affordable luxury developments with flexible payment plans and exceptional investment value.",
  },
  {
    img: "/tiger.jpg",
    logo: "/logo-tiger.png",
    name: ["Tiger", "Group"],
    desc: "High-return residential and commercial developments across Dubai's fastest-growing districts.",
  },
  {
    img: "/azizi.jpg",
    logo: "/logo-azizi.png",
    name: ["Azizi", "Developments"],
    desc: "Luxury lifestyle communities near major business hubs, metro connectivity, and world-class amenities.",
  },
];

// Faint gold skyline at the section's bottom edge
const Skyline = ({ className }) => (
  <svg viewBox="0 0 600 120" preserveAspectRatio="none" className={className} fill="none" stroke="#F7D76A" strokeWidth="1.5" aria-hidden>
    <path d="M0 120 V80 h10 v40 M18 95 h10 v25 M36 100 h14 v20 M60 70 h10 v50 M82 90 h12 v30 M110 55 h8 v65 M130 85 h14 v35 M160 40 V20 l4 -12 l4 12 V40 h7 v80 M196 75 h12 v45 M224 60 h10 v60 M250 95 h14 v25 M282 70 h12 v50 M312 85 h12 v35 M340 50 h9 v70 M368 90 h14 v30 M400 65 h10 v55 M428 95 h14 v25 M460 55 h8 v65 M486 85 h12 v35 M516 70 h12 v50 M548 92 h10 v28 M574 78 h10 v42" />
  </svg>
);

const Card = ({ img, logo, name, desc }) => (
  <div className="flex flex-col overflow-hidden rounded-2xl border border-[#F7D76A]/30 bg-[#080808] shadow-[0_0_30px_rgba(0,0,0,0.5)] transition hover:-translate-y-1 hover:border-[#F7D76A]/60">
    {/* image */}
    <div className="p-3">
      <div
        className="h-48 rounded-xl border border-[#F7D76A]/40 bg-neutral-900 bg-cover bg-center"
        style={{ backgroundImage: `url('${img}')` }}
      ></div>
    </div>

    {/* body */}
    <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
      <div className="flex items-center justify-center gap-3">
        <img
          src={logo}
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="h-11 w-auto max-w-[64px] shrink-0 object-contain"
        />
        <h4 className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-center text-[20px] font-bold leading-[1.1] text-transparent">
          {name[0]}
          <br />
          {name[1]}
        </h4>
      </div>

      <p className="mt-4 flex-1 text-center text-[14px] leading-relaxed text-neutral-300">
        {desc}
      </p>

      <button
        aria-label={`Explore ${name.join(" ")}`}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FFE57E] to-[#D8A924] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[1.5px] text-black shadow-[0_0_18px_rgba(255,212,90,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(255,212,90,0.5)]"
      >
        Explore Developer <FaArrowRight className="text-[13px]" />
      </button>
    </div>
  </div>
);

const MeetDevelopers = () => {
  return (
    <section id="exhibitors" className="relative overflow-hidden bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1400px]">

        {/* badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F7D76A]/50 px-5 py-2 text-[13px] font-bold uppercase tracking-[3px] text-[#F7D76A] shadow-[0_0_20px_rgba(255,212,90,0.2)]">
            <FaUsers /> Meet The Developers
          </div>
        </div>

        {/* heading */}
        <h2 className="mt-6 text-center text-[30px] font-bold leading-[1.1] sm:text-[44px] lg:text-[52px]">
          <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
            Dubai's Leading Developers
          </span>{" "}
          <span className="text-white">— Under One Roof</span>
        </h2>

        {/* diamond divider */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#F7D76A]/70 sm:w-24"></span>
          <span className="h-2.5 w-2.5 rotate-45 border border-[#F7D76A]"></span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#F7D76A]/70 sm:w-24"></span>
        </div>

        {/* paragraph */}
        <p className="mx-auto mt-5 max-w-3xl text-center text-[14px] leading-relaxed text-neutral-300 sm:text-[16px]">
          Meet Dubai's most trusted and award-winning real estate developers
          showcasing exclusive residential, commercial, and luxury investment
          opportunities. Explore new launches, special event offers, and connect
          directly with official representatives.
        </p>

        {/* cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DEVELOPERS.map((d) => (
            <Card key={d.name.join(" ")} {...d} />
          ))}
        </div>

        {/* view all */}
        <div className="mt-10 flex justify-center">
          <button className="inline-flex items-center gap-3 rounded-full border border-[#F7D76A]/60 px-7 py-3 text-[13px] font-bold uppercase tracking-[2px] text-[#F7D76A] shadow-[0_0_20px_rgba(255,212,90,0.2)] transition hover:bg-[#F7D76A] hover:text-black">
            <FaBuilding /> View All Developers <FaArrowRight />
          </button>
        </div>
      </div>

      {/* bottom skyline */}
      <Skyline className="pointer-events-none mt-6 h-14 w-full opacity-[0.2]" />
    </section>
  );
};

export default MeetDevelopers;
