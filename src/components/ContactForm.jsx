import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaRegCalendarAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe,
  FaRegClock,
  FaStar,
  FaRegUser,
  FaChevronDown,
  FaRegCommentDots,
  FaArrowRight,
} from "react-icons/fa";

const INFO = [
  { icon: <FaMapMarkerAlt />, label: "Venue", value: "Dubai World Trade Centre" },
  { icon: <FaRegCalendarAlt />, label: "Event Dates", value: "10–11 December 2026" },
  { icon: <FaPhoneAlt />, label: "Phone", value: "+971 4 123 4567" },
  { icon: <FaEnvelope />, label: "Email", value: "info@dubaipropertyevent.com" },
  { icon: <FaGlobe />, label: "Website", value: "www.dubaipropertyevent.com" },
  { icon: <FaRegClock />, label: "Office Hours", value: "Mon–Fri, 9:00 AM–6:00 PM GST" },
];

const inputCls =
  "w-full min-w-0 bg-transparent text-[15px] text-white placeholder-neutral-400 outline-none";

const Field = ({ icon, children }) => (
  <div className="flex items-center gap-3 rounded-lg border border-[#F7D76A]/40 bg-black/40 px-4 py-3.5 transition-colors focus-within:border-[#F7D76A]">
    <span className="text-[#F7D76A]">{icon}</span>
    {children}
  </div>
);

const Select = ({ icon, value, onChange, placeholder, options }) => (
  <div className="relative flex items-center gap-3 rounded-lg border border-[#F7D76A]/40 bg-black/40 px-4 py-3.5 focus-within:border-[#F7D76A]">
    <span className="text-[#F7D76A]">{icon}</span>
    <select
      value={value}
      onChange={onChange}
      className={`${inputCls} appearance-none pr-6 ${value ? "text-white" : "text-neutral-400"}`}
    >
      <option value="" className="bg-black">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o} className="bg-black">{o}</option>
      ))}
    </select>
    <FaChevronDown className="pointer-events-none absolute right-4 text-[13px] text-[#F7D76A]" />
  </div>
);

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "",
    callback: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to your backend / CRM
    console.log("Contact page form:", form);
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <section className="bg-black px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-[1300px] gap-6 lg:grid-cols-2 lg:gap-8">

        {/* LEFT — Get In Touch */}
        <div className="flex flex-col rounded-2xl border border-[#F7D76A]/40 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="font-[Arsenal] text-[26px] font-bold text-white sm:text-[30px]">
            Get In Touch
          </h2>

          <div className="mt-4 flex-1">
            {INFO.map((item, i) => (
              <div
                key={item.label}
                className={`flex items-center gap-4 py-4 ${
                  i !== INFO.length - 1 ? "border-b border-[#F7D76A]/15" : ""
                }`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F7D76A] text-[17px] text-[#F7D76A] shadow-[0_0_16px_rgba(255,212,90,0.2)]">
                  {item.icon}
                </span>
                <div>
                  <p className="text-[13px] font-bold uppercase tracking-wide text-[#F7D76A]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[15px] text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2.5 rounded-lg border border-[#F7D76A]/50 px-4 py-3 text-[14px] font-semibold text-[#F7D76A]">
            <FaStar /> Limited Seats • Free Entry with RSVP
          </div>
        </div>

        {/* RIGHT — Send Us a Message */}
        <div className="rounded-2xl border border-[#F7D76A]/40 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="font-[Arsenal] text-[26px] font-bold text-white sm:text-[30px]">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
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

            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                icon={<FaGlobe />}
                value={form.interest}
                onChange={update("interest")}
                placeholder="I Am Interested In"
                options={[
                  "Residential Property",
                  "Commercial Property",
                  "Luxury Villas",
                  "Investment Opportunities",
                  "Other",
                ]}
              />
              <Select
                icon={<FaRegClock />}
                value={form.callback}
                onChange={update("callback")}
                placeholder="Preferred Callback Time"
                options={[
                  "Morning (9 AM – 12 PM)",
                  "Afternoon (12 PM – 3 PM)",
                  "Evening (3 PM – 6 PM)",
                ]}
              />
            </div>

            <div className="flex gap-3 rounded-lg border border-[#F7D76A]/40 bg-black/40 px-4 py-3.5 focus-within:border-[#F7D76A]">
              <span className="mt-1 text-[#F7D76A]"><FaRegCommentDots /></span>
              <textarea
                rows={5}
                value={form.message}
                onChange={update("message")}
                placeholder="Message"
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
    </section>
  );
};

export default ContactForm;
