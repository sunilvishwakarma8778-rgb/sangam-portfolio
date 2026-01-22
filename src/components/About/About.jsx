import React from "react";
import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import profileImage from "../../assets/sangam.jpeg";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.14 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const About = () => {
  return (
    <section
      id="about"
      className="relative py-8 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      {/* Soft section glow */}
      <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-[260px] w-[260px] rounded-full bg-gradient-to-r from-[#7c3aed]/35 to-[#0ea5e9]/25 blur-3xl opacity-60" />

      <div className="relative flex flex-col-reverse md:flex-row justify-between items-center gap-10">
        {/* Left Side */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="md:w-1/2 text-center md:text-left mt-8 md:mt-0"
        >
          {/* Small badge */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/70 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#0ea5e9] shadow-[0_0_18px_rgba(14,165,233,0.7)]" />
            Available for freelance / full-time
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold text-white"
          >
            Hi, I am
          </motion.h1>

          <motion.h2
            variants={item}
            className="mt-2 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
          >
            <span className="text-white">Sangam </span>
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] bg-clip-text text-transparent">
              Prasad Prajapati
            </span>
          </motion.h2>

          <motion.h3
            variants={item}
            className="mt-4 text-xl sm:text-2xl md:text-3xl font-semibold text-white/90"
          >
            <span className="text-white/80">I am a </span>
            <span className="text-white">
              <ReactTypingEffect
                text={["Graphic Designer", "UI/UX Designer"]}
                speed={90}
                eraseSpeed={40}
                typingDelay={450}
                eraseDelay={1800}
                cursorRenderer={(cursor) => (
                  <span className="text-[#0ea5e9]">{cursor}</span>
                )}
              />
            </span>
          </motion.h3>

          <motion.p
            variants={item}
            className="text-base sm:text-lg text-white/60 mb-8 mt-6 leading-relaxed"
          >
            Hi, I’m Sangam Prasad Prajapati, a creative designer with experience
            in graphic design, branding, and responsive UI layouts. I have
            worked on designing digital assets like logos, brochures, posters,
            and social media creatives, and I enjoy building clean and modern
            designs that match brand identity. Along with design, I have a
            technical background in Information Technology, and I’m also skilled
            in tools like Figma, Canva, Photoshop, and front-end basics like
            HTML & CSS.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center md:justify-start">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="https://drive.google.com/file/d/1RF_ABWMbFuw8UAMARefcK-tjOmmwRqV7/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center rounded-full px-8 py-3 text-base sm:text-lg font-bold text-white border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden"
            >
              {/* Glow layer */}
              <span className="absolute inset-0 opacity-80 bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed]" />
              <span className="absolute inset-0 opacity-60 blur-xl bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed]" />
              <span className="relative">VIEW RESUME</span>
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const section = document.getElementById("contact");
                if (section) section.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center rounded-full px-8 py-3 text-base sm:text-lg font-semibold text-white/90 border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition"
            >
              Contact Me
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          viewport={{ once: true }}
          className="md:w-1/2 flex justify-center md:justify-end"
        >
          <div className="relative">
            {/* Neon ring glow */}
            <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-r from-[#7c3aed]/40 to-[#0ea5e9]/35 blur-2xl opacity-70" />

            <Tilt
              className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] rounded-full"
              tiltMaxAngleX={18}
              tiltMaxAngleY={18}
              perspective={1000}
              scale={1.03}
              transitionSpeed={900}
              gyroscope={true}
            >
              <div className="absolute inset-0 rounded-full border border-white/10 bg-white/5 backdrop-blur-md" />
              <div className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] p-[3px]" />

              <motion.img
                src={profileImage}
                alt="Sangam Prasad Prajapati"
                className="relative w-full h-full rounded-full object-cover"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              />
            </Tilt>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
