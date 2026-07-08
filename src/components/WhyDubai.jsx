import React from "react";
import { FaChartLine, FaIdCard, FaGraduationCap, FaGlobe } from "react-icons/fa";

// Replace the /why-*.png paths with your own card images in /public.
const CARDS = [
  {
    img: "/investmentgrowth.png",
    icon: <FaChartLine />,
    title: "Strong Investment Returns",
    text: (
      <>
        High rental yields and long-term capital appreciation with flexible
        payment plans starting from <span className="text-[#F7D76A]">₹2 Crore.</span>
      </>
    ),
  },
  {
    img: "/goldenvisa.png",
    icon: <FaIdCard />,
    title: "Golden Visa & Ownership",
    text: "100% property ownership for eligible foreign investors with Golden Visa opportunities under prevailing regulations.",
  },
  {
    img: "/education.png",
    icon: <FaGraduationCap />,
    title: "World-Class Education",
    text: "Globally recognized universities and excellent educational opportunities for your children's international future.",
  },
  {
    img: "/businesshub.png",
    icon: <FaGlobe />,
    title: "Strategic Business Hub",
    text: "A thriving ecosystem connecting East and West — ideal for entrepreneurs, professionals, and business expansion.",
  },
];

// Faint skyline silhouette used decoratively on the section corners
const Skyline = ({ className }) => (
  <svg
    viewBox="0 0 300 200"
    className={className}
    fill="none"
    stroke="#F7D76A"
    strokeWidth="1.5"
    aria-hidden
  >
    <path d="M4 200 V110 h16 v90 M22 140 h14 v60 M44 160 h18 v40 M68 100 h12 v100 M88 150 h16 v50 M112 80 V45 l5 -16 l5 16 V80 h9 v120 M148 120 h16 v80 M172 95 h12 v105 M192 150 h18 v50 M218 110 h14 v90 M240 135 h16 v65 M264 90 h10 v110 M286 150 h10 v50" />
  </svg>
);

const Card = ({ img, icon, title, text }) => (
  <div className="overflow-hidden rounded-2xl border border-[#F7D76A]/30 bg-[#080808] shadow-[0_0_30px_rgba(0,0,0,0.5)] transition hover:border-[#F7D76A]/60">
    {/* image */}
    <div
      className="h-40 bg-neutral-900 bg-cover bg-center"
      style={{ backgroundImage: `url('${img}')` }}
    ></div>

    {/* body */}
    <div className="flex flex-col items-center px-6 pb-8 text-center">
      <span className="-mt-8 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F7D76A] bg-black text-[26px] text-[#F7D76A] shadow-[0_0_20px_rgba(255,212,90,0.35)]">
        {icon}
      </span>
      <h4 className="mt-4 font-[Arsenal] text-[18px] font-bold uppercase leading-tight text-white sm:text-[19px]">
        {title}
      </h4>
      <div className="mt-2 h-[3px] w-12 rounded-full bg-[#F7D76A]"></div>
      <p className="mt-4 text-[14px] leading-relaxed text-neutral-300">{text}</p>
    </div>
  </div>
);

const WhyDubai = () => {
  return (
    <section className="relative overflow-hidden bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
      {/* decorative skylines */}
      <Skyline className="pointer-events-none absolute left-0 top-6 hidden h-32 w-64 opacity-[0.15] lg:block" />
      <Skyline className="pointer-events-none absolute right-0 top-6 hidden h-32 w-64 -scale-x-100 opacity-[0.15] lg:block" />

      <div className="relative mx-auto max-w-[1400px]">

        {/* heading */}
        <div className="flex items-center justify-center gap-4">
          <span className="hidden h-px w-10 bg-[#F7D76A]/70 sm:block sm:w-16"></span>
          <span className="h-2 w-2 rotate-45 bg-[#F7D76A]"></span>
          <h2 className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text font-[Arsenal] text-[34px] font-bold uppercase tracking-wide text-transparent sm:text-[46px] lg:text-[52px]">
            Why Dubai?
          </h2>
          <span className="h-2 w-2 rotate-45 bg-[#F7D76A]"></span>
          <span className="hidden h-px w-10 bg-[#F7D76A]/70 sm:block sm:w-16"></span>
        </div>
        <div className="mx-auto mt-3 h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#F7D76A] to-transparent"></div>

        {/* subheading + paragraph */}
        <h3 className="mt-6 text-center text-[18px] font-bold text-white sm:text-[22px]">
          A World-Class Destination for Living, Investing &amp; Growing
        </h3>
        <p className="mx-auto mt-3 max-w-3xl text-center text-[14px] leading-relaxed text-neutral-300 sm:text-[16px]">
          Dubai offers tax-free investment, 100% foreign ownership, Golden Visa
          pathways, and globally recognized universities — all within a
          strategic hub connecting East and West.
        </p>

        {/* cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyDubai;
