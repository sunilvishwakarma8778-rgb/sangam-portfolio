// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

const Skills = () => {
  const category = SkillsInfo?.[0];

  return (
    <section
      id="skills"
      className="relative py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-[#7c3aed]/30 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-[#0ea5e9]/25 blur-3xl" />
      </div>

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
          <span className="bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] bg-clip-text text-transparent">
            SKILLS
          </span>
        </h2>

        <div className="mx-auto mt-3 h-[2px] w-28 rounded-full bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] opacity-90" />

        <p className="text-white/60 mt-4 text-base sm:text-lg font-medium max-w-2xl mx-auto">
          Tools and skills I use to design meaningful and user-friendly digital
          experiences.
        </p>
      </motion.div>

      {/* Skill Category Card */}
      {category && (
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative flex justify-center"
        >
          <div className="w-full sm:w-[95%] md:w-[80%] lg:w-[70%]">
            <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)] overflow-hidden">
              {/* Neon border glow */}
              <div className="pointer-events-none absolute inset-0 opacity-60">
                <div className="absolute -top-24 -left-24 h-60 w-60 rounded-full bg-[#7c3aed]/25 blur-3xl" />
                <div className="absolute -bottom-24 -right-24 h-60 w-60 rounded-full bg-[#0ea5e9]/20 blur-3xl" />
              </div>

              <div className="relative px-6 sm:px-10 py-8">
                <h3 className="text-xl sm:text-2xl font-semibold text-white/70 mb-6 text-center">
                  {category.title}
                </h3>

                <Tilt
                  tiltMaxAngleX={16}
                  tiltMaxAngleY={16}
                  perspective={1000}
                  scale={1.02}
                  transitionSpeed={900}
                  gyroscope={true}
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -3, scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        className="group flex items-center justify-center gap-2 rounded-2xl py-2.5 px-3 border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md cursor-default"
                      >
                        <div className="relative">
                          <img
                            src={skill.logo}
                            alt={`${skill.name} logo`}
                            className="w-6 h-6 sm:w-8 sm:h-8"
                          />
                          {/* icon glow */}
                          <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 blur-md transition group-hover:opacity-100 bg-gradient-to-r from-[#7c3aed]/40 to-[#0ea5e9]/40" />
                        </div>

                        <span className="text-xs sm:text-sm text-white/75 group-hover:text-white transition">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </Tilt>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Skills;
