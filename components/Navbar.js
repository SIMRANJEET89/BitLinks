"use client"

import React, { useState } from 'react'
import Link from "next/link";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className='bg-purple-700 text-white'>
      
      <div className='h-16 flex justify-between items-center px-4 md:px-8'>
        
        {/* Logo */}
        <div className="font-bold text-2xl">
          <Link href='/'>BitLinks</Link>
        </div>

        {/* Desktop Menu */}
        <ul className='hidden md:flex gap-6 items-center'>
          <Link href='/'><li>Home</li></Link>
          <Link href='/shorten'><li>Shorten</li></Link>

          <li className='flex gap-3'>
            <Link href='/shorten'>
              <button className='bg-purple-500 hover:bg-purple-600 rounded-lg px-4 py-1 font-bold transition'>
                Try Now
              </button>
            </Link>

            <Link href='/github'>
              <button className='bg-purple-500 hover:bg-purple-600 rounded-lg px-4 py-1 font-bold transition'>
                GitHub
              </button>
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <div className='md:hidden'>
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className='text-2xl'
          >
            ☰
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className='md:hidden bg-purple-600 px-4 py-4 space-y-4'>
          <Link href='/'><p>Home</p></Link>
          <Link href='/shorten'><p>Shorten</p></Link>

          <div className='flex flex-col gap-3 pt-2'>
            <Link href='/shorten'>
              <button className='bg-purple-500 rounded-lg px-4 py-2 font-bold w-full'>
                Try Now
              </button>
            </Link>

            <Link href='/github'>
              <button className='bg-purple-500 rounded-lg px-4 py-2 font-bold w-full'>
                GitHub
              </button>
            </Link>
          </div>
        </div>
      )}

    </nav>
  )
}

export default Navbar