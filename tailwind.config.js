// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: {
          purple: "#7c3aed",
          blue: "#0ea5e9",
          dark: "#050414",
          card: "rgba(255,255,255,0.05)",
          border: "rgba(255,255,255,0.10)",
        },
      },

      boxShadow: {
        neon: "0 0 20px rgba(124,58,237,0.35), 0 0 40px rgba(14,165,233,0.25)",
        soft: "0 10px 40px rgba(0,0,0,0.45)",
      },

      keyframes: {
        blob: {
          "0%": { transform: "scale(1)" },
          "33%": { transform: "scale(1.2)" },
          "66%": { transform: "scale(0.85)" },
          "100%": { transform: "scale(1)" },
        },

        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },

        glowPulse: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },

      animation: {
        blob: "blob 10s infinite",
        fadeUp: "fadeUp 700ms ease-out",
        glowPulse: "glowPulse 2.5s ease-in-out infinite",
      },

      backgroundImage: {
        "skills-gradient":
          "radial-gradient(circle_at_top, rgba(124,58,237,0.20) 0%, transparent 45%), radial-gradient(circle_at_80%_60%, rgba(14,165,233,0.18) 0%, transparent 40%)",
      },
    },
  },
  plugins: [],
};
