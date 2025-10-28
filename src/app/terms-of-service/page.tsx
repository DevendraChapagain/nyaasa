import React from "react";

const sections = [
  {
    title: "1. Introduction",
    content:
      "Welcome to Nyaasa Creatives. By accessing or using our website, you agree to comply with and be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website.",
  },
  {
    title: "2. Use of Our Services",
    content:
      "You agree to use our website and services only for lawful purposes. You are responsible for ensuring that your use complies with all applicable local, national, and international laws and regulations.",
  },
  {
    title: "3. Intellectual Property Rights",
    content:
      "All content, designs, trademarks, and materials on this website are the exclusive property of Nyaasa Creatives or its licensors. You may not copy, reproduce, or distribute any content without prior written permission.",
  },
  {
    title: "4. Limitation of Liability",
    content:
      "Nyaasa Creatives shall not be held liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use our website or services.",
  },
  {
    title: "5. Third-Party Links",
    content:
      "Our website may contain links to third-party websites. We are not responsible for the content, policies, or practices of these external sites.",
  },
  {
    title: "6. Changes to These Terms",
    content:
      "We may modify or update these Terms of Service at any time without prior notice. Any changes will be effective immediately upon posting on this page.",
  },
  {
    title: "7. Contact Us",
    content:
      "If you have any questions or concerns about these Terms of Service, please contact us at ",
    link: { href: "mailto:info@nyasaacreatives.com", text: "info@nyasaacreatives.com" },
  },
];

const TermsOfServicePage: React.FC = () => {
  return (
    <main className="w-full max-w-[1280px] mx-auto p-6 space-y-8">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center w-full my-[120px] text-center">
        {/* Background gradients */}
        <div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-100 -z-10"></div>
        <div className="absolute right-0 top-1/3 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />
        <h1 className="text-white font-normal text-[90px] leading-[96px] tracking-[-0.04em]">
          Terms of Service
        </h1>
      </section>

      {/* Intro paragraph */}
      <p className="text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] opacity-70">
        Please read these Terms of Service carefully before using our website or any of the services provided by Nyaasa Creatives.
      </p>

      {/* Dynamic content */}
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
                className="text-blue-500 underline ml-1 hover:text-blue-400"
              >
                {section.link.text}
              </a>
            )}
          </p>
        </div>
      ))}
    </main>
  );
};

export default TermsOfServicePage;
