import React from "react";

// Dark, gold-bordered input used across the banner lead form.
// `icon`   -> leading gold icon
// `prefix` -> element shown between the icon and the input (e.g. flag + +91)
const InputField = ({ placeholder, type = "text", value, onChange, icon, prefix }) => {
  return (
    <div
      className="
      flex
      items-center
      gap-3
      rounded-2xl
      border
      border-[#F7D76A]/60
      bg-black/40
      px-4
      py-3
      backdrop-blur-sm
      transition-colors
      focus-within:border-[#F7D76A]
      "
    >
      {icon && <span className="shrink-0 text-[#F7D76A]">{icon}</span>}
      {prefix && <span className="shrink-0">{prefix}</span>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full min-w-0 bg-transparent text-[15px] text-white placeholder-white/60 outline-none"
      />
    </div>
  );
};

export default InputField;
