import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const MENU = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Exhibitors", href: "/#exhibitors" },
  { label: "Sponsors", href: "/#exhibitors" },
  { label: "Family Tour", href: "/#family-tour" },
  { label: "Contact", to: "/contact" },
];

// Renders a router Link for routes, or a plain anchor for in-page sections.
const NavItem = ({ item, active, className, onClick }) =>
  item.to ? (
    <Link to={item.to} onClick={onClick} className={className}>
      {item.label}
    </Link>
  ) : (
    <a href={item.href} onClick={onClick} className={className}>
      {item.label}
    </a>
  );

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isActive = (item) => item.to && item.to === pathname;

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[#d3ab36]/60 bg-black/95">
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-[82px] lg:px-9">

        {/* Brand */}
        <Link to="/" className="leading-none">
          <h1 className="font-[Arsenal] text-[18px] font-bold uppercase tracking-wide text-[#F7D76A] sm:text-[22px] lg:text-[26px]">
            THE GRAND EMIRATES
          </h1>
          <p className="mt-1.5 text-[8px] uppercase tracking-[4px] text-white sm:text-[9px] sm:tracking-[6px]">
            PROPERTY EXPERIENCE
          </p>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
          {MENU.map((item) => (
            <li key={item.label}>
              <NavItem
                item={item}
                className={`cursor-pointer text-[15px] font-semibold transition hover:text-[#F7D76A] ${
                  isActive(item)
                    ? "border-b-2 border-[#F7D76A] pb-2 text-[#F7D76A]"
                    : "text-white"
                }`}
              />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {/* RSVP */}
          <Link
            to="/contact"
            className="hidden rounded-xl bg-gradient-to-b from-[#FFE57E] to-[#D8A924] px-5 py-2 text-[13px] font-bold uppercase tracking-wider text-black shadow-[0_0_25px_rgba(255,212,90,.35)] sm:block lg:px-7 lg:py-2.5 lg:text-[14px]"
          >
            RSVP NOW
          </Link>

          {/* Hamburger — mobile / tablet only */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="text-[22px] text-[#F7D76A] lg:hidden"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-t border-[#d3ab36]/30 bg-black/97 px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {MENU.map((item) => (
              <li key={item.label}>
                <NavItem
                  item={item}
                  onClick={() => setOpen(false)}
                  className={`block cursor-pointer rounded-lg px-3 py-2.5 text-[15px] font-semibold transition hover:bg-[#F7D76A]/10 hover:text-[#F7D76A] ${
                    isActive(item) ? "text-[#F7D76A]" : "text-white"
                  }`}
                />
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-3 block w-full rounded-xl bg-gradient-to-b from-[#FFE57E] to-[#D8A924] py-3 text-center text-[14px] font-bold uppercase tracking-wider text-black"
          >
            RSVP NOW
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
