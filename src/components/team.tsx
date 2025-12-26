import React from "react";

const teammembers = [
  { name: "Aroon Parapati", position: "Co-Founder", image: "#" },
  { name: "Devendra Chapagain", position: "Full Stack Developer", image: "#" },
  { name: "Intaj", position: "Co-Founder", image: "#" },
  { name: "Aroon Parapati", position: "Co-Founder", image: "#" },
  { name: "Aroon Parapati", position: "Co-Founder", image: "#" },
  { name: "Aroon Parapati", position: "Co-Founder", image: "#" },
  { name: "Aroon Parapati", position: "Co-Founder", image: "#" },
  { name: "Aroon Parapati", position: "Co-Founder", image: "#" },
];

const Team = () => {
  return (
    <div>
      <section className="w-full flex flex-col mt-[140px]">
        {/* Heading */}
        <div className="primary-heading flex justify-center text-[36px] sm:text-[44px] md:text-[52px] font-bold">
          Our Agency <span className="focused-heading text-blue-600"> Team</span>
        </div>

        {/* Paragraph */}
        <div className="p mx-auto text-center">
          We create clean, modern visuals that help brands stand out and connect
          with the right audience.
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-[16px] mt-[72px] w-full max-w-[1440px] mx-auto justify-center">
          {teammembers.map((member, index) => (
            <div
              key={index}
              className="bg-[#0F73D7] w-full h-[369px] rounded-lg shadow-md"
            >
              <div className="flex flex-col gap-[5px] px-7 justify-end items-start pb-7 h-full">
                <div className="text-[24px] font-normal">{member.name}</div>
                <div className="text-[18px] font-normal leading-[24px]">
                  {member.position}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Team;
