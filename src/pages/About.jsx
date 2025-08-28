import { mission } from "../lib/mission";
import { FaBullseye, FaLightbulb } from "react-icons/fa"; 
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const About = () => {
  return (
    <div
     className="font-poppins bg-[#FFF8E7]">
      
      {/* Hero Section */}
      <section className="w-full min-h-screen flex flex-col items-center bg-[#FFF8E7]">
        <div className="relative w-full h-50 bg-cover bg-no-repeat bg-center bg-[url('/images/PIC1.jpeg')] md:h-96">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <h2 className="font-bold text-4xl mt-4 text-gray-100 text-center md:text-5xl">
              About Us
            </h2>
            <p className="text-lg text-center text-gray-100 max-w-2xl mx-auto px-4 py-8 tracking-wider">
              RISE Leadership Institute (RLI) <br /> 
              Where Visionaries Grow, Lead, and Build What Lasts
            </p>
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
      <blockquote className="relative text-[#1C1E3C] text-xl md:text-2xl font-medium leading-relaxed pl-6">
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
     <img
              src="/images/pexels-thirdman-5256523.jpg"
              alt="Campus"
              className="w-full h-auto rounded-xl shadow-lg"
            />
    </motion.div>

  </div>
      </section>



      {/* 👇 Fill the Gap with Stats Banner */}
      <section className="bg-[#1C1E3C] text-white py-12">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show">
            <h3 className="text-3xl font-bold text-[#A88200]">500+</h3>
            <p className="text-gray-300">Leaders Trained</p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show">
            <h3 className="text-3xl font-bold text-[#A88200]">50+</h3>
            <p className="text-gray-300">Communities Impacted</p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="show">
            <h3 className="text-3xl font-bold text-[#A88200]">10+</h3>
            <p className="text-gray-300">Years of Legacy</p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <motion.section
        className="bg-[#1C1E3C] text-white py-10 text-center"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
      >
        <div className="mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaLightbulb className="text-[#A88200] text-4xl" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#A88200]">OUR VISION</h2>
          </div>
          <p className="text-lg text-gray-300 max-w-xl mx-auto tracking-wider">
            To train bold, values-driven leaders who redefine influence, innovate with purpose, 
            and build lasting legacies across industries.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaBullseye className="text-[#A88200] text-4xl" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#A88200]">OUR MISSION</h2>
          </div>
          <p className="text-lg text-gray-300 max-w-xl mx-auto tracking-wider">
            To equip visionary individuals with the mindset, tools, and strategic clarity 
            to lead with integrity, drive transformation, and shape the future of business, 
            culture, and society.
          </p>
        </div>
      </motion.section>

      {/* Core Values */}
      <motion.section
        className="py-12 bg-[#FFF8E7]"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
      >
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-8">
          <div className="w-full md:w-1/2">
            <img
              src="/hero imag/Long-Term Relationships_ Rebuilding Love After Emo.jpeg"
              alt="Student with books"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="w-full md:w-1/2">
            <div className="bg-[#1C1E3C] text-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl md:text-3xl font-bold text-center text-[#A88200] mb-6 tracking-widest">
                CORE VALUES <span className="block text-base font-medium">(The 5 C's)</span>
              </h2>
              <ul className="space-y-6 text-lg text-gray-300 tracking-wide leading-relaxed">
                <li><span className="font-semibold text-[#A88200]">1. Clarity:</span> We lead from a place of purpose, alignment, and strategic focus.</li>
                <li><span className="font-semibold text-[#A88200]">2. Conviction:</span> We live and lead by our values, unshaken by trends.</li>
                <li><span className="font-semibold text-[#A88200]">3. Catalysis:</span> We activate and multiply transformation in people and systems.</li>
                <li><span className="font-semibold text-[#A88200]">4. Creativity:</span> We innovate, adapt, and lead with originality and courage.</li>
                <li><span className="font-semibold text-[#A88200]">5. Community:</span> We rise together. Iron sharpens iron here.</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        className="bg-[#1B1F3B] py-16"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl text-white font-semibold mb-6 text-center">
            The RLI Experience
          </h2>
          <p className="text-lg text-[#A88200] leading-relaxed text-left max-w-3xl">
            At Rise Leadership Institute, we create transformative experiences that
            inspire, equip, and empower individuals to lead with clarity, conviction,
            and creativity. Our programs combine mentorship, innovation, and community
            to ensure lasting impact in leadership and personal growth.
          </p>
        </div>
      </motion.section>
    </div>
  );
};

export default About;
