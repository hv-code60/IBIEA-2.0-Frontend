import React from "react";
import {
  FaShieldAlt,
  FaUsers,
  FaMapMarkerAlt,
  FaBuilding,
  FaArrowRight,
} from "react-icons/fa";

const BADGES = [
  { icon: <FaShieldAlt />, label: "Trusted" },
  { icon: <FaUsers />, label: "Curated" },
  { icon: <FaMapMarkerAlt />, label: "Dubai-Focused" },
];

const AboutHero = () => {
  return (
    <section className="relative flex min-h-[38vh] items-center overflow-hidden bg-black pt-[68px] lg:min-h-[42vh] lg:pt-[82px]">
      {/* top gold strip */}
      <div className="absolute left-0 top-0 z-20 h-1 w-full bg-gradient-to-r from-[#b8860b] via-[#f2d675] to-[#b8860b]"></div>

      {/* background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/about.png')" }}
      ></div>

      {/* dark gradient: solid on the left (text) fading to reveal the image on the right */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(5,5,5,0.97) 0%, rgba(5,5,5,0.9) 28%, rgba(5,5,5,0.5) 47%, rgba(5,5,5,0.12) 62%, rgba(5,5,5,0) 74%)",
        }}
      ></div>
      {/* mobile: extra darkening for readability */}
      <div className="absolute inset-0 bg-black/40 lg:hidden"></div>

      {/* content */}
      <div className="relative z-10 mx-auto w-full max-w-[1300px] px-5 py-12 sm:px-8 lg:px-10">
        <div className="max-w-[600px]">

          {/* label */}
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-bold uppercase tracking-[4px] text-[#F7D76A]">
              Our Story
            </span>
            <span className="h-px w-24 bg-gradient-to-r from-[#F7D76A]/70 to-transparent"></span>
            <span className="text-[#F7D76A]">✦</span>
          </div>

          {/* heading */}
          <h1 className="mt-4 bg-gradient-to-r from-[#FFF0B0] via-[#F5C542] to-[#C99818] bg-clip-text font-[Arsenal] text-[56px] font-bold leading-[0.95] text-transparent sm:text-[76px]">
            About Us
          </h1>

          {/* subtitle */}
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-neutral-200 sm:text-[20px]">
            Connecting investors with premium Dubai opportunities.
          </p>

          {/* badges */}
          <div className="mt-8 flex flex-wrap gap-3">
            {BADGES.map((b) => (
              <div
                key={b.label}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#F7D76A]/40 bg-black/40 px-4 py-2.5 backdrop-blur-sm"
              >
                <span className="text-[15px] text-[#F7D76A]">{b.icon}</span>
                <span className="text-[14px] font-medium text-white">{b.label}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <a
              href="#vision"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#FFE57E] via-[#F5C542] to-[#D8A924] px-7 py-4 text-[14px] font-bold uppercase tracking-[1.5px] text-black shadow-[0_0_25px_rgba(255,212,90,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(255,212,90,0.6)]"
            >
              <FaBuilding /> Explore Our Vision <FaArrowRight />
            </a>

            <a
              href="#team"
              className="group inline-flex items-center gap-2 border-b border-[#F7D76A]/40 pb-1 text-[14px] font-bold uppercase tracking-[1.5px] text-white transition hover:text-[#F7D76A]"
            >
              Meet Our Team{" "}
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
