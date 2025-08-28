// src/pages/Landing.jsx
import React from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { motion } from "framer-motion"


const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};


const Landing = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted! Check your email for your access link.");
  };

  return (
    <>
      <Header />{" "}
      <div className="font-poppins bg-[#FFF8E7]">
        <div className="min-h-screen text-center bg-gray-50 font-sans">
          {/* Hero Section */}
          <div className="bg-[#1C1E3C] text-white py-20 px-4">
            <div className="max-w-6xl mx-auto text-center">
              <h1 className="font-bold text-3xl md:text-5xl text-white text-center">
                The Next-Level Leader Series
                <br />
                <sub className="text-lg font-normal">
                  {" "}
                  A masterclass series for builders, visionaries, and bold
                  disruptors ready to align purpose with precision and turn
                  clarity into legacy.
                </sub>
              </h1>
            </div>
          </div>

          {/* Sticky CTA Button */}
          <div className="fixed bottom-4 right-4 z-50">
            <a href="#form-section">
              <button className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-indigo-700 transition duration-300">
                Save My Seat Now
              </button>
            </a>
          </div>

          {/* Who It's For Section */}
             <motion.section variants={fadeUp} initial="hidden" whileInView="show" className="py-16 px-4">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-4xl font-bold text-[#1C1E3C] mb-14">
                Who It's For
              </h3>
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wider">
                You’re not new to vision. You’re just overdue for upgrade.
              </p>
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                You’ve got ideas, passion, and the potential to lead something
                that matters but:
              </p>
              <ul className="list-disc list-inside text-[#A88200] space-y-4 max-w-2xl mx-auto">
                <li>You feel stuck between purpose and execution</li>
                <li>
                  You’re tired of hype and looking for a strategy that feels
                  aligned
                </li>
                <li>You want visibility, not vanity metrics</li>
                <li>You’re building alone and craving real community</li>
                <li>
                  You’re ready to show up fully—without shrinking or selling out
                </li>
              </ul>{" "}
              <br />
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                If this is you, the{" "}
                <span className="font-semibold">Next-Level Leader Series</span>{" "}
                is your activation point.
              </p>
            </div>
          </motion.section>

          {/* About the Series Section */}
          <motion.section variants={fadeUp} initial="hidden" whileInView="show" className="py-16 px-4">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-4xl font-bold text-[#1C1E3C] mb-14">
                About the Series
              </h3>
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                <span className="font-semibold">
                  What is the Next-Level Leader Series?
                </span>
              </p>
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                It is a high-impact leadership masterclass series hosted by{" "}
                <span className="font-semibold">RISE Leadership Institute</span>{" "}
                — designed for value-driven visionaries ready to lead with
                clarity, scale their impact, and build platforms that carry
                legacy.
              </p>
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                Whether you're pivoting, building, or reinventing your
                voice—this series will give you practical tools, strategic
                insight, and community connection to rise with purpose.
              </p>{" "}
              <br />
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                You’ll learn how to:
              </p>
              <br />{" "}
              <ul className="list-disc list-inside text-[#A88200] space-y-4 max-w-2xl mx-auto">
                <li>Clarify your calling and translate it into strategy</li>
                <li>Position yourself as a credible voice in your space</li>
                <li>
                  Build platforms, systems, and influence that reflect your
                  identity
                </li>
                <li>Lead with boldness, integrity, and soul</li>
              </ul>
            </div>
          </motion.section>

          {/* What You'll Experience Section */}
          <motion.section variants={fadeUp} initial="hidden" whileInView="show" className="py-16 px-4">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-4xl font-bold text-[#1C1E3C] mb-14">
                Inside the Series
              </h3>
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                Each masterclass tackles one key area of transformation for
                next-level leadership:
              </p>
              <br />{" "}
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#1C1E3C] max-w-3xl mx-auto">
                <li className="bg-white p-4 rounded-lg shadow">
                  The Clarity Code™
                </li>
                <li className="bg-white p-4 rounded-lg shadow">Lead Loud™</li>
                <li className="bg-white p-4 rounded-lg shadow">
                  The Founder’s Fog™
                </li>
                <li className="bg-white p-4 rounded-lg shadow">
                  Platform Ready™
                </li>
                <li className="bg-white p-4 rounded-lg shadow">
                  Vision to Visibility™
                </li>
                <li className="bg-white p-4 rounded-lg shadow">
                  The Reinvention Blueprint™
                </li>
              </ul>
              <br />
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                Attend one or binge them all—this is your toolkit for the next
                chapter.
              </p>
              <div className="text-center mt-8"></div>
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide font-semibold mb-1">
                You’ll Also Receive:
              </p>
              <br />
              <ul className="list-disc list-inside text-[#A88200] space-y-4 max-w-2xl mx-auto">
                <li>Priority Access to The Catalyst Circle Fellowship</li>
                <li>Invite to our private RISE Community Telegram hub</li>
              </ul>
              <br />
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                This isn’t just content—it’s your connection point to a tribe of
                builders.
              </p>
            </div>
          </motion.section>

          {/* Ready to Build Section */}
          <motion.section variants={fadeUp} initial="hidden" whileInView="show" className="py-16 px-4">
            <div className="max-w-5xl mx-auto text-center">
              <h3 className="text-3xl font-bold mb-6">
                Ready to Build What’s Next?
              </h3>
              <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                This is your moment. No fluff. No filters. Just clarity,
                strategy, and bold leadership.
              </p>
            </div>
          </motion.section>

          {/* FAQ Section */}
          <motion.section variants={fadeUp} initial="hidden" whileInView="show" className="py-16 px-4">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-4xl font-bold text-[#1C1E3C] mb-10">FAQ</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                    Is it free?
                  </p>
                  <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                    Yes, the live masterclass experience is completely free.
                    Replays are available for Community Members.
                  </p>
                </div>
                <div>
                  <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                    Do I need to attend all sessions?
                  </p>
                  <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                    Nope! Come to the sessions that align with your current
                    season—though we recommend showing up live for best results.
                  </p>
                </div>
                <div>
                  <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                    Who’s behind the series?
                  </p>
                  <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
                    The series is powered by RISE Leadership Institute, with the
                    goal of equipping visionary, values-driven leaders to build
                    what lasts.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Form Section */}
          <section id="form-section" className="bg-gray-100 py-16 px-4">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-4xl font-bold text-[#1C1E3C] mb-14">
                Save My Seat
              </h3>
              <form
                onSubmit={handleSubmit}
                className="space-y-6 max-w-2xl mx-auto"
              >
                <div>
                  <label className="block text-gray-600 font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border rounded-lg"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full p-3 border rounded-lg"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 font-semibold mb-2">
                    Location (City, Country)
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border rounded-lg"
                    placeholder="e.g., New York, USA"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 font-semibold mb-2">
                    What are you currently building (or hoping to build)?
                  </label>
                  <textarea
                    required
                    className="w-full p-3 border rounded-lg"
                    placeholder="One sentence is fine—we love dreamers with plans."
                    rows="4"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-gray-600 font-semibold mb-2">
                    What’s your biggest leadership challenge right now?
                  </label>
                  <textarea
                    required
                    className="w-full p-3 border rounded-lg"
                    placeholder="Clarity? Confidence? Systems? Audience? Influence?"
                    rows="4"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-gray-600 font-semibold mb-2">
                    Interested in applying for our Catalyst Circle leadership
                    community?
                  </label>
                  <select required className="w-full p-3 border rounded-lg">
                    <option value="">Select an option</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                    <option value="maybe">Maybe, tell me more</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-600 font-semibold mb-2">
                    How did you hear about the Next-Level Leader Series?
                  </label>
                  <select required className="w-full p-3 border rounded-lg">
                    <option value="">Select an option</option>
                    <option value="instagram">Instagram</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="telegram">Telegram</option>
                    <option value="friend">Friend Referral</option>
                    <option value="email">Email</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="text-center">
                  <button
                    type="submit"
                    className="bg-[#A88200] text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-300"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
        <section className="bg-[#1C1E3C] text-white py-8 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
              Join the Next-Level Leader Series Today
            </p>
            <p className="text-sm mt-2">Powered by RISE Leadership Institute</p>
            <div className="mt-4 flex justify-center space-x-4">
              <a
                href="https://bit.ly/RISELeadershipCommunity"
                className="text-white hover:underline"
              >
                Join RISE Telegram
              </a>
              <a
                href="https://www.youtube.com/@riseleadershipinstitute"
                className="text-white hover:underline"
              >
                YouTube Channel
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Landing;
