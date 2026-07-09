import React from "react";
import {
  FaMapMarkerAlt,
  FaExternalLinkAlt,
  FaBuilding,
  FaRegClock,
  FaHeadset,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
  FaStar,
  FaTrain,
  FaHotel,
} from "react-icons/fa";

const MAPS_QUERY =
  "https://www.google.com/maps/search/?api=1&query=Dubai+World+Trade+Centre";
const MAPS_DIR =
  "https://www.google.com/maps/dir/?api=1&destination=Dubai+World+Trade+Centre";

const FEATURES = [
  {
    icon: <FaStar />,
    title: "Prime Location",
    text: "In the heart of Dubai's business and events district.",
  },
  {
    icon: <FaTrain />,
    title: "Easy Access",
    text: "Connected by Metro, major highways and ample parking facilities.",
  },
  {
    icon: <FaHotel />,
    title: "Nearby Hotels",
    text: "Luxury hotels within minutes for a seamless stay.",
  },
];

const FindUsHere = () => {
  return (
    <section className="relative overflow-hidden bg-black px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
      {/* faint skyline on the right */}
      <img
        src="/burj.png"
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-auto object-cover opacity-15 lg:block"
      />

      <div className="relative mx-auto max-w-[1300px]">

        {/* heading */}
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center gap-3">
            <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-[#F7D76A]/70 sm:block"></span>
            <FaMapMarkerAlt className="text-[22px] text-[#F7D76A]" />
            <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-[#F7D76A]/70 sm:block"></span>
          </div>
          <h2 className="mt-2 font-[Arsenal] text-[36px] font-bold sm:text-[52px]">
            <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
              Find Us Here
            </span>
          </h2>
          <p className="mt-2 text-[14px] text-neutral-300 sm:text-[16px]">
            Dubai World Trade Centre{" "}
            <span className="text-[#F7D76A]">•</span> Sheikh Zayed Road, Dubai,
            UAE
          </p>
        </div>

        {/* main grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">

          {/* map card */}
          <div className="relative overflow-hidden rounded-2xl border border-[#F7D76A]/40 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
            <iframe
              title="Dubai World Trade Centre map"
              src="https://maps.google.com/maps?q=Dubai%20World%20Trade%20Centre&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="h-full min-h-[420px] w-full"
              style={{ filter: "invert(92%) hue-rotate(180deg) contrast(0.9)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <a
              href={MAPS_QUERY}
              target="_blank"
              rel="noreferrer"
              className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-lg border border-[#F7D76A]/60 bg-black/80 px-4 py-2 text-[13px] font-semibold text-[#F7D76A] backdrop-blur-sm transition hover:bg-[#F7D76A] hover:text-black"
            >
              Open in Maps <FaExternalLinkAlt className="text-[11px]" />
            </a>
          </div>

          {/* info card */}
          <div className="flex flex-col rounded-2xl border border-[#F7D76A]/40 bg-white/[0.03] p-6 sm:p-7">
            <div className="flex items-center gap-4 pb-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F7D76A] text-[20px] text-[#F7D76A] shadow-[0_0_16px_rgba(255,212,90,0.25)]">
                <FaBuilding />
              </span>
              <div>
                <h3 className="font-[Arsenal] text-[19px] font-bold text-[#F7D76A]">
                  Dubai World Trade Centre
                </h3>
                <p className="text-[14px] text-neutral-300">
                  Sheikh Zayed Road, Dubai, UAE
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-[#F7D76A]/15 py-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F7D76A] text-[18px] text-[#F7D76A]">
                <FaRegClock />
              </span>
              <div>
                <h3 className="font-[Arsenal] text-[18px] font-bold text-[#F7D76A]">
                  Visiting Hours
                </h3>
                <p className="mt-1 text-[14px] text-neutral-300">
                  Mon – Fri: 9:00 AM – 6:00 PM GST
                </p>
                <p className="text-[14px] text-neutral-300">
                  Event Days: 10:00 AM – 6:00 PM GST
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 border-t border-[#F7D76A]/15 py-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F7D76A] text-[18px] text-[#F7D76A]">
                <FaHeadset />
              </span>
              <div>
                <h3 className="font-[Arsenal] text-[18px] font-bold text-[#F7D76A]">
                  Need Assistance?
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed text-neutral-300">
                  Our team is here to help you plan your visit and answer any
                  questions about the event.
                </p>
                <a href="tel:+97141234567" className="mt-3 flex items-center gap-2 text-[14px] text-neutral-200 transition hover:text-[#F7D76A]">
                  <FaPhoneAlt className="text-[#F7D76A]" /> +971 4 123 4567
                </a>
                <a href="mailto:info@dubaipropertyevent.com" className="mt-2 flex items-center gap-2 text-[14px] text-neutral-200 transition hover:text-[#F7D76A]">
                  <FaEnvelope className="text-[#F7D76A]" /> info@dubaipropertyevent.com
                </a>
              </div>
            </div>

            <a
              href={MAPS_DIR}
              target="_blank"
              rel="noreferrer"
              className="mt-auto inline-flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#FFE57E] via-[#F5C542] to-[#D8A924] px-6 py-3.5 text-[14px] font-bold uppercase tracking-[2px] text-black shadow-[0_0_22px_rgba(255,212,90,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(255,212,90,0.55)]"
            >
              Get Directions <FaArrowRight />
            </a>
          </div>
        </div>

        {/* bottom features */}
        <div className="mt-6 rounded-2xl border border-[#F7D76A]/30 bg-white/[0.02] p-6 sm:p-7">
          <div className="grid gap-6 sm:grid-cols-3 sm:divide-x sm:divide-[#F7D76A]/15">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex items-start gap-4 sm:px-4 sm:first:pl-0">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F7D76A] text-[17px] text-[#F7D76A]">
                  {f.icon}
                </span>
                <div>
                  <h4 className="font-[Arsenal] text-[16px] font-bold text-white">
                    {f.title}
                  </h4>
                  <p className="mt-1 text-[13px] leading-relaxed text-neutral-400">
                    {f.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FindUsHere;
