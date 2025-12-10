"use client";
import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss } from "react-icons/si";
// import Skils from "../Skills/page"
import { Poppins } from "next/font/google";

  const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-poppins",
  });


export default function Project() {

      const skilss = [
        {
          name: "HTML",
          icon: <FaHtml5 size={80} className="text-orange-500" />,
        },
        {
          name: "CSS",
          icon: <FaCss3Alt size={80} className="text-blue-500" />,
        },
        {
          name: "JavaScript",
          icon: <FaJs size={80} className="text-yellow-400" />,
        },
        {
          name: "React",
          icon: <FaReact size={80} className="text-cyan-400" />,
        },
        {
          name: "Next.js",
          icon: <SiNextdotjs size={80} className="text-white" />,
        },
        {
          name: "Tailwind",
          icon: <SiTailwindcss size={80} className="text-teal-400" />,
        },
      ];

      
  return (
    <section className="bg-[#0F4C5C]    h-[812px]  flex justify-center items-center  ">
      <div className="max-w-6xl  mx-auto text-center px-4 ">
        <h2
          className={` text-3xl sm:text-4xl md:text-5xl lg:text-6xl  font-bold ${poppins.className} mb-4 text-white `}
        >
          Technologies I Use
        </h2>
        <p
          className={` ${poppins.className} text-gray-300 text-sm sm:text-lg md:xl lg:text-2xl `}
        >
          My main skills for building modern web apps
        </p>
        <div className="grid grid-cols-2 pt-10 sm:grid-cols-3 md:grid-cols-3   gap-14 justify-items-center ">
          {skilss.map((text, idx) => (
            <div className="  relative group  cursor-pointer " key={idx}>
                <div
                    className="absolute -inset-4  rounded-full  bg-cyan-400 blur-2xl opacity-30 animate-[float_4s_ease-in-out_infinite] 
                group-hover:opacity-50  "
                ></div>

              <div className="relative  flex flex-col  items-center  p-5  rounded-xl bg-white/10    shadow-md  hover:scale-110 hover:shadow-xl transition-all duration-300  ">
                <span> {text.icon}</span>

                <span className="text-gray-200 mt-1">{text.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
