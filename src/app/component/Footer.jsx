"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Skills", href: "Skills" },
    { name: "About", href: "About" },
    { name: "Contact", href: "Conatact" },
  ];

  return (
    <footer className="w-full py-8 px-6 border-b  bg-stone-950 border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white tracking-wide">Muavia</h1>

        <ul className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={`
                  relative text-gray-300 hover:text-white 
                  transition duration-300 pb-1
                  ${
                    pathname === link.href
                      ? "text-white font-semibold after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-cyan-400"
                      : "after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-300"
                  }
                `}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center space-x-5">
          <Link href="https://www.instagram.com/muavia2054/" target="_blank">
            <Instagram className="text-gray-300 hover:text-white hover:drop-shadow-[0_0_6px_rgba(0,200,255,0.7)] transition duration-200" />
          </Link>

          <Link
            href="https://www.facebook.com/muavia.khan.832849"
            target="_blank"
          >
            <Facebook className="text-gray-300 hover:text-white hover:drop-shadow-[0_0_6px_rgba(0,200,255,0.7)] transition duration-200" />
          </Link>

          <Link href="https://twitter.com" target="_blank">
            <Twitter className="text-gray-300 hover:text-white hover:drop-shadow-[0_0_6px_rgba(0,200,255,0.7)] transition duration-200" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
