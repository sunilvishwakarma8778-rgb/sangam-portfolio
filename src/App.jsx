import React from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from "./components/BlurBlob";
import IntroEffect from "./components/IntroEffect";

const App = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050414] text-white">
      {/* 🔊 INTRO SOUND (TOP MOST) */}
      <IntroEffect />

      {/* 🌌 Background base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#2b1b66_0%,transparent_45%),radial-gradient(circle_at_80%_60%,#0ea5e9_0%,transparent_40%),radial-gradient(circle_at_10%_80%,#7c3aed_0%,transparent_45%)] opacity-35"></div>

      {/* 🌈 Background blur blobs */}
      <BlurBlob
        position={{ top: "18%", left: "12%" }}
        size={{ width: "34%", height: "44%" }}
      />
      <BlurBlob
        position={{ top: "55%", left: "68%" }}
        size={{ width: "28%", height: "38%" }}
      />

      {/* 🧊 Grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:18px_28px] opacity-40 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* 🫧 Subtle vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#00000000_30%,#00000070_100%)]" />

      {/* 🔝 Content */}
      <div className="relative pt-20">
        {/* Smooth page fade-in */}
        <div className="animate-[fadeInUp_700ms_ease-out]">
          <Navbar />
          <About />
          <Skills />
          <Experience />
          <Work />
          <Education />
          <Contact />
          <Footer />
        </div>
      </div>

      {/* Tailwind keyframes (works if you already have it in CSS, otherwise add in index.css) */}
      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(12px); }
            to { opacity: 1; transform: translateY(0px); }
          }
        `}
      </style>
    </div>
  );
};

export default App;
