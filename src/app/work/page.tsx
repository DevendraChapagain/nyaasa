"use client";
import Image from "next/image";
import Build from "@/components/build";
import { useState } from "react";

const Services = [
  "Branding & Designing",
  "Marketing",
  "Development",
  "Digital Marketing",
  "Production",
];

const stages = [
  {
    title: "Valley Xpress",
    category: "Branding & Designing",
    type: ["Social Media Management", "Social Media Strategy"],
    desc: "We managed the client's entire social media presence, encompassing strategic planning, creative design, and content execution.",
    image: "/projects/Project1.png",
  },
  {
    title: "Sa Re Ga Ma Pa Li’l Champs Nepal",
    category: "Branding & Designing",
    type: ["Digital Production", "Social Media Strategy"],
    desc: "We were responsible for the complete digital footprint of the reality show.",
    image: "/projects/Project2.png",
  },
  {
    title: "Miss Universe Nepal",
    category: "Marketing",
    type: ["Digital Production", "Social Media Strategy"],
    desc: "Our agency managed the official social media handles and developed a tailored, results-driven strategy for the show.",
    image: "/projects/Project3.png",
  },
  {
    title: "Miss Vibhaa 2025",
    category: "Graphics",
    type: ["Motion Graphics", "Stage Display Animation"],
    desc: "We handled the stage's visual and on-screen elements. This specialty project involved designing and implementing all display animations.",
    image: "/projects/Project4.png",
  },
  {
    title: "Flex Fitness",
    category: "Production",
    type: ["Social Media Management"],
    desc: "We provided full-service social media management, including developing a targeted social media strategy and designing high-quality.",
    image: "/projects/Project3.png",
  },
  {
    title: "SKP Care",
    category: "Production",
    type: ["Social Media Management"],
    desc: "Our mandate covered the entire social media lifecycle for SKP Care. We formulated the social media strategy, conceptualized and designed all visual graphics and posts.",
    image: "/projects/Project3.png",
  },
];

export default function Page() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter logic
  const filteredProjects =
    activeCategory === "All"
      ? stages
      : stages.filter((project) => project.category === activeCategory);

  return (
    <section className="relative w-full flex flex-col items-center text-center mb-[120px]">
      {/* PAGE BANNER */}
      <section className=" relative w-full h-[60vh] sm:h-[60vh] md:h-[737px] overflow-hidden mb-[120px] flex flex-col">
        {/* Background Image */}
        <Image
          src="/logos/corridor 1.png"
          alt="About Background"
          fill
          className="object-cover"
          priority
        />

        {/* Content */}
        <div className="absolute bottom-20 left-20 md:left-[80px] z-10">
          <h1 className="text-left text-white text-5xl md:text-[90px] font-medium md:leading-[98px]">
            OUR WORKS
          </h1>
          <p className="w-full md:w-[722px] text-white md:text-[20px] font-light text-left leading-[24px] md:leading-[28px] mt-6 opacity-70">
            Every project is a reflection of our commitment to design, strategy,
            and innovation. Explore our work, the creative process, and the
            strategy behind it.
          </p>
        </div>
      </section>

      {/* STAGGERED PORTFOLIO GRID */}
      <div className="columns-1 md:columns-2 gap-[40px] max-w-[1440px] w-full px-4 mx-auto mb-[120px] mx-[80px]">
        {filteredProjects.map((project, index) => (
          <div key={index} className="break-inside-avoid mb-[72px]">
            {/* Image */}
            <div
              className={`w-full overflow-hidden rounded-[4px] hover:rounded-[1rem]  ${
                index % 2 === 0
                  ? "h-[440px] md:h-[511px]"
                  : "h-[260px] md:h-[328px]"
              }`}
            >
              <Image
                src={project.image}
                alt={project.title}
                width={620}
                height={300}
                className="
    w-full h-full object-cover
    grayscale
    transition-all duration-360
    hover:grayscale-0
    hover:scale-102
  "
              />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6 text-left mt-8">
              <div className="flex flex-wrap gap-2">
                {project.type.map((item, idx) => (
                  <span
                    key={idx}
                    className="w-fit px-6 py-2 text-sm rounded-full text-white/70 border border-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <h3 className="text-[24px] sm:text-[26px] font-medium text-[#0F73D7] leading-[1.25rem]">
                {project.title}
              </h3>
              <p className="text-white/70 text-[20px] leading-[28px] sm:leading-[1.5rem]">
                {project.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Let’s build section */}

      <Build />
    </section>
  );
}
