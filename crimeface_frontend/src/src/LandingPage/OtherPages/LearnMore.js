import React from "react";
import { motion } from "framer-motion";
import Navbar from "../../Components/Navbar";
import { Link } from "react-router-dom";

const LearnMore = () => {
  return (
    <div className="relative bg-[#0a192f] min-h-screen text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center px-6 py-16">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-6 text-teal-400"
        >
          Learn More About Our Vision
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl text-center text-zinc-300 text-lg leading-relaxed mb-12"
        >
          Our mission is to bridge innovation and security using artificial
          intelligence. We believe in technology that not only solves problems
          but also empowers people to create a safer, smarter, and more connected
          future.
        </motion.p>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
          {[
            {
              title: "AI Ethics & Responsibility",
              text: "We prioritize fairness, transparency, and accountability in every AI model we build — ensuring ethical use of technology.",
            },
            {
              title: "Advanced Face Recognition",
              text: "Our algorithms leverage deep learning to provide accurate and real-time recognition without compromising privacy.",
            },
            {
              title: "Innovation for Impact",
              text: "We design solutions that scale globally, helping law enforcement, organizations, and communities work smarter.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-[#112240] rounded-2xl p-8 shadow-lg border border-teal-500/20 hover:border-teal-400"
            >
              <h3 className="text-2xl font-semibold mb-4 text-teal-400">
                {item.title}
              </h3>
              <p className="text-zinc-300 leading-relaxed text-base">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Get In Touch Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-zinc-400 mb-4 text-lg">
            Want to collaborate or learn more about our work?
          </p>

          {/* 👇 Button links to /get-in-touch page */}
          <Link to="/get-in-touch">
            <button className="bg-teal-500 hover:bg-teal-400 text-[#0a192f] font-semibold px-8 py-3 rounded-full transition duration-300">
              Back
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default LearnMore;
