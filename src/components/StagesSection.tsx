"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const stages = [
  {
    title: "Pre-seed Bootstrapped",
    desc: `Solutions designed for startups and emerging businesses looking to validate ideas quickly and cost-effectively.`,
    extra:
      "More than 40% of our clients on this stage get initial investment for MVPs",
    image: "/logos/bg.jpg",
  },
  {
    title: "Ideation & Strategy",
    desc: "Transforming ideas into actionable plans with detailed market research, competitive analysis, and growth strategies.",
    extra: "",
    image: "/logos/bg.jpg",
  },
  {
    title: "Execution & Design",
    desc: "Crafting visually compelling, user-friendly products and services that engage your audience and drive results.",
    extra:
      "Our designs follow UX/UI best practices to ensure intuitive experiences.",
    image: "/logos/bg.jpg",
  },
  {
    title: "Growth & Optimization",
    desc: "Continuous improvement backed by data analytics, testing, and performance optimization.",
    extra:
      "Helps businesses scale efficiently while improving conversion and retention rates.",
    image: "/logos/bg.jpg",
  },
];

export default function StagesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full max-w-[1440px] mx-auto my-[120px] px-4 text-center">
      {/* Left Gradient */}
      <div className="absolute left-[-280px] top-1/2 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-100 -z-10"></div>

      {/* Right Gradient */}
      <div className="absolute right-[-20px] top-1/8 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10"></div>

      {/* Heading */}
      <h2 className="text-white text-[60px] sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[72px] sm:leading-[56px] md:leading-[72px] lg:leading-[98px] tracking-[-0.04em]">
        Stages of <span className="text-[#0F73D7]">Our Work</span>
      </h2>

      <p className="w-full max-w-[722px] text-white text-[16px] sm:text-[18px] md:text-[20px] font-light leading-[24px] sm:leading-[28px] md:leading-[28px] opacity-70 mt-7 sm:mt-8 md:mt-10 text-left lg:text-center mx-auto">
  We believe in clarity, collaboration, and creativity. Every project
  follows a structured process to ensure seamless execution.
</p>



      {/* Stage Content */}

      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="
         flex flex-col lg:flex-row
    gap-8 lg:gap-[60px]
    w-full max-h-[522px]

    mt-[60px]
    sm:mt-[60px]
    md:mt-[60px]
    lg:mt-[110px]
    px-4
    sm:px-4
    md:px-4
    lg:px-0

    items-start
  "
      >
        {/* Left Text */}
        <div className="w-full lg:max-w-[730px] text-left">
          <h2
            className="
      text-[28px] sm:text-[36px] md:text-[44px] lg:text-[48px]
      leading-[36px] sm:leading-[44px] md:leading-[52px] lg:leading-[60px]
      tracking-[-0.04em]
      text-white
      mb-[20px] sm:mb-[30px] md:mb-[40px]
    "
          >
            {stages[activeIndex].title}
          </h2>

          <p
            className="
      text-[16px] sm:text-[18px]
      font-light
      leading-[24px] sm:leading-[28px]
      opacity-70
    "
          >
            {stages[activeIndex].desc}
          </p>

          {stages[activeIndex].extra && (
            <p
              className="
        text-[16px] sm:text-[18px]
        font-medium
        mt-[20px]
        opacity-100
      "
            >
              {stages[activeIndex].extra}
            </p>
          )}
        </div>

        {/* Right Image */}
        <div className="w-full lg:max-w-[764px] mt-6 lg:mt-0 rounded-[8px] overflow-hidden">
          <Image
            src={stages[activeIndex].image}
            alt={stages[activeIndex].title}
            width={764}
            height={464}
            className="
        w-full
        h-[260px] sm:h-[300px] md:h-[360px] lg:h-[464px]
        object-cover
        rounded-[8px]
      "
          />
        </div>
      </motion.div>

      {/* Stepper Section */}
      <div className="w-full flex justify-center lg:justify-start mt-10 lg:mt-[-40px]">
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap sm:flex-nowrap md:justify-center">
          {stages.map((_, i) => (
            <div key={i} className="flex items-center">
              {/* Step Circle */}
              <button
                onClick={() => setActiveIndex(i)}
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  transition-all duration-300 
                  ${
                    activeIndex === i
                      ? "bg-[#0F73D7] text-white shadow-[0_0_12px_rgba(15,115,215,0.55)]"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }
                `}
              >
                {String(i + 1).padStart(2, "0")}
              </button>

              {/* Line */}
              {i !== stages.length - 1 && (
                <div className="w-8 sm:w-14 h-[2px] bg-gray-600 opacity-60"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
