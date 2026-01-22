import React from "react";
import { experiences } from "../../constants";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <div className="absolute top-12 left-12 h-72 w-72 rounded-full bg-[#7c3aed]/25 blur-3xl" />
        <div className="absolute bottom-12 right-12 h-72 w-72 rounded-full bg-[#0ea5e9]/20 blur-3xl" />
      </div>

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative text-center mb-16"
      >
        <h2 className="text-4xl font-extrabold text-white">
          <span className="bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] bg-clip-text text-transparent">
            Experience
          </span>
        </h2>

        <div className="w-32 h-[2px] bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] mx-auto mt-4 rounded-full opacity-90"></div>

        <p className="text-white/60 mt-4 text-base sm:text-lg font-medium max-w-2xl mx-auto">
          My professional journey through internships and structured UI/UX
          training programs.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 hidden sm:block -translate-x-1/2 w-[2px] h-full bg-gradient-to-b from-[#7c3aed] via-white/20 to-[#0ea5e9] opacity-60" />
        <div className="absolute left-0 top-0 sm:hidden w-[2px] h-full bg-gradient-to-b from-[#7c3aed] via-white/20 to-[#0ea5e9] opacity-60" />

        {/* Experience Entries */}
        <div className="space-y-10">
          {experiences.map((experience, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className={`relative flex flex-col sm:flex-row items-center ${
                  isLeft ? "sm:justify-start" : "sm:justify-end"
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute ${
                    isLeft ? "sm:left-1/2" : "sm:left-1/2"
                  } left-0 top-8 sm:top-10 -translate-x-1/2`}
                >
                  <div className="h-4 w-4 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9] shadow-[0_0_18px_rgba(124,58,237,0.7)]" />
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={`w-full sm:max-w-3xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)] overflow-hidden ${
                    isLeft ? "sm:mr-auto" : "sm:ml-auto"
                  }`}
                >
                  {/* Top glow line */}
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] opacity-70" />

                  <div className="p-5 sm:p-8">
                    {/* Header */}
                    <div className="flex items-center gap-5">
                      {/* Company Logo */}
                      <div className="h-14 w-20 sm:h-16 sm:w-24 rounded-xl overflow-hidden border border-white/10 bg-white/10">
                        <img
                          src={experience.img}
                          alt={experience.company}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Role + Company */}
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-2xl font-semibold text-white">
                          {experience.role}
                        </h3>
                        <h4 className="text-sm sm:text-base text-white/70">
                          {experience.company}
                        </h4>
                        <p className="text-xs sm:text-sm text-white/40 mt-1">
                          {experience.date}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="mt-5 text-white/60 leading-relaxed">
                      {experience.desc}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
