   import React from 'react'
  import { Poppins } from 'next/font/google';
  import Link from 'next/link';


   const poppins = Poppins({
       subsets: ["latin"],
       weight: ["300", "400", "500", "600", "700", "800", "900"],
       variable: "--font-poppins",
     });
   
   export default function Together() {
     return (
       <section className="   flex  justify-center items-center   h-[600px] bg-[#0A4C63] px-3.5">
         <div className={`text-center max-w-6xl ${poppins.className} `}>
           <h2 className=" text-3xl sm:text-4xl font-bold md:text-5xl text-stone-50  lg:text-6xl ">
             Let’s Work Together
           </h2>
           <p className="text-gray-200   text-lg sm:text-xl md:text-2xl lg:text-3xl pt-5  ">
             Have a project in mind ? React me out
           </p>
           <div className=" mt-4">
             <button className=" py-3 px-8 bg-indigo-600 rounded-2xl font-semibold  text-white hover:bg-indigo-700 cursor-pointer transition-colors duration-300 mt-2 text-sm md:text-xl">
               <Link href="Contact">Contact</Link>
             </button>
           </div>
         </div>
       </section>
     );
   }
   