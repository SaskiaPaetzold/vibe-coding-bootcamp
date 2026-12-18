"use client";

import { useEffect, useState } from "react";

const COLORS = ["#FFFFFF", "#FFF4E6", "#E6F4FF", "#EAFBEA", "#F5E6FF"];

export default function ColorSwitchButton() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    document.body.style.backgroundColor = COLORS[index];
  }, [index]);

  return (
    <button
      type="button"
      onClick={() => setIndex((i) => (i + 1) % COLORS.length)}
      className="mt-8 rounded-full bg-[#E8503E] px-6 py-3 text-base font-semibold text-white shadow-md transition hover:bg-[#d4402f] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E8503E]/40"
    >
      Hintergrundfarbe wechseln
    </button>
  );
}
