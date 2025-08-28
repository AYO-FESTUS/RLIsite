import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import TestimonialCarousel from "../components/home/Testimonials";
import { FaHandsHelping, FaLightbulb, FaUsers } from "react-icons/fa";
import Subscribe from "../components/Subscribe";
import { Link } from "react-router-dom";

const Home = () => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const isInView = useInView(counterRef, { once: true });

 const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
}; 

    

  return (
    <>


<div className="font-poppins bg-[#FFF8E7]">
        {/* Hero Section */}
             {/* Hero Section */}
       <motion.section
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.9 }}n className="relative w-full h-[95vh]">
        <img
          src="\hero imag\hero.jpeg"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div className="relative z-20 flex items-center justify-center h-full px-4">
          <div className="text-center text-white max-w-3xl w-full">
            
            <h1 className="text-[#A88200] text-4xl sm:text-3xl font-bold mb-4 md:text-5xl">
             
              
           Lead What’s Next, <br />
            Build What Lasts.
            </h1>

            <h2 className="text-base sm:text-lg md:text-xl font-medium mb-6 tracking-wider">
             A global hub for visionary leaders, purpose-driven builders, and emerging voices at the forefront of innovation and impact.   </h2>
            <div className="flex flex-col sm:flex-row items-center sm:justify-center gap-3">
              
              <br /> <br />
              <br /> <br />


              <a
                href="#"
                className="bg-[#A88200] text-[#1C1E3C] font-semibold text-sm sm:text-base px-6 py-3 rounded-md hover:bg-gray-100 transition inline-block"
              >
                Join the Community
              </a>
              <a
                href="#"
                className="bg-white text-[#1C1E3C]  font-semibold text-sm sm:text-base px-6 py-3 rounded-md hover:bg-[#A88200] transition inline-block"
              >
                Explore the Academy
              </a>
              <a
                href="#"
                className="bg-[#A88200] text-[#1C1E3C] font-semibold border border-[#B89B5E] text-sm sm:text-base px-6 py-3 rounded-md hover:bg-gray-100 transition inline-block"
              >
               Attend RISE Summit
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      className="bg-c py-20 flex justify-center items-center"
    >
      <div className="max-w-6xl w-full px-6 flex flex-col gap-16">
        {/* Title & Description */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            RISE Leadership Institute
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6">
            We're not just building leaders, <br /> We're activating catalysts
          </h2>
          <p className="text-lg text-[#A88200] leading-relaxed tracking-wide">
            RISE Leadership Institute is a space for disruptive, legacy-minded leaders, 
            navigating purpose, clarity, and strategy in today's marketplace.
            <br /> Here, leadership is redefined, rooted in values, driven by impact, 
            and built for the future.
          </p>
        </div>

        {/* Content Wrapper */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          {/* Image with Play Button */}
          <div className="relative w-full md:w-1/2">
            <img
              src="/images/PIC2.jpeg"
              alt="Campus"
              className="w-full h-auto rounded-xl shadow-lg"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                            w-16 h-16 bg-black/70 rounded-full flex items-center justify-center cursor-pointer">
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[20px] border-l-white"></div>
            </div>
          </div>

          {/* Testimonial Card */}
          <div className="w-full md:w-1/2 bg-[#1C1E3C] p-8 rounded-2xl shadow-lg text-center">
            <h3 className="text-white text-2xl font-semibold mb-6 tracking-wide">
              What Our Leaders Are Saying
            </h3>

            <div className="space-y-6">
              <p className="text-[#A88200] italic font-medium tracking-wide">
                “RLI gave me the clarity and boldness to finally launch.”
              </p>
              <p className="text-[#A88200] italic font-medium tracking-wide">
                “It's the space I didn't know I needed — strategy + spirit.”
              </p>
              <p className="text-[#A88200] italic font-medium tracking-wide">
                “I found my tribe and my next business here.”
              </p>
            </div>

            <div className="mt-8">
              <img
                src="/hero imag/Long-Term Relationships_ Rebuilding Love After Emo.jpeg"
                alt="Testimonial"
                className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-[#A88200]"
              />
              <p className="text-[#A88200] font-semibold tracking-wide">
                RLI Experience
              </p>
              <p className="text-sm text-gray-300">Testimonial</p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>

    <br /> <br />

        


    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      className="bg-[#FFF8E7] py-20"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-[#1B1F3B] mb-14">
          What We Offer
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Box 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
            <FaLightbulb className="text-5xl text-[#A88200] mb-6" />
            <h3 className="text-2xl font-semibold text-[#1B1F3B] mb-4">
              COMMUNITY <br /> The Catalyst Circle
            </h3>
            <p className="text-gray-700 leading-relaxed tracking-wide">
              Find your tribe. Join a private, curated space for peer accountability, mastermind huddles, and access to high-level mentors.
            </p>
            <a
              href="#"
              className="mt-6 inline-block text-[#A88200] font-semibold tracking-wide"
            >
              [View Courses →]
            </a>
          </div>

          {/* Box 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
            <FaLightbulb className="text-5xl text-[#A88200] mb-6" />
            <h3 className="text-2xl font-semibold text-[#1B1F3B] mb-4">
              COURSES <br /> RISE Academy
            </h3>
            <p className="text-gray-700 leading-relaxed tracking-wide">
              From vision clarity to visibility and execution—learn from leaders, creatives, and strategists who’ve done it.
            </p>
            <a
              href="#"
              className="mt-6 inline-block text-[#A88200] font-semibold tracking-wide"
            >
              [View Courses →]
            </a>
          </div>

          {/* Box 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
            <FaUsers className="text-5xl text-[#A88200] mb-6" />
            <h3 className="text-2xl font-semibold text-[#1B1F3B] mb-4">
              CONVERSATIONS <br /> The RISE Table
            </h3>
            <p className="text-gray-700 leading-relaxed tracking-wide">
              Unfiltered thought leadership through podcasts, IG Lives, and live sessions—real talk for real leaders.
            </p>
            <a
              href="#"
              className="mt-6 inline-block text-[#A88200] font-semibold tracking-wide"
            >
              [Listen & Watch →]
            </a>
          </div>

          {/* Box 4 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
            <FaUsers className="text-5xl text-[#A88200] mb-6" />
            <h3 className="text-2xl font-semibold text-[#1B1F3B] mb-4">
              CONFERENCES <br /> RISE Summit
            </h3>
            <p className="text-gray-700 leading-relaxed tracking-wide">
              Our annual flagship event to connect, launch, and level up. Where strategy, clarity, and calling converge.
            </p>
            <a
              href="#"
              className="mt-6 inline-block text-[#A88200] font-semibold tracking-wide"
            >
              [Get Event Details →]
            </a>
          </div>
        </div>
      </div>
    </motion.section>


<motion.section
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.9 }}n className="bg-[#FFF8E7] py-16">
  <div className="max-w-5xl mx-auto px-4 text-center">
    <h2 className="text-4xl font-bold text-[#1B1F3B] mb-12">
     Who This Is For 
    </h2>

    <div className="text-3xl space-y-12 text-[#A88200] left">

     <h3>RISE is for you if you’re a... </h3> 
<p class="text-lg space-y-4 text-[#1B1F3B] left">⮚  Builder with vision but no clear roadmap
   <br /> <br />
⮚ Leader in transition—ready for what’s next
 <br /> <br />
⮚ Creative or founder building a platform with purpose
 <br /> <br />
⮚ Faith-aligned leader wanting more than church or corporate </p>

 
    </div>
  </div>
</motion.section>

<br /> <br />
  
<motion.section
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.9 }}n className="bg-gray-95 py-16">
    <h2 className="text-4xl font-bold text-[#1B1F3B] mb-12 text-center">
    Highlights
    </h2>
    
  <img
  src="\images\pexels-thirdman-5256523.jpg"
  alt="Hero imag"
  className="relative w-full h-50 bg-cover bg-no-repeat "
/>

    <br /> <br />
  <div className="max-w-7xl mx-auto px-4">
    <div className="grid md:grid-cols-2 gap-8 items-stretch">
      
      {/* Partner With Us - Animate from Left */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="bg-gray-900 rounded-2xl p-6 shadow-lg flex flex-col justify-between h-full"
      >
        <h2 className="text-4xl font-bold text-[#A88200] mb-6 text-center">Catalyst Circle</h2>
        <p className="text-lg text-gray-100 flex-grow px-4 py-8 tracking-wider text-center">
          
Now accepting applications for our community

 </p>
        <div className="flex justify-center mt-auto">
          <a
            href="#"
            className="bg-white text-[#1C1E3C] font-semibold border border-[#B89B5E] text-sm sm:text-base px-6 py-3 rounded-md hover:bg-gray-100 transition"
          >
         Join Now   
          
          </a>
        </div>
      </motion.div>

      {/* Get Support - Animate from Right */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="bg-gray-900 rounded-2xl p-6 shadow-lg flex flex-col justify-between h-full"
      >
        <h2 className="text-4xl font-bold text-[#A88200] mb-6 text-center"> RISE Summit 2025</h2>
        <p className="text-lg text-gray-100 flex-grow px-4 py-8 tracking-wider text-center">
        
Get on the early-access list for our next global gathering.

 </p>
        <div className="flex justify-center mt-auto">
          <a
            href="#"
            className="bg-[#A88200] text-[#1C1E3C] font-semibold text-sm sm:text-base px-6 py-3 rounded-md hover:bg-[#A4844E] transition"
          >
           Join the Waitlist 
          </a>
        </div>
      </motion.div>

    </div>
  </div>
</motion.section>
<Subscribe />
<br /><br />
</div>
<motion.section variants={fadeUp} initial="hidden" whileInView="show" className="py-16 px-4 bg-[#1C1E3C] min-h-0px flex flex-col items-center justify-center">
     <br /> <br /> <h1 className="text-4xl text-[#A88200] font-bold mb-2">                      The Next-Level Leader Series</h1>
      <p className="text-lg text-white leading-relaxed tracking-wide">Next-Level Leader Series is your activation point.
                  
</p>
      <br />
      {/* Button to go to landing page */}
      <Link
        to="/landing"
        className="bg-[#A88200] hover:bg-[#A88200] text-white px-6 py-3 rounded-lg font-semibold transition"
      >
           Save My Seat Now
      </Link>
    </motion.section> 
    </>
  );
};

export default Home;
