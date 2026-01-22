import React, { useState } from "react";
import { projects } from "../../constants";
import { FaFigma } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => setSelectedProject(project);
  const handleCloseModal = () => setSelectedProject(null);

  return (
    <section
      id="work"
      className="relative py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-[#7c3aed]/25 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-[#0ea5e9]/20 blur-3xl" />
      </div>

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative text-center mb-12"
      >
        <h2 className="text-4xl font-extrabold text-white">
          <span className="bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <div className="w-28 h-[2px] bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] mx-auto mt-4 rounded-full opacity-90" />

        <p className="text-white/60 mt-4 text-base sm:text-lg font-medium max-w-2xl mx-auto">
          A few projects I’ve worked on, blending design + development to create
          meaningful experiences.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <motion.button
            key={idx}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            whileHover={{ y: -6 }}
            onClick={() => handleOpenModal(project)}
            className="group text-left rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)] overflow-hidden hover:border-white/20 transition"
          >
            {/* Image */}
            <div className="relative h-44 w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050414] via-[#050414]/40 to-transparent opacity-90" />

              {/* Neon glow corner */}
              <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-gradient-to-r from-[#7c3aed]/35 to-[#0ea5e9]/25 blur-2xl opacity-70" />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-white group-hover:text-white transition">
                {project.title}
              </h3>

              <p className="mt-2 text-sm text-white/60 line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {(project.tags || []).slice(0, 4).map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-semibold rounded-full px-3 py-1 border border-white/10 bg-white/5 text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 text-sm font-semibold text-white/70 group-hover:text-white transition">
                Click to view →
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Figma button under Projects */}
      <div className="relative mt-12 flex justify-center">
        <a
          href="https://www.figma.com/design/ZIrDRRlxzuSusFMJ9UamKi/portfolio---project?m=auto&t=NgaGHzpHGXuTmXTa-6"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Figma Projects"
          className="group relative inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.45)] hover:bg-white/10 transition"
        >
          <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition group-hover:opacity-100 bg-gradient-to-r from-[#7c3aed]/35 to-[#0ea5e9]/30" />
          <FaFigma size={28} className="relative text-white/90" />
          <span className="relative text-white/80 font-semibold">
            View Figma Designs
          </span>
        </a>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 overflow-y-auto"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.6)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top neon line */}
              <div className="h-[2px] w-full bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] opacity-80" />

              {/* Close */}
              <div className="flex justify-end p-4">
                <button
                  onClick={handleCloseModal}
                  className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 text-white/80 hover:text-white hover:bg-white/10 transition text-2xl flex items-center justify-center"
                  aria-label="Close Modal"
                >
                  ×
                </button>
              </div>

              <div className="px-5 pb-6">
                {/* Image */}
                <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-black/20">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full max-h-[360px] object-contain"
                  />
                </div>

                {/* Details */}
                <div className="mt-6">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h3>

                  <p className="mt-3 text-white/60 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {(selectedProject.tags || []).map((tag, index) => (
                      <span
                        key={index}
                        className="border border-white/10 bg-white/5 text-xs font-semibold text-white/70 rounded-full px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-3">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-1/2 rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition px-4 py-3 text-center font-semibold"
                    >
                      View Code
                    </a>

                    <a
                      href={selectedProject.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-1/2 rounded-xl px-4 py-3 text-center font-semibold text-white relative overflow-hidden"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] opacity-90" />
                      <span className="absolute inset-0 blur-xl bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] opacity-60" />
                      <span className="relative">View Live</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;
