      'use client'

  import React from 'react'
  import { Poppins } from 'next/font/google';
  import { useState } from 'react';
  
    const poppins = Poppins({
            subsets: ["latin"],
            weight: ["300", "400", "500", "600", "700", "800", "900"],
            variable: "--font-poppins",
          });
  
  export default function Joureney() {

      const [active, setactive]= useState("")
    const skillsData = [
      {
        title: "HTML",
        description: [
          "Built semantic and accessible layouts.",
          "Optimized structure for SEO and performance.",
          "Implemented responsive, mobile-first design.",
          "Used HTML5 features effectively.",
        ],
      },
      {
        title: "CSS",
        description: [
          "Crafted modern layouts with Flexbox and Grid.",
          "Applied smooth animations and transitions.",
          "Created responsive and reusable UI patterns.",
          "Followed scalable CSS best practices.",
        ],
      },
      {
        title: "JavaScript",
        description: [
          "Developed interactive web components.",
          "Applied ES6+ syntax and modular code.",
          "Handled DOM manipulation efficiently.",
          "Optimized performance in real projects.",
        ],
      },
      {
        title: "React",
        description: [
          "Built reusable, component-driven UIs.",
          "Managed state with hooks and context.",
          "Integrated APIs and libraries effectively.",
          "Optimized component architecture for speed.",
        ],
      },
      {
        title: "Next.js",
        description: [
          "Created server-side and static pages.",
          "Implemented dynamic routing and APIs.",
          "Optimized apps for performance and SEO.",
          "Followed scalable project structures.",
        ],
      },
      {
        title:"Tailwindcss",
        description:[  

            ""
        ]
      }
    ];

    return (
      <div className="  py-40 w-full  bg-slate-800 flex justify-center items-center ">
        <div className={`  ${poppins.className}`}>
          <h1 className="text-stone-50 font-bold  text-center text-xl pb-2  sm:text-2xl  md:text-3xl lg:text-4xl">
            My Journey & Achievements
          </h1>
          <h3 className=" font-medium  text-center  text-gray-300 text-lg sm:text-xl md:text-2xl lg:text-3xl ">
            How I’ve grown as a web developer through <br /> projects and
            learning
          </h3>
          <div className="flex flex-wrap text-center gap-8 justify-center items-start pt-10">
            {skillsData.map((skils, idx) => (
              <div
                className="relative w-60 h-100 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-6 flex flex-col items-center"
                key={idx}
              >
                <button
                  onClick={() =>
                    setactive(active === skils.title ? "" : skils.title)
                  }
                  className=" w-40 h-[60px] cursor-pointer font-semibold text-stone-50 bg-linear-to-r from-[#0596bf] to-[#046c92] rounded-xl text-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  {skils.title}
                </button>

                {active === skils.title && (
                  <ul className="absolute top-[100px] bg-slate-900/80 backdrop-blur-xl p-4 rounded-xl w-[210px] text-left border border-white/10 shadow-lg animate-fadeIn">
                    {skils.description.map((des, idx) => (
                      <li
                        className="text-gray-200 text-sm mb-2 leading-relaxed font-light"
                        key={idx}
                      >
                        • {des}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  