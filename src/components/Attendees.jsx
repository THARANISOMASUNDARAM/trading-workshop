import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaUserGraduate, FaBriefcase, FaHome, FaChartLine } from "react-icons/fa";

const attendees = [
  { label: "Complete Beginners", icon: <FaUserGraduate size={28} /> },
  { label: "Working Professionals", icon: <FaBriefcase size={28} /> },
  { label: "Housewives", icon: <FaHome size={28} /> },
  { label: "Trading Enthusiasts", icon: <FaChartLine size={28} /> },
];

function Attendees() {
  const containerRef = useRef(null);
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    const updatePositions = () => {
      if (!containerRef.current) return;
      const circles = containerRef.current.querySelectorAll(".circle");
      const newPos = Array.from(circles).map((c) => {
        const rect = c.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };
      });
      setPositions(newPos);
    };

    updatePositions();
    window.addEventListener("resize", updatePositions);
    return () => window.removeEventListener("resize", updatePositions);
  }, []);

  return (
    <section className="relative py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 text-center">
      {/* Moving Offer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: ["-100%", "50%"] }}
        transition={{
          x: { repeat: Infinity, repeatType: "loop", duration: 7, ease: "linear" },
        }}
        className="absolute left-4 md:left-16 top-4 text-orange-50 font-extrabold text-lg sm:text-xl md:text-2xl whitespace-nowrap drop-shadow-[0_0_10px_red] z-20"
      >
        Hurry Up! Offer Ends Soon !!🚀 Making Trading Easier in{" "}
        <span className="text-yellow-400">Tamil !!</span>
      </motion.div>

      {/* Heading */}
      <h2 className="mt-2 text-3xl md:text-4xl font-bold mb-16 text-yellow-400">
        Who Can Attend?
      </h2>

      {/* Circles Container */}
      <div
        ref={containerRef}
        className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 relative"
      >
        {attendees.map((att, index) => (
          <motion.div
            key={index}
            className="circle bg-gray-100 border-4 border-yellow-400 w-36 h-36 md:w-40 md:h-40 rounded-full flex flex-col items-center justify-center shadow-md cursor-pointer text-black font-semibold text-center p-4 relative z-10"
            animate={{
              scale: [1, 0.95, 1.05, 1], // continuous shrink & expand
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut",
              delay: index * 0.3, // staggered animation
            }}
          >
            <div className="text-blue-500 mb-2">{att.icon}</div>
            <span className="text-sm md:text-base">{att.label}</span>
          </motion.div>
        ))}

        {/* Connecting Lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {positions.map((pos, i) => {
            if (i === 0) return null;
            return (
              <line
                key={i}
                x1={positions[i - 1].x - containerRef.current.getBoundingClientRect().left}
                y1={positions[i - 1].y - containerRef.current.getBoundingClientRect().top}
                x2={pos.x - containerRef.current.getBoundingClientRect().left}
                y2={pos.y - containerRef.current.getBoundingClientRect().top}
                stroke="#FACC15"
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      </div>
    </section>
  );
}

export default Attendees;