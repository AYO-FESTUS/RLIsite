import React from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaGlobe,
  FaComments,
  FaCogs,
  FaQuestionCircle
} from "react-icons/fa";

const Mentorship = () => {
  return (
    <div className="font-poppins bg-[#FFF8E7]">
      {/* HERO */}
      <section className="relative w-full h-[70vh] bg-cover bg-center bg-[url('/images/PIC2.jpeg')]">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white"
          >
            COMMUNITY <br />
            <sub className="text-xl font-normal">The Catalyst Circle</sub>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-6 max-w-3xl text-base md:text-xl text-gray-200 leading-relaxed break-words tracking-wide"
          >
            A private space for builders, dreamers, and visionaries. <br />
            Here, leadership meets collaboration, mentorship, and transformation.
            <br />
            A 12-month leadership fellowship for disruptive, visionary, and
            values-driven leaders shaping the future of business, culture, and
            society.
          </motion.p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-16 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1E3C] mb-4">
            You're invited
          </h2>
          <p className="text-[#A88200] leading-relaxed text-lg break-words">
            What if the right strategy, tribe, and mentorship could accelerate
            your impact? You have a vision. You carry something the world needs.
            But vision without alignment, clarity, and execution becomes noise.
            <br />
            <br />
            The Catalyst Circle is not just another leadership community. It’s
            where disruptors are refined, visionaries are activated, and
            legacy-minded leaders are equipped to lead boldly in the
            marketplace.
            <br />
            <br />
            Join other high-capacity leaders on a journey of clarity,
            collaboration, and catalytic transformation.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <img
            src="/images/PIC1.jpeg"
            alt="About Us"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="py-16 bg-[#1C1E3C] text-white">
  <div className="max-w-6xl mx-auto px-6">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#A88200]">
      Features
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {[
        { icon: <FaUsers />, text: "Private Online Space (Telegram or Circle)" },
        { icon: <FaChalkboardTeacher />, text: "Monthly Virtual Huddles" },
        { icon: <FaComments />, text: "Access to Guest Mentor Q&As" },
        { icon: <FaCogs />, text: "Peer Pods (interest-based groups)" },
        { icon: <FaGlobe />, text: "Cross-Industry + Global Connections" },
        { icon: <FaQuestionCircle />, text: "Community Q & A Support" }, // ✅ new last box
      ].map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: i * 0.2 }}
          className="flex flex-col items-center justify-center gap-4 bg-white/10 p-6 rounded-lg shadow-md hover:bg-white/20 transition h-full min-h-[200px]"
        >
          <div className="text-4xl text-[#A88200]">{item.icon}</div>
          <p className="text-lg text-center leading-relaxed">{item.text}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* WHO IT’S FOR */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl text-[#A88200] font-bold text-center mb-8">
            Who It’s For
          </h2>
          <p className="text-lg text-[#A88200] text-center mb-6">
            This fellowship is for you if you're:
          </p>
          <ul className="list-disc list-inside text-lg space-y-4 text-[#1C1E3C] text-left max-w-xl mx-auto">
            <li>A young founder, builder, creative, or changemaker</li>
            <li>
              Spiritually grounded but navigating the realities of leadership in
              the marketplace
            </li>
            <li>
              Ready to scale your influence, platform, or business with
              intentionality
            </li>
            <li>
              Tired of shallow rooms and looking for strategic,
              purpose-aligned community
            </li>
            <li>
              Hungry to lead without compromising your values, clarity, or voice
            </li>
          </ul>
        </div>
      </section>

      {/* WHAT YOU’LL GAIN */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl text-[#A88200] font-bold text-center mb-8">
            What You'll Gain
          </h2>
          <ul className="list-disc list-inside text-lg space-y-4 text-[#1C1E3C] text-left max-w-xl mx-auto">
            <li>Design and launch your signature platform, business, or initiative</li>
            <li>Build a personal brand rooted in purpose, not performance</li>
            <li>Gain strategic clarity around your calling, audience, and market</li>
            <li>Deepen your capacity to lead with integrity and innovation</li>
            <li>Become part of a powerful network of catalysts across industries</li>
          </ul>
        </div>
      </section>

      {/* INSIDE THE COMMUNITY */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl text-[#A88200] font-bold text-center mb-8">
            Inside the Community
          </h2>
          <ul className="list-disc list-inside text-lg space-y-4 text-[#1C1E3C] text-left max-w-xl mx-auto">
            <li>A guided curriculum</li>
            <li>Monthly masterclasses & strategy sessions</li>
            <li>Peer Catalyst Circles for collaboration + accountability</li>
            <li>Disruptor Dialogues with industry leaders</li>
          </ul>
        </div>
      </section>

      {/* YEAR 1 JOURNEY */}
      <section className="bg-[#1C1E3C] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl text-[#A88200] font-bold text-center mb-12">
            The YEAR 1 Journey
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "PHASE 1: FOUNDATION", text: "Clarity & Identity" },
              { title: "PHASE 2: ACTIVATION", text: "Execution & Systems" },
              { title: "PHASE 3: INFLUENCE", text: "Positioning & Visibility" },
              { title: "PHASE 4: LEGACY", text: "Leadership & Multiplication" },
            ].map((phase, i) => (
              <div
                key={i}
                className="bg-blue-50 p-6 rounded-lg text-center shadow-md"
              >
                <h3 className="text-lg font-semibold mb-2 text-[#1C1E3C]">
                  {phase.title}
                </h3>
                <p className="text-[#A88200]">{phase.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl text-[#A88200] font-bold mb-6">
            The Commitment
          </h2>
          <p className="text-lg text-[#1C1E3C]">
            Time Investment: 6–8 hours/month
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1C1E3C] text-white py-16 px-6 text-center">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Ready to Rise?</h2>
          <p className="text-lg mb-4">
            High-impact strategy. Legacy-level transformation.
          </p>
          <p className="text-lg mb-8 leading-relaxed">
            If you’re ready to move from potential to power, from clarity to
            execution — this is your circle.
          </p>
          <a
            id="apply"
            href="#"
            className="bg-white text-[#1C1E3C] px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Apply Now
          </a>
        </div>
      </section>

      {/* QUOTE */}
      <section className="bg-[#1B1F3B] py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center px-6"
        >
          <h2 className="text-2xl md:text-3xl text-white italic leading-relaxed">
            “Leadership is lonely until you find your people.”
          </h2>
        </motion.div>
      </section>
    </div>
  );
};

export default Mentorship;
