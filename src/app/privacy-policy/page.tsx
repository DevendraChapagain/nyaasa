import React from "react";
import Head from "next/head";

const sections = [
  {
    title: "Information We Collect",
    content:
      "We may collect personal information such as your name, email address, and usage data when you interact with our website.",
  },
  {
    title: "How We Use Your Information",
    content:
      "Your information is used to improve our services, respond to inquiries, and send relevant updates. We do not share your information with third parties without your consent.",
  },
  {
    title: "Data Protection",
    content:
      "We implement security measures to safeguard your data. However, no method of transmission over the Internet is 100% secure.",
  },
  {
    title: "Cookies",
    content:
      "We use cookies to enhance your browsing experience. You can disable cookies in your browser settings, but some features of our site may not function properly.",
  },
  {
    title: "Third-Party Services",
    content:
      "Our website may use third-party services for analytics, marketing, and hosting. These services may collect information in accordance with their own privacy policies.",
  },
  {
    title: "Contact Us",
    content:
      'If you have any questions about our Privacy Policy, please contact us at ',
    link: { href: "mailto:info@nyaasacreatives.com", text: "info@nyaasacreatives.com" },
  },
];

const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <Head>
        <title>Privacy Policy | Nyaasa Creatives</title>
        <meta name="description" content="Privacy Policy of Nyaasa Creatives" />
      </Head>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center w-full max-w-[1280px] mx-auto my-[120px] px-4 text-center">
        {/* Gradients */}
        <div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[664px] h-[664px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[200px] opacity-100 -z-10"></div>
        <div className="absolute right-0 top-1/3 -translate-y-1/2 w-[302px] h-[302px] rounded-full bg-gradient-to-r from-[#0F73D7] to-transparent blur-[180px] opacity-100 -z-10" />
        <h1 className="text-white font-normal text-[90px] leading-[96px] tracking-[-0.04em]">
          Privacy Policy
        </h1>
      </section>

      {/* Main Content */}
      <main className="w-full max-w-[1280px] mx-auto p-6 space-y-8">
        <p className="text-white text-[20px] font-light leading-[28px] tracking-[-0.04em] opacity-70">
          Your privacy is important to us. This Privacy Policy explains how we
          collect, use, and protect your information when you use our website.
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
                  className="text-blue-600 underline"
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

export default PrivacyPolicyPage;
