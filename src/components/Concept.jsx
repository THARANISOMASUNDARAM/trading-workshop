import React from "react";
import { motion } from "framer-motion";
import { FaBrain, FaChartLine, FaBolt, FaCoins } from "react-icons/fa";

// ✅ Import images
import img1 from "../assets/images.jpg";
import img2 from "../assets/download.jpg";
import img3 from "../assets/nifty.jpg";
import img4 from "../assets/buy.jpg"; 

const concept = [
  { title: "Unshakable Trading Psychology", desc: "Eliminate fear and greed, build trading discipline.", icon: <FaBrain size={36} />, img: img1 },
  { title: "Institutional Price Action", desc: "Analyze market moves and institutional participation.", icon: <FaChartLine size={36} />, img: img2 },
  { title: "High-Momentum Setups", desc: "Identify defined-risk setups in Nifty & BankNifty.", icon: <FaBolt size={36} />, img: img3 },
  { title: "Options Buying Mastery", desc: "Learn position sizing and capital preservation.", icon: <FaCoins size={36} />, img: img4 },
];

function Concept({ onRegisterClick }) {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-16 text-yellow-400">Advanced Concepts</h2>

      {/* Cards container */}
      <div className="flex flex-col md:flex-row flex-wrap justify-center gap-10">
        {concept.map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 160 }}
            className="relative w-80 md:w-96 h-72 bg-gray-800 rounded-3xl shadow-xl flex overflow-hidden cursor-pointer"
          >
            {/* Left Half - Image */}
            <div className="w-1/2 h-full relative overflow-hidden rounded-l-3xl flex items-center justify-center bg-gray-900">
              <img 
                src={c.img} 
                alt={c.title} 
                className="w-full h-full object-contain"
              />
              <div className="absolute top-4 left-4 text-white text-3xl">{c.icon}</div>
            </div>

            {/* Right Half - Content */}
            <div className="w-1/2 h-full p-4 flex flex-col justify-center text-left">
              <h3 className="text-white font-bold text-lg md:text-xl mb-2">{c.title}</h3>
              <p className="text-gray-300 text-sm md:text-base">{c.desc}</p>
            </div>

            {/* Background accent */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-400/10 to-yellow-400/10 pointer-events-none rounded-3xl"></div>
          </motion.div>
        ))}
      </div>

      {/* Register Button below cards */}
      <div className="mt-12 flex justify-center">
        <motion.button
          onClick={onRegisterClick}
          animate={{
            scale: [1, 0.95, 1],
            boxShadow: [
              "0 0 10px rgba(255, 254, 254, 0.9)",
              "0 0 20px rgba(0, 255, 149, 0.5)",
              "0 0 10px rgba(0,0,0,0)"
            ]
          }}
          transition={{ duration: 1.2, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
          className="bg-gradient-to-r from-green-400 to-emerald-600 px-12 sm:px-14 py-3 sm:py-4 rounded-3xl font-extrabold text-white text-lg sm:text-xl shadow-lg"
        >
         Join <span className="text 2xl text-orange-400">@$2999 only!</span>
        </motion.button>
      </div>
    </section>
  );
}

export default Concept;