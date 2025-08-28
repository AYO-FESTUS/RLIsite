import React from "react";
import { motion } from "framer-motion";
import { Mic, Video, MessageCircle, Target, Zap, Heart } from "lucide-react";



const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};


const Conversation = () => {
  return (
    <div className="font-poppins bg-[#FFF8E7]">
      {/* HERO */}
      <section className="w-full min-h-screen flex flex-col items-center bg-[#FFF8E7]">
  <div className="relative w-full h-52 md:h-96 bg-[url('/images/PIC2.jpeg')] bg-cover bg-center">
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="font-bold text-3xl md:text-5xl text-gray-100 max-w-3xl leading-tight mx-auto"
      >
        CONVERSATIONS
        <br />
        <sub className="text-lg md:text-xl font-semibold tracking-wider">
          The RISE Table
        </sub>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-base md:text-lg text-gray-100 max-w-2xl mx-auto px-4 py-6 tracking-wide leading-relaxed"
      >
        A thought leadership series featuring powerful, transparent,
        high-level conversations between purpose-driven leaders,
        creatives, and culture shapers.
      </motion.p>
    </div>
  </div>
 <br />
  {/* Content Section */}
  <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6">
    {/* QUOTE LEFT */}
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full md:w-1/2 mb-6 md:mb-0"
    >
      <blockquote className="relative text-[#1C1E3C] text-lg md:text-2xl font-medium leading-relaxed pl-6 max-w-lg">
        <span className="absolute left-1 top-1 text-4xl text-[#A88200] leading-none"></span>
        RISE Leadership Institute empowers emerging leaders to activate purpose, <br />
        build credibility,  and multiply legacy with clarity and excellence.
      </blockquote>
    </motion.div>
<br />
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
        className="w-full h-auto rounded-lg shadow-lg py-9 px-2"
      />
    </motion.div>
  </div>
</section>

      {/* FORMATS */}
      <section className="py-16 bg-[#FFF8E7]">
        <div className="container mx-auto px-6 text-center">
          <motion.h3
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl font-bold text-[#1C1E3C] mb-12"
          >
            Formats
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Mic size={40} />,
                title: "The RISE Table",
                desc: "Podcast / YouTube conversations with industry leaders.",
              },
              {
                icon: <Zap size={40} />,
                title: "RISE Briefings",
                desc: "5-minute strategy drops with high-value insights.",
              },
              {
                icon: <MessageCircle size={40} />,
                title: "Live Hot Seats",
                desc: "Founder + Mentors on IG Lives, Twitter Spaces, Voice Notes.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-xl transition"
              >
                <div className="text-[#A88200] mb-4">{item.icon}</div>
                <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SUGGESTED TOPICS */}
      <section className="py-16 bg-[#FFF8E7]">
        <div className="container mx-auto px-6 text-center">
          <motion.h3
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl font-bold text-[#1C1E3C] mb-12"
          >
            Suggested Topics
          </motion.h3>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: <Target size={36} />,
                title: "Leading with Clarity",
              },
              {
                icon: <Zap size={36} />,
                title: "Scaling without Burnout",
              },
              {
                icon: <Video size={36} />,
                title: "Live Mentorship Hot Seats",
              },
              {
                icon: <Heart size={36} />,
                title: "Faith + Business Integration",
              },
            ].map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="bg-[#1C1E3C] text-white rounded-xl p-6 flex flex-col items-center justify-center shadow-md hover:scale-105 transition"
              >
                <div className="text-[#A88200] mb-3">{topic.icon}</div>
                <h4 className="font-medium">{topic.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* FINAL STATEMENT */}
      <section className="bg-[#1B1F3B] py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-3xl text-white font-semibold leading-relaxed"
          >
            Unfiltered, real, relevant leadership insight for people building in
            public.
          </motion.h2>
        </div>

        
      </section>
        
    </div>
  );
};

export default Conversation;
