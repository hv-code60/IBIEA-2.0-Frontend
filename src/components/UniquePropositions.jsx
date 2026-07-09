import React from "react";
import {
  FaRegEye,
  FaUsers,
  FaHandshake,
  FaPercent,
  FaSuitcase,
} from "react-icons/fa";

const ITEMS = [
  {
    icon: <FaRegEye />,
    title: "Seeing is Believing",
    text: "We eliminate investment risk and token payment anxiety by taking you directly to the source. Inspect the finishes, view the actual vistas, and evaluate property locations live and in person before deploying your capital.",
  },
  {
    icon: <FaUsers />,
    title: "Zero Noise, Absolute Exclusivity",
    text: "To ensure premier hospitality and a high-caliber networking environment, our fly-in delegations are strictly capped at 50 qualified principal investors and their families. This entirely filters out casual browsers and “timepassers”.",
  },
  {
    icon: <FaHandshake />,
    title: "Direct Developer Power-Hours",
    text: "Gain unprecedented, private 1-on-1 consultation access with senior developer executives to negotiate custom payment plans, layout choices, and pricing structures under one roof.",
  },
  {
    icon: <FaPercent />,
    title: "Locked-In Spot Incentives",
    text: "Access exclusive, time-bound financial discounts, flexible payment terms, and event-only incentives directly from developers that are legally restricted to Traveon delegation members who initiate transactions on-site.",
  },
  {
    icon: <FaSuitcase />,
    title: "End-to-End Curated Logistics",
    text: "From luxury internal coach transport to premium business-tier accommodations and event-hosting access, Traveon manages the intricate operational details so you can focus entirely on your investment goals.",
  },
];

// Wider pointed (mihrab) arch — leaves room for the text inside
const ARCH =
  "M40,632 L40,150 Q40,46 210,34 Q380,46 380,150 L380,632";
const ARCH_INNER =
  "M56,632 L56,160 Q56,66 210,54 Q364,66 364,160 L364,632";

const ArchCard = () => (
  <div className="relative mx-auto aspect-[420/640] w-full max-w-[480px]">
    <svg viewBox="0 0 420 640" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <clipPath id="uspArch">
          <path d={`${ARCH} Z`} />
        </clipPath>
        <linearGradient id="uspFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.32" stopColor="#050505" stopOpacity="1" />
          <stop offset="0.68" stopColor="#050505" stopOpacity="0.15" />
          <stop offset="1" stopColor="#050505" stopOpacity="0" />
        </linearGradient>
        {/* fades the gold lines out around the center */}
        <linearGradient id="uspLineFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.32" stopColor="#F7D76A" stopOpacity="1" />
          <stop offset="0.58" stopColor="#F7D76A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* black base inside the arch */}
      <rect width="420" height="640" fill="#050505" clipPath="url(#uspArch)" />
      {/* skyline at the bottom */}
      <image
        href="/aboutburj.png"
        x="0"
        y="330"
        width="420"
        height="310"
        preserveAspectRatio="xMidYMax slice"
        clipPath="url(#uspArch)"
        opacity="0.95"
      />
      {/* fade skyline into the black top */}
      {/* <rect width="420" height="640" clipPath="url(#uspArch)" fill="url(#uspFade)" /> */}

      {/* outer rectangular frame */}
      <rect x="8" y="8" width="404" height="624" rx="10" fill="none" stroke="url(#uspLineFade)" strokeOpacity="0.6" strokeWidth="1.4" />
      {/* arch outlines (double) — fade out around the center */}
      <path d={ARCH} fill="none" stroke="url(#uspLineFade)" strokeWidth="2" />
      <path d={ARCH_INNER} fill="none" stroke="url(#uspLineFade)" strokeOpacity="0.5" strokeWidth="1" />
      {/* apex finial */}
      {/* <path d="M210,14 l7,9 l-7,9 l-7,-9 Z" fill="#F7D76A" /> */}
      {/* corner diamonds */}
      <path d="M22,22 l5,6 l-5,6 l-5,-6 Z" fill="#F7D76A" fillOpacity="0.6" />
      <path d="M398,22 l5,6 l-5,6 l-5,-6 Z" fill="#F7D76A" fillOpacity="0.6" />
    </svg>

    {/* content overlay */}
    <div className="absolute inset-0 flex flex-col items-center px-12 pt-[22%] text-center">
      <p className="text-[12px] font-bold uppercase tracking-[5px] text-[#F7D76A]">
        Why Traveon
      </p>
      <div className="mt-3 flex items-center gap-2 text-[#F7D76A]">
        <span className="h-px w-8 bg-[#F7D76A]/60"></span>
        <span className="text-[10px]">✦</span>
        <span className="h-px w-8 bg-[#F7D76A]/60"></span>
      </div>

      <h2 className="mt-4 font-[Arsenal] text-[34px] font-bold leading-[1.12] sm:text-[42px]">
        <span className="text-white">Our Unique</span>
        <br />
        <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
          Selling
        </span>
        <br />
        <span className="text-white">Propositions</span>
      </h2>

      <span className="mt-4 h-px w-16 bg-[#F7D76A]/60"></span>

      <p className="mt-4 max-w-[16rem] text-[13px] leading-relaxed text-neutral-300 sm:text-[14px]">
        Five pillars that define a premium, low-friction, and high-conviction
        investor experience—only with Traveon.
      </p>
    </div>
  </div>
);

const UniquePropositions = () => {
  return (
    <section className="relative overflow-hidden bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
      {/* section heading */}
      <div className="mx-auto mb-10 max-w-[1400px] text-center">
        <h2 className="font-[Arsenal] text-[32px] font-bold leading-tight sm:text-[48px]">
          <span className="text-white">What Makes </span>
          <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
            Us Different
          </span>
        </h2>
        <p className="mt-3 text-[14px] text-neutral-300 sm:text-[16px]">
          Five reasons why Traveon delivers a superior property investment
          experience in Dubai.
        </p>
      </div>

      <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

        {/* LEFT — arch card */}
        <ArchCard />

        {/* RIGHT — numbered list */}
        <div className="flex flex-col gap-4">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border border-[#F7D76A]/25 bg-gradient-to-b from-[#141414] to-[#080808] p-4 transition hover:border-[#F7D76A]/50 sm:gap-5 sm:p-5"
            >
              <span className="shrink-0 font-[Arsenal] text-[24px] font-bold text-[#F7D76A] sm:text-[28px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/60 text-[24px] text-[#F7D76A] shadow-[0_0_18px_rgba(255,212,90,0.25)]">
                {item.icon}
              </span>
              <span className="hidden h-16 w-px shrink-0 bg-[#F7D76A]/30 sm:block"></span>
              <div>
                <h3 className="font-[Arsenal] text-[19px] font-bold text-[#F5D98B] sm:text-[22px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-300 sm:text-[14px]">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UniquePropositions;
