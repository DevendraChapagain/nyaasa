import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <>
      <div className="w-full  h-full h-[462px] mt-[120px] items-center justify-center">
        <div className="w-full h-[462px] flex items-center justify-center md:flex-row flex-col">
          <div className="w-full max-w-[1086px] h-[462px] border-t border-b border-amber-50/20 flex flex-col items-center justify-center mx-auto">
            <img
              src="/logos/Nyaasa logo footer.png"
              alt="Footer Background"
              className="w-[311px] h-[166px] object-cover opacity-100"
            />
            <div className="mt-[60px] font-[18px] font-light leading-[28px] tracking-[-0.004em] text-center">
              ©2025 Nyaasa Creatives. All right reserved
            </div>
          </div>

          <section className="flex flex-col text-white text-[20px] font-light leading-[32px] tracking-[-0.04em]">
            <div className="relative w-full sm:w-[200px] md:w-[360px] h-[116px] border border-white/12 flex items-center justify-center">
              Home
            </div>

            <div className="h-[116px] w-[360px] border border-white/12 m-auto flex items-center justify-center">
              {" "}
              About
            </div>
            <div className="h-[116px] w-[360px] border border-white/12 m-auto flex items-center justify-center">
              {" "}
              Work
            </div>
            <div className="h-[116px] w-[360px] border border-white/12 m-auto flex items-center justify-center">
              {" "}
              Contact
            </div>
          </section>
        </div>

        <div className="w-full h-[192px] flex">
          <div className="h-[192px] w-[360px] border-1 border-white/12 flex items-center justify-center relative">
            {""}
            <div className="absolute left-[36px] top-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em] opacity-70">
              Contact
            </div>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info@nyasaacreatives.com"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-[36px] bottom-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em] hover:text-[#0F73D7] transition-colors duration-200"
            >
              nyaasacreatives@gmail.com
            </a>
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
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em] hover:text-[#0F73D7] transition-colors duration-200"
              >
                Facebook
              </a>

              <a
                href="https://www.instagram.com/nyaasacreatives/"
                target="_blank"
                rel="noopener noreferrer"
                className="left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em] hover:text-[#0F73D7] transition-colors duration-200"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/nyaasa-creatives"
                target="_blank"
                rel="noopener noreferrer"
                className="left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em] hover:text-[#0F73D7] transition-colors duration-200"
              >
                Linkedin
              </a>
            </div>
          </div>

          <div className="h-[192px] w-[360px] border-1 border-white/12 flex items-center justify-center relative">
            {" "}
            <div className="absolute left-[36px] top-[16px] font-light text-[20px] leading-[28px] tracking-[-0.04em] opacity-70">
              Legal Terms
            </div>
            <div className="absolute flex flex-col left-[36px] bottom-[16px] gap-[14px]">
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                <Link
                  href="/privacy-policy"
                  className="text-white hover:text-blue-500 transition-colors duration-300"
                >
                  Privacy Policy
                </Link>
              </div>
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                <Link
                  href="/terms-and-conditions"
                  className="text-white hover:text-blue-500 transition-colors duration-300"
                >
                  Terms & Conditions
                </Link>
              </div>
              <div className=" left-[36px] font-light text-[16px] leading-[28px] tracking-[-0.04em]">
                <Link
                  href="/terms-of-service"
                  className="text-white hover:text-blue-500 transition-colors duration-300"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
