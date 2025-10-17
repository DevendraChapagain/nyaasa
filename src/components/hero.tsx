import React from "react";
import { Inter } from "next/font/google";

// Font variable
const inter = Inter({ subsets: ['latin'], display: 'swap' });

const Hero = () => {
  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center">

      {/* Left Gradient */}
<div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-100 -z-10"></div>

{/* Right Gradient */}
<div className="absolute right-0 top-1/3 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />

        <div className="text-white text-[24px] leading-[24px] tracking-[-0.04em] mb-[28px] font-normal">
            ©2025
        </div>
      <h1 className="text-white font-normal text-[90px] leading-[96px] tracking-[-0.04em]">
        We build thoughtful
        <br />
        <span className="font-normal text-[90px] text-[#0F73D7] mt-[8px] inline-block">
          digital experiences
        </span>
      </h1>
      <p className="w-[722px] text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] mt-[40px] opacity-70 max-w-[700px]">
  We create clean, modern visuals that help brands stand out and connect with the right audience.
</p>

      <div className="mt-[48px]">
      <button className="w-[154px] h-[52px] bg-white text-[#1E1E1E] text-[18px] leading-[36px] tracking-[-0.04em] py-2 px-4 rounded-lg hover:bg-gray-200 transition">
        Get Started
      </button>
      </div>

    </div>
  );
};

export default Hero;
