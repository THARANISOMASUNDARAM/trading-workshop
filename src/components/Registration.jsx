import React, { forwardRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Registration = forwardRef((props, ref) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // ✅ Countdown Timer (Change date if needed)
  const deadline = new Date("2026-03-10T23:59:59").getTime();
  const [timeLeft, setTimeLeft] = useState(deadline - new Date().getTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(deadline - new Date().getTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => {
    if (time <= 0) return "00d : 00h : 00m : 00s";
    const days = Math.floor(time / (1000 * 60 * 60 * 24));
    const hours = Math.floor((time / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((time / (1000 * 60)) % 60);
    const seconds = Math.floor((time / 1000) % 60);
    return `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Submit Handler (No backend yet)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      setError("All fields are required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Invalid email format.");
      return;
    }

    if (form.phone.length < 10) {
      setError("Phone number must be at least 10 digits.");
      return;
    }

    setError("");

    // ✅ Simulate successful registration
    setSuccess(true);

    // Reset form
    setForm({ name: "", email: "", phone: "" });

    // Auto close popup after 3 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <section
      ref={ref}
      className="relative py-24 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-black flex justify-center"
    >
      {/* Blur background when success */}
      <div
        className={`${
          success ? "blur-sm pointer-events-none" : ""
        } w-full flex justify-center`}
      >
        <motion.div
          animate={{
            scale: [1, 0.97, 1],
            boxShadow: [
              "0 0 20px rgba(34,197,94,0.6)",
              "0 0 40px rgba(16,185,129,0.8)",
              "0 0 20px rgba(34,197,94,0.6)",
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="w-full max-w-2xl bg-gray-900 rounded-3xl p-6 md:p-8 shadow-2xl border border-green-500/30"
        >
          {/* Title */}
          <h2 className="text-xl md:text-4xl font-extrabold text-center text-green-400">
            Your Path to Success Starts Here !
          </h2>

          {/* Subheading */}
          <p className="text-center text-yellow-400 mt-3 font-semibold">
            Enroll Today !!!
          </p>

          {/* Countdown */}
          <div className="mt-6 text-center">
            <p className="text-red-400 font-bold text-lg">
              Hurry Up! Offer Ends In:
            </p>
            <div className="text-white text-xl md:text-2xl font-mono mt-2">
              {formatTime(timeLeft)}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="p-4 rounded-xl bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="p-4 rounded-xl bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="p-4 rounded-xl bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            />

            {error && (
              <p className="text-red-500 text-center text-sm">{error}</p>
            )}

            <button
              type="submit"
              className="mt-4 bg-gradient-to-r from-green-400 to-emerald-600 py-4 rounded-2xl font-bold text-lg text-black hover:scale-105 transition duration-300"
            >
              Secure My Seat
            </button>
          </form>
        </motion.div>
      </div>

      {/* Success Popup */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-sm">
              <h3 className="text-2xl font-bold text-green-600">
                🎉 Registration Successful!
              </h3>
              <p className="mt-3 text-gray-700">
                Our team will contact you soon.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});

export default Registration;