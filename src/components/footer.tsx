import React from "react";

const Footer = () => {
  return (
    <>
      <div className="w-full h-[462px] mt-[120px] items-center justify-center">
        <div className="w-full h-[462px] flex items-center justify-center">
          <section className="w-[1086px] h-[462px] border-t border-b border-amber-50/20 flex items-center justify-center flex-col">
            <img
              src="/logos/Nyaasa logo footer.png"
              alt="Footer Background"
              className="w-[311px] h-[166px] object-cover opacity-100"
            />
            <div className="font-[18px] font-light leading-[28px] tracking-[-0.004em] mt-[60px]">
              ©2025 Nyaasa Creatives. All right reserved{" "}
            </div>
          </section>
          <section className="flex flex-col text-white text-[20px] font-light leading-[32px] tracking-[-0.04em]">
            <div className="h-[116px] w-[360px] border-1 border-white/12 m-auto flex items-center justify-center">
              {" "}
              Home
            </div>
            <div className="h-[116px] w-[360px] border-1 border-white/12 m-auto flex items-center justify-center">
              {" "}
              About
            </div>
            <div className="h-[116px] w-[360px] border-1 border-white/12 m-auto flex items-center justify-center">
              {" "}
              Work
            </div>
            <div className="h-[116px] w-[360px] border-1 border-white/12 m-auto flex items-center justify-center">
              {" "}
              Contact
            </div>
          </section>
        </div>
        <div className="w-full h-[192px] flex">
          <div className="h-[192px] w-[360px] border-1 border-white/12 flex items-center justify-center relative">
            {" "}
            <div className="absolute left-[36px] top-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em] opacity-70">
              Contact
            </div>
            <div className="absolute left-[36px] bottom-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em]">
              info@nyasaacreatives.com
            </div>
          </div>

          <div className="h-[192px] w-[360px] border-1 border-white/12 flex items-center justify-center relative">
            {" "}
            <div className="absolute left-[36px] top-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em] opacity-70">
              Subscribe
            </div>
            <div className="absolute left-[36px] bottom-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em] opacity-70">
              Enter your email
            </div>
          </div>

          <div className="h-[192px] w-[360px] border-1 border-white/12 flex items-center justify-center relative">
            {" "}
            <div className="absolute left-[36px] top-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em] opacity-70">
              Connect
            </div>
            <div className="absolute flex flex-col left-[36px] bottom-[16px] gap-[14px]">
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                Facebook
              </div>
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                Instagram
              </div>
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                Linkedin
              </div>
            </div>
          </div>

          <div className="h-[192px] w-[360px] border-1 border-white/12 flex items-center justify-center relative">
            {" "}
            <div className="absolute left-[36px] top-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em] opacity-70">
              Work
            </div>
            <div className="absolute flex flex-col left-[36px] bottom-[16px] gap-[14px]">
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                Privacy Policy
              </div>
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                Terms of Service
              </div>
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                Terms of Service
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
