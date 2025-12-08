"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const stages = [
  {
    title: "Pre-seed Bootstrapped",
    desc: `This is POC stage. You have a hypothetical product idea, you want
           it done & tested properly to know whether it’s worth the time and
           resources.`,
    extra:
      "More than 40% of our clients on this stage get initial investment for MVPs",
  },
  {
    title: "Ideation & Strategy",
    desc: "Transforming ideas into actionable plans through research, wireframes, and clear product roadmaps.",
    extra: "",
  },
  {
    title: "Execution & Design",
    desc: "Creating visually stunning and user-centered digital experiences with seamless UI/UX and optimized architecture.",
    extra: "",
  },
  {
    title: "Growth & Optimization",
    desc: "Continuous improvements powered by data, user feedback, and performance optimization to scale your product.",
    extra: "",
  },
];

export default function StagesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center">
      {/* Left Gradient Gradient */}
      <div className="absolute left-[-150px] top-1/3 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-100 -z-10"></div>

      {/* Right Gradient */}
      <div className="absolute right-[-20px] top-1/4 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />

      {/* Section Heading */}
      <h2 className="text-white text-[60px] sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[72px] sm:leading-[56px] md:leading-[72px] lg:leading-[98px] tracking-[-0.04em]">
        Stages of <span className="text-[#0F73D7]">Our Work</span>
      </h2>

      <p className="w-full max-w-[722px] text-white text-[18px] md:text-[20px] font-light leading-[28px] opacity-70 mt-[28px] sm:mt-[30px] md:mt-[40px] justify-center mx-auto">
        We believe in clarity, collaboration, and creativity. Every project
        follows a structured process to ensure seamless execution.
      </p>

      {/* Stage Content */}
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-12 flex flex-col lg:flex-row gap-8 lg:gap-[60px]h-[80px] px-4 sm:px-6 md:px-10 items-start"
      >
        <div className="w-full lg:max-w-[522px] text-left">
          <h2 className="text-[32px] sm:text-[40px] md:text-[48px] leading-[40px] sm:leading-[48px] md:leading-[60px] tracking-[-0.04em] text-white mb-6">
            {stages[activeIndex].title}
          </h2>
          <p className="text-[16px] sm:text-[18px] md:text-[18px] font-light leading-[24px] sm:leading-[28px] opacity-70">
            {stages[activeIndex].desc}
          </p>
          {stages[activeIndex].extra && (
            <p className="text-[16px] sm:text-[18px] md:text-[18px] font-semibold opacity-100 mt-4">
              {stages[activeIndex].extra}
            </p>
          )}
        </div>

        <div
  className="
    w-full 
    h-[280px]          /* Mobile height */

    sm:h-[300px]       /* Small tablets */
    md:h-[360px]       /* iPad Portrait */
    lg:h-[464px]       /* Desktop */

    max-w-full         /* Prevent overflow */
    lg:max-w-[764px]   /* Desktop width limit */

    bg-[#121212]
    rounded-[8px]
    mt-6
    lg:mt-0
  "
></div>

      </motion.div>

      {/* Horizontal Stepper */}
      <div className="flex items-center gap-3 sm:gap-4 flex-wrap sm:flex-nowrap mt-4 sm:mt-[0]">
  {stages.map((stage, i) => (
    <div key={i} className="flex items-center">
      
      {/* Step Circle */}
      <div
        onClick={() => setActiveIndex(i)}
        className={`
          w-10 h-10 rounded-full flex items-center justify-center cursor-pointer
          ${
            activeIndex === i
              ? "bg-[#0F73D7] text-white"
              : "bg-gray-700 text-gray-300"
          }
        `}
      >
        {String(i + 1).padStart(2, "0")}
      </div>

      {/* Line */}
      {i !== stages.length - 1 && (
        <div className="w-10 sm:w-16 h-[2px] bg-gray-600"></div>
      )}
    </div>
  ))}
</div>

    </section>
  );
}
