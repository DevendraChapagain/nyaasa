import React from "react";
import Image from "next/image";
import Logo from "@/components/logo";
import Service from "@/components/services";
import Team from "@/components/team";
import Build from "@/components/build";

const About = () => {
  return (
    <div>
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
          <h1 className="text-white text-5xl md:text-[90px] font-medium md:leading-[98px]">
            ABOUT US
          </h1>
          <p className="w-full md:w-[722px] text-white md:text-[20px] font-light leading-[24px] md:leading-[28px] mt-6 opacity-70">
            We are next-generation creative powerhouse built for brands that
            want to stand out and grow with purpose.
          </p>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 flex flex-col">
        <h1 className="text-white font-normal text-[36px] sm:text-[48px] md:text-[60px] md:leading-[72px] tracking-[-0.04em] text-left">
          We are{" "}
          <span className="text-[#0F73D7] inline-block">next generation</span>
          <br />
          creative powerhouse for you
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[68px] mt-[60px]">
          {/* Part 1 */}
          <div className="w-full h-[520px] rounded-[8px] overflow-hidden relative">
            <Image
              src="/logos/bg.jpg"
              alt="Preview"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Part 2 */}
          <div className="w-full h-fit flex items-center justify-center">
            <div className="flex flex-col w-full p-4 md:p-6">
              <p className="w-full text-white text-[16px] md:text-[20px] font-light leading-[24px] md:leading-[28px] opacity-70 mb-6">
                We transform complex digital challenges into elegant, functional
                solutions by prioritizing clarity and purpose. Exceptional
                digital experiences start with understanding your unique
                business objectives and audience needs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-12 mt-[48px]">
                <div className="w-full h-fit rounded-md flex items-center justify-start text-white">
                  <div className="flex flex-col">
                    <div className="text-white font-normal text-[48px] leading-[72px]">
                      02+
                    </div>
                    <p className="w-full text-white text-[16px] md:text-[20px] font-light leading-[24px] md:leading-[28px] opacity-70 mb-6">
                      years of combined
                      <br />
                      experience
                    </p>
                  </div>
                </div>

                <div className="w-full h-fit rounded-md flex items-center justify-start text-white">
                  <div className="flex flex-col">
                    <div className="text-white font-normal text-[48px] leading-[72px]">
                      02+
                    </div>
                    <p className="w-full text-white text-[16px] md:text-[20px] font-light leading-[24px] md:leading-[28px] opacity-70 mb-6">
                      years of combined
                      <br />
                      experience
                    </p>
                  </div>
                </div>

                <div className="w-full h-fit rounded-md flex items-center justify-start text-white">
                  <div className="flex flex-col">
                    <div className="text-white font-normal text-[48px] leading-[72px]">
                      02+
                    </div>
                    <p className="w-full text-white text-[16px] md:text-[20px] font-light leading-[24px] md:leading-[28px] opacity-70 mb-6">
                      years of combined
                      <br />
                      experience
                    </p>
                  </div>
                </div>

                <div className="w-full h-fit rounded-md flex items-center justify-start text-white">
                  <div className="flex flex-col">
                    <div className="text-white font-normal text-[48px] leading-[72px]">
                      02+
                    </div>
                    <p className="w-full text-white text-[16px] md:text-[20px] font-light leading-[24px] md:leading-[28px] opacity-70 mb-6">
                      years of combined
                      <br />
                      experience
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Logo />
      <Service />
      <Team/>
      <Build/>   
    </div>
  );
};

export default About;
