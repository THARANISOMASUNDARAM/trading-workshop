import React from "react";
import { motion } from "framer-motion";
import { FaCheck, FaRobot, FaUsers, FaNewspaper, FaVideo } from "react-icons/fa";

const bonuses = [
  { 
    text: "Premium Trading Software Access",
    icon: <FaRobot />,
    free: true
  },
  { 
    text: "Private Advisory Channel Access",
    icon: <FaUsers />,
    free: true
  },
  { 
    text: "Daily Market Newsletter",
    icon: <FaNewspaper />,
    free: false
  },
  { 
    text: "Monthly Zoom Conference with Mentors",
    icon: <FaVideo />,
    free: false
  }
];

function Bonus() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900">
      
      <h2 className="text-3xl md:text-4xl font-bold mb-14 text-yellow-400 text-center">
        Bonus Benefits 🎁
      </h2>

      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        {bonuses.map((b, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative flex items-center justify-between bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-purple-500/40 transition-all duration-300"
          >
            {/* Left Side (Tick + Icon + Text) */}
            <div className="flex items-center gap-4">
              
              {/* Tick Circle */}
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500 text-white shadow-md">
                <FaCheck />
              </div>

              {/* Icon */}
              <div className="text-purple-400 text-xl">
                {b.icon}
              </div>

              {/* Text */}
              <p className="text-white font-semibold text-sm md:text-lg">
                {b.text}
              </p>
            </div>

            {/* FREE Badge */}
            {b.free && (
              <div className="absolute -top-3 right-4 bg-gradient-to-r from-pink-500 to-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                FREE
              </div>
            )}
          </motion.div>
        ))}
      </div>

    </section>
  );
}

export default Bonus;