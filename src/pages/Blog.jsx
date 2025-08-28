import { motion } from "framer-motion";
import { FaLightbulb, FaUsers, FaChalkboardTeacher, FaRocket } from "react-icons/fa";

const CoursesAndFeatures = () => {
  // Replace with your actual features
  const features = [
    {
      icon: <FaLightbulb className="text-4xl text-[#A88200] mb-4" />,
      title: "Clarity & Vision",
      desc: "Discover your roadmap and align your vision with purpose.",
    },
    {
      icon: <FaUsers className="text-4xl text-[#A88200] mb-4" />,
      title: "Community Support",
      desc: "Engage with peers, mentors, and leaders in our network.",
    },
    {
      icon: <FaChalkboardTeacher className="text-4xl text-[#A88200] mb-4" />,
      title: "Expert Mentorship",
      desc: "Learn directly from thought leaders and industry strategists.",
    },
    {
      icon: <FaRocket className="text-4xl text-[#A88200] mb-4" />,
      title: "Execution Tools",
      desc: "Apply practical frameworks to launch, grow, and scale.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      className="font-poppins bg-[#FFF8E7]"
    >
      {/* Hero Section */}
      <section className="w-full flex flex-col items-center bg-[#FFF8E7]">
        <div className="relative w-full h-64 md:h-96 bg-cover bg-no-repeat bg-center bg-[url('/images/PIC2.jpeg')] rounded-b-2xl shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
            <h2 className="font-bold text-3xl md:text-5xl text-white text-center">
              Courses <br />
              <sub className="text-lg font-normal">The RISE Academy</sub>
            </h2>
            <p className="text-base md:text-lg text-gray-100 text-center max-w-2xl mt-6 leading-relaxed tracking-wide break-words">
              On-demand and cohort-based learning experiences to help leaders master
              the skills that matter from clarity to strategy, visibility to execution.
            </p>
          </div>
        </div>

        {/* Course Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="bg-[#FFF8E7] py-16 w-full"
        >
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-[#1B1F3B] mb-10">Course Types</h2>
            <ul className="space-y-6 text-lg text-[#1B1F3B] leading-relaxed tracking-wide text-left max-w-xl mx-auto">
              <li>⮚ Vision Activation Lab (launch your calling)</li>
              <li>⮚ Influence Mastery (personal brand & thought leadership)</li>
              <li>⮚ Kingdom Systems in the Marketplace (subtle faith-based strategy)</li>
              <li>⮚ Leadership + Legacy (people, team, and culture building)</li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-[#1C1E3C] mb-14"
          >
            Features
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow"
              >
                {feature.icon}
                <h3 className="text-xl font-semibold text-[#1C1E3C] mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="bg-[#1B1F3B] py-16"
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-white leading-relaxed">
            "Turn purpose into a platform, Build with precision. Scale with soul."
          </h2>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default CoursesAndFeatures;
