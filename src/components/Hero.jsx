import { motion } from "framer-motion";
import { useState } from "react";
import { FaCalendarAlt, FaClock, FaGlobe, FaMoneyBillWave } from "react-icons/fa";
import HeroImage from "../assets/hero1.jpg";

function Hero({ onRegisterClick, scrollToBonus }) {
  const [showModal, setShowModal] = useState(true);

  const details = [
    { label: "Date", value: "26/03/2026", icon: <FaCalendarAlt /> },
    { label: "Mode", value: "Online-Live", icon: <FaGlobe /> },
    { label: "Duration", value: "1 Week", icon: <FaClock /> },
    { label: "Language", value: "Learn in Tamil", icon: <FaMoneyBillWave /> },
  ];

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-16 bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 gap-10">

      {/* ===== REGISTER MODAL POPUP ===== */}
      {showModal && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-slate-800 p-8 rounded-3xl max-w-md w-full text-center shadow-xl"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              Register Now!
            </h2>
            <p className="text-gray-300 mb-6">
              Secure your seat in the 1-week Trading Mastery Workshop!
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="bg-red-500 px-6 py-2 rounded-xl font-semibold text-white hover:scale-105 hover:brightness-110 transition duration-300"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* ===== LEFT CONTENT (50%) ===== */}
      <div className="w-full md:w-1/2 flex flex-col justify-center">

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl md:text-6xl font-extrabold 
                     bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 
                     bg-clip-text text-transparent tracking-tight leading-snug"
        >
          Trading Mastery
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-4 text-lg sm:text-xl text-gray-200 font-medium"
        >
          Workshop – Learn Professional Trading in Tamil
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-4 text-gray-300 text-base sm:text-lg"
        >
          A structured 1-week live online workshop covering trading psychology,
          institutional price action, and options buying strategies.
        </motion.p>

        {/* Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-6">

          <motion.button
            onClick={onRegisterClick}
            animate={{
              scale: [1, 0.95, 1],
              boxShadow: [
                "0 0 10px rgba(255,255,255,0.9)",
                "0 0 25px rgba(0,255,149,0.6)",
                "0 0 10px rgba(0,0,0,0)"
              ]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="bg-gradient-to-r from-green-400 to-emerald-600 px-10 py-4 rounded-3xl font-extrabold text-white text-lg shadow-lg"
          >
            Enroll Now @just <span className="text-orange-300">$2999</span>
          </motion.button>

          <motion.button
            onClick={scrollToBonus}
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-yellow-400 text-lg font-semibold"
          >
            What You Get For Free 🎁
          </motion.button>
        </div>

        {/* Details Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="grid grid-cols-2 gap-6 mt-10"
        >
          {details.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(59,130,246,0.7)"
              }}
              transition={{ type: "spring", stiffness: 150 }}
              className="bg-white px-4 py-6 rounded-3xl flex flex-col items-center shadow-md"
            >
              <div className="text-blue-600 text-4xl mb-3">
                {item.icon}
              </div>
              <span className="text-gray-700 text-sm">
                {item.label}
              </span>
              <span className="text-gray-900 font-bold text-lg mt-1">
                {item.value}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ===== RIGHT IMAGE (50%) ===== */}
      <div className="hidden md:flex w-1/2 h-[90vh] items-center justify-center">
        <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl">
          <img
            src={HeroImage}
            alt="Hero Illustration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

    </section>
  );
}

export default Hero;