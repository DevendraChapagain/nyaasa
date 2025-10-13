import React from "react";

const Hero = () => {
  return (
    <div className="h-[460px] w-[800px] rounded-[8px] mt-[90px] flex flex-col items-center justify-center text-center mx-auto">
        <div className="text-white text-[24px] leading-[24px] tracking-[-0.04em] mb-[28px]">
            @2025
        </div>
      <h1 className="text-white font-light text-[90px] leading-[96px] tracking-[-0.04em]">
        We build thoughtful
        <br />
        <span className="font-normal text-[90px] text-blue-400 mt-[8px] inline-block">
          Digital Experiences
        </span>
      </h1>
      <p className="text-white text-[20px] leading-[40px] tracking-[-0.04em] mt-[16px] opacity-70 max-w-[700px]">
        We create clean, modern visuals that help brands stand out and connect
        with the right audience.
      </p>
      <div className="mt-[48px]">
      <button className="bg-white text-[#1E1E1E] text-[18px] leading-[32px] tracking-[-0.04em] py-2 px-4 rounded-lg hover:bg-gray-200 transition">
        Get Started
      </button>
      </div>
      <div className="h-[664px] w-[664px] bg-[#083F76] mt-[40px]"></div>
    </div>
  );
};

export default Hero;
