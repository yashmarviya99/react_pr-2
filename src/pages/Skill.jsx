import React from "react";
import Header from "../Components/Header";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiBootstrap,
  SiMongodb,
  SiExpress,
  SiC,
  SiCplusplus,
} from "react-icons/si";
import Footer from "../Components/footer";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-600" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
  { name: "React", icon: <FaReact className="text-cyan-400" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> },
  { name: "Bootstrap", icon: <SiBootstrap className="text-purple-600" /> },
  { name: "GitHub", icon: <FaGithub className="text-black" /> },
  { name: "C Language", icon: <SiC className="text-blue-500" /> },
  { name: "C++", icon: <SiCplusplus className="text-sky-600" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-800" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
];

const Skills = () => {
  return (
    /* 1. Outer wrapper establishes a min-height flex column layout */
    <div className="flex flex-col min-h-screen container mx-auto bg-gray-100">
      <Header />
      
      {/* 2. flex-grow pushes footer down while allowing full content height */}
      <section className="flex-grow max-w-6xl mx-auto py-16 px-4 text-center w-full">
        <h2 className="text-4xl font-bold text-blue-600 mb-10">
          🛠 My Skills
        </h2>
        <p className="text-gray-600 mb-12 max-w-xl mx-auto">
          Here's a list of technologies I work with regularly while building
          web apps.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center"
            >
              <div className="text-4xl mb-2">{skill.icon}</div>
              <span className="text-lg font-medium mt-1">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Sticky bottom container with white background match */}
      <div className="sticky bottom-0 z-50 bg-white w-full">
        <Footer />
      </div>
    </div>
  );
};

export default Skills;