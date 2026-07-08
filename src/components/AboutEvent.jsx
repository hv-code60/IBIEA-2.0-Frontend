import React from "react";
import {
  FaStar,
  FaUsers,
  FaGem,
  FaTimes,
  FaCheck,
} from "react-icons/fa";

const TRADITIONAL = [
  "3D models, digital brochures, and guesswork",
  "Crowded venues filled with casual browsers",
  "High risk of token payment anxiety",
  "Rigid, generalized sales pitches",
];

const TRAVEON = [
  "Verified physical site tours across Dubai's premium sectors",
  "Strictly capped at 50 qualified, elite investors",
  "'Seeing is Believing' — inspect before you invest",
  "Private 1-on-1 consultations with 20+ top-tier DXB developers",
];

// Faint gold skyline line-art used as a watermark behind the "Why attend" card
const SkylineWatermark = () => (
  <svg
    viewBox="0 0 400 200"
    className="pointer-events-none absolute bottom-0 right-0 h-40 w-[55%] opacity-[0.18]"
    fill="none"
    stroke="#F7D76A"
    strokeWidth="1.5"
  >
    <path d="M10 200 V120 h18 v80 M28 140 h16 v60 M52 160 h20 v40 M78 110 h14 v90 M100 150 h18 v50 M126 90 h12 v110 M150 130 h20 v70 M178 70 V40 l6 -18 l6 18 V70 h10 v130 M206 120 h18 v80 M232 100 h14 v100 M254 150 h20 v50 M282 115 h16 v85 M306 140 h18 v60 M332 95 h12 v105 M356 160 h22 v40 M384 130 h12 v70" />
  </svg>
);

const SectionTop = () => (
  <>
    {/* decorative label */}
    <div className="flex items-center justify-center gap-3">
      <span className="h-px w-10 bg-[#F7D76A]/70"></span>
      <span className="h-1.5 w-1.5 rotate-45 bg-[#F7D76A]"></span>
      <span className="text-[13px] font-bold uppercase tracking-[4px] text-[#F7D76A]">
        About The Event
      </span>
      <span className="h-1.5 w-1.5 rotate-45 bg-[#F7D76A]"></span>
      <span className="h-px w-10 bg-[#F7D76A]/70"></span>
    </div>

    {/* heading */}
    <h2 className="mt-4 text-center font-[Arsenal] text-[38px] font-bold uppercase leading-[1.05] text-white sm:text-[52px]">
      Your{" "}
      <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
        Gateway
      </span>{" "}
      to Dubai
    </h2>
    <div className="mx-auto mt-3 h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#F7D76A] to-transparent"></div>

    {/* paragraph — full width, left aligned */}
    <p className="mt-6 w-full text-center text-[15px] leading-relaxed text-neutral-300 sm:text-[16px]">
      The Grand Emirates Property Show (GEPS) is more than a real estate exhibition—it's your gateway to discovering the limitless opportunities Dubai has to offer. Designed for Indian families, professionals, entrepreneurs, business owners, students, NRIs, and aspiring global investors, this exclusive experience showcases why Dubai continues to be one of the world's most desirable destinations to live, invest, study, work, and grow.
    </p>
  </>
);

const AboutEvent = () => {
  return (
    <section id="about" className="bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1400px]">

        <SectionTop />

        {/* MIDDLE — image + why attend card */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-[#F7D76A]/30 shadow-[0_0_30px_rgba(0,0,0,0.6)]">
            <img
              src="/Familyindubai.png"
              alt="Investors viewing the Dubai skyline"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#F7D76A]/40 bg-white/[0.03] p-7 sm:p-9">
            {/* <SkylineWatermark /> */}
            <div className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#F7D76A] text-[20px] text-[#F7D76A] shadow-[0_0_18px_rgba(255,212,90,0.4)]">
                  <FaStar />
                </span>
                <div>
                  <h3 className="font-[Arsenal] text-[22px] font-bold uppercase tracking-wide text-[#F7D76A] sm:text-[26px]">
                    Why attend GEPS?
                  </h3>
                  <div className="mt-1 h-[3px] w-16 rounded-full bg-[#F7D76A]"></div>
                </div>
              </div>

              <p className="mt-6 text-[14px] leading-relaxed text-neutral-300 sm:text-[15px]">
                Discover Dubai through exclusive developer interactions, guided
                project tours, and curated experiences that bring the city's
                real estate, business, education, and lifestyle opportunities to
                life.
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-neutral-300 sm:text-[15px]">
                GEPS empowers you to make some of life's most important decisions
                with confidence through firsthand experiences—because seeing is
                believing.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM — VS comparison */}
        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-0">

          {/* Traditional */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 lg:mr-8">
            <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-neutral-700/80 to-transparent px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-600 text-[15px] text-white">
                <FaUsers />
              </span>
              <h4 className="text-[16px] font-bold uppercase tracking-wide text-white sm:text-[17px]">
                Traditional Indian Roadshows
              </h4>
            </div>

            <ul className="mt-4">
              {TRADITIONAL.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-4 py-3.5 text-[14px] text-neutral-300 ${
                    i !== TRADITIONAL.length - 1 ? "border-b border-white/10" : ""
                  }`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[11px] text-neutral-400">
                    <FaTimes />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* VS badge */}
          <div className="flex items-center justify-center lg:flex-col">
            <span className="hidden h-full w-px flex-1 border-l border-dashed border-[#F7D76A]/40 lg:block"></span>
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#F7D76A] bg-black text-[18px] font-bold text-[#F7D76A] shadow-[0_0_20px_rgba(255,212,90,0.35)]">
              VS.
            </span>
            <span className="hidden h-full w-px flex-1 border-l border-dashed border-[#F7D76A]/40 lg:block"></span>
          </div>

          {/* Traveon */}
          <div className="rounded-2xl border border-[#F7D76A]/40 bg-white/[0.02] p-6 lg:ml-8">
            <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#F7D76A] via-[#F7D76A]/70 to-transparent px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-[15px] text-[#F7D76A]">
                <FaGem />
              </span>
              <h4 className="text-[16px] font-bold uppercase tracking-wide text-black sm:text-[17px]">
                The Traveon Dubai Experience
              </h4>
            </div>

            <ul className="mt-4">
              {TRAVEON.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-center gap-4 py-3.5 text-[14px] text-neutral-200 ${
                    i !== TRAVEON.length - 1 ? "border-b border-[#F7D76A]/15" : ""
                  }`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FFE68A] to-[#D8A924] text-[11px] text-black">
                    <FaCheck />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutEvent;
