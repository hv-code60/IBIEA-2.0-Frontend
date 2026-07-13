import React from "react";

const AboutStory = () => {
  return (
    <section id="vision" className="bg-black px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-2 lg:gap-14">

        {/* LEFT — image */}
        <div className="relative">
          <img
            src="/3.png"
            alt="Museum of the Future, Dubai"
            className="h-[380px] w-full rounded-br-3xl rounded-tr-3xl rounded-bl-[110px] rounded-tl-[110px] border-2 border-[#F7D76A]/50 object-cover shadow-[0_0_45px_rgba(255,212,90,0.12)] sm:h-[480px] lg:h-[620px]"
          />
        </div>

        {/* RIGHT — text */}
        <div>
          {/* heading */}
          <h2 className="font-[Arsenal] text-[30px] font-bold leading-[1.1] sm:text-[40px]">
            <span className="text-white">About The Grand Emirates </span>
            <span className="bg-gradient-to-r from-[#FFE68A] via-[#F6C547] to-[#C99818] bg-clip-text text-transparent">
              Property Show
            </span>
          </h2>

          {/* diamond divider */}
          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#F7D76A]/70"></span>
            <span className="h-2 w-2 rotate-45 border border-[#F7D76A]"></span>
            <span className="h-px w-32 bg-gradient-to-l from-transparent to-[#F7D76A]/70"></span>
          </div>

          {/* body copy */}
          <div className="mt-6 flex flex-col gap-4 text-[14px] leading-relaxed text-neutral-300 sm:text-[16px]">
            <p>
              The Grand Emirates Property Show (GEPS), organised by Traveon
              Ventures, is a premier, luxury real estate ecosystem built entirely
              on the philosophy that{" "}
              <em className="italic text-[#F5D98B]">seeing is believing</em>.
            </p>

            <p>
              We bridge the gap between elite Indian investors and Dubai's most
              prestigious real estate developers. Instead of relying on digital
              renders, 3D models, and the standard sales pitches common to local
              roadshows in India, we take a different approach. We curate
              exclusive, destination-based experiential fly-in delegations that
              bring high-net-worth individuals (HNIs), business leaders,
              entrepreneurs, and families directly to the heartbeat of Dubai.
            </p>

            <p>
              Through an intimate, meticulously planned 3-day itinerary, our
              delegation members enjoy face-to-face interactions with top-tier
              developers. Beyond real estate portfolio diversification, GEPS
              serves as a holistic platform for families and businesses looking
              to explore Dubai's world-class lifestyle, global corporate
              networking opportunities, international educational facilities, and
              long-term residency prospects. Transform your living and share
              life's finest experiences with your loved ones.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
