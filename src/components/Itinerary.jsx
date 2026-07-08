import React from "react";
import {
  FaMedal,
  FaComments,
  FaBuilding,
  FaUmbrellaBeach,
  FaGem,
  FaUsers,
  FaRegCalendarAlt,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

const DAYS = [
  {
    icon: <FaComments />,
    day: "Day 1",
    title: "The Blueprint & Dialogue",
    time: "Dec 7 | 8:00 AM – 6:00 PM",
    desc: "Rapid-fire presentations from 15–18 top developers, followed by private 1-on-1 consultations to review floor plans, negotiate pricing, and map investment goals.",
  },
  {
    icon: <FaBuilding />,
    day: "Day 2",
    title: "The Ground Reality",
    time: "Dec 8 | 8:00 AM – 6:00 PM",
    desc: "Board luxury coaches for site tours of up to 4 shortlisted properties. Inspect finishes, evaluate locations, and access exclusive spot discounts reserved for delegation members.",
  },
  {
    icon: <FaUmbrellaBeach />,
    day: "Day 3",
    title: "Optional Leisure",
    time: "Dec 9",
    desc: "Unwind with a curated premium tour of Dubai's iconic landmarks for you and your family. Available at an additional cost.",
  },
];

const HIGHLIGHTS = [
  { icon: <FaGem />, text: "Curated for Serious Investors" },
  { icon: <FaUsers />, text: "Direct Access to Top Developers" },
  { icon: <FaRegCalendarAlt />, text: "3 Days of Exclusive Experiences" },
  { icon: <FaCheckCircle />, text: "Limited Seats by Invitation" },
];

const Itinerary = () => {
  return (
    <section id="family-tour" className="bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-14">

          {/* LEFT */}
          <div>
            {/* badge */}
            <div className="inline-flex items-center gap-2.5 rounded-lg border border-[#F7D76A]/40 px-4 py-2 text-[13px] font-bold uppercase tracking-[2px] text-[#F7D76A]">
              <FaMedal /> Event Highlights
            </div>

            {/* heading */}
            <h2 className="mt-6 font-[Arsenal] text-[44px] font-bold leading-[1.05] sm:text-[54px]">
              <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
                The Grand
                <br />
                Emirates
                <br />
              </span>
              <span className="text-white">Itinerary</span>
            </h2>

            {/* diamond divider */}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rotate-45 border border-[#F7D76A]"></span>
              <span className="h-px w-40 bg-gradient-to-r from-[#F7D76A]/70 to-transparent"></span>
            </div>

            {/* paragraph */}
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-neutral-300 sm:text-[16px]">
              December 7–9, 2026 — A meticulously curated experience designed for
              high-intent investors.
            </p>

            {/* image */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#F7D76A]/40 shadow-[0_0_30px_rgba(0,0,0,0.6)]">
              <img
                src="/burj.png"
                alt="Dubai skyline at night"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          </div>

          {/* RIGHT — timeline */}
          <div className="relative flex flex-col gap-6">
            {/* continuous vertical line through the numbers */}
            <div className="absolute left-7 top-8 bottom-8 hidden w-px bg-[#F7D76A]/25 sm:block"></div>

            {DAYS.map((d, i) => (
              <div key={d.day} className="relative flex gap-4 sm:gap-6">
                {/* number */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#F7D76A]/50 bg-black">
                  <span className="bg-gradient-to-b from-[#FFE68A] to-[#D8A924] bg-clip-text text-[26px] font-bold text-transparent">
                    {i + 1}
                  </span>
                </div>

                {/* card */}
                <div className="flex flex-1 gap-4 rounded-2xl border border-[#F7D76A]/30 bg-white/[0.02] p-5 sm:gap-5 sm:p-6">
                  <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/60 text-[22px] text-[#F7D76A] sm:flex">
                    {d.icon}
                  </span>
                  <div>
                    <h3 className="font-[Arsenal] text-[20px] font-bold leading-tight sm:text-[24px]">
                      <span className="text-white">{d.day} — </span>
                      <span className="bg-gradient-to-r from-[#FFE68A] to-[#D8A924] bg-clip-text text-transparent">
                        {d.title}
                      </span>
                    </h3>
                    <p className="mt-2 text-[14px] font-bold text-[#F7D76A]">{d.time}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-neutral-300">
                      {d.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM — highlights bar + CTA */}
        <div className="mt-10 rounded-2xl border border-[#F7D76A]/30 bg-white/[0.02] p-5 sm:p-6">
          <div className="flex flex-col items-stretch gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map((h) => (
                <div key={h.text} className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/60 text-[16px] text-[#F7D76A]">
                    {h.icon}
                  </span>
                  <span className="text-[14px] font-medium leading-tight text-neutral-200">
                    {h.text}
                  </span>
                </div>
              ))}
            </div>

            <button className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-gradient-to-b from-[#FFE57E] to-[#D8A924] px-7 py-3.5 text-[14px] font-bold uppercase tracking-[1.5px] text-black shadow-[0_0_22px_rgba(255,212,90,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(255,212,90,0.55)]">
              Register Your Interest <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Itinerary;
