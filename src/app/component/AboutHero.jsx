"use client";

import React from "react";

 
 import { Poppins } from "next/font/google";
 
   const poppins = Poppins({
     subsets: ["latin"],
     weight: ["300", "400", "500", "600", "700", "800", "900"],
     variable: "--font-poppins",
   });
 

export default function AboutHero() {
  return (
    <section className="w-full py-30 bg-gradient-to-b from-[#0f0f0f] to-[#1a1a1a] text-white">
      <div className={`max-w-5xl mx-auto ${poppins.className} px-6`}>
        <h1 className="    text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          A Little More About Me
        </h1>

        <p className="  text-lg  sm:text-xl md:text-2xl lg:text-3xl font-medium  text-gray-300 mb-8">
          The story behind the developer — passion, precision, and purpose.
        </p>
 
        <p className="text-gray-400   text-sm md:text-lg  lg:text-xl  leading-relaxed max-w-3xl mb-12">
          I’m <span className="text-white font-semibold">Muavia Khan</span>, a
          Front-End Developer dedicated to creating clean, performant, and
          visually refined digital experiences. My work blends thoughtful design
          with modern engineering — building interfaces that feel smooth,
          intuitive, and meaningful.
        </p>

        <div className="grid    sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-lg">
            <p className="text-xl mb-2">🎨</p>
            <p className="text-gray-300 font-medium">Detail-Driven UI/UX</p>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-lg">
            <p className="text-xl mb-2">⚡</p>
            <p className="text-gray-300 font-medium">Performance Focused</p>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-lg">
            <p className="text-xl mb-2">🚀</p>
            <p className="text-gray-300 font-medium">React & Next.js</p>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-lg">
            <p className="text-xl mb-2">🌱</p>
            <p className="text-gray-300 font-medium">Always Improving</p>
          </div>
        </div>
      </div>
    </section>
  );
}
