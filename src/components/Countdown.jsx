import React, { useEffect, useState } from "react";

// Event date — 10 December 2026, 9:00 AM.
const EVENT_DATE = new Date("2026-12-10T09:00:00").getTime();

function getRemaining() {
  const total = Math.max(EVENT_DATE - Date.now(), 0);
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    mins: Math.floor((total / (1000 * 60)) % 60),
    secs: Math.floor((total / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, "0");

const Unit = ({ value, label }) => (
  <div className="flex min-w-[34px] flex-col items-center">
    <span
      className="
      bg-gradient-to-b
      from-[#FFE68A]
      via-[#F6C547]
      to-[#D8A924]
      bg-clip-text
      text-[20px]
      font-bold
      leading-none
      text-transparent
      "
    >
      {pad(value)}
    </span>
    <span className="mt-1.5 text-[10px] font-semibold tracking-[1.5px] text-white">
      {label}
    </span>
  </div>
);

const Divider = () => <div className="h-7 w-px bg-[#F7D76A]/60"></div>;

const Countdown = () => {
  const [time, setTime] = useState(getRemaining);

  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="
      flex
      items-center
      gap-2.5
      rounded-2xl
      border
      border-[#F7D76A]/60
      bg-black/50
      px-4
      py-3
      backdrop-blur-sm
      "
    >
      <Unit value={time.days} label="DAYS" />
      <Divider />
      <Unit value={time.hours} label="HRS" />
      <Divider />
      <Unit value={time.mins} label="MINS" />
      <Divider />
      <Unit value={time.secs} label="SECS" />
    </div>
  );
};

export default Countdown;
