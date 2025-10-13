import React from 'react'
import Link from "next/link";

const Navbar = () => {
 return (
   <nav className="p-4 bg-[#1E1E1E] text-white">
     <ul className="flex space-x-4">
       <li>
         <Link href="/" className="hover:underline">Home</Link>
       </li>
       <li>
         <Link href="/about" className="hover:underline">About us</Link>
       </li>
       <li>
         <Link href="/work" className="hover:underline">Work</Link>
       </li>
       <li>
         <Link href="/contact" className="hover:underline">Contact</Link>
       </li>
     </ul>
   </nav>
 );
};

export default Navbar;
