"use client";
import Image from "next/image";

import React, { use } from "react";
import { Inter } from "next/font/google";
import Hero from "@/components/hero";

// Font variable
const inter = Inter({ subsets: ["latin"], display: "swap" });

const Services = [
  { id: 1, text: "Branding" },
  { id: 2, text: "Design" },
  { id: 3, text: "Marketing" },
  { id: 4, text: "Development" },
];

const Home = () => {
  // Array of logo
  const logos = [
    "/logos/logo1.png",
    "/logos/logo2.png",
    "/logos/logo3.png",
    "/logos/logo4.png",
    "/logos/logo5.png",
    "/logos/logo6.png",
  ];

  return (
    <>
    <Hero />
      <section className="relative w-full max-w-[1280px] h-[60vh] md:h-[737px] mt-28 mx-auto rounded-[12px] bg-transparent mb-[120px] overflow-hidden">
  <Image
    src="/image.png"
    alt="Background showcasing creative agency visuals"
    fill
    priority
    className="object-cover rounded-[12px]"
  />
</section>


      <section className="h-auto w-[1280px] mt-[110px] rounded-[8px] flex items-center justify-center mx-auto leading-[24px]">
        <div className="text-white text-[20px] font-light text-center opacity-90 leading-[32px] tracking-[-0.04em]">
          Trusted by the world’s most innovative teams
        </div>
      </section>

      <section className="relative w-full overflow-hidden py-8 mt-[28px]">
        {[0, 1].map((rowIndex) => (
          <div key={rowIndex} className="overflow-hidden relative">
            <div
              className={`flex animate-scroll gap-[16px] w-max ${
                rowIndex === 1 ? "animate-scroll-reverse mt-[16px]" : ""
              }`}
            >
              {[...logos, ...logos].map((logo, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center h-[140px] w-[308px] border-[1.4px] border-[#181F25] border-opacity-10 rounded-[4px]"
                >
                  <img
                    src={logo}
                    className="h-[80px] w-[120px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Smooth infinite scroll animations */}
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
            animation: scroll 25s linear infinite;
          }
          .animate-scroll-reverse {
            animation: scroll-reverse 25s linear infinite;
          }
        `}</style>
      </section>

      {/*Stage Of Work Section */}
      <section className="relative flex flex-col items-center justify-center w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center">
        {/* Left Gradient Glow */}
        <div className="absolute left-[-150px] top-1/3 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-100 -z-10"></div>
        {/* Right Gradient */}
        <div className="absolute right-[-20px] top-1/4 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />

        {/* Heading */}
        <h2 className="text-white text-6xl md:text-7xl font-normal leading-[98px] tracking-[-0.04em]">
          Stages of <span className="text-[#0F73D7]">Our Work</span>
        </h2>

        {/* Subheading */}
        <p className="mt-[40px] text-white text-[20px] text-lg md:text-xl font-light leading-[32px] opacity-70 max-w-[720px]">
          We create clean, modern visuals that help brands stand out and connect
          with the right audience.
        </p>

        <div className="mt-[100px] flex gap-[60px]">
          <div className="max-w-[522px]">
            <h2 className="text-[48px] leading-[60px] tracking-[-0.04em] text-left">
              Pre-seed Bootstrapped
            </h2>
            <p className="text-[18px] font-light leading-[28px] tracking-[-0.04em] opacity-70 text-left mt-[40px]">
              This is POC stage. You have a hypothetical product idea, you want
              it done & tested properly to know whether it’s worth the time and
              resources.
            </p>
            <p className="text-[18px] font-light leading-[28px] tracking-[-0.04em] opacity-70 text-left mt-[28px]">
              <span className="font-semibold opacity-100">More than 40%</span>{" "}
              of our clients on this stage get initial investment for MVPs
            </p>
          </div>
          <div className="w-[764px] h-[464px] bg-[#121212] rounded-[8px]"></div>
        </div>
      </section>

      {/* Services Section */}

      <section className="flex flex-col justify-center w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center mt-[140px]">
        <h1 className="text-white font-normal text-[90px] leading-[96px] tracking-[-0.04em] text-left">
          Making great design
          <br />
          <span className="font-normal text-[90px] text-[#0F73D7] mt-[8px] inline-block text-left">
            Simple and stress-free
          </span>
        </h1>
        <p className="w-[722px] text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] mt-[40px] opacity-70 max-w-[700px] text-left">
          We create clean, modern visuals that help brands stand out and connect
          with the right audience.
        </p>

        <div>
          <div className="flex flex-wrap gap-[16px] justify-start mt-[40px]">
            {Services.map((box) => (
              <div
                key={box.id}
                className="relative w-[300px] h-[295px] bg-[#121212] rounded-[8px]"
              >
                <span className="absolute bottom-[20px] left-[20px] text-white text-[20px] font-light opacity-70">
                  {box.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative flex flex-col items-center justify-center w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center mt-[140px]">
        {/* Right Gradient */}
        <div className="absolute right-[-20px] top-1/4 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />

        {/* Heading */}
        <h2 className="text-white text-[90px] font-normal leading-[98px] tracking-[-0.04em]">
          Our Innovative <span className="text-[#0F73D7]">Project</span>
        </h2>

        {/* Subheading */}
        <p className="w-[722px] text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] mt-[40px] opacity-70 max-w-[700px]">
          We create clean, modern visuals that help brands stand out and connect
          with the right audience.
        </p>
        
          <div className="w-[1280px] h-[550px] bg-[#0B0B0B]/60 mt-[90px] rounded-[8px] flex items-center">
            <div className="w-[628px] h-[550px] flex flex-col justify-center pl-[40px]">
              {/* Top spacing before "Recent Project" */}
              <div className="text-[14px] font-light leading-[16px] tracking-[-0.04px] text-[#C59749] mb-[20px]">
                [ Recent Project ]
              </div>

              <h1 className="text-[48px] font-normal text-white mb-[20px] items-center">
                Valley Express
              </h1>

              <p className="w-[528px] text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] opacity-70 max-w-[700px]">
                We create clean, modern visuals that help brands stand out and
                connect with the right audience.
              </p>
            </div>
            <div className="w-[638px] h-[525px] bg-[#D9D9D9] opacity-10 rounded-[8px]"></div>
          </div>
      </section>

      {/* Let’s build section */}

      <div className="relative flex flex-col items-center justify-center w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center mt-[140px]">
        {/* Left Gradient */}
        <div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-100 -z-10"></div>

        {/* Right Gradient */}
        <div className="absolute right-0 top-1/3 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />

        <h1 className="text-white font-normal text-[90px] leading-[96px] tracking-[-0.04em]">
          Let’s try to build
          <br />
          <span className="font-normal text-[90px] text-[#0F73D7] mt-[8px] inline-block">
            Together
          </span>
        </h1>
        <p className="w-[722px] text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] mt-[40px] opacity-70 max-w-[700px]">
          We create clean, modern visuals that help brands stand out and connect
          with the right audience.
        </p>

        <div className="mt-[48px]">
          <button className="min-w-[154px] h-[52px] bg-white text-[#1E1E1E] text-[18px] leading-[36px] tracking-[-0.04em] py-2 px-4 rounded-lg hover:bg-gray-200 transition">
            Book 10 min Call
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
