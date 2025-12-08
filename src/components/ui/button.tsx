import React from 'react'
import Link from 'next/link'

const button = () => {
  return (
    <div>
      <button className="w-[130px] h-[44px] bg-white text-[#1E1E1E] text-[16px] rounded-lg hover:bg-gray-200 transition">
        <Link href="/">
        Get Started
        </Link>
          </button>
    </div>
  )
}

export default button;
