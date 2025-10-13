import React from "react";

const Home = () => {
  return (
    <>
      <div className="h-[737px] w-[1280px] bg-[#3b3a3a] mt-[120px] rounded-[8px] flex items-center justify-center mx-auto">
        <p className="text-white text-xl text-center">Image Section</p>
      </div>

      <div className="h-auto w-[1280px] mt-[110px] rounded-[8px] flex items-center justify-center mx-auto leading-[24px]">
        <div className="text-white text-[18px]-regular text-center opacity-90">
          Trusted by the world’s most innovative teams
        </div>
      </div>
      <div className="flex justify-center items-center mt-[40px] gap-[16px]">
        <div className="h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] flex items-center justify-center text-white">
          Logo
        </div>
        <div className="h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] flex items-center justify-center text-white">
          Logo
        </div>
        <div className="h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] flex items-center justify-center text-white">
          Logo
        </div>
        <div className="h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] flex items-center justify-center text-white">
          Logo
        </div>
      </div>
      <div className="flex justify-center items-center mt-[16px] gap-[16px]">
        <div className="h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] flex items-center justify-center text-white">
          Logo
        </div>
        <div className="h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] flex items-center justify-center text-white">
          Logo
        </div>
        <div className="h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] flex items-center justify-center text-white">
          Logo
        </div>
        <div className="h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px] flex items-center justify-center text-white">
          Logo
        </div>
      </div>

      {/*Stage Of Work Section */}

      <div className="h-[200px] w-[1280px] mt-[110px] rounded-[8px] flex items-center justify-center mx-auto text-white text-[90px] leading-[90px] tracking-[-0.04em]">
        Stages of&nbsp;
        <span className="text-[#0F73D7]">Our Work</span>
      </div>
      <div className="text-white text-[18px]-regular leading-[24px] opacity-70 text-center ">
        We create clean, modern visuals that help brands stand out and connect
        with the right audience.
      </div>
      <div className="h-[302px] w-[302px] mt-[40px] rounded-[100%] position: relative; bg-[#0F73D7] blur-[200px] ">
      </div>
    </>
  );
};

export default Home;
