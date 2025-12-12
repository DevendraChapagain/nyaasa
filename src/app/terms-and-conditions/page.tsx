import React from "react";
import Head from "next/head";

const sections = [
  {
    title: "1) Acceptance of Terms",
    content:
      "By accessing and using this website, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using our services.",
  },
  {
    title: "2) Use of Website",
    content:
      "You agree to use our website only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the website.",
  },
  {
    title: "3) Intellectual Property Rights",
    content:
      "All content, design, graphics, and other materials on this site are the property of Nyaasa Creatives unless otherwise stated. Unauthorized use is strictly prohibited.",
  },
  {
    title: "4) User-Generated Content",
    content:
      "Any content you submit or upload to our website remains your responsibility. You must ensure it does not violate any laws or rights of third parties.",
  },
  {
    title: "5) Limitation of Liability",
    content:
      "Nyaasa Creatives is not liable for any direct, indirect, or consequential loss or damage arising from your use of this website or reliance on any information provided herein.",
  },
  {
    title: "6) External Links",
    content:
      "Our website may include links to external websites. We are not responsible for the content or practices of any linked websites and encourage you to review their terms.",
  },
  {
    title: "7) Changes to Terms",
    content:
      "We reserve the right to modify these Terms and Conditions at any time. Continued use of our website after such changes constitutes acceptance of the revised terms.",
  },
  {
    title: "8) Contact Us",
    content:
      'If you have any questions about these Terms and Conditions, please contact us at ',
    link: {
      href: "mailto:nyaasacreatives@gmail.com",
      text: "nyaasacreatives@gmail.com",
    },
  },
];

const TermsAndConditionsPage: React.FC = () => {
  return (
    <>
      <Head>
        <title>Terms & Conditions | Nyaasa Creatives</title>
        <meta
          name="Description"
          content="Terms and Conditions of Nyaasa Creatives"
        />
      </Head>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center w-full max-w-[1440px] mx-auto my-[120px] px-4 text-center">
        {/* Gradients */}
        <div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-100 -z-10"></div>
        <div className="absolute right-0 top-1/3 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />
        <h1 className="text-white font-normal text-[90px] leading-[96px] tracking-[-0.04em]">
          Terms & Conditions
        </h1>
      </section>

      {/* Main Content */}
      <main className="w-full max-w-[1440px] mx-auto p-6 space-y-8">
        <p className="text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] opacity-70">
          Please read these Terms and Conditions carefully before using the
          Nyaasa Creatives website. By accessing or using our site, you agree to
          be bound by these terms.
        </p>

        {sections.map((section, index) => (
          <div key={index}>
            <h2 className="text-2xl font-normal mb-2 mt-6 text-white">
              {section.title}
            </h2>
            <p className="text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] opacity-70">
              {section.content}
              {section.link && (
                <a
                  href={section.link.href}
                  className="text-blue-600 underline ml-1"
                >
                  {section.link.text}
                </a>
              )}
            </p>
          </div>
        ))}
      </main>
    </>
  );
};

export default TermsAndConditionsPage;
