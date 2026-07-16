import React from "react";
import Header from "../Components/Header";
import PrimaryButton from "../Components/PrimaryButton";
import { useNavigate } from "react-router-dom";
import Footer from "../Components/footer";

const Home = () => {
  const navigate = useNavigate();
  const goToAbout = () => {
    navigate("/About");
  };
  const goToProject = () => {
    navigate("/Projects");
  };

  return (
    /* 1. Added flex property*/
    <div className="flex flex-col min-h-screen bg-white">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white shadow">
        <Header />
      </div>

      {/* Hero Section */}
      {/* 2. Changed min-h-screen to flex-grow so the section naturally fills the available space */}
      <section className="flex-grow flex flex-col lg:flex-row items-center justify-center gap-12 px-4 sm:px-6 lg:px-12 py-16 max-w-screen-xl mx-auto w-full">
        {/* Profile Image */}
        <div className="flex-shrink-0 overflow-hidden rounded-2xl shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:ring-4 hover:ring-blue-400 hover:ring-opacity-50">
          <img
            src="Yash.jpeg"
            alt="Yash Marviya"
            className="rounded-2xl shadow-xl w-40 sm:w-48 md:w-56 lg:w-72 xl:w-80 transition duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-1"
          />
        </div>

        {/* Text Content */}
        <div className="text-center lg:text-left animate-fade-in-down duration-1000 max-w-xl px-2">
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight mb-6 transition-transform hover:scale-105">
            CREATIVE WEB <br />
            <span className="text-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
              — DEVELOPER
            </span>
          </h1>

          <p className="text-gray-600 mb-6 text-base sm:text-lg md:text-xl leading-relaxed">
            Hi! I'm{" "}
            <span className="font-semibold text-blue-700">Yash Marviya</span>, a
            full-stack web developer passionate about building clean, fast, and
            responsive applications. I specialize in the{" "}
            <span className="font-medium">MERN stack</span> —{" "}
            <span className="font-medium">MongoDB</span>,{" "}
            <span className="font-medium">Express.js</span>,{" "}
            <span className="font-medium">React.js</span>, and{" "}
            <span className="font-medium">Node.js</span>.
          </p>

          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <PrimaryButton text="About Me" onclickFn={goToAbout} />
            <PrimaryButton text="View Projects" onclickFn={goToProject} />
          </div>

          <p className="mt-6 text-sm text-gray-400 animate-pulse">
            🏆 Always learning and growing...
          </p>
        </div>
      </section>

      {/* 3. Sticky wrapper pins the footer to the bottom of the viewport */}
      <div className="sticky bottom-0 z-50 bg-white w-full">
        <Footer />
      </div>
    </div>
  );
};

export default Home;