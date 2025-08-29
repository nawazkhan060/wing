import React from 'react';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import Header from '../components/Header';

const About = () => {
  return (
    <main className="bg-black text-white min-h-screen">
      <Header />
      <div className="h-16" />
      <section className="relative py-28 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />

        <div className="relative z-10 container mx-auto px-6 max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            About Us
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl md:text-3xl text-gray-300 mb-10"
          >
            Who We Are
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-300 leading-relaxed mb-6"
          >
            WishingWings Aerospace Pvt. Ltd. is an Indian aerospace startup with a global vision: To make hypersonic travel a reality. Founded in 2025 by Vishal Vijay Banarase, we are combining cutting-edge jet engine design, advanced materials, and AI-driven generative engineering to build propulsion systems that will shape the future of flight.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-gray-300 leading-relaxed mb-10"
          >
            Recognized under the Startup India initiative (DPIIT), we are part of a select group of innovative ventures driving India’s transformation into a global aerospace leader.
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-3xl font-semibold mb-4"
          >
            Our Vision
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg text-gray-300 leading-relaxed mb-10"
          >
            To revolutionize global and Indian air travel by developing the world’s first Mach 10 turbofan jet engine, positioning India at the forefront of hypersonic technology.
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-3xl font-semibold mb-4"
          >
            Our Mission
          </motion.h3>
          <ul className="list-disc list-inside text-lg text-gray-300 space-y-3 mb-16">
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>Develop high-performance propulsion for commercial and defense aviation.</motion.li>
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>Leverage additive manufacturing for lightweight, high-strength aerospace components.</motion.li>
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>Advance India’s aerospace capabilities for the global market.</motion.li>
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;


