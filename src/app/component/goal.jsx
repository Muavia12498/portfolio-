  import React from 'react'


   import { Poppins } from "next/font/google";
   
     const poppins = Poppins({
       subsets: ["latin"],
       weight: ["300", "400", "500", "600", "700", "800", "900"],
       variable: "--font-poppins",
     });
  
  export default function  Goals () {
    return (
      <div className="    h-[600px] w-full  flex justify-center items-center  bg-[#0D0D0D] ">
        <div className={` max-w-6xl  px-4     ${poppins.className} `}>
          <h1 className="text-[#0EA5E9] tracking-[4px] font-semibold uppercase    pb-2 text-xl  ">
            My goals
          </h1>
          <h3 className="  text-gray-200   lg:text-4xl  md:text-3xl font-bold  leading-tight  pt-4  sm:text-2xl text-xl   ">
            Driven by purpose ,{" "}
            <span className=" text-[#0EA5E9] "> Focused on Grwoth</span>
          </h3>
          <p className="  text-sm mt-6   max-w-3xl  sm:text-lg md:text-xl text-gray-300 ">
            I aim to become a world-class Front-End Developer by mastering clean
            UI, strong logic, and modern frameworks. My focus is consistency,
            problem-solving, and building meaningful digital experiences that
            feel fast, elegant, and impactful.
          </p>

          <div className="h-0.5     w-26 bg-[#0EA5E9] mt-10  "></div>
        </div>
      </div>
    );
  }
  