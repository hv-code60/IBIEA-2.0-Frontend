import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
  FaMedal,
  FaRegUser,
  FaChevronDown,
  FaPen,
  FaArrowRight,
} from "react-icons/fa";

const INFO = [
  {
    icon: <FaMapMarkerAlt />,
    label: "Venue",
    main: "Dubai World Trade Centre",
    sub: "Sheikh Zayed Road, Dubai, UAE",
  },
  {
    icon: <FaPhoneAlt />,
    label: "Call Us",
    main: "+971 4 123 4567",
    sub: "Mon – Fri | 9:00 AM – 6:00 PM GST",
  },
  {
    icon: <FaEnvelope />,
    label: "Email",
    main: "info@dubaipropertyevent.com",
    sub: "We'll respond within 24 hours",
  },
  {
    icon: <FaGlobe />,
    label: "Website",
    main: "www.dubaipropertyevent.com",
    sub: "Explore. Invest. Grow in Dubai.",
  },
];

// Faint gold skyline used at the section's bottom edge
const Skyline = ({ className }) => (
  <svg viewBox="0 0 600 90" preserveAspectRatio="none" className={className} fill="none" stroke="#F7D76A" strokeWidth="1.2" aria-hidden>
    <path d="M0 90 V62 h8 v28 M14 70 h8 v20 M28 74 h12 v16 M48 52 h8 v38 M66 66 h10 v24 M90 42 h6 v48 M106 64 h12 v26 M132 30 V16 l3 -9 l3 9 V30 h6 v60 M162 56 h10 v34 M186 46 h8 v44 M208 70 h12 v20 M236 52 h10 v38 M262 64 h10 v26 M286 20 l4 -12 l4 12 v70 M312 66 h12 v24 M340 48 h8 v42 M364 68 h10 v22 M388 44 h6 v46 M410 64 h12 v26 M438 54 h10 v36 M462 68 h10 v22 M488 46 h7 v44 M512 66 h12 v24 M540 56 h8 v34 M566 70 h10 v20 M588 60 h8 v30" />
  </svg>
);

const Field = ({ icon, children }) => (
  <div className="flex items-center gap-3 rounded-lg border border-[#F7D76A]/40 bg-black/40 px-4 py-3.5 transition-colors focus-within:border-[#F7D76A]">
    <span className="text-[#F7D76A]">{icon}</span>
    {children}
  </div>
);

const inputCls =
  "w-full min-w-0 bg-transparent text-[15px] text-white placeholder-neutral-400 outline-none";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to your backend / CRM
    console.log("Contact form:", form);
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
      {/* faint skyline on the left */}
      <img
        src="/Dubai.png"
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="pointer-events-none absolute left-0 top-1/4 hidden h-1/2 w-auto object-cover opacity-25 lg:block"
      />

      <div className="relative mx-auto max-w-[1300px]">

        {/* label */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#F7D76A]/70"></span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#F7D76A]"></span>
          <span className="text-[13px] font-bold uppercase tracking-[4px] text-[#F7D76A]">
            Let's Connect
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-[#F7D76A]"></span>
          <span className="h-px w-10 bg-[#F7D76A]/70"></span>
        </div>

        {/* heading */}
        <h2 className="mt-2 text-center font-[Arsenal] text-[40px] font-bold text-transparent sm:text-[56px]">
          <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text">
            Contact Us
          </span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[15px] leading-relaxed text-neutral-300 sm:text-[16px]">
          Our team is here to help you explore premium Dubai property
          opportunities and make every detail of your event exceptional.
        </p>

        {/* cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">

          {/* LEFT — contact info */}
          <div className="flex flex-col rounded-2xl border border-[#F7D76A]/40 bg-white/[0.03] p-6 sm:p-8">
            <div className="flex-1">
              {INFO.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 py-5 ${
                    i !== INFO.length - 1 ? "border-b border-[#F7D76A]/15" : ""
                  }`}
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#F7D76A] text-[20px] text-[#F7D76A] shadow-[0_0_18px_rgba(255,212,90,0.25)]">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-[13px] font-bold uppercase tracking-wide text-[#F7D76A]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold text-white">
                      {item.main}
                    </p>
                    <p className="text-[13px] text-neutral-400">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* RSVP pill */}
            <div className="mt-4 flex items-center justify-center gap-2.5 rounded-lg border border-[#F7D76A]/50 px-4 py-3 text-[14px] font-semibold text-[#F7D76A]">
              <FaMedal /> Limited Seats • Free Entry with RSVP
            </div>
          </div>

          {/* RIGHT — message form */}
          <div className="rounded-2xl border border-[#F7D76A]/40 bg-white/[0.03] p-6 sm:p-8">
            <div className="flex items-center justify-center gap-3">
              <span className="hidden h-px w-8 bg-[#F7D76A]/60 sm:block"></span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F7D76A]"></span>
              <h3 className="text-[18px] font-bold uppercase tracking-[2px] text-[#F7D76A] sm:text-[20px]">
                Send Us a Message
              </h3>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F7D76A]"></span>
              <span className="hidden h-px w-8 bg-[#F7D76A]/60 sm:block"></span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field icon={<FaRegUser />}>
                  <input required value={form.name} onChange={update("name")} placeholder="Full Name" className={inputCls} />
                </Field>
                <Field icon={<FaPhoneAlt />}>
                  <input type="tel" value={form.phone} onChange={update("phone")} placeholder="Phone Number" className={inputCls} />
                </Field>
              </div>

              <Field icon={<FaEnvelope />}>
                <input type="email" required value={form.email} onChange={update("email")} placeholder="Email Address" className={inputCls} />
              </Field>

              {/* select */}
              <div className="relative flex items-center gap-3 rounded-lg border border-[#F7D76A]/40 bg-black/40 px-4 py-3.5 focus-within:border-[#F7D76A]">
                <span className="text-[#F7D76A]"><FaGlobe /></span>
                <select
                  value={form.interest}
                  onChange={update("interest")}
                  className={`${inputCls} appearance-none pr-6 ${form.interest ? "text-white" : "text-neutral-400"}`}
                >
                  <option value="" className="bg-black">I am Interested In</option>
                  <option value="residential" className="bg-black">Residential Property</option>
                  <option value="commercial" className="bg-black">Commercial Property</option>
                  <option value="luxury" className="bg-black">Luxury Villas</option>
                  <option value="investment" className="bg-black">Investment Opportunities</option>
                  <option value="other" className="bg-black">Other</option>
                </select>
                <FaChevronDown className="pointer-events-none absolute right-4 text-[13px] text-[#F7D76A]" />
              </div>

              {/* message */}
              <div className="flex gap-3 rounded-lg border border-[#F7D76A]/40 bg-black/40 px-4 py-3.5 focus-within:border-[#F7D76A]">
                <span className="mt-1 text-[#F7D76A]"><FaPen /></span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Your Message"
                  className={`${inputCls} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="mt-1 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#FFE57E] via-[#F5C542] to-[#D8A924] px-6 py-4 text-[16px] font-bold uppercase tracking-[2px] text-black shadow-[0_0_25px_rgba(255,212,90,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(255,212,90,0.6)]"
              >
                {sent ? "Message Sent!" : "Send Message"} <FaArrowRight />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* bottom skyline */}
      <Skyline className="pointer-events-none relative mt-10 h-12 w-full opacity-40" />
    </section>
  );
};

export default ContactUs;
