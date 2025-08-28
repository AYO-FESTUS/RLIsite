// src/pages/Conferences.jsx
import React from "react";
import { motion } from "framer-motion";

const Conferences = () => {
  return (
    <>
      {/* HERO */}
      <section className="w-full min-h-screen flex flex-col items-center bg-[#FFF8E7]">
        <div className="relative w-full h-52 bg-cover bg-no-repeat bg-center bg-[url('/images/pexels-thirdman-5256523.jpg')] md:h-96">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-bold text-3xl md:text-5xl text-gray-100 max-w-3xl leading-tight mx-auto"
            >
              CONFERENCES
              <br />
              <sub className="text-lg md:text-xl font-semibold tracking-wider">
                The RISE Summit
              </sub>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-base md:text-lg text-gray-100 max-w-2xl mx-auto px-4 py-8 tracking-wide leading-relaxed"
            >
              A one-of-a-kind space where visionaries gather to be ignited, equipped,
              and positioned to lead what’s next. <br />
              Not church. Not a business expo.
              A leadership experience.
            </motion.p>
          </div>
        </div>

        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6">
          {/* QUOTE LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 mb-6 md:mb-0"
          >
            <blockquote className="relative text-[#1C1E3C] text-lg md:text-2xl font-medium leading-relaxed pl-6 max-w-lg">
              <span className="absolute left-0 top-0 text-6xl text-[#A88200] leading-none"></span>
              RISE Leadership Institute empowers emerging leaders to activate purpose,
              build credibility, <br /> and multiply legacy with clarity and excellence.
            </blockquote>
          </motion.div>

          {/* VIDEO RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <video
              src="/images/pexels-thirdman-5256523.jpg"
              controls
              className="w-full h-auto rounded-lg shadow-lg py-10"
            />
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
<section className="w-full bg-white py-20">
  <div className="container mx-auto px-6 md:px-12 lg:px-20">
    {/* Section Heading */}
    <motion.h2
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-3xl md:text-4xl font-bold text-center text-[#1C1E3C] mb-12"
    >
       Features
    </motion.h2>

    {/* Features Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Feature 1 */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-[#FFF8E7] rounded-2xl shadow-lg p-8 flex flex-col items-center text-center"
      >
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#A88200] text-white text-2xl font-bold mb-6">
          1
        </div>
        <h3 className="text-xl md:text-2xl font-semibold text-[#1C1E3C] mb-4">
          Keynotes, Masterclasses & Vision Labs
        </h3>
        <p className="text-gray-700 leading-relaxed">
          Gain wisdom from world-class thought leaders, participate in
          interactive masterclasses, and ignite your vision in our immersive labs.
        </p>
      </motion.div>

      {/* Feature 2 */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="bg-[#FFF8E7] rounded-2xl shadow-lg p-8 flex flex-col items-center text-center"
      >
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#1C1E3C] text-white text-2xl font-bold mb-6">
          2
        </div>
        <h3 className="text-xl md:text-2xl font-semibold text-[#1C1E3C] mb-4">
          Catalyst Pitch Arena
        </h3>
        <p className="text-gray-700 leading-relaxed">
          Showcase your product, platform, or groundbreaking idea in front
          of investors, mentors, and decision makers ready to support your vision.
        </p>
      </motion.div>

      {/* Feature 3 */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-[#FFF8E7] rounded-2xl shadow-lg p-8 flex flex-col items-center text-center"
      >
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#A88200] text-white text-2xl font-bold mb-6">
          3
        </div>
        <h3 className="text-xl md:text-2xl font-semibold text-[#1C1E3C] mb-4">
          Networking Lounges & Experience Stations
        </h3>
        <p className="text-gray-700 leading-relaxed">
          Connect with like-minded leaders in curated lounges, discover
          brand pop-ups, and engage in experiences designed for authentic networking.
        </p>
      </motion.div>
    </div>
  </div>
</section>


<section className="py-20 bg-[#1C1E3C] text-white" id="position">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl text-[#A88200] text-center">
        {/* Animated Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Why We Exist
        </motion.h2>

        {/* Statement Text */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-lg md:text-xl leading-relaxed text-white"
        >
          RISE Leadership Institute
           exists for bold visionaries, builders, and reformers 
          who are tired of surface-level leadership and ready to do deep work.
          We’re not creating influencers — we’re building 
           trailblazers
          who lead with clarity, serve with strength, and leave a legacy behind them.
        </motion.p>
      </div>
    </section>
    </>
  );
};

export default Conferences; // ✅ This fixes your error
