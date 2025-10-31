"use client";
import React, { useEffect, useState } from "react";

const words = ["Branding", "Marketing", "Designing", "Development"];

export default function LoadingScreen() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 1200); // change word every 1.2s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black/80 backdrop-blur-md">
      {/* Left Gradient */}
      <div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-80 -z-10"></div>

      {/* Loader Text */}
      <div className="flex flex-row items-center justify-center">
        <div className="text-[#FFFFFF] opacity-90 text-[24px] md:text-2xl font-light leading-[32px] tracking-[-0.004em]">
          Nyaasa Creatives |
        </div>

        {/* Animated Words Container */}
        <div className="w-[156px] h-[40px] overflow-hidden relative">
          <div
            className="absolute top-0 left-0 transition-transform duration-800 ease-in-out"
            style={{ transform: `translateY(-${index * 40}px)` }}
          >
            {words.map((word, i) => (
              <div
                key={i}
                className="w-[156px] h-[40px] flex items-center justify-start text-white text-[24px] font-light ml-2 opacity-90 leading-[32px] tracking-[-0.004em]"
              >
                {word}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Gradient */}
      <div className="absolute right-0 top-1/3 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-80 -z-10"></div>
    </div>
  );
}
