"use client";
import React from "react";
import Image from "next/image";

const logo = () => {
  // Array of logo
  const logos = [
    "/logos/Miss Vibhaa.png",
    "/logos/Morph mgz.png",
    "/logos/Nathm.png",
    "/logos/skp care.png",
    "/logos/Valley.png",
    "/logos/zmat ai.png",
    "/logos/Guided Photography Tours (1).png",
    "/logos/zmat ai.png",
    "/logos/Nepal Line Producer (1).png",
    "/logos/Doty.png",
    "/logos/Shinfhujwala Hydropower.png",
    "/logos/Flex fitness.png",
    "/logos/Flims & AdFlims.png",
    "/logos/MISS UNIVERSE.png",
  ];

  return (
    <div>
      <section className="h-auto w-full sm:w-[90%] md:w-[85%] max-w-[1440px] mt-[110px] rounded-[8px] flex items-center justify-center mx-auto leading-[24px]">
        <div className="text-white text-[16px] sm:text-[18px] md:text-[20px] font-light text-center opacity-90 leading-[24px] sm:leading-[28px] md:leading-[32px] tracking-[-0.04em]">
          Trusted by the world’s most innovative teams
        </div>
      </section>

      <section className="relative w-full overflow-hidden py-4 mt-[28px]">
        {[0, 1].map((rowIndex) => (
          <div key={rowIndex} className="overflow-hidden relative">
            <div
              className={`flex animate-scroll gap-[12px] sm:gap-[16px] w-max ${
                rowIndex === 1
                  ? "animate-scroll-reverse mt-[12px] sm:mt-[16px]"
                  : ""
              }`}
            >
              {[...logos, ...logos].map((logo, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center h-[100px] sm:h-[140px] w-[200px] sm:w-[308px] border-[1.2px] sm:border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px]"
                >
                  <Image
                    src={logo}
                    alt="Responsive Image"
                    width={120} // maximum width (desktop)
                    height={100} // maximum height (desktop)
                    className="h-[80px] sm:h-[100px] md:h-[120px] lg:h-[150px] w-[120px] sm:w-[150px] md:w-[180px] lg:w-[200px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Smooth infinite scroll animations logic */}
        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          @keyframes scroll-reverse {
            0% {
              transform: translateX(-50%);
            }
            100% {
              transform: translateX(0);
            }
          }
          .animate-scroll {
            animation: scroll 60s linear infinite;
          }
          .animate-scroll-reverse {
            animation: scroll-reverse 60s linear infinite;
          }
        `}</style>
      </section>
    </div>
  );
};

export default logo;
