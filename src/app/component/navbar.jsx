        'use client'
  
  import React from 'react'
  import Link from 'next/link';
  import { useState } from 'react';
  import { Outfit } from 'next/font/google';


  const popins = Outfit({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-outfit",
  });


  
  

  
  export default function Navbar() {

          const [open, isopen]= useState(false)

    return (
      <nav className="  bg-[#1E293B] border-b w-full   h-20 gap-x-40 md:gap-x-4  top-0  z-50      sticky       shadow-lg  border-stone-50  py-2 flex justify-around items-center ">
        <div>
          <h1 className={`  ${popins.className} font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-[#FFFFFF] `}>
            MK
          </h1>
        </div>
        <div className={`  hidden md:flex  `}>
          <ul className={`flex justify-center items-center py-5      text-[#F1F5F9] cursor-pointer   md:text-[22px]  gap-x-22 ${popins.className} `}>
            <li className=" hover:text-indigo-500  transition-colors duration-300  ">
              <Link href="/">Home </Link>
            </li>
            <li className=" hover:text-indigo-500  transition-colors duration-300  ">
              <Link href="Skills"> Skills</Link>
            </li>
            <li className=" hover:text-indigo-500  transition-colors duration-300  ">
              <Link href="About">About</Link>
            </li>
          </ul>
        </div>
        <div className=" hidden md:flex ">
          <button className={ `px-5 py-2      ${popins.className} rounded-full  text-stone-50   text-sm  sm:text-lg  md:text-xl cursor-pointer bg-[#4F46E5]  transition-colors duration-300  hover:bg-indigo-700 `}>
            <Link href="Contact">Contact</Link>
          </button>
        </div>

        <div onClick={() => isopen(!open)} className=" md:hidden    g">
          <div className="space-y-1.5 rounded-lg font-popins ">
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </div>
        </div>

        {open && (
          <div className="fixed md:hidden   left-0 inset-0 bg-black/50 flex justify-center  items-start pt-18  pl-2 pr-2">
            <ul className="bg-[#1E293B] relative text-white flex      rounded-lg p-6 space-y-4 shadow-lg w-80">
              <div className={`space-y-2  ${popins.className} `}>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="About">About</Link>
                </li>
                <li>
                  <Link href="Skills"> Skills</Link>
                </li>
                <li  >
                  <Link href="Contact">Contact</Link>
                </li>
              </div>
              <div
                className=" absolute top-5    right-3 "
                onClick={() => isopen(false)}
              >
                <h1 className="bg-blue-800  hover:bg-blue-900 px-3  py-1 rounded-full">
                  X
                </h1>
              </div>
            </ul>
          </div>
        )}
      </nav>
    );
  }
                  