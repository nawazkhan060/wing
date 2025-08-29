import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Rocket, Zap, Globe } from 'lucide-react';
import ParticleField from './ParticleField';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gray-900 text-white relative overflow-hidden flex items-center justify-center">
      {/* Space Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      />
      
      {/* Additional animated space layers */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/87009/earth-soil-creep-moon-87009.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
        animate={{
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/2159/flight-sky-earth-space.jpg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
          delay: 10
        }}
      />
      
      {/* Particle Field */}
      <ParticleField />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 via-gray-900/40 to-gray-900/95" style={{ zIndex: 2 }} />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-transparent to-gray-900/70" style={{ zIndex: 2 }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" style={{ zIndex: 2 }} />

      {/* Enhanced Floating Elements */}
      <motion.div
        className="absolute top-20 left-20 w-3 h-3 bg-white rounded-full opacity-80 shadow-lg"
        animate={{
          y: [0, -30, 0],
          opacity: [0.8, 1, 0.8],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ zIndex: 3 }}
      />
      
      <motion.div
        className="absolute top-40 right-32 w-2 h-2 bg-blue-200 rounded-full opacity-90 shadow-lg"
        animate={{
          y: [0, -25, 0],
          x: [0, 15, 0],
          opacity: [0.9, 1, 0.9],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        style={{ zIndex: 3 }}
      />
      
      <motion.div
        className="absolute bottom-40 left-32 w-2 h-2 bg-purple-200 rounded-full opacity-70 shadow-lg"
        animate={{
          y: [0, -20, 0],
          x: [0, -10, 0],
          opacity: [0.7, 1, 0.7],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
        style={{ zIndex: 3 }}
      />
      
      <motion.div
        className="absolute top-60 left-1/3 w-1 h-1 bg-cyan-200 rounded-full opacity-85 shadow-lg"
        animate={{
          y: [0, -35, 0],
          x: [0, 20, 0],
          opacity: [0.85, 1, 0.85],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        style={{ zIndex: 3 }}
      />

      <div className="container mx-auto px-6 text-center relative" style={{ zIndex: 4 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <motion.div
              className="absolute inset-0 bg-white/10 rounded-full blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <Rocket className="relative mx-auto mb-6 w-20 h-20 text-white" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-8"
        >
          <h1 className="text-7xl md:text-9xl font-bold mb-4 leading-none tracking-tight">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Wishing
            </motion.span>
            <motion.span
              className="inline-block text-gray-300 ml-4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Wings
            </motion.span>
          </h1>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-2xl md:text-3xl font-light tracking-[0.3em] text-gray-400 mb-8"
          >
            AEROSPACE
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mb-12"
        >
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-5xl mx-auto leading-relaxed font-light">
            Revolutionizing hypersonic travel with the world's first{' '}
            <motion.span 
              className="text-white font-semibold relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              Mach 10 turbofan jet engine
              <motion.div
                className="absolute bottom-0 left-0 w-full h-0.5 bg-white"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
              />
            </motion.span>
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="flex flex-wrap justify-center gap-8 text-sm text-gray-400 mb-12"
          >
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4" />
              <span>AI-Driven Design</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4" />
              <span>Advanced Materials</span>
            </div>
            <div className="flex items-center space-x-2">
              <Rocket className="w-4 h-4" />
              <span>3D Manufacturing</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center mb-20"
        >
          <Link to="/about">
            <motion.button
              className="group relative bg-white text-black px-10 py-4 font-semibold overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="absolute inset-0 bg-gray-200"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10">About Us</span>
            </motion.button>
          </Link>
          
          <Link to="/contact">
            <motion.button
              className="group relative border border-white text-white px-10 py-4 font-semibold overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">Contact Us</span>
            </motion.button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="cursor-pointer"
          >
            <ChevronDown className="w-8 h-8 text-gray-400 hover:text-white transition-colors duration-300" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;