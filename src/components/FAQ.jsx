import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  { q: "Do I need prior trading experience?", a: "No. The workshop starts from basics to advanced." },
  { q: "How should I prepare for the sessions?", a: "Join 10 minutes early via Zoom and keep a notebook ready." },
  { q: "Where is the workshop conducted?", a: "Live online via Zoom over one week." },
  { q: "Is there a refund policy?", a: "All registrations are final; fee is non-refundable." },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-100 to-blue-50">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700">
          FAQ
        </h2>
        <p className="text-blue-500 mt-3 font-medium">
          Frequently asked questions and answers
        </p>
      </div>

      {/* FAQ Grid */}
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {faqs.map((f, i) => (
          <motion.div
            key={i}
            layout
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl shadow-md p-6 cursor-pointer transition-all duration-300 hover:shadow-blue-400/40"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            {/* Question Row */}
            <div className="flex justify-between items-center">
              <h3 className="text-blue-700 font-semibold text-lg">
                {f.q}
              </h3>

              {/* Dropdown Icon */}
              <motion.div
                animate={{ rotate: openIndex === i ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-blue-600"
              >
                <FaChevronDown />
              </motion.div>
            </div>

            {/* Animated Answer */}
            <AnimatePresence>
              {openIndex === i && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-blue-500 mt-4 overflow-hidden"
                >
                  {f.a}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;