import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Internships" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
  ];

  const socials = [
    {
      href: "https://www.linkedin.com/in/sangam-prasad-prajapati-3221a7194/",
      icon: <FaLinkedin size={20} />,
      label: "LinkedIn",
    },
    {
      href: "https://wa.me/918840362834",
      icon: <FaWhatsapp size={20} />,
      label: "WhatsApp",
    },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50"
    >
      {/* Outer wrapper */}
      <div className="px-[7vw] md:px-[7vw] lg:px-[20vw] pt-4">
        {/* Glass bar */}
        <div
          className={`relative rounded-2xl border transition-all duration-300 ${
            isScrolled
              ? "bg-[#07061a]/55 border-white/10 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
              : "bg-transparent border-transparent"
          }`}
        >
          {/* Neon top glow line */}
          <div className="pointer-events-none absolute inset-x-6 -top-[1px] h-[1px] bg-gradient-to-r from-transparent via-[#7c3aed] to-transparent opacity-70" />

          <div className="px-5 md:px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleMenuItemClick("about")}
              className="group text-left"
            >
              <div className="text-sm md:text-base font-semibold tracking-wide">
                <span className="text-[#7c3aed]">&lt;</span>
                <span className="text-white group-hover:text-white/95">
                  Sangam
                </span>
                <span className="text-[#0ea5e9]">..</span>
                <span className="text-white group-hover:text-white/95">
                  Prasad Prajapati
                </span>
                <span className="text-[#7c3aed]">&gt;</span>
              </div>

              <div className="mt-1 text-xs text-white/50 group-hover:text-white/60 transition">
                Graphic Designer • UI Designer
              </div>
            </motion.button>

            {/* Desktop Menu */}
            <ul className="hidden md:flex items-center gap-8 text-sm text-white/70">
              {menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="relative">
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleMenuItemClick(item.id)}
                      className={`relative transition ${
                        isActive ? "text-white" : "hover:text-white"
                      }`}
                    >
                      {item.label}

                      {/* Active underline */}
                      <span
                        className={`absolute left-0 -bottom-2 h-[2px] w-full rounded-full transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] opacity-100"
                            : "opacity-0"
                        }`}
                      />
                    </motion.button>
                  </li>
                );
              })}
            </ul>

            {/* Desktop Social Icons */}
            <div className="hidden md:flex items-center gap-3">
              {socials.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  whileHover={{ scale: 1.08, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 backdrop-blur-md transition hover:text-white"
                >
                  {/* glow */}
                  <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 blur-md transition group-hover:opacity-100 bg-gradient-to-r from-[#7c3aed]/40 to-[#0ea5e9]/40" />
                  <span className="relative">{item.icon}</span>
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Icon */}
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white backdrop-blur-md"
                onClick={() => setIsOpen((p) => !p)}
                aria-label="Toggle Menu"
              >
                {isOpen ? (
                  <FiX className="text-2xl text-[#0ea5e9]" />
                ) : (
                  <FiMenu className="text-2xl text-[#7c3aed]" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="md:hidden px-5 pb-5"
              >
                <div className="rounded-2xl border border-white/10 bg-[#07061a]/70 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.45)] overflow-hidden">
                  <ul className="flex flex-col py-2">
                    {menuItems.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <motion.li
                          key={item.id}
                          whileTap={{ scale: 0.98 }}
                          className="px-3"
                        >
                          <button
                            onClick={() => handleMenuItemClick(item.id)}
                            className={`w-full text-left px-4 py-3 rounded-xl transition ${
                              isActive
                                ? "text-white bg-gradient-to-r from-[#7c3aed]/25 to-[#0ea5e9]/20"
                                : "text-white/70 hover:text-white hover:bg-white/5"
                            }`}
                          >
                            {item.label}
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>

                  <div className="flex items-center justify-between px-4 py-3 border-t border-white/10">
                    <p className="text-xs text-white/50">Connect</p>
                    <div className="flex items-center gap-2">
                      {socials.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.label}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-white transition"
                        >
                          {item.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
