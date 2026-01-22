import React from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { FaWhatsapp, FaLinkedinIn } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
    >
      <ToastContainer />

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
        className="relative text-center mb-14"
      >
        <h2 className="text-4xl font-extrabold text-white">
          <span className="bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] bg-clip-text text-transparent">
            CONTACT
          </span>
        </h2>

        <div className="w-28 h-[2px] bg-gradient-to-r from-[#7c3aed] via-[#0ea5e9] to-[#7c3aed] mx-auto mt-4 rounded-full opacity-90"></div>

        <p className="text-white/60 mt-4 text-base sm:text-lg font-medium max-w-2xl mx-auto">
          I’d love to hear from you—reach out for any opportunities or questions!
        </p>
      </motion.div>

      {/* Contact Icons */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10"
      >
        <ContactIcon
          href="mailto:sangamprasadprajapati@gmail.com?subject=Contact from Portfolio"
          icon={<HiOutlineMail />}
          label="Email Me"
        />

        <ContactIcon
          href="tel:+918840362834"
          icon={<HiOutlinePhone />}
          label="Call Me"
        />

        <ContactIcon
          href="https://wa.me/918840362834"
          icon={<FaWhatsapp />}
          label="WhatsApp"
        />

        <ContactIcon
          href="https://www.linkedin.com/in/sangam-prasad-prajapati-3221a7194/"
          icon={<FaLinkedinIn />}
          label="LinkedIn"
        />
      </motion.div>
    </section>
  );
};

/* Premium Neon Contact Icon */
const ContactIcon = ({ href, icon, label }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex flex-col items-center gap-3"
    whileHover={{ y: -6 }}
    whileTap={{ scale: 0.98 }}
  >
    {/* Glow */}
    <div className="pointer-events-none absolute -inset-6 rounded-3xl opacity-0 blur-2xl transition group-hover:opacity-100 bg-gradient-to-r from-[#7c3aed]/35 to-[#0ea5e9]/30" />

    {/* Icon Card */}
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [-4, 4, -4] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative z-10 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
    >
      {/* Neon border */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] p-[2px] opacity-70" />

      <span className="text-3xl sm:text-4xl text-white/85 group-hover:text-white transition">
        {icon}
      </span>
    </motion.div>

    <span className="relative z-10 text-sm text-white/60 font-medium group-hover:text-white/80 transition">
      {label}
    </span>
  </motion.a>
);

export default Contact;
