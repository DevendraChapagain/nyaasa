import React from "react";
import Image from "next/image";

const servicescard = [
  {
    service: "Development",
    subservice: [
      "User Interface",
      "Web & App Development",
      "Product Prototyping",
      "User Testing",
    ],
    desc: "Modern, scalable web development focused on performance, security, and user experience.",
    icon: "/logos/Icon.png",
  },
  {
    service: "Branding & Design",
    subservice: ["Brand Guideline", "Logo & identity design", "Graphic Design"],
    desc: "We create strong, consistent brand identities that reflect your values and connect with your audience.",
    icon: "/logos/Icon.png",
  },
  {
    service: "Marketing & Strategy",
    subservice: ["Digital marketing campaigns", "Content & email marketing"],
    desc: "Smart digital marketing strategies that convert traffic into customers.",
    icon: "/logos/Icon.png",
  },
  {
    service: "Social Media Management",
    subservice: ["Strategy & content planning", "Influencer collaborations"],
    desc: "Strategic content and engagement to grow your brand across social platforms.",
    icon: "/logos/Icon.png",
  },
  {
    service: "Paid Advertising",
    subservice: ["Google Search Ads", "Social Display & Remarketing Ads"],
    desc: "Targeted ad campaigns on Google, Facebook, and Instagram to drive leads and sales faster.",
    icon: "/logos/Icon.png",
  },
  {
    service: "SEO",
    subservice: [
      "On Page SEO",
      "Technical SEO",
      "Keyword Research & Optimization",
    ],
    desc: "Targeted ad campaigns on Google, Facebook, and Instagram to drive leads and sales faster.",
    icon: "/logos/Icon.png",
  },
];

const Serviceslist = () => {
  return (
    <div className="flex flex-col items-center mt-[140px] px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24">
      {/* Heading */}
      <div className="primary-heading">
        {" "}
        Service <span className="focused-heading">we offer</span>
      </div>

      <div className="p text-center">
        From conceptualizing the concept as a team to yielding high standard
        outcomes, we take pride in offering an array of solutions that stimulate
        business development and achieve targets.
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-6 mt-[72px] w-full max-w-[1440px]">
        {servicescard.map((card, index) => (
          <div
            key={index}
            className="bg-[#0B0B0B]/60 flex flex-col items-start p-6 rounded-lg w-full overflow-clip"
          >
            <div className="relative w-[48px] h-[48px]">
              <Image
                src={card.icon}
                alt={`${card.service} Icon`}
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="text-[24px] sm:text-[26px] md:text-[24px] md:tracking-[-4%] md:leading-[30px] mt-[24px] font-normal text-white">
              {card.service}
            </div>
            <div className="text-[16px] sm:text-[17px] md:text-[16px] md:leading-6 font-normal text-white opacity-70 leading-[24px] tracking-[-0.04em] mt-5">
              {card.desc}
            </div>
            {/* Optional: List subservices */}
            <div className="flex w-full overflow-hidden mt-[52px]">
              <div className="flex animate-scroll whitespace-nowrap gap-4">
                {card.subservice.concat(card.subservice).map((sub, i) => (
                  <span
                    key={i}
                    className="flex-shrink-0 bg-white/8 px-[20px] py-[8px] rounded-full text-[12px] leading-[16px] sm:text-[14px] md:text-[12px] whitespace-nowrap text-white"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Serviceslist;
