import React from "react";
import { FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Internships", id: "experience" },
    { name: "Projects", id: "work" }, // ✅ fixed (your section id is "work")
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  const socials = [
    {
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/sangam-prasad-prajapati-3221a7194/",
      label: "LinkedIn",
    },
    {
      icon: <FaInstagram />,
      link: "https://www.instagram.com/sangamprasadprajapati?igsh=MTFteDE1bzBhMndidw%3D%3D",
      label: "Instagram",
    },
    {
      icon: <FaWhatsapp />,
      link: "https://wa.me/918840362834",
      label: "WhatsApp",
    },
  ];

  return (
    <footer className="relative px-[12vw] md:px-[7vw] lg:px-[20vw] pb-10 pt-14">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-10 bottom-0 h-60 w-60 rounded-full bg-[#7c3aed]/20 blur-3xl" />
        <div className="absolute right-10 bottom-0 h-60 w-60 rounded-full bg-[#0ea5e9]/15 blur-3xl" />
      </div>

      <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)] overflow-hidden">
        {/* Neon top line */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] opacity-80" />

        <div className="py-10 px-6 sm:px-10 text-center">
          {/* Name */}
          <h2 className="text-xl sm:text-2xl font-extrabold">
            <span className="bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] bg-clip-text text-transparent">
              Sangam Prasad Prajapati
            </span>
          </h2>

          <p className="mt-2 text-sm text-white/50">
            Graphic Designer • UI/UX Designer
          </p>

          {/* Navigation */}
          <nav className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navItems.map((item, index) => (
              <motion.button
                key={index}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScroll(item.id)}
                className="text-sm sm:text-base text-white/60 hover:text-white transition"
              >
                {item.name}
              </motion.button>
            ))}
          </nav>

          {/* Socials */}
          <div className="mt-7 flex justify-center gap-3">
            {socials.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 backdrop-blur-md transition hover:text-white"
              >
                {/* glow */}
                <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 blur-xl transition group-hover:opacity-100 bg-gradient-to-r from-[#7c3aed]/35 to-[#0ea5e9]/30" />
                <span className="relative text-xl">{item.icon}</span>
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="mt-8 text-sm text-white/40">
            © {new Date().getFullYear()} Sangam Prasad Prajapati. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
