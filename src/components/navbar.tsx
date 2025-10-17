import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";

// Font variable
const inter = Inter({ subsets: ["latin"], display: "swap" });

const Navbar = () => {
  return (
    <nav
      className="fixed top-0 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between w-full max-w-[1280px] px-6 h-[90px] rounded-[8px]
                    bg-[#1E1E1E]/4 backdrop-blur-[36px] text-white"
    >
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <Image src="/Nyaasa.png" alt="Logo" width={80} height={42} />
      </div>

      {/* Center: Navigation Links */}
      <ul className="flex space-x-[40px]">
        <li>
          <Link
            href="/"
            className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em] font-light"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em] font-light"
          >
            About us
          </Link>
        </li>
        <li>
          <Link
            href="/work"
            className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em] font-light"
          >
            Work
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em] font-light"
          >
            Contact
          </Link>
        </li>
      </ul>

      {/* Right: Button */}
      <button className="w-[154px] h-[52px] bg-white text-[#1E1E1E] text-[18px] leading-[36px] tracking-[-0.04em] py-2 px-4 rounded-lg hover:bg-gray-200 transition">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;
