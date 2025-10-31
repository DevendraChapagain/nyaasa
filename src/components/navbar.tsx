// import React from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { Inter } from "next/font/google";
// import { Menu, X } from "lucide-react";

// // Font variable
// const inter = Inter({ subsets: ["latin"], display: "swap" });

// const Navbar = () => {
//   return (
//     <nav
//       className="fixed top-0 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between w-full max-w-[1280px] px-6 h-[90px] rounded-[8px]
//                     bg-[#1E1E1E]/4 backdrop-blur-[36px] text-white"
//     >
//       {/* Left: Logo */}
//       <div className="flex items-center space-x-2">
//         <Image src="/Nyaasa.png" alt="Logo" width={80} height={42} />
//       </div>

//       {/* Center: Navigation Links */}
//       <ul className="flex space-x-[40px]">
//         <li>
//           <Link
//             href="/"
//             className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em] font-light"
//           >
//             Home
//           </Link>
//         </li>
//         <li>
//           <Link
//             href="/about"
//             className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em] font-light"
//           >
//             About us
//           </Link>
//         </li>
//         <li>
//           <Link
//             href="/work"
//             className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em] font-light"
//           >
//             Work
//           </Link>
//         </li>
//         <li>
//           <Link
//             href="/contact"
//             className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em] font-light"
//           >
//             Contact
//           </Link>
//         </li>
//       </ul>

//       {/* Right: Button */}
//       <button className="w-[154px] h-[52px] bg-white text-[#1E1E1E] text-[18px] leading-[36px] tracking-[-0.04em] py-2 px-4 rounded-lg hover:bg-gray-200 transition">
//         Get Started
//       </button>
//     </nav>
//   );
// };

// export default Navbar;

"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";
import { Menu, X } from "lucide-react";

// Font variable
const inter = Inter({ subsets: ["latin"], display: "swap" });

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-between w-full
           md:max-w-[1280px] md:left-1/2 md:-translate-x-1/2
           px-4 sm:px-6 md:px-10 h-[70px] md:h-[90px] rounded-[8px]
          bg-[#FFFFFF]/4 backdrop-blur-[36px] text-white transition-all "
    >
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <Image
          src="/Nyaasa.png"
          alt="Logo"
          width={70}
          height={40}
          className="md:w-[80px]"
        />
      </div>

      {/* Center: Navigation Links (hidden on mobile) */}
      <ul className="hidden md:flex space-x-[40px]">
        <li>
          <Link
            href="/"
            className="active:text-[#0F73D7] hover:text-[#0F73D7] transition-colors text-[16px] md:text-[18px] leading-[32px] tracking-[-0.04em] font-light"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="active:text-[#0F73D7] hover:text-[#0F73D7] transition-colors text-[16px] md:text-[18px] leading-[32px] tracking-[-0.04em] font-light"
          >
            About us
          </Link>
        </li>
        <li>
          <Link
            href="/work"
            className="active:text-[#0F73D7] hover:text-[#0F73D7] transition-colors text-[16px] md:text-[18px] leading-[32px] tracking-[-0.04em] font-light"
          >
            Work
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="active:text-[#0F73D7] hover:text-[#0F73D7] transition-colors text-[16px] md:text-[18px] leading-[32px] tracking-[-0.04em] font-light"
          >
            Contact
          </Link>
        </li>
      </ul>

      {/* Right: Button (hidden on small screens) */}
      <div className="hidden md:block">
        <button className="w-[130px] md:w-[154px] h-[44px] md:h-[52px] bg-white text-[#1E1E1E] text-[16px] md:text-[18px] leading-[36px] tracking-[-0.04em] py-2 px-4 rounded-lg hover:bg-gray-200 transition">
          Get Started
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute top-[70px] left-0 w-full bg-[#1E1E1E]/92 backdrop-blur-[36px]
             flex flex-col items-start space-y-6 py-6 px-6 md:hidden z-40 animate-fade-in transition-all rounded-[4px] mt-[2px]"
             style={{ WebkitBackdropFilter: "blur(36px)" }}
        >
          <Link
            href="/"
            onClick={toggleMenu}
            className="text-[18px] active:text-[#0F73D7] hover:text-[#0F73D7] transition-colors font-light"
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={toggleMenu}
            className="text-[18px] active:text-[#0F73D7] hover:text-[#0F73D7] transition-colors font-light"
          >
            About us
          </Link>
          <Link
            href="/work"
            onClick={toggleMenu}
            className="text-[18px] active:text-[#0F73D7] hover:text-[#0F73D7] transition-colors font-light"
          >
            Work
          </Link>
          <Link
            href="/contact"
            onClick={toggleMenu}
            className="text-[18px] active:text-[#0F73D7] hover:text-[#0F73D7] transition-colors font-light"
          >
            Contact
          </Link>
          <button className="w-[130px] h-[44px] bg-white text-[#1E1E1E] text-[16px] rounded-lg hover:bg-gray-200 transition">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;





