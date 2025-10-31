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

      <section className="relative w-full sm:w-[90%] md:w-[85%] lg:w-[1280px] h-[60vh] sm:h-[60vh] md:h-[737px] mt-28 mx-auto rounded-[12px] bg-transparent mb-[120px] overflow-hidden">
        <Image
          src="/image.png"
          alt="Background showcasing creative agency visuals"
          fill
          priority
          className="object-cover rounded-[12px]"
        />
      </section>

      <section className="h-auto w-full sm:w-[90%] md:w-[85%] lg:w-[1280px] mt-[110px] rounded-[8px] flex items-center justify-center mx-auto leading-[24px]">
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
                  <img
                    src={logo}
                    className="h-[60px] sm:h-[80px] w-[100px] sm:w-[120px] object-contain"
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
        <h2 className="text-white text-[60px] sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[72px] sm:leading-[56px] md:leading-[72px] lg:leading-[98px] tracking-[-0.04em]">
          Stages of <span className="text-[#0F73D7]">Our Work</span>
        </h2>

        {/* Subheading */}
        <p
          className="
  w-full               
  max-w-[360px]        
  sm:max-w-[500px]     
  md:max-w-[722px]
  text-white
  text-[18px]
  sm:text-[18px]       
  md:text-[20px]       
  font-light
  leading-[28px]       
  sm:leading-[28px]   
  md:leading-[28px]    
  tracking-[-0.04em]
  mt-[28px]            
  sm:mt-[30px]         
 md:mt-[40px]         
opacity-70
"
        >
          We create clean, modern visuals that help brands stand out and connect
          with the right audience.
        </p>

        {/* <div className="mt-[100px] flex gap-[60px]">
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
        </div> */}

        <div className="mt-[100px] flex flex-col lg:flex-row gap-8 lg:gap-[60px] px-4 sm:px-6 md:px-10">
          {/* Left Text Content */}
          <div className="w-full lg:max-w-[522px]">
            <h2 className="text-[32px] sm:text-[40px] md:text-[48px] leading-[40px] sm:leading-[48px] md:leading-[60px] tracking-[-0.04em] text-left text-white">
              Pre-seed Bootstrapped
            </h2>
            <p className="text-[16px] sm:text-[18px] md:text-[18px] font-light leading-[24px] sm:leading-[28px] tracking-[-0.04em] opacity-70 text-left mt-6 sm:mt-8 md:mt-10">
              This is POC stage. You have a hypothetical product idea, you want
              it done & tested properly to know whether it’s worth the time and
              resources.
            </p>
            <p className="text-[16px] sm:text-[18px] md:text-[18px] font-light leading-[24px] sm:leading-[28px] tracking-[-0.04em] opacity-70 text-left mt-4 sm:mt-7 md:mt-7">
              <span className="font-semibold opacity-100">More than 40%</span>{" "}
              of our clients on this stage get initial investment for MVPs
            </p>
          </div>

          {/* Right Image/Box */}
          <div className="w-full lg:w-[764px] h-[300px] sm:h-[400px] lg:h-[464px] bg-[#121212] rounded-[8px] mt-6 lg:mt-0"></div>
        </div>
      </section>

      {/* Services Section */}

      {/* <section className="flex flex-col justify-center w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center mt-[140px]">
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
      </section> */}

      <section className="flex flex-col justify-center items-start w-full max-w-[1280px] mx-auto my-[80px] px-4">
        <h1 className="text-white font-normal text-[60px] md:text-[90px] leading-[68px] md:leading-[96px] tracking-[-0.04em] text-left">
          Making Great Design
          <br />
          <span className="text-[#0F73D7] text-[60px] md:text-[90px] mt-2 inline-block">
            Simple And Stress-Free
          </span>
        </h1>

        <p className="w-full md:w-[722px] text-white text-[18px] md:text-[20px] font-light leading-[24px] md:leading-[28px] mt-10 opacity-70 text-left">
          We create clean, modern visuals that help brands stand out and connect
          with the right audience.
        </p>

        <div className="flex flex-wrap gap-4 justify-start mt-10">
          {Services.map((box) => (
            <div
              key={box.id}
              className="
        relative
        flex-auto        /* Allow card to grow/shrink based on space */
        min-w-[280px]    /* Minimum width on small screens */
        max-w-[380px]    /* Maximum width for sm devices */
        md:w-[300px]     /* Fixed width on tablets */
        lg:w-[300px]     /* Fixed width on desktop */
        h-[250px]
        sm:h-[280px]
        md:h-[295px]
        lg:h-[295px]
        bg-[#121212]
        rounded-[8px]
        hover:bg-[#0F73D7]
        hover:text-white
        transition
        duration-300
      "
            >
              <span className="absolute bottom-5 left-5 text-white text-[16px] md:text-[20px] font-light opacity-70">
                {box.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="relative flex flex-col items-center justify-center w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center mt-[140px]">
        {/* Right Gradient */}
        <div className="absolute right-[-20px] top-1/4 -translate-y-1/2 w-[200px] sm:w-[250px] md:w-[302px] h-[200px] sm:h-[250px] md:h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />

        {/* Heading */}
        <h2 className="text-white text-[60px] sm:text-[60px] md:text-[90px] font-normal leading-[68px] sm:leading-[72px] md:leading-[98px] tracking-[-0.04em]">
          Our Innovative <span className="text-[#0F73D7]">Project</span>
        </h2>

        {/* Subheading */}
        <p className="w-full sm:w-[500px] md:w-[722px] text-white text-[18px] sm:text-[18px] md:text-[20px] font-light leading-[24px] sm:leading-[26px] md:leading-[28px] tracking-[-0.04em] mt-10 sm:mt-[30px] md:mt-[40px] opacity-70">
          We create clean, modern visuals that help brands stand out and connect
          with the right audience.
        </p>

        {/* Project Card */}
        <div className="w-full md:w-[1280px] bg-[#0B0B0B]/60 mt-[60px] md:mt-[90px] rounded-[8px] flex flex-col md:flex-row items-center md:items-stretch overflow-hidden">
          {/* Left Content */}
          <div className="w-full md:w-[628px] flex flex-col justify-center p-6 md:pl-[40px] md:py-0 text-left">
            <div className="text-[12px] sm:text-[14px] font-light leading-[16px] tracking-[-0.04px] text-[#C59749] mb-[12px] sm:mb-[20px]">
              [ Recent Project ]
            </div>

            <h1 className="text-[28px] sm:text-[36px] md:text-[48px] font-normal text-white mb-[16px] sm:mb-[20px]">
              Valley Express
            </h1>

            <p className="w-full sm:w-[450px] md:w-[528px] text-white text-[16px] sm:text-[18px] md:text-[20px] font-light leading-[26px] sm:leading-[28px] tracking-[-0.04em] opacity-70">
              We create clean, modern visuals that help brands stand out and
              connect with the right audience.
            </p>
          </div>

          {/* Right Image Box */}
          <div className="w-full md:w-[638px] h-[220px] sm:h-[350px] md:h-[525px] bg-[#D9D9D9] opacity-10 rounded-[8px] mt-4 md:mt-0"></div>
        </div>
      </section>

      {/* Let’s build section */}

      <div className="relative flex flex-col items-center justify-center w-full max-w-[1280px] mx-auto my-[80px] sm:my-[100px] md:my-[120px] px-4 text-center mt-[100px] sm:mt-[120px] md:mt-[140px]">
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
    </>
  );
};

export default Home;
