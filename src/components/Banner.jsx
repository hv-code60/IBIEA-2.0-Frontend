import React from "react";

import Countdown from "./Countdown";
import GoldBadge from "./GoldBadge";
import InputField from "./InputField";
// import IndiaFlag from "./IndiaFlag";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaRegUser,
  FaPhoneAlt,
  FaRegEnvelope,
} from "react-icons/fa";

const Banner = () => {
  return (
    <section
      className="
      relative
      flex
      min-h-screen
      flex-col
      overflow-hidden
      bg-black
      "
    >
      {/* Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/0706.mp4"
        autoPlay
        muted
        loop
        playsInline
        // preload="auto"
        // poster="/Dubai.png"
        onEnded={(e) => {
          e.currentTarget.currentTime = 0;
          e.currentTarget.play();
        }}
      />

      {/* Left-to-right black gradient: solid black on the left half, fading out to the right */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.9) 22%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.15) 65%, rgba(0,0,0,0) 82%)",
        }}
      ></div>

      {/* Traveon logo — top right */}
      <img
        src="/traveon.png"
        alt="Traveon"
        className="absolute right-4 top-[74px] z-20 h-9 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] sm:right-8 sm:top-[90px] sm:h-12 lg:right-10 lg:top-[105px] lg:h-20"
      />

      {/* Content column: top text up top, full-width form row at the bottom */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pb-8 pt-[110px] sm:px-8 sm:pt-[130px] lg:px-10 lg:pb-10 lg:pt-[150px]">

        {/* TOP — headings / subtitle / date / badge */}
        <div className="max-w-[760px]">

          <h1
            className="
            font-[Arsenal]
            text-[38px]
            font-bold
            leading-[1.05]
            text-transparent
            bg-gradient-to-r
            from-[#FFE68A]
            via-[#F6C547]
            to-[#C99818]
            bg-clip-text
            sm:text-[52px]
            lg:text-[62px]
            "
          >
            The Grand Emirates
            <br />
            Property Show
          </h1>

          <p className="mt-4 text-[16px] font-semibold text-white sm:mt-6 sm:text-[18px] lg:text-[20px]">
            Experience Dubai. Explore Opportunities. Own Your Future.
          </p>

          <div className="mt-6 h-[2px] w-24 bg-gradient-to-r from-[#F7D76A] to-transparent sm:mt-8 sm:w-28"></div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-semibold text-white sm:mt-7 sm:gap-8 sm:text-[18px]">
            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-[#F7D76A]" />
              10–11 December 2026
            </div>

            <div className="hidden h-8 w-px bg-[#F7D76A] sm:block"></div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-[#F7D76A]" />
              Atana Hotel Dubai
            </div>
          </div>

          <div className="mt-7 sm:mt-10">
            <GoldBadge />
          </div>
        </div>

        {/* flexible spacer pushes the form row to the bottom */}
        <div className="min-h-[40px] flex-1"></div>

        {/* BOTTOM — form + countdown: stacked on mobile, one row on desktop */}
        <div className="mt-8 flex flex-col gap-4 lg:mt-0 lg:flex-row lg:items-end lg:gap-6">

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:gap-4">
            <InputField placeholder="Full Name" icon={<FaRegUser />} />

            <InputField
              placeholder="XXX XXX XXXX"
              type="tel"
              icon={<FaPhoneAlt />}
              prefix={
                <span className="flex items-center gap-2 text-[15px] text-white">
                  {/* <IndiaFlag /> */}+91
                </span>
              }
            />

            <InputField
              placeholder="Email Address"
              type="email"
              icon={<FaRegEnvelope />}
            />

            <button className="rounded-2xl bg-gradient-to-b from-[#FFE57E] to-[#D8A924] px-10 py-3 font-bold text-black transition hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(255,212,90,.5)] sm:col-span-2 lg:col-span-1">
              I am interested
            </button>
          </div>

          <div className="flex justify-center lg:block lg:shrink-0">
            <Countdown />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Banner;
