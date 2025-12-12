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
    image: "/logos/bg.jpg",
  },
  {
    title: "Sa Re Ga Ma Pa Li’l Champs Nepal",
    category: "Branding & Designing",
    type: ["Digital Production", "Social Media Strategy"],
    desc: "We were responsible for the complete digital footprint of the reality show.",
    image: "/logos/bg.jpg",
  },
  {
    title: "Miss Universe Nepal",
    category: "Marketing",
    type: ["Digital Production", "Social Media Strategy"],
    desc: "Our agency managed the official social media handles and developed a tailored, results-driven strategy for the show.",
    image: "/logos/bg.jpg",
  },
  {
    title: "Miss Vibhaa 2025",
    category: "Graphics",
    type: ["Motion Graphics", "Stage Display Animation"],
    desc: "We handled the stage's visual and on-screen elements. This specialty project involved designing and implementing all display animations.",
    image: "/logos/bg.jpg",
  },
  {
    title: "Flex Fitness",
    category: "Production",
    type: ["Social Media Management"],
    desc: "We provided full-service social media management, including developing a targeted social media strategy and designing high-quality.",
    image: "/logos/bg.jpg",
  },
  {
    title: "SKP Care",
    category: "Production",
    type: ["Social Media Management"],
    desc: "Our mandate covered the entire social media lifecycle for SKP Care. We formulated the social media strategy, conceptualized and designed all visual graphics and posts.",
    image: "/logos/bg.jpg",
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
      <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px]">
        <Image
          src="/logos/page-header-bg.jpg"
          alt="Our Projects Banner"
          fill
          className="object-cover brightness-75"
        />

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <div className="w-full max-w-[1280px] shadow-lg rounded-[12px] px-8 py-6">
            <h2 className="text-white text-[40px] sm:text-[50px] md:text-[70px] font-medium leading-tight tracking-[-0.04em]">
              Our Innovative <span className="text-[#0F73D7]">Projects</span>
            </h2>

            <div className="mt-6 mb-4 text-gray-300 text-sm sm:text-base flex items-center gap-2 justify-center">
              <a href="#" className="hover:text-white">
                Home
              </a>
              <span>/</span>
              <a href="/projects" className="text-white hover:text-blue-300">
                Projects
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* TEXT SLIDER */}
      <section className="bg-blue-600 w-full max-h-[4.5rem] py-4 overflow-hidden mb-[80px]">
        <div className="relative overflow-hidden">
          <div className="scroll-wrapper flex whitespace-nowrap gap-6">
            {/* Duplicate list 2–3 times for perfectly smooth looping */}
            {[...Services, ...Services, ...Services].map((service, i) => (
              <div
                key={i}
                className="text-black text-[18px] sm:text-[22px] md:text-[26px] px-6 flex items-center"
              >
                {service}
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          .scroll-wrapper {
            animation: scroll 15s linear infinite;
          }

          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-33.33%);
            }
          }
        `}</style>
      </section>

      {/* STAGGERED PORTFOLIO GRID */}
      <div className="columns-1 md:columns-2 gap-[72px] max-w-[1440px] w-full px-4 mx-auto mb-[120px]">
        {filteredProjects.map((project, index) => (
          <div key={index} className="break-inside-avoid mb-[72px]">
            {/* Image */}
            <div
              className={`w-full overflow-hidden rounded-[0.6rem] hover:rounded-[1rem]  ${
                index % 2 === 0
                  ? "h-[440px] md:h-[511px]"
                  : "h-[260px] md:h-[328px]"
              }`}
            >
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={300}
                className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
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

              <h3 className="text-[1.5rem] sm:text-[26px] font-medium text-[#0F73D7] leading-[1.25rem]">
                {project.title}
              </h3>
              <p className="text-white/70 text-[20px] leading-[1.25rem] sm:leading-[1.5rem]">
                {project.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

{/* Let’s build section */}

     <Build/>

    </section>
  );
}
