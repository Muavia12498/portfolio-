"use client";

import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { Mail, MapPin, Phone } from "lucide-react";
import { Poppins } from "next/font/google";
import Link from "next/link";

  const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-poppins",
  });
  

export default function ContactCard() {
  return (
    <section className="bg-[#F3F4F6] dark:bg-gray-900  h-[812px] flex justify-center items-center  px-6">
      <div
        className={`max-w-lg    ${poppins.className} bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-10  flex flex-col gap-6`}
      >
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Let’s Connect
        </h2>

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          Whether you have a project, an idea, or just want to say hello, I’d
          love to hear from you. I usually reply within a few hours.
        </p>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
            <Mail size={20} className="text-blue-500" />
            <span>khanmuavia901@gmail.com</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
            <Phone size={20} className="text-green-500" />
            <span>+92 318 9025580 </span>
          </div>
          <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
            <MapPin size={20} className="text-red-500" />
            <span>Peshawar, Pakistan</span>
          </div>
        </div>

        <div className="flex gap-4 mt-4 text-gray-700 dark:text-gray-200">
          <Link
            href="https://github.com/Muavia12498"
            target="_blank"
            className="hover:text-blue-500 transition-colors duration-300"
          >
            <FaGithub size={24} />
          </Link>
          <Link
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            className="hover:text-blue-500 transition-colors duration-300"
          >
            <FaLinkedin size={24} />
          </Link>
          <Link
            href="https://www.facebook.com/muavia.khan.832849"
            target="_blank"
            className="hover:text-blue-500 transition-colors duration-300"
          >
            <FaFacebook size={24} />
          </Link>
        </div>
        <div>
          {" "}
          <button className="mt-6 bg-gradient-to-r from-indigo-500 to-cyan-400 text-white px-4 py-3  rounded-xl hover:scale-105 transition-transform duration-300 ">
            Send Message
          </button>{" "}
        </div>
      </div>
    </section>
  );
}
