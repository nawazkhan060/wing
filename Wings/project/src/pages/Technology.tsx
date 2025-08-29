import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Technology = () => {
  return (
    <main className="bg-black text-white min-h-screen">
      <Header />
      <div className="h-16" />

      <section className="relative py-24 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/586063/pexels-photo-586063.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black" />

        <div className="relative z-10 container mx-auto px-6 max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold mb-10"
          >
            Next-Generation Propulsion Systems
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-gray-300 leading-relaxed mb-6"
          >
            Air travel today is limited by physics and engineering barriers — commercial jets peak around Mach 0.85, and even the fastest military aircraft rarely exceed Mach 3.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-300 leading-relaxed mb-10"
          >
            We are breaking those limits:
          </motion.p>

          <ul className="list-disc list-inside text-lg text-gray-300 space-y-3 mb-12">
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>Speeds up to Mach 10 (≈ 12,350 km/h).</motion.li>
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>Engineered to survive temperatures above 1,600°C.</motion.li>
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>Adaptive-cycle design for efficiency across all speed regimes.</motion.li>
          </ul>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-3xl font-semibold mb-4"
          >
            Generative Design & Structural Optimization
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-lg text-gray-300 leading-relaxed mb-8"
          >
            Our design approach merges computational intelligence with aerospace engineering expertise.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-lg text-gray-300 leading-relaxed mb-12"
          >
            By leveraging generative algorithms, topology optimization, and physics-based simulation, we create ultra-lightweight yet structurally robust components capable of withstanding extreme aerodynamic, thermal, and vibrational stresses. Every structure is optimized for manufacturability and mission-specific performance.
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-3xl font-semibold mb-4"
          >
            High-Performance Advanced Materials
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="text-lg text-gray-300 leading-relaxed mb-12"
          >
            We work at the forefront of materials science, developing and integrating aerospace-grade alloys, ceramic matrix composites (CMCs), and high-temperature superalloys capable of operating beyond 1,800°C.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="text-lg text-gray-300 leading-relaxed mb-12"
          >
            These materials are engineered for low density, high strength-to-weight ratios, and superior fatigue resistance, enabling performance levels unattainable with conventional aerospace materials.
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="text-3xl font-semibold mb-4"
          >
            Metal Additive Manufacturing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="text-lg text-gray-300 leading-relaxed mb-6"
          >
            We are building a dedicated in-house facility to pioneer next-generation metal 3D printing for aerospace.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="text-lg text-gray-300 leading-relaxed mb-6"
          >
            Our focus spans Wire Arc Additive Manufacturing (WAAM) for large-scale structural components and high-precision powder-bed fusion for intricate, high-performance parts.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="text-lg text-gray-300 leading-relaxed mb-8"
          >
            These advanced processes enable:
          </motion.p>

          <ul className="list-disc list-inside text-lg text-gray-300 space-y-3 mb-10">
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>Complex geometries and lightweight lattice structures</motion.li>
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7 }}>Integrated cooling channels for thermal efficiency</motion.li>
            <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>Multi-functional components with reduced joints and welds</motion.li>
          </ul>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.9 }}
            className="text-lg text-gray-300 leading-relaxed mb-4"
          >
            By manufacturing directly from digital models, we drastically cut lead times, minimize material waste, and simplify assembly—bringing aerospace hardware from design to flight faster than ever before.
          </motion.p>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Technology;





