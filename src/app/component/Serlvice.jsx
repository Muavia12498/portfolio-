  "use client";

  import { Poppins } from "next/font/google";
  import { Code2, Laptop, Layers, Cpu, Rocket, Feather } from "lucide-react";

  const poppins = Poppins({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
  });

  export default function Services() {
    const services = [
      {
        icon: <Code2 size={38} />,
        title: "Frontend Development",
        desc: "Pixel-perfect, high-performance UIs using React, Next.js & Tailwind CSS.",
      },
      {
        icon: <Laptop size={38} />,
        title: "Responsive Web Design",
        desc: "Fully fluid designs that work flawlessly on mobile, tablet & desktop.",
      },
      {
        icon: <Layers size={38} />,
        title: "Custom UI Components",
        desc: "Reusable cards, sliders, navbars, animations, modals, and more.",
      },
      {
        icon: <Cpu size={38} />,
        title: "API Integration",
        desc: "Smooth connection of frontend with backend APIs and dynamic data.",
      },
      {
        icon: <Rocket size={38} />,
        title: "Performance Optimization",
        desc: "Speed improvements, SEO boost, INP & LCP optimization.",
      },
      {
        icon: <Feather size={38} />,
        title: "Landing Page Creation",
        desc: "Premium landing pages with animations & modern UI for brands.",
      },
    ];

    return (
      <div className={`${poppins.className} py-32 px-4 bg-slate-900 w-full`}>
        <h1 className="text-center text-white font-bold  text-3xl sm:text-4xl md:text-5xl  lg:text-6xl mb-3">
          My Services
        </h1>
        <p className="text-center font-medium text-gray-300  text-lg sm:text-xl md:text-2xl  lg:text-3xl mb-14">
          What I can build for clients & companies
        </p>

        <div className="flex flex-wrap justify-center gap-10 px-5">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group w-[300px] h-[260px] p-6 rounded-2xl
              bg-white/5  border border-white/10
              shadow-[0_0_20px_rgba(0,255,255,0.08)]
              hover:shadow-[0_0_35px_rgba(0,255,255,0.18)]
              hover:border-cyan-400/30
              hover:-translate-y-3 hover:scale-[1.04]
              transition-all duration-500"
            >
              <div
                className="text-cyan-300 mb-4 
                group-hover:text-cyan-400 transition-all duration-300 "
              >
                {service.icon}
              </div>

              <h2 className="text-white text-xl font-semibold mb-2">
                {service.title}
              </h2>

              <p className="text-gray-300 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  