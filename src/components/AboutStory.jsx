import React from "react";
import {
  FaBuilding,
  FaUsers,
  FaRegCalendarAlt,
  FaQuoteLeft,
  FaArrowRight,
} from "react-icons/fa";

const CARDS = [
  {
    icon: <FaBuilding />,
    title: ["A Premier Luxury", "Real Estate Ecosystem"],
    text: "Connecting elite Indian investors with Dubai's most prestigious developers.",
  },
  {
    icon: <FaUsers />,
    title: ["How We're", "Different"],
    text: "We move beyond digital renders and standard roadshows with curated, destination-based experiences.",
  },
  {
    icon: <FaRegCalendarAlt />,
    title: ["A 3-Day", "Curated Experience"],
    text: "Face-to-face developer interactions, lifestyle discovery, and long-term opportunity exploration.",
  },
];

// Faint gold skyline used inside the quote bar
const Skyline = ({ className }) => (
  <svg viewBox="0 0 300 80" preserveAspectRatio="none" className={className} fill="none" stroke="#F7D76A" strokeWidth="1.2" aria-hidden>
    <path d="M0 80 V56 h8 v24 M14 62 h8 v18 M28 66 h12 v14 M48 48 h8 v32 M66 60 h10 v20 M92 36 h6 v44 M108 58 h12 v22 M134 24 l4 -10 l4 10 v56 M164 52 h10 v28 M186 44 h8 v36 M208 62 h12 v18 M236 50 h10 v30 M262 60 h10 v20 M286 54 h8 v26" />
  </svg>
);

const AboutStory = () => {
  return (
    <section id="vision" className="relative overflow-hidden bg-black px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-2 lg:gap-14">

        {/* content (right on desktop) */}
        <div className="lg:order-2">
          {/* label */}
          <div className="flex items-center gap-3">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#F7D76A]/70"></span>
            <span className="text-[#F7D76A]">✦</span>
            <span className="text-[13px] font-bold uppercase tracking-[4px] text-[#F7D76A]">
              Our Story
            </span>
          </div>

          {/* heading */}
          <h2 className="mt-4 font-[Arsenal] text-[38px] font-bold leading-[1.08] sm:text-[52px]">
            <span className="text-white">About The Grand Emirates </span>
            <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
              Property Show
            </span>
          </h2>

          {/* diamond divider */}
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-24 bg-gradient-to-r from-transparent to-[#F7D76A]/70"></span>
            <span className="h-2 w-2 rotate-45 border border-[#F7D76A]"></span>
            <span className="h-px w-24 bg-gradient-to-l from-transparent to-[#F7D76A]/70"></span>
          </div>

          {/* intro */}
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-neutral-200 sm:text-[18px]">
            The Grand Emirates Property Show (GEPS), organised by Traveon
            Ventures, is a premier luxury real estate ecosystem built on the
            philosophy that{" "}
            <em className="italic text-[#F5D98B]">seeing is believing.</em>
          </p>

          {/* feature cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {CARDS.map((c) => (
              <div
                key={c.title.join(" ")}
                className="flex flex-col items-center rounded-2xl border border-[#F7D76A]/25 bg-white/[0.02] p-5 text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F7D76A]/60 text-[20px] text-[#F7D76A] shadow-[0_0_18px_rgba(255,212,90,0.3)]">
                  {c.icon}
                </span>
                <h3 className="mt-4 font-[Arsenal] text-[16px] font-bold leading-tight text-white">
                  {c.title[0]}
                  <br />
                  {c.title[1]}
                </h3>
                <span className="my-3 h-px w-10 bg-[#F7D76A]/50"></span>
                <p className="text-[13px] leading-relaxed text-neutral-400">
                  {c.text}
                </p>
              </div>
            ))}
          </div>

          {/* quote bar */}
          <div className="relative mt-6 flex items-center gap-4 overflow-hidden rounded-2xl border border-[#F7D76A]/30 bg-white/[0.02] px-7 py-5">
            <FaQuoteLeft className="text-[22px] text-[#F7D76A]" />
            <span className="font-[Arsenal] text-[26px] font-bold italic text-[#F5D98B] sm:text-[30px]">
              Seeing is believing.
            </span>
            <Skyline className="pointer-events-none ml-auto hidden h-10 w-44 opacity-30 sm:block" />
          </div>

          {/* CTA */}
          <a
            href="#itinerary"
            className="mt-6 inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#FFE57E] via-[#F5C542] to-[#D8A924] px-8 py-4 text-[13px] font-bold uppercase tracking-[2px] text-black shadow-[0_0_25px_rgba(255,212,90,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(255,212,90,0.6)]"
          >
            Explore The Experience <FaArrowRight />
          </a>
        </div>

        {/* image card (left on desktop) */}
        <div className="relative lg:order-1">
          <img
            src="/Museum.png"
            alt="Museum of the Future, Dubai"
            className="h-[420px] w-full rounded-br-3xl rounded-tr-3xl rounded-bl-[110px] rounded-tl-[110px] border-2 border-[#F7D76A]/50 object-cover shadow-[0_0_45px_rgba(255,212,90,0.12)] sm:h-[560px] lg:h-[680px]"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
