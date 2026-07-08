import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Exhibitors", href: "#exhibitors" },
  { label: "Sponsors", href: "#exhibitors" },
  { label: "Family Tour", href: "#family-tour" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { icon: <FaFacebookF />, href: "#" },
  { icon: <FaInstagram />, href: "#" },
  { icon: <FaLinkedinIn />, href: "#" },
  { icon: <FaTwitter />, href: "#" },
  { icon: <FaYoutube />, href: "#" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-[#F7D76A]/25 bg-[#060606]">
      {/* top gold strip */}
      <div className="h-1 w-full bg-gradient-to-r from-[#b8860b] via-[#f2d675] to-[#b8860b]"></div>

      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">

          {/* brand + newsletter */}
          <div>
            <h2 className="font-[Arsenal] text-[26px] font-bold uppercase tracking-wide text-[#F7D76A]">
              The Grand Emirates
            </h2>
            <p className="mt-1 text-[10px] uppercase tracking-[6px] text-white">
              Property Experience
            </p>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-neutral-400">
              An exclusive, invitation-only property experience connecting global
              investors with Dubai's leading developers. Experience Dubai.
              Explore opportunities. Own your future.
            </p>

            {/* newsletter */}
            <p className="mt-6 text-[13px] font-bold uppercase tracking-wide text-[#F7D76A]">
              Stay Updated
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-3 flex max-w-md items-center gap-2 rounded-lg border border-[#F7D76A]/40 bg-black/40 p-1.5 pl-4"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent text-[14px] text-white placeholder-neutral-500 outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-11 shrink-0 items-center justify-center rounded-md bg-gradient-to-b from-[#FFE57E] to-[#D8A924] text-black transition hover:brightness-105"
              >
                <FaArrowRight />
              </button>
            </form>
          </div>

          {/* quick links */}
          <div>
            <h3 className="text-[15px] font-bold uppercase tracking-[2px] text-white">
              Quick Links
            </h3>
            <span className="mt-2 block h-[3px] w-10 rounded-full bg-[#F7D76A]"></span>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-2 text-[14px] text-neutral-400 transition hover:text-[#F7D76A]"
                  >
                    <span className="text-[10px] text-[#F7D76A] opacity-0 transition group-hover:opacity-100">
                      ▸
                    </span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h3 className="text-[15px] font-bold uppercase tracking-[2px] text-white">
              Get In Touch
            </h3>
            <span className="mt-2 block h-[3px] w-10 rounded-full bg-[#F7D76A]"></span>

            <ul className="mt-5 flex flex-col gap-4">
              <li className="flex items-start gap-3 text-[14px] text-neutral-400">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/50 text-[13px] text-[#F7D76A]">
                  <FaMapMarkerAlt />
                </span>
                Atana Hotel, Dubai · 10–11 December 2026
              </li>
              <li className="flex items-center gap-3 text-[14px] text-neutral-400">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/50 text-[13px] text-[#F7D76A]">
                  <FaPhoneAlt />
                </span>
                <a href="tel:+97141234567" className="transition hover:text-[#F7D76A]">
                  +971 4 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3 text-[14px] text-neutral-400">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F7D76A]/50 text-[13px] text-[#F7D76A]">
                  <FaEnvelope />
                </span>
                <a href="mailto:info@dubaipropertyevent.com" className="transition hover:text-[#F7D76A]">
                  info@dubaipropertyevent.com
                </a>
              </li>
            </ul>

            {/* socials */}
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F7D76A]/50 text-[15px] text-[#F7D76A] transition hover:bg-[#F7D76A] hover:text-black"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-[#F7D76A]/15">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-5 py-5 text-center sm:flex-row sm:px-8 sm:text-left lg:px-10">
          <p className="text-[13px] text-neutral-500">
            © {new Date().getFullYear()} The Grand Emirates. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[13px] text-neutral-500">
            <a href="#" className="transition hover:text-[#F7D76A]">Privacy Policy</a>
            <a href="#" className="transition hover:text-[#F7D76A]">Terms &amp; Conditions</a>
          </div>
          <p className="text-[13px] text-neutral-500">
            Powered by <span className="font-semibold text-[#2fb8c6]">Traveon</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
