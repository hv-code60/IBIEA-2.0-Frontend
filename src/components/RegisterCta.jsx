import React from "react";
import {
  FaRegCalendarAlt,
  FaMapMarkerAlt,
  FaCrown,
  FaArrowRight,
} from "react-icons/fa";

const RegisterCta = () => {
  return (
    <section className="bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="relative overflow-hidden rounded-[28px] border-2 border-[#F7D76A]/50 shadow-[0_0_50px_rgba(255,212,90,0.15)]">

          {/* base gold gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f0a00] via-[#2e2205] to-[#6b520f]"></div>

          {/* gold-tinted skyline on the right, faded into the gradient */}
          <div
            className="absolute inset-y-0 right-0 w-[65%] bg-cover bg-center sm:w-[58%]"
            style={{
              backgroundImage: "url('/Dubai.png')",
              filter: "sepia(1) saturate(2.4) hue-rotate(-8deg) brightness(0.9)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 45%)",
              maskImage: "linear-gradient(to right, transparent 0%, black 45%)",
            }}
          ></div>

          {/* left darkening overlay so text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent"></div>

          {/* content */}
          <div className="relative z-10 flex flex-col gap-8 p-7 sm:p-10 lg:p-12">

            {/* text block */}
            <div className="max-w-[600px]">
              <p className="font-[Arsenal] text-[26px] font-medium text-white sm:text-[34px]">
                Register for
              </p>
              <h2 className="mt-1 bg-gradient-to-r from-[#FFF0B0] via-[#F5C542] to-[#C99818] bg-clip-text font-[Arsenal] text-[46px] font-bold leading-[0.98] text-transparent sm:text-[64px]">
                The Grand
                <br />
                Emirates
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-neutral-200 sm:text-[18px]">
                Reserve your spot for an exclusive Dubai property experience.
              </p>

              {/* date + venue */}
              <div className="mt-7 flex flex-wrap items-center gap-4 text-white sm:gap-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F7D76A]/60 text-[#F7D76A]">
                    <FaRegCalendarAlt />
                  </span>
                  <span className="text-[14px] font-bold uppercase tracking-wide sm:text-[15px]">
                    10–11 December 2026
                  </span>
                </div>

                <span className="hidden h-8 w-px bg-[#F7D76A]/50 sm:block"></span>

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F7D76A]/60 text-[#F7D76A]">
                    <FaMapMarkerAlt />
                  </span>
                  <span className="text-[14px] font-bold uppercase tracking-wide sm:text-[15px]">
                    Atana Hotel Dubai
                  </span>
                </div>
              </div>
            </div>

            {/* register button */}
            <button className="group relative flex w-full items-center justify-center gap-4 rounded-2xl bg-gradient-to-r from-[#FFE57E] via-[#F5C542] to-[#D8A924] px-6 py-4 shadow-[0_0_30px_rgba(255,212,90,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_45px_rgba(255,212,90,0.6)] sm:py-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-black/85 text-[16px] text-[#F7D76A]">
                <FaCrown />
              </span>
              <span className="text-[18px] font-bold uppercase tracking-[3px] text-black sm:text-[24px] sm:tracking-[6px]">
                Register Now
              </span>
              <FaArrowRight className="text-[20px] text-black transition group-hover:translate-x-1 sm:absolute sm:right-8 sm:text-[24px]" />
            </button>

            {/* tagline */}
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-px w-10 bg-[#F7D76A]/50 sm:block"></span>
              <p className="text-center text-[12px] font-bold uppercase tracking-[2px] text-[#F7D76A] sm:text-[14px] sm:tracking-[3px]">
                Limited Seats • Exclusive Access • Premium Experience
              </p>
              <span className="hidden h-px w-10 bg-[#F7D76A]/50 sm:block"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterCta;
