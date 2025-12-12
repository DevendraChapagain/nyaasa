import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <>
      {/* Outer Container */}
      <div className="w-full mt-[120px] flex flex-col items-center justify-center text-white">
        <div className="w-full mx-0 max-w-[95%] sm:max-w-[630px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1440px] 2xl:max-w-[1440px]">
          {/* Top Section: Logo + Menu */}
          <div className="w-full flex flex-col md:flex-row items-center justify-center">
            {/* Logo + Copyright */}
            <div
              className="
  w-full 
  max-w-[1086px] 
  border-t border-b border-white/20 
  flex flex-col items-center justify-center 
  py-[114px] 
  mx-auto
"
            >
              <img
                src="/logos/Nyaasa logo footer.png"
                alt="Footer Logo"
                className="w-[311px] h-[166px] object-contain"
              />
              <p className="mt-[40px] text-[18px] font-light leading-[28px] tracking-[-0.004em] text-center opacity-80">
                ©2025 Nyaasa Creatives. All rights reserved.
              </p>
            </div>

            {/* Menu Section */}
            <section className="flex flex-col text-[20px] font-light leading-[32px] tracking-[-0.04em] md:mt-0">
              {["Home", "About", "Work", "Contact"].map((item, i) => (
                <div
                  key={i}
                  className="w-[360px] md:w-[360px] h-[116px] border border-white/12 flex items-center justify-center hover:text-[#0F73D7] transition"
                >
                  {item}
                </div>
              ))}
            </section>
          </div>

          {/* Bottom Section: 4 Columns */}
          <div className="w-full flex flex-wrap md:flex-nowrap justify-center">
            {/* Contact */}
            <div className="h-[192px] w-[360px] border border-white/12 flex items-center justify-center relative">
              <span className="absolute left-[36px] top-[16px] text-[20px] font-light opacity-70">
                Contact
              </span>
              <a
                href="mailto:nyaasacreatives@gmail.com"
                className="absolute left-[36px] bottom-[16px] text-[20px] font-light hover:text-[#0F73D7] transition"
              >
                nyaasacreatives@gmail.com
              </a>
            </div>

            {/* Subscribe */}
            <div className="h-[192px] w-[360px] border border-white/12 flex items-center justify-center relative">
              <span className="absolute left-[36px] top-[16px] text-[20px] font-light opacity-70">
                Subscribe
              </span>
              <span className="absolute left-[36px] bottom-[16px] text-[20px] font-light opacity-70">
                Enter your email
              </span>
            </div>

            {/* Connect */}
            <div className="h-[192px] w-[360px] border border-white/12 flex items-center justify-center relative">
              <span className="absolute left-[36px] top-[16px] text-[20px] font-light opacity-70">
                Connect
              </span>
              <div className="absolute left-[36px] bottom-[16px] flex flex-col gap-[14px]">
                {[
                  { name: "Facebook", href: "https://www.facebook.com" },
                  {
                    name: "Instagram",
                    href: "https://www.instagram.com/nyaasacreatives/",
                  },
                  {
                    name: "LinkedIn",
                    href: "https://www.linkedin.com/company/nyaasa-creatives",
                  },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[16px] font-light leading-[28px] hover:text-[#0F73D7] transition"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div className="h-[192px] w-[360px] border border-white/12 flex items-center justify-center relative">
              <span className="absolute left-[36px] top-[16px] text-[20px] font-light opacity-70">
                Legal Terms
              </span>

              <div className="absolute left-[36px] bottom-[16px] flex flex-col gap-[14px]">
                <Link
                  href="/privacy-policy"
                  className="text-[16px] font-light leading-[28px] hover:text-blue-500 transition"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-and-conditions"
                  className="text-[16px] font-light leading-[28px] hover:text-blue-500 transition"
                >
                  Terms & Conditions
                </Link>
                <Link
                  href="/terms-of-service"
                  className="text-[16px] font-light leading-[28px] hover:text-blue-500 transition"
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
