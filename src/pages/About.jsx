import React, { useEffect } from "react";
import Header from "../Components/Header";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "../Components/footer";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    /* 1. We change this container */
    <div className="flex flex-col min-h-screen container mx-auto bg-white">
      <Header />
      
      {/* 2. flex-grow pushes the footer down if content is too short */}
      <section id="about" className="flex-grow px-6 py-20 max-w-6xl mx-auto w-full">
        {/* Title with line */}
        <div className="flex items-center gap-4 mb-6" data-aos="fade-right">
          <h2 className="text-4xl font-extrabold">ABOUT ME</h2>
          <div className="h-1 w-24 bg-blue-500 rounded-full"></div>
        </div>

        {/* Paragraph Section */}
        <p className="text-gray-700 mb-10 leading-relaxed" data-aos="fade-up">
          I'm a <span className="font-semibold">Full-Stack Web Developer</span>{" "}
          with a strong foundation in modern web technologies. I specialize in
          building clean, fast, and responsive applications using the{" "}
          <span className="font-medium">
            MERN stack (MongoDB, Express.js, React.js, Node.js)
          </span>
          . Currently pursuing a Bachelor of Computer Applications (BCA), I’ve
          been developing real-world projects to sharpen my skills and expand my
          portfolio. I’m passionate about learning, problem-solving, and growing
          as a developer.
        </p>

        {/* Grid Cards */}
        <div className="grid md:grid-cols-3 gap-6 text-sm" data-aos="fade-up">
          {/* Tools Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100">
            <h3 className="font-bold text-lg mb-3">🛠 Tools & Tech</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• React.js</li>
              <li>• Node.js & Express.js</li>
              <li>• MongoDB</li>
              <li>• JavaScript (ES6+)</li>
              <li>• HTML & CSS</li>
              <li>• Git & GitHub</li>
            </ul>
          </div>

          {/* Goals Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100">
            <h3 className="font-bold text-lg mb-3">🚀 Goals</h3>
            <ul className="space-y-2 text-gray-700">
              <li>
                • Gain professional experience through real-world projects
              </li>
              <li>• Contribute to open source & collaborate with teams</li>
              <li>• Stay updated with modern web technologies</li>
              <li>• Build a career as a Full-Stack Developer</li>
            </ul>
          </div>

          {/* Personal Card */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100">
            <h3 className="font-bold text-lg mb-3">💡 Personal</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Fitness enthusiast</li>
              <li>• Passion for solving coding challenges</li>
              <li>• Always eager to learn and explore new tech</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. sticky footer */}
      <div className="sticky bottom-0 z-50 bg-white w-full">
        <Footer />
      </div>
    </div>
  );
};

export default About;