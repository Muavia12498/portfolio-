   
  "use client";

  import { Typewriter } from "react-simple-typewriter";
  import React from "react";
  import { Poppins } from "next/font/google";
  import Image from "next/image";

  const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-poppins",
  });

  export default function Hero() {
    return (
      <section className="bg-linear-to-r from-[#0F4C5C] via-[#136F8A] to-[#1E7F9A] h-[890px] flex justify-around items-center w-full">
        <div
          className={`${poppins.className}  flex flex-col gap-y-4 px-5 md:gap-x-4 `}
        >
          <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-stone-50">
            I’m Ameer Muavia
          </h1>
          <h3 className="font-medium text-xl sm:text-2xl md:text-3xl lg:4xl text-gray-200">
            <Typewriter
              words={["Fron-End Developer", "React & Next.js"]}
              cursor
              loop={true}
              cursorColor="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </h3>
          <p className="font-normal text-sm  sm:text-lg md:text-xl text-gray-200">
            Turning ideas <span className="text-cyan-400">into </span>
            interactive, <span className="text-cyan-400">user</span>
            -friendly websites.
          </p>
          <div className=" flex flex-col gap-y-4 sm:flex-row gap-x-3 ">
            <button className=" px-6 py-3  text-sm md:text-xl rounded-full cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700 transition-colors  duration-300">
              Hire me
            </button>
            <button className="px-6 py-3 text-sm md:text-xl border border-white cursor-pointer  text-white rounded-full hover:bg-white hover:text-indigo-900 transition-colors duration-300">
              Download CV
            </button>
          </div>
        </div>
        <div className="hidden md:flex md:px-3   justify-center items-center ">
          <Image
            src="/mua.jpg"
            alt=" Image"
            width={350}
            height={350}
            className="relative rounded-2xl shadow-2xl"
          />
        </div>
      </section>
    );
  }
  