import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Mail, Globe, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-12">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #fff 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />
      </div>
      
      {/* Primary space background */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/87009/earth-soil-creep-moon-87009.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
        animate={{
          x: [0, -25, 0],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Secondary space background */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/2159/flight-sky-earth-space.jpg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
        animate={{
          x: [0, 20, 0],
          y: [0, 10, 0],
          rotate: [0, -0.5, 0],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
          delay: 15
        }}
      />
      
      {/* Animated space particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scale: [0.8, 1.4, 0.8],
              y: [0, -20, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Logo and Title */}
          <motion.div
            className="flex items-center justify-center mb-8"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Rocket className="w-10 h-10 mr-4" />
            </motion.div>
            <h3 className="text-3xl font-bold">WishingWings Aerospace</h3>
          </motion.div>
          
          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-32 h-px bg-white mx-auto mb-8"
          />
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-gray-400 mb-8 max-w-3xl mx-auto text-lg leading-relaxed"
          >
            Founded 2025 in Pune, India. Pioneering aerospace innovation for the future of hypersonic flight.
            Revolutionizing travel with Mach 10 turbofan technology.
          </motion.p>

          {/* Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap justify-center gap-8 mb-12"
          >
            <motion.a
              href="mailto:wishingwingsaerospace@gmail.com"
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-300"
              whileHover={{ scale: 1.05, x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Mail className="w-5 h-5" />
              <span>wishingwingsaerospace@gmail.com</span>
            </motion.a>
            
            <motion.a
              href="https://www.wishingwingsaerospace.com"
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-300"
              whileHover={{ scale: 1.05, x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Globe className="w-5 h-5" />
              <span>www.wishingwingsaerospace.com</span>
            </motion.a>
            
            <motion.div
              className="flex items-center space-x-2 text-gray-400"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <MapPin className="w-5 h-5" />
              <span>Pune, India</span>
            </motion.div>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mb-8"
          >
            <p className="text-xl font-light text-gray-300 italic">
              "Shaping the future of flight"
            </p>
          </motion.div>
          
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="border-t border-gray-700 pt-8"
          >
            <p className="text-gray-500 text-sm">
              © 2025 WishingWings Aerospace. All rights reserved. | Pioneering hypersonic innovation.
            </p>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full opacity-40"
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <motion.div
            className="absolute bottom-10 right-20 w-1 h-1 bg-white rounded-full opacity-60"
            animate={{
              y: [0, -15, 0],
              x: [0, 10, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;