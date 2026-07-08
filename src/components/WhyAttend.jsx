import React from "react";
import SectionLabel from "./SectionLabel";
import {
  FaHandshake,
  FaMapMarkerAlt,
  FaChartLine,
  FaGraduationCap,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

const FEATURES = [
  {
    icon: <FaHandshake />,
    title: "Developer Interactions",
    text: "Meet top developers and project experts",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Guided Project Tours",
    text: "Visit premium projects across Dubai",
  },
  {
    icon: <FaChartLine />,
    title: "Investment Opportunities",
    text: "High ROI potential in booming sectors",
  },
  {
    icon: <FaGraduationCap />,
    title: "Education & Lifestyle",
    text: "World-class education and luxury lifestyle",
  },
  {
    icon: <FaUsers />,
    title: "Networking Opportunities",
    text: "Connect with investors and industry leaders",
  },
];

const WhyAttend = () => {
  return (
    <section className="bg-black px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 lg:grid-cols-2 lg:gap-14">

        {/* LEFT — copy + features + CTA */}
        <div>
          <SectionLabel>Why Attend GEPS?</SectionLabel>

          <h2 className="mt-5 font-[Arsenal] text-[40px] font-bold leading-[1.1] sm:text-[52px]">
            <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
              Experience. Explore.
              <br />
              Invest. Grow.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-neutral-300 sm:text-[16px]">
            GEPS brings together top developers, industry experts, and key
            decision-makers in one place to help you explore, evaluate, and
            invest with clarity and confidence.
          </p>

          {/* Feature grid */}
          <div className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex flex-col items-center px-2 text-center lg:items-start lg:text-left">
                <span className="text-[26px] text-[#F7D76A]">{f.icon}</span>
                <h4 className="mt-3 text-[14px] font-bold text-white">
                  {f.title}
                </h4>
                <p className="mt-1 text-[12px] leading-snug text-neutral-400">
                  {f.text}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button className="mt-12 inline-flex items-center gap-3 rounded-xl bg-gradient-to-b from-[#FFE57E] to-[#D8A924] px-8 py-3.5 text-[14px] font-bold uppercase tracking-wider text-black shadow-[0_0_25px_rgba(255,212,90,.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(255,212,90,.55)]">
            RSVP NOW <FaArrowRight />
          </button>
        </div>

        {/* RIGHT — image */}
        <div className="overflow-hidden rounded-3xl border border-[#F7D76A]/30 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
          {/* Replace /Dubai.png with your own "property model / showroom" photo */}
          <img
            src="/Dubaisights.png"
            alt="Property presentation"
            className="h-[380px] w-full object-cover sm:h-[460px] lg:h-[560px]"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyAttend;
