import React from "react";

const Build = () => {
  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[1440px] mx-auto my-[80px] sm:my-[100px] md:my-[120px] px-4 text-center mt-[100px] sm:mt-[120px] md:mt-[140px]">
      {/* Left Gradient */}
      <div className="absolute left-[-150px] sm:left-[-200px] top-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] md:w-[664px] h-[300px] sm:h-[500px] md:h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[150px] sm:blur-[180px] md:blur-[200px] opacity-100 -z-10"></div>

      {/* Right Gradient */}
      <div className="absolute right-[-50px] sm:right-0 top-1/3 -translate-y-1/2 w-[180px] sm:w-[250px] md:w-[302px] h-[180px] sm:h-[250px] md:h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[140px] sm:blur-[160px] md:blur-[180px] opacity-100 -z-10" />

      {/* Heading */}
      <h1 className="text-white font-normal text-[60px] sm:text-[60px] md:text-[90px] leading-[68px] sm:leading-[72px] md:leading-[96px] tracking-[-0.04em]">
        Let’s Try To Build
        <br />
        <span className="font-normal text-[#0F73D7] mt-[8px] inline-block text-[60px] sm:text-[60px] md:text-[90px] leading-[68px] sm:leading-[72px] md:leading-[96px] tracking-[-0.04em]">
          Together
        </span>
      </h1>

      {/* Subheading */}
      <p className="w-full sm:w-[500px] md:w-[722px] text-white text-[16px] sm:text-[18px] md:text-[20px] font-light leading-[24px] sm:leading-[26px] md:leading-[28px] tracking-[-0.04em] mt-[24px] sm:mt-[32px] md:mt-[40px] opacity-70">
        We create clean, modern visuals that help brands stand out and connect
        with the right audience.
      </p>

      {/* Button */}
      <div className="mt-[32px] sm:mt-[40px] md:mt-[48px]">
        <button className="min-w-[130px] sm:min-w-[154px] h-[46px] sm:h-[50px] md:h-[52px] bg-white text-[#1E1E1E] text-[16px] sm:text-[18px] leading-[30px] sm:leading-[34px] md:leading-[36px] tracking-[-0.04em] py-2 px-4 rounded-lg hover:bg-gray-200 transition">
          Book 10 min Call
        </button>
      </div>
    </div>
  );
};

export default Build;
