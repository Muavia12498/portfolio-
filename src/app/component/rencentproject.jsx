"use client";
import React from "react";
import Image from "next/image";
import { FaReact } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss } from "react-icons/si";
import Link from "next/link";

import { Poppins } from "next/font/google";

  const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-poppins",
  });




export default function FeaturedProjects() {
  const projects = [
    {
      title: "Career Page – AntonX",
      description:
        "Developed a responsive career page for AntonX website with modern UI and interactive elements.",
      image: "/screenshot.png",
      tech: [FaReact, SiNextdotjs, SiTailwindcss],
      liveLink: "https://www.antonx.com/careers",
      githubLink: "https://github.com/Muavia12498",
    },
    {
      title: "Portfolio Website",
      description:
        "My personal portfolio website built with Next.js and Tailwind CSS.",
      image: "/screenshot2.png", // Screenshot of this portfolio
      tech: [FaReact, SiNextdotjs, SiTailwindcss],
      liveLink: "#",
      githubLink: "https://github.com/Muavia12498",
    },
  ];

  return (
    <section className="bg-[#136F8A] py-20 px-5">
      <div className="max-w-6xl   mx-auto text-center">
        <h2
          className={` text-3xl sm:text-4xl md:text-5xl ${poppins.className} lg:text-6xl font-bold text-white mb-2`}
        >
          Featured Projects
        </h2>
        <p
          className={` ${poppins.className} text-gray-300 text-lg sm:text-xl md:text-2xl lg:text-3xl  `}
        >
          Some of my recent work
        </p>

        <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-2">
          {projects.map((project, index) => (
            <div key={index} className="relative group mt-8">
              <div
                className="absolute -inset-4 rounded-xl bg-cyan-400 blur-2xl  opacity-20
                          animate-[float_4s_ease-in-out_infinite] group-hover:opacity-40"
              ></div>

              <div
                className="relative bg-white/10   rounded-xl overflow-hidden shadow-md
                              hover:scale-105 hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={250}
                  className="w-full object-cover"
                />
                <div className="p-5">
                  <h2
                    className={` text-lg sm:text-xl md:text-2xl lg:text-3xl  ${poppins.className} font-bold text-white mb-2`}
                  >
                    {project.title}
                  </h2>
                  <p
                    className={`text-gray-300  text-sm sm:text-lg md:text-xl   mb-4 text- ${poppins.className}`}
                  >
                    {project.description}
                  </p>
                  <div className="flex gap-3 mb-4 justify-center">
                    {project.tech.map((TechIcon, idx) => (
                      <TechIcon key={idx} size={30} className="text-cyan-400" />
                    ))}
                  </div>
                  <div className="flex gap-4 justify-center">
                    <Link
                      href={project.liveLink}
                      className={`px-4 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition-colors ${poppins.className} duration-300`}
                    >
                      Live Demo
                    </Link>
                    <Link
                      href={project.githubLink}
                      className={`px-4 py-2 rounded-full border border-white text-white hover:bg-white hover:text-indigo-900 transition-colors  ${poppins.className} duration-300`}
                    >
                      GitHub
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
