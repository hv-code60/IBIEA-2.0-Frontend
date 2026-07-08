import React, { useState } from "react";
import {
  FaQuestion,
  FaRegEnvelope,
  FaPhoneAlt,
  FaArrowRight,
  FaPlus,
  FaMinus,
  FaRegFileAlt,
} from "react-icons/fa";

const FAQS = [
  {
    q: "What is The Grand Emirates Experience?",
    a: "The Grand Emirates Property Show (GEPS) is an exclusive, invitation-only 3-day experience connecting serious investors with Dubai's leading developers through curated presentations, guided site tours, and private 1-on-1 consultations.",
  },
  {
    q: "Who can attend this exclusive experience?",
    a: "The experience is designed for high-intent investors, NRIs, entrepreneurs, professionals, and families exploring premium real estate opportunities in Dubai. Attendance is by invitation, with limited seats.",
  },
  {
    q: "Is there a registration or participation fee?",
    a: "Registration is complimentary for qualified investors. Certain optional experiences—such as the Day 3 leisure tour—may carry an additional cost.",
  },
  {
    q: "What is included in the itinerary?",
    a: "Developer presentations, private consultations, guided luxury site tours of shortlisted properties, and access to exclusive event-only offers across all three days.",
  },
  {
    q: "Are flights and accommodation included?",
    a: "Flights and accommodation are not included by default, but our team can assist you with premium travel and stay arrangements on request.",
  },
  {
    q: "Can I extend my stay in Dubai?",
    a: "Yes. You can extend your stay and our concierge team will help arrange accommodation, leisure tours, and additional property visits.",
  },
  {
    q: "How do I register for the experience?",
    a: "Simply submit your interest through the registration form or contact our investor relations team. We will verify your details and confirm your invitation.",
  },
];

// Faint gold skyline used at the bottom of the contact card
const Skyline = ({ className }) => (
  <svg viewBox="0 0 400 120" preserveAspectRatio="none" className={className} fill="none" stroke="#F7D76A" strokeWidth="1.2" aria-hidden>
    <path d="M0 120 V85 h8 v35 M14 95 h8 v25 M28 100 h12 v20 M48 70 h8 v50 M66 90 h10 v30 M90 55 h6 v65 M106 85 h12 v35 M132 40 V22 l3 -10 l3 10 V40 h6 v80 M162 75 h10 v45 M186 60 h8 v60 M208 95 h12 v25 M236 70 h10 v50 M262 85 h10 v35 M286 50 h7 v70 M310 90 h12 v30 M338 65 h8 v55 M362 92 h10 v28 M386 78 h8 v42" />
  </svg>
);

const FaqItem = ({ index, q, a, open, onToggle }) => (
  <div
    className={`overflow-hidden rounded-xl border bg-black/80 backdrop-blur-sm transition ${
      open
        ? "border-[#F7D76A]/70 shadow-[0_0_28px_rgba(255,212,90,0.15)]"
        : "border-[#F7D76A]/25 hover:border-[#F7D76A]/50"
    }`}
  >
    <button
      onClick={onToggle}
      className="flex w-full items-center gap-4 px-5 py-4 text-left sm:py-5"
    >
      <span className="text-[20px] font-bold tabular-nums text-[#F7D76A]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="h-7 w-px shrink-0 bg-[#F7D76A]/40"></span>
      <span className="flex-1 text-[15px] font-medium text-white sm:text-[16px]">
        {q}
      </span>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F7D76A] text-[12px] text-[#F7D76A]">
        {open ? <FaMinus /> : <FaPlus />}
      </span>
    </button>

    {open && (
      <div className="flex items-start gap-4 px-5 pb-6 pl-5 sm:pl-14">
        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/60 text-[18px] text-[#F7D76A] sm:flex">
          <FaRegFileAlt />
        </span>
        <p className="text-[14px] leading-relaxed text-neutral-300 sm:text-[15px]">
          {a}
        </p>
      </div>
    )}
  </div>
);

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
      {/* faint Burj on the right */}
      <img
        src="/burj.png"
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="pointer-events-none absolute -right-10 top-0 hidden h-full w-auto object-cover opacity-20 lg:block"
      />

      <div className="relative mx-auto max-w-[1400px]">

        {/* label */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#F7D76A]/70"></span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#F7D76A]"></span>
          <span className="text-[13px] font-bold uppercase tracking-[4px] text-[#F7D76A]">
            FAQs
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#F7D76A]"></span>
          <span className="h-px w-10 bg-[#F7D76A]/70"></span>
        </div>

        {/* heading */}
        <h2 className="mt-3 text-center font-[Arsenal] text-[34px] font-bold leading-tight sm:text-[52px]">
          <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
            Frequently Asked
          </span>{" "}
          <span className="text-white">Questions</span>
        </h2>
        <div className="mx-auto mt-3 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#F7D76A]/70"></span>
          <span className="h-2 w-2 rotate-45 border border-[#F7D76A]"></span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#F7D76A]/70"></span>
        </div>
        <p className="mt-4 text-center text-[15px] text-neutral-400 sm:text-[16px]">
          Everything you need to know about The Grand Emirates Experience.
        </p>

        {/* content */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-10">

          {/* LEFT — contact card */}
          <div className="relative flex flex-col items-center overflow-hidden rounded-2xl border border-[#F7D76A]/30 bg-black/80 px-7 py-9 text-center backdrop-blur-sm">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F7D76A] text-[30px] text-[#F7D76A] shadow-[0_0_25px_rgba(255,212,90,0.35)]">
              <FaQuestion />
            </span>
            <h3 className="mt-6 font-[Arsenal] text-[24px] font-bold text-white">
              Have a Question?
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-neutral-300">
              Our team is here to help you with any queries you may have.
            </p>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#F7D76A]/60"></span>
              <span className="h-2 w-2 rotate-45 border border-[#F7D76A]"></span>
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#F7D76A]/60"></span>
            </div>

            <a href="mailto:investor.relations@geps.ae" className="flex items-center gap-3 text-[14px] text-neutral-200 transition hover:text-[#F7D76A]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/60 text-[#F7D76A]">
                <FaRegEnvelope />
              </span>
              investor.relations@geps.ae
            </a>
            <a href="tel:+97141234567" className="mt-4 flex items-center gap-3 text-[14px] text-neutral-200 transition hover:text-[#F7D76A]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/60 text-[#F7D76A]">
                <FaPhoneAlt />
              </span>
              +971 4 123 4567
            </a>

            <button className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-lg border border-[#F7D76A] px-6 py-3 text-[13px] font-bold uppercase tracking-[1.5px] text-[#F7D76A] transition hover:bg-[#F7D76A] hover:text-black">
              Contact Us <FaArrowRight />
            </button>

            <Skyline className="pointer-events-none mt-8 h-14 w-full opacity-30" />
          </div>

          {/* RIGHT — accordion */}
          <div className="flex flex-col gap-4">
            {FAQS.map((f, i) => (
              <FaqItem
                key={f.q}
                index={i}
                q={f.q}
                a={f.a}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
