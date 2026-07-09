import React from "react";
import {
  FaShieldAlt,
  FaKey,
  FaBullseye,
  FaQuoteLeft,
  FaBuilding,
} from "react-icons/fa";

const VALUES = [
  {
    icon: <FaShieldAlt />,
    title: "Transparency",
    text: "Absolute clarity in every step, every detail, and every decision.",
  },
  {
    icon: <FaKey />,
    title: "Unmatched Access",
    text: "Exclusive relationships and market access built for Indian investors.",
  },
  {
    icon: <FaBullseye />,
    title: "Direct Execution",
    text: "End-to-end execution with speed, precision, and accountability.",
  },
];

const OurMission = () => {
  return (
    <section id="mission" className="relative overflow-hidden bg-black px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
      {/* background image (visible but softly darkened) */}
      <img
        src="/housetour.png"
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover opacity-45 lg:block"
      />
      {/* light overlay so text & cards stay readable */}
      <div className="pointer-events-none absolute inset-0 hidden bg-black/45 lg:block"></div>
      {/* top & bottom fade so the image merges into the black sections around it */}
      <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-black via-transparent to-black lg:block"></div>

      <div className="relative mx-auto max-w-[1400px]">

        {/* TOP — heading + value cards */}
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.6fr] lg:gap-10">

          {/* left copy */}
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-bold uppercase tracking-[4px] text-[#F7D76A]">
                Our Mission
              </span>
              <span className="h-px w-16 bg-gradient-to-r from-[#F7D76A]/70 to-transparent"></span>
            </div>

            <h2 className="mt-3 font-[Arsenal] text-[34px] font-bold leading-[1.02] text-white sm:text-[48px]">
              Our Mission
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#F7D76A]/70"></span>
              <span className="h-2 w-2 rotate-45 bg-[#F7D76A]"></span>
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#F7D76A]/70"></span>
            </div>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-neutral-300 sm:text-[16px]">
              Redefining the international property acquisition experience for
              Indian investors through transparency, access, and direct
              execution.
            </p>
          </div>

          {/* right — 3 cards */}
          <div className="grid gap-5 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="flex flex-col items-center rounded-2xl border border-[#F7D76A]/30 bg-gradient-to-b from-[#242424]/70 to-[#0d0d0d]/75 p-5 text-center backdrop-blur-sm"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F7D76A]/60 text-[24px] text-[#F7D76A] shadow-[0_0_20px_rgba(255,212,90,0.3)]">
                  {v.icon}
                </span>
                <h3 className="mt-4 font-[Arsenal] text-[18px] font-bold text-white">
                  {v.title}
                </h3>
                <span className="my-2.5 h-px w-10 bg-[#F7D76A]/50"></span>
                <p className="text-[13px] leading-relaxed text-neutral-400">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* MIDDLE — mission quote block */}
        <div className="mt-8 rounded-2xl border border-[#F7D76A]/40 bg-gradient-to-b from-[#161616] to-[#080808] p-6 sm:p-8">
          <div className="flex items-start gap-5">
            <div className="flex shrink-0 items-stretch gap-4 self-stretch">
              <FaQuoteLeft className="text-[28px] text-[#F7D76A] sm:text-[36px]" />
              <span className="hidden w-px self-stretch bg-[#F7D76A]/40 sm:block"></span>
            </div>
            <p className="font-[Arsenal] text-[16px] leading-[1.65] text-neutral-100 sm:text-[20px]">
              At Traveon Ventures, our mission is to redefine the international
              property acquisition experience for Indian investors through
              absolute transparency, unmatched access, and direct execution. We
              are committed to empowering individuals, entrepreneurs, and
              families with the precise knowledge, elite connections, and
              structural confidence required to secure their global wealth,
              relocate seamlessly, expand their business footprints, and own
              their future.
            </p>
          </div>
        </div>

        {/* BOTTOM — tagline */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#F7D76A]/50 sm:block"></span>
          <FaBuilding className="text-[18px] text-[#F7D76A]" />
          <span className="h-5 w-px bg-[#F7D76A]/50"></span>
          <span className="text-center text-[12px] font-bold uppercase tracking-[3px] text-[#F7D76A] sm:text-[14px] sm:tracking-[5px]">
            Empowering Investors to Secure Their Future.
          </span>
          <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#F7D76A]/50 sm:block"></span>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
