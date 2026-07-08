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
        className="absolute right-10 top-[105px] z-20 h-20 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
      />

      {/* Content column: top text up top, full-width form row at the bottom */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-10 pb-10 pt-[150px]">

        {/* TOP — headings / subtitle / date / badge */}
        <div className="max-w-[760px]">

          <h1
            className="
            font-[Arsenal]
            text-[62px]
            font-bold
            leading-none
            text-transparent
            bg-gradient-to-r
            from-[#FFE68A]
            via-[#F6C547]
            to-[#C99818]
            bg-clip-text
            "
          >
            The Grand Emirates
            <br />
            Property Show
          </h1>

          <p className="mt-6 text-[20px] font-semibold text-white">
            Experience Dubai. Explore Opportunities. Own Your Future.
          </p>

          <div className="mt-8 h-[2px] w-28 bg-gradient-to-r from-[#F7D76A] to-transparent"></div>

          <div className="mt-7 flex items-center gap-8 text-[18px] font-semibold text-white">
            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-[#F7D76A]" />
              10–11 December 2026
            </div>

            <div className="h-8 w-px bg-[#F7D76A]"></div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-[#F7D76A]" />
              Atana Hotel Dubai
            </div>
          </div>

          <div className="mt-10">
            <GoldBadge />
          </div>
        </div>

        {/* flexible spacer pushes the form row to the bottom */}
        <div className="min-h-[40px] flex-1"></div>

        {/* BOTTOM — full-width form + countdown on one row */}
        <div className="flex items-end gap-6">

          <div className="grid flex-1 grid-cols-[1fr_1fr_1fr_auto] gap-4">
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

            <button className="rounded-2xl bg-gradient-to-b from-[#FFE57E] to-[#D8A924] px-10 py-3 font-bold text-black transition hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(255,212,90,.5)]">
              I am interested
            </button>
          </div>

          <div className="shrink-0">
            <Countdown />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Banner;
