import React from "react";
import {
  FaHeadset,
  FaShieldAlt,
  FaBolt,
  FaRegStar,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";

const FEATURES = [
  { icon: <FaShieldAlt />, label: ["Trusted", "Support"] },
  { icon: <FaBolt />, label: ["Quick", "Response"] },
  { icon: <FaRegStar />, label: ["Expert", "Assistance"] },
];

const LetsConnectCta = () => {
  return (
    <section className="bg-black px-5 pb-14 sm:px-8 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-[1300px]">
        <div className="rounded-2xl border border-[#F7D76A]/40 bg-white/[0.03] p-5 shadow-[0_0_30px_rgba(255,212,90,0.08)] sm:p-6">
          <div className="flex flex-col items-center gap-6 xl:flex-row xl:justify-between">

            {/* left — headset + text */}
            <div className="flex items-center gap-4 text-center sm:text-left">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/50 text-[24px] text-[#F7D76A]">
                <FaHeadset />
              </span>
              <div>
                <h3 className="font-[Arsenal] text-[22px] font-bold text-[#F7D76A]">
                  Let's Connect
                </h3>
                <p className="mt-0.5 max-w-xs text-[13px] leading-relaxed text-neutral-300">
                  Our team is ready to help you with any queries or information
                  you need.
                </p>
              </div>
            </div>

            {/* middle — features */}
            <div className="flex items-center gap-6 sm:gap-10">
              {FEATURES.map((f, i) => (
                <div key={i} className="flex items-center gap-6 sm:gap-10">
                  {i !== 0 && (
                    <span className="hidden h-10 w-px bg-[#F7D76A]/25 sm:block"></span>
                  )}
                  <div className="flex flex-col items-center gap-1.5 text-center">
                    <span className="text-[20px] text-[#F7D76A]">{f.icon}</span>
                    <span className="text-[13px] font-medium leading-tight text-neutral-200">
                      {f.label[0]}
                      <br />
                      {f.label[1]}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* right — call now */}
            <a
              href="tel:+97141234567"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#FFE57E] via-[#F5C542] to-[#D8A924] px-7 py-3.5 text-[14px] font-bold uppercase tracking-[1.5px] text-black shadow-[0_0_22px_rgba(255,212,90,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(255,212,90,0.6)]"
            >
              <FaPhoneAlt /> Call Now <FaArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LetsConnectCta;
