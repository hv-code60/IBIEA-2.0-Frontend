import React from "react";
import { FaRegCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const ContactHero = () => {
  return (
    <section className="relative flex min-h-[44vh] items-center overflow-hidden bg-black pt-[68px] lg:min-h-[50vh] lg:pt-[82px]">
      {/* top gold strip */}
      <div className="absolute left-0 top-0 z-20 h-1 w-full bg-gradient-to-r from-[#b8860b] via-[#f2d675] to-[#b8860b]"></div>

      {/* background skyline */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/dubaicontact.png')" }}
      ></div>
      {/* dark gradient only across the LEFT half (behind the text); right half shows the skyline */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.9) 25%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0) 58%)",
        }}
      ></div>
      {/* subtle bottom fade to blend into the next section */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>

      {/* content */}
      <div className="relative z-10 mx-auto w-full max-w-[1300px] px-5 py-12 sm:px-8 lg:px-10">

        {/* label */}
        <div className="flex items-center gap-3">
          <span className="text-[13px] font-bold uppercase tracking-[4px] text-[#F7D76A]">
            Let's Connect
          </span>
          <span className="h-px w-16 bg-gradient-to-r from-[#F7D76A]/70 to-transparent"></span>
        </div>

        {/* heading */}
        <h1 className="mt-3 font-[Arsenal] text-[44px] font-bold leading-[1.02] sm:text-[68px]">
          <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
            Contact Us
          </span>
        </h1>

        {/* subtitle */}
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-neutral-200 sm:text-[17px]">
          We're here to help you explore premium opportunities in Dubai and
          assist with every detail of your event.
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
    </section>
  );
};

export default ContactHero;
