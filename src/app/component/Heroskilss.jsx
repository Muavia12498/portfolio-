    'use client'

   import React from 'react'  
   import { Poppins } from 'next/font/google';
   import { motion } from 'framer-motion';


      const poppins = Poppins({
          subsets: ["latin"],
          weight: ["300", "400", "500", "600", "700", "800", "900"],
          variable: "--font-poppins",
        });
      
   
   export default function Heroskilss() {
     return (
       <div className=" sm:h-[812px]  h-[700px] bg-slate-900  flex justify-center items-center ">
         <motion.div
           className={`max-w-4xl ${poppins.className}  space-y-6  px-4      `}
           initial="hidden"
           animate="visible"
           variants={{
             hidden: { opacity: 0, y: 50 },
             visible: {
               opacity: 1,
               y: 0,
               transition: {
                 staggerChildren: 0.2,
               },
             },
           }}
         >
           <motion.h1
             className="text-stone-50 font-bold  text-2xl  sm:text-3xl  md:text-4xl lg:text-5xl "
             variants={{
               hidden: { opacity: 0, y: 50 },
               visible: { opacity: 1, y: 0 },
             }}
           >
             {" "}
             My Skills & Experties{" "}
           </motion.h1>
           <motion.h3
             variants={{
               hidden: { opacity: 0, y: 50 },
               visible: { opacity: 1, y: 0 },
             }}
             className=" font-medium  text-gray-300 text-lg sm:text-xl md:text-2xl lg:text-3xl   "
           >
             Technologies I use to build modern, <br />
             responsive and fast web experiences.
           </motion.h3>
           <motion.p
           variants={{ hidden: { opacity:0, y:50 }, visible: { opacity:1, y:0 } }}
           className="text-sm sm:text-lg md:text-xl lg:text-2xl text-gray-400">
             I build modern, responsive, and performance-focused <br /> web
             interfaces using React, Next.js, and Tailwind CSS. <br /> My
             strength lies in creating clean UI components, <br /> smooth user
             experiences, and fast-loading websites <br /> based on industry
             best practices. With a strong <br /> understanding of JavaScript, I
             turn ideas into fully <br />
             functional, interactive web applications.
           </motion.p>
         </motion.div>
       </div>
     );
   }
   