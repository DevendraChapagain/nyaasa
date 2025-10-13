import React from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between p-4 bg-[#1E1E1E] text-white h-[90px] w-[1280px] rounded-[8px] mx-auto mt-[4px]">
      {/* --- Left: Logo --- */}
      <div className="flex items-center space-x-2">
        <Image
          src="/Nyaasa.png"
          alt="Logo"
          width={80}
          height={42}
        />
      </div>

      {/* --- Center: Navigation Links --- */}
      <ul className="flex space-x-[40px]">
        <li>
          <Link
            href="/"
            className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em]"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em]"
          >
            About us
          </Link>
        </li>
        <li>
          <Link
            href="/work"
            className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em]"
          >
            Work
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className="hover:underline text-[18px] leading-[32px] tracking-[-0.04em]"
          >
            Contact
          </Link>
        </li>
      </ul>

      {/* --- Right: Button --- */}
      <button className="bg-white text-[#1E1E1E] text-[18px] leading-[32px] tracking-[-0.04em] py-2 px-4 rounded-lg hover:bg-gray-200 transition">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;
